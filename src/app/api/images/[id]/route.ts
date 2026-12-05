import { and, eq } from "drizzle-orm";
import { getDb } from "@/db";
import { images, posts } from "@/db/schema";
import { currentActor } from "@/server/session";
import { getImage } from "@/server/storage";
export const runtime = "nodejs";
const notFound = () => new Response("Not found", { status: 404 });
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  if (!uuid.test(id)) return notFound();
  let actor;
  try {
    actor = await currentActor();
  } catch {
    return new Response("Unauthorized", { status: 401 });
  }
  const member = actor?.emailVerified ? actor : null;
  const db = getDb();
  const [image] = await db
    .select({
      path: images.path,
      mimeType: images.mimeType,
      ownerId: images.ownerId,
      postId: images.postId,
      recipeId: images.recipeId,
    })
    .from(images)
    .where(eq(images.id, id))
    .limit(1);
  if (!image) return notFound();
  // Visible to its owner and to admins. The Feed is public, so anyone may see a
  // profile picture, or a photo once it is attached to a published post. Recipe
  // photos are for members, like the cookbook itself.
  let allowed =
    member?.id === image.ownerId ||
    member?.role === "admin" ||
    (!!member && !!image.recipeId) ||
    image.path.startsWith("avatars/");
  if (!allowed && image.postId) {
    const [post] = await db
      .select({ id: posts.id })
      .from(posts)
      .where(and(eq(posts.id, image.postId), eq(posts.status, "approved")))
      .limit(1);
    allowed = !!post;
  }
  if (!allowed) return notFound();
  try {
    const file = await getImage(image.path);
    return new Response(file.stream, {
      headers: {
        "Content-Type": image.mimeType,
        "X-Content-Type-Options": "nosniff",
        "Cache-Control": "private, max-age=86400",
        ...(file.length ? { "Content-Length": String(file.length) } : {}),
      },
    });
  } catch {
    return notFound();
  }
}
