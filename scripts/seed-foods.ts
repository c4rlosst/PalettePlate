import "dotenv/config";
import mysql from "mysql2/promise";
import { drizzle } from "drizzle-orm/mysql2";
import { notInArray } from "drizzle-orm";
import { foods } from "../src/db/schema";
import { cleanFoods } from "./food-list";

async function main() {
  if (!process.env.DATABASE_URL) throw new Error("Set DATABASE_URL first.");
  const list = cleanFoods();
  const connection = await mysql.createConnection({
    uri: process.env.DATABASE_URL,
    ssl:
      process.env.DATABASE_TLS === "true"
        ? {
            rejectUnauthorized: true,
            ...(process.env.DATABASE_CA
              ? { ca: process.env.DATABASE_CA.replace(/\\n/g, "\n") }
              : {}),
          }
        : undefined,
  });
  try {
    const db = drizzle(connection);
    await db.transaction(async (tx) => {
      for (const row of list)
        await tx
          .insert(foods)
          .values(row)
          .onDuplicateKeyUpdate({
            set: {
              filipinoName: row.filipinoName,
              englishName: row.englishName,
              colour: row.colour,
              category: row.category,
              source: row.source,
              archived: false,
            },
          });
      // Foods no longer on the list are hidden rather than deleted, because
      // past meals and recipes may still point at them.
      await tx
        .update(foods)
        .set({ archived: true })
        .where(
          notInArray(
            foods.id,
            list.map((f) => f.id),
          ),
        );
    });
    console.log(
      `Food list applied: ${list.length} foods. Nutritional values are unknown and left empty.`,
    );
  } finally {
    await connection.end();
  }
}
main().catch(() => {
  console.error(
    "Food seed failed. Check database setup and run migrations first.",
  );
  process.exitCode = 1;
});
