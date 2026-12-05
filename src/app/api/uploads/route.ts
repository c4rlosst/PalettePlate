import { and, eq, isNull, like, ne, count } from "drizzle-orm";
import { getDb } from "@/db";
import { images } from "@/db/schema";
import { currentActor } from "@/server/session";
import { deleteImage, putImage } from "@/server/storage";
import { detectImage, MAX_UPLOAD_BYTES } from "@/lib/image-sniff";
export const runtime = "nodejs";
const fail = (message: string, status: number) =>
  Response.json({ message }, { status });
export async function POST(request: Request) {
  const wanted = new URL(request.url).searchParams.get("kind");
  const avatar = wanted === "avatar";
  const recipe = wanted === "recipe";
  let actor;
  try {
    actor = await currentActor();
  } catch {
    return fail("Sign in with a verified email to share photos.", 401);
  }
  if (!actor?.emailVerified)
    return fail("Sign in with a verified email to share photos.", 401);
  if (recipe && actor.role !== "admin")
    return fail("Only admins can add recipe photos.", 403);
  let file: FormDataEntryValue | null;
  try {
    file = (await request.formData()).get("file");
  } catch {
    return fail("That upload could not be read.", 400);
  }
  if (!(file instanceof File) || file.size === 0)
    return fail("Choose a photo to upload.", 400);
  if (file.size > MAX_UPLOAD_BYTES)
    return fail("That photo is too large. Try a smaller one.", 413);
  const bytes = new Uint8Array(await file.arrayBuffer());
  const kind = detectImage(bytes);
  if (!kind) return fail("Use a JPEG, PNG or WebP photo.", 415);
  try {
    const db = getDb();
    const prefix = avatar ? "avatars" : recipe ? "recipes" : "posts";
    // Unused uploads are capped so nobody can fill the bucket with abandoned files.
    // Recipe photos need no cap: each new one clears the last unsaved one below.
    const [pending] = recipe
      ? []
      : await db
          .select({ n: count() })
          .from(images)
          .where(
            avatar
              ? and(
                  eq(images.ownerId, actor.id),
                  like(images.path, "avatars/%"),
                )
              : and(
                  eq(images.ownerId, actor.id),
                  isNull(images.postId),
                  like(images.path, "posts/%"),
                ),
          );
    if ((pending?.n ?? 0) >= (avatar ? 5 : 10))
      return fail(
        avatar
          ? "Too many profile photo changes. Try again later."
          : "Post or remove your earlier photos before adding more.",
        429,
      );
    const id = crypto.randomUUID();
    const key = `${prefix}/${actor.id}/${id}.${kind.ext}`;
    await putImage(key, bytes, kind.mime);
    await db.insert(images).values({
      id,
      ownerId: actor.id,
      path: key,
      mimeType: kind.mime,
      size: bytes.length,
    });
    if (recipe) await clearUnsavedRecipePhotos(actor.id, id);
    return Response.json({ id });
  } catch (e) {
    const reason = e instanceof Error ? e.message : "unknown error";
    // Safe to log: the storage client never puts keys in its messages.
    console.error("[uploads] failed:", reason);
    if (/not configured/i.test(reason))
      return fail("Photo uploads are not set up on this site yet.", 503);
    return fail("The photo could not be saved. Try again in a moment.", 500);
  }
}
// A dish photo that was picked but never saved is dropped when the next arrives.
async function clearUnsavedRecipePhotos(adminId: string, keep: string) {
  const db = getDb();
  const stale = await db
    .select({ id: images.id, path: images.path })
    .from(images)
    .where(
      and(
        eq(images.ownerId, adminId),
        isNull(images.recipeId),
        like(images.path, "recipes/%"),
        ne(images.id, keep),
      ),
    );
  for (const row of stale) {
    await db.delete(images).where(eq(images.id, row.id));
    await deleteImage(row.path).catch(() => {});
  }
}
