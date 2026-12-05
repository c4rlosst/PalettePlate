import "dotenv/config";
import { asc, eq } from "drizzle-orm";
import { getDb } from "../src/db";
import { recipes, user } from "../src/db/schema";
import { createRecipe } from "../src/server/data";
import { starterRecipes, toRecipeInput } from "./recipe-list";

// Adds the starter recipes that are not in the cookbook yet, matched by name.
// Existing recipes are never changed, so admin edits survive a second run.
async function main() {
  const db = getDb();
  const [admin] = await db
    .select({ id: user.id, role: user.role })
    .from(user)
    .where(eq(user.role, "admin"))
    .orderBy(asc(user.createdAt))
    .limit(1);
  if (!admin) {
    console.error(
      "No admin account yet. Run npm run user:role -- you@example.com first.",
    );
    process.exit(1);
  }
  const existing = new Set(
    (await db.select({ name: recipes.name }).from(recipes)).map((r) =>
      r.name.toLowerCase(),
    ),
  );
  const missing = starterRecipes.filter(
    (r) => !existing.has(r.name.toLowerCase()),
  );
  for (const recipe of missing)
    await createRecipe(
      { ...admin, emailVerified: true },
      toRecipeInput(recipe),
    );
  console.log(
    `Starter recipes: ${missing.length} added, ${starterRecipes.length - missing.length} already there.`,
  );
}
main()
  .then(() => process.exit(0))
  .catch(() => {
    console.error(
      "Recipe seed failed. Check the database setup and run db:seed first.",
    );
    process.exit(1);
  });
