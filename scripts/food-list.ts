import { readFileSync } from "node:fs";
import { z } from "zod";
import { colours } from "../src/lib/rainbow";

const source =
  "Client food list (Foods-2.xlsx, received 2026-12-05), cleaned as described in docs/food-list.md. No nutritional data supplied; the list names no original reference.";
const header = "id,filipino_name,english_name,color,category";
const name = z.string().trim().min(1).max(150);
const item = z.tuple([
  z.string().regex(/^[a-z0-9-]{1,36}$/),
  name,
  name,
  z.enum(colours),
  z.enum(["fruit", "vegetable", "grain", "nut"]),
]);

/** The foods in scripts/foods.csv, checked and ready to store. */
export function cleanFoods() {
  const [first, ...lines] = readFileSync(
    new URL("./foods.csv", import.meta.url),
    "utf8",
  )
    .replace(/^﻿/, "")
    .trim()
    .split(/\r?\n/);
  if (first !== header) throw new Error("Unexpected columns in foods.csv.");
  return lines.map((line) => {
    const [id, filipinoName, englishName, colour, category] = item.parse(
      line.normalize("NFC").split(","),
    );
    return {
      id,
      filipinoName,
      englishName,
      colour,
      category,
      source,
      nutritionMissing: true,
      energyKcal: null,
      proteinG: null,
      fibreG: null,
    };
  });
}
