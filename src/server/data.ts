import "server-only";
import {
  and,
  asc,
  eq,
  gte,
  lt,
  like,
  or,
  inArray,
  desc,
  isNull,
} from "drizzle-orm";
import { z } from "zod";
import { getDb } from "@/db";
import {
  foods,
  preferences,
  entries,
  entryFoods,
  entryRecipes,
  recipes,
  recipeIngredients,
  user,
  images,
} from "@/db/schema";
import { plateFoods } from "@/lib/recipe-art";
import { deleteImage } from "./storage";
import { colours, dayBounds, manilaDay } from "@/lib/rainbow";
import { mealTypes } from "@/lib/meals";
import {
  requireVerified,
  requireOwner,
  requireAdmin,
  type Actor,
} from "./policy";
const foodQuery = z.object({
  search: z.string().trim().max(100).default(""),
  colour: z.enum(colours).optional(),
  category: z.enum(["fruit", "vegetable", "grain", "nut"]).optional(),
});
export async function browseFoods(actor: Actor | null, input: unknown) {
  requireVerified(actor);
  const query = foodQuery.parse(input);
  const db = getDb();
  return db
    .select({
      id: foods.id,
      filipinoName: foods.filipinoName,
      englishName: foods.englishName,
      colour: foods.colour,
      category: foods.category,
      preference: preferences.preference,
    })
    .from(foods)
    .leftJoin(
      preferences,
      and(eq(preferences.foodId, foods.id), eq(preferences.userId, actor.id)),
    )
    .where(
      and(
        eq(foods.archived, false),
        query.search
          ? or(
              like(
                foods.filipinoName,
                `%${query.search.replace(/[%_\\]/g, "\\$&")}%`,
              ),
              like(
                foods.englishName,
                `%${query.search.replace(/[%_\\]/g, "\\$&")}%`,
              ),
            )
          : undefined,
        query.colour ? eq(foods.colour, query.colour) : undefined,
        query.category ? eq(foods.category, query.category) : undefined,
      ),
    )
    .orderBy(foods.filipinoName)
    // Comfortably above the size of the food list, which every screen shows whole.
    .limit(500);
}
export async function setPreference(actor: Actor | null, input: unknown) {
  requireVerified(actor);
  const data = z
    .object({
      foodId: z.string().min(1).max(36),
      preference: z.enum(["liked", "disliked", "clear"]),
    })
    .parse(input);
  const db = getDb();
  const [food] = await db
    .select({ id: foods.id })
    .from(foods)
    .where(and(eq(foods.id, data.foodId), eq(foods.archived, false)))
    .limit(1);
  if (!food)
    throw new Error("That food is no longer available. Refresh the food list.");
  if (data.preference === "clear") {
    await db
      .delete(preferences)
      .where(
        and(
          eq(preferences.userId, actor.id),
          eq(preferences.foodId, data.foodId),
        ),
      );
    return;
  }
  await db
    .insert(preferences)
    .values({
      userId: actor.id,
      foodId: data.foodId,
      preference: data.preference,
    })
    .onDuplicateKeyUpdate({ set: { preference: data.preference } });
}
const entryInput = z
  .object({
    mealType: z.enum(mealTypes),
    localTime: z.string().regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/),
    foodIds: z.array(z.string().min(1).max(36)).max(50).default([]),
    recipeIds: z.array(z.string().uuid()).max(10).default([]),
  })
  .refine(
    (data) => data.foodIds.length + data.recipeIds.length > 0,
    "Choose at least one food.",
  );
export async function logMeal(actor: Actor | null, input: unknown) {
  requireVerified(actor);
  const data = entryInput.parse(input);
  const ids = [...new Set(data.foodIds)];
  const recipeIds = [...new Set(data.recipeIds)];
  const eatenAt = new Date(`${data.localTime}:00+08:00`);
  if (
    !Number.isFinite(eatenAt.getTime()) ||
    manilaDay(eatenAt) !== data.localTime.slice(0, 10) ||
    eatenAt.getTime() > Date.now() + 60000
  )
    throw new Error("Choose a valid meal time that is not in the future.");
  const db = getDb();
  const id = crypto.randomUUID();
  await db.transaction(async (tx) => {
    const selected = ids.length
      ? await tx
          .select()
          .from(foods)
          .where(and(inArray(foods.id, ids), eq(foods.archived, false)))
      : [];
    if (selected.length !== ids.length)
      throw new Error("Some foods are unavailable. Refresh and choose again.");
    // A recipe counts as the foods its ingredients are linked to.
    const linked = recipeIds.length
      ? await tx
          .select({
            recipeId: recipeIngredients.recipeId,
            id: foods.id,
            colour: foods.colour,
            category: foods.category,
          })
          .from(recipeIngredients)
          .innerJoin(foods, eq(foods.id, recipeIngredients.foodId))
          .where(inArray(recipeIngredients.recipeId, recipeIds))
      : [];
    if (recipeIds.some((r) => !linked.some((l) => l.recipeId === r)))
      throw new Error(
        "A chosen recipe is gone or has no ingredient linked to a color. Refresh and choose again.",
      );
    const eaten = new Map([...selected, ...linked].map((f) => [f.id, f]));
    await tx
      .insert(entries)
      .values({ id, userId: actor.id, mealType: data.mealType, eatenAt });
    await tx.insert(entryFoods).values(
      [...eaten.values()].map((f) => ({
        entryId: id,
        foodId: f.id,
        colour: f.colour,
        category: f.category,
      })),
    );
    if (recipeIds.length)
      await tx
        .insert(entryRecipes)
        .values(recipeIds.map((recipeId) => ({ entryId: id, recipeId })));
  });
  return id;
}
export async function dailyEntries(actor: Actor | null, input: unknown) {
  requireVerified(actor);
  const day = z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .parse(input);
  const { start, end } = dayBounds(day);
  const db = getDb();
  const rows = await db
    .select({
      id: entries.id,
      mealType: entries.mealType,
      eatenAt: entries.eatenAt,
      foodId: foods.id,
      filipinoName: foods.filipinoName,
      englishName: foods.englishName,
      colour: entryFoods.colour,
      category: entryFoods.category,
    })
    .from(entries)
    .innerJoin(entryFoods, eq(entryFoods.entryId, entries.id))
    .innerJoin(foods, eq(foods.id, entryFoods.foodId))
    .where(
      and(
        eq(entries.userId, actor.id),
        gte(entries.eatenAt, start),
        lt(entries.eatenAt, end),
      ),
    )
    .orderBy(desc(entries.eatenAt));
  if (!rows.length) return [];
  const cooked = await db
    .select({ entryId: entryRecipes.entryId, name: recipes.name })
    .from(entryRecipes)
    .innerJoin(recipes, eq(recipes.id, entryRecipes.recipeId))
    .where(inArray(entryRecipes.entryId, [...new Set(rows.map((r) => r.id))]));
  return rows.map((row) => ({
    ...row,
    recipes: cooked.filter((c) => c.entryId === row.id).map((c) => c.name),
  }));
}
export async function deleteEntry(actor: Actor | null, input: unknown) {
  requireVerified(actor);
  const id = z.string().uuid().parse(input);
  const db = getDb();
  const [entry] = await db
    .select({ userId: entries.userId })
    .from(entries)
    .where(eq(entries.id, id))
    .limit(1);
  if (!entry) throw new Error("This meal was not found. Refresh your day.");
  requireOwner(actor, entry.userId);
  await db
    .delete(entries)
    .where(and(eq(entries.id, id), eq(entries.userId, actor.id)));
}
const recipeInput = z.object({
  name: z.string().trim().min(1, "Give your recipe a name.").max(160),
  description: z.string().trim().max(2000).default(""),
  instructions: z.string().trim().max(8000).default(""),
  mealType: z.enum(["breakfast", "lunch", "dinner", "snack"]),
  // Left out: keep the photo as it is. Empty: take it away.
  imageId: z.union([z.string().uuid(), z.literal("")]).optional(),
  sections: z
    .array(
      z.object({
        title: z.string().trim().max(80).default(""),
        items: z
          .array(
            z.object({
              amount: z.string().trim().max(100).default(""),
              item: z
                .string()
                .trim()
                .min(1, "Every ingredient needs a name.")
                .max(200),
              foodId: z.string().max(36).default(""),
            }),
          )
          .min(1)
          .max(40),
      }),
    )
    .min(1, "Add at least one ingredient.")
    .max(8),
});
function recipeLines(data: z.infer<typeof recipeInput>) {
  const lines = data.sections.flatMap((s) =>
    s.items.map((i) => ({ ...i, section: s.title })),
  );
  if (lines.length > 80)
    throw new Error("A recipe can have up to 80 ingredients.");
  return lines;
}
type Tx = Parameters<Parameters<ReturnType<typeof getDb>["transaction"]>[0]>[0];
async function saveIngredients(
  tx: Tx,
  recipeId: string,
  lines: ReturnType<typeof recipeLines>,
) {
  const foodIds = [...new Set(lines.map((l) => l.foodId).filter(Boolean))];
  if (foodIds.length) {
    const found = await tx
      .select({ id: foods.id })
      .from(foods)
      .where(and(inArray(foods.id, foodIds), eq(foods.archived, false)));
    if (found.length !== foodIds.length)
      throw new Error("Some linked foods are unavailable. Refresh and retry.");
  }
  await tx.insert(recipeIngredients).values(
    lines.map((l, position) => ({
      id: crypto.randomUUID(),
      recipeId,
      foodId: l.foodId || null,
      section: l.section,
      position,
      item: l.item,
      amount: l.amount,
    })),
  );
}
// Gives a recipe the photo an admin chose, and returns the files it replaced.
async function setRecipePhoto(
  tx: Tx,
  recipeId: string,
  adminId: string,
  imageId: string | undefined,
) {
  if (imageId === undefined) return [];
  const current = await tx
    .select({ id: images.id, path: images.path })
    .from(images)
    .where(eq(images.recipeId, recipeId));
  if (imageId && !current.some((i) => i.id === imageId)) {
    const [upload] = await tx
      .select({ id: images.id })
      .from(images)
      .where(
        and(
          eq(images.id, imageId),
          eq(images.ownerId, adminId),
          isNull(images.postId),
          isNull(images.recipeId),
          like(images.path, "recipes/%"),
        ),
      )
      .limit(1);
    if (!upload) throw new Error("That photo is not available. Upload it again.");
    await tx.update(images).set({ recipeId }).where(eq(images.id, imageId));
  }
  const old = current.filter((i) => i.id !== imageId);
  if (old.length)
    await tx.delete(images).where(
      inArray(
        images.id,
        old.map((i) => i.id),
      ),
    );
  return old.map((i) => i.path);
}
// A file left behind in storage is harmless; the record of it is already gone.
async function discardFiles(paths: string[]) {
  await Promise.all(paths.map((path) => deleteImage(path).catch(() => {})));
}
export async function createRecipe(actor: Actor | null, input: unknown) {
  requireAdmin(actor);
  const data = recipeInput.parse(input);
  const lines = recipeLines(data);
  const id = crypto.randomUUID();
  const authorId = actor.id;
  await getDb().transaction(async (tx) => {
    await tx.insert(recipes).values({
      id,
      userId: authorId,
      name: data.name,
      description: data.description,
      instructions: data.instructions || null,
      mealType: data.mealType,
    });
    await saveIngredients(tx, id, lines);
    await setRecipePhoto(tx, id, authorId, data.imageId);
  });
  return id;
}
export async function updateRecipe(
  actor: Actor | null,
  id: unknown,
  input: unknown,
) {
  requireAdmin(actor);
  const recipeId = z.string().uuid().parse(id);
  const data = recipeInput.parse(input);
  const lines = recipeLines(data);
  const adminId = actor.id;
  const replaced = await getDb().transaction(async (tx) => {
    const [existing] = await tx
      .select({ id: recipes.id })
      .from(recipes)
      .where(eq(recipes.id, recipeId))
      .limit(1);
    if (!existing) throw new Error("This recipe was not found.");
    await tx
      .update(recipes)
      .set({
        name: data.name,
        description: data.description,
        instructions: data.instructions || null,
        mealType: data.mealType,
      })
      .where(eq(recipes.id, recipeId));
    await tx
      .delete(recipeIngredients)
      .where(eq(recipeIngredients.recipeId, recipeId));
    await saveIngredients(tx, recipeId, lines);
    return setRecipePhoto(tx, recipeId, adminId, data.imageId);
  });
  await discardFiles(replaced);
  return recipeId;
}
export async function listRecipes(actor: Actor | null) {
  requireVerified(actor);
  const db = getDb();
  const mine = await db
    .select({
      id: recipes.id,
      name: recipes.name,
      description: recipes.description,
      mealType: recipes.mealType,
      createdAt: recipes.createdAt,
    })
    .from(recipes)
    .orderBy(desc(recipes.createdAt))
    .limit(100);
  if (!mine.length) return [];
  const lines = await db
    .select({
      recipeId: recipeIngredients.recipeId,
      foodId: recipeIngredients.foodId,
      colour: foods.colour,
      category: foods.category,
    })
    .from(recipeIngredients)
    .leftJoin(foods, eq(foods.id, recipeIngredients.foodId))
    .where(
      inArray(
        recipeIngredients.recipeId,
        mine.map((r) => r.id),
      ),
    )
    .orderBy(asc(recipeIngredients.position));
  const photos = await db
    .select({ id: images.id, recipeId: images.recipeId })
    .from(images)
    .where(
      inArray(
        images.recipeId,
        mine.map((r) => r.id),
      ),
    );
  return mine.map((r) => {
    const own = lines.filter((l) => l.recipeId === r.id);
    return {
      ...r,
      imageId: photos.find((p) => p.recipeId === r.id)?.id ?? null,
      art: plateFoods(own),
      ingredientCount: own.length,
      colours: [
        ...new Set(
          own
            .filter(
              (l) =>
                l.colour && (l.category === "fruit" || l.category === "vegetable"),
            )
            .map((l) => l.colour!),
        ),
      ],
    };
  });
}
export async function getRecipe(actor: Actor | null, input: unknown) {
  requireVerified(actor);
  const id = z.string().uuid().parse(input);
  const db = getDb();
  const [recipe] = await db
    .select()
    .from(recipes)
    .where(eq(recipes.id, id))
    .limit(1);
  if (!recipe) throw new Error("This recipe was not found.");
  const ingredients = await db
    .select({
      id: recipeIngredients.id,
      foodId: recipeIngredients.foodId,
      section: recipeIngredients.section,
      position: recipeIngredients.position,
      item: recipeIngredients.item,
      amount: recipeIngredients.amount,
      colour: foods.colour,
      category: foods.category,
    })
    .from(recipeIngredients)
    .leftJoin(foods, eq(foods.id, recipeIngredients.foodId))
    .where(eq(recipeIngredients.recipeId, id))
    .orderBy(asc(recipeIngredients.position));
  const [photo] = await db
    .select({ id: images.id })
    .from(images)
    .where(eq(images.recipeId, id))
    .limit(1);
  return { recipe, ingredients, imageId: photo?.id ?? null };
}
export async function deleteRecipe(actor: Actor | null, input: unknown) {
  requireAdmin(actor);
  const id = z.string().uuid().parse(input);
  const db = getDb();
  const [recipe] = await db
    .select({ id: recipes.id })
    .from(recipes)
    .where(eq(recipes.id, id))
    .limit(1);
  if (!recipe) throw new Error("This recipe was not found.");
  const [used] = await db
    .select({ recipeId: entryRecipes.recipeId })
    .from(entryRecipes)
    .where(eq(entryRecipes.recipeId, id))
    .limit(1);
  if (used)
    throw new Error(
      "This recipe is part of a logged meal, so it cannot be deleted yet.",
    );
  const photos = await db.transaction(async (tx) => {
    const paths = await setRecipePhoto(tx, id, actor.id, "");
    await tx.delete(recipes).where(eq(recipes.id, id));
    return paths;
  });
  await discardFiles(photos);
}
export async function getProfile(actor: Actor | null) {
  requireVerified(actor);
  const [profile] = await getDb()
    .select({
      name: user.name,
      image: user.image,
      email: user.email,
      region: user.region,
      gender: user.gender,
      contactNumber: user.contactNumber,
    })
    .from(user)
    .where(eq(user.id, actor.id));
  return profile;
}
export async function saveProfile(actor: Actor | null, input: unknown) {
  requireVerified(actor);
  const data = z
    .object({
      name: z.string().trim().min(1).max(120),
      region: z.string().trim().max(100),
      gender: z.string().trim().max(50),
      contactNumber: z
        .string()
        .trim()
        .max(30)
        .refine(
          (v) => !v || /^[+\d ()-]{7,30}$/.test(v),
          "Enter a valid contact number or leave it blank.",
        ),
    })
    .parse(input);
  await getDb()
    .update(user)
    .set({ ...data, updatedAt: new Date() })
    .where(eq(user.id, actor.id));
}
