import { describe, it, expect } from "vitest";
import { cleanFoods } from "../scripts/food-list";
import { starterRecipes, toRecipeInput } from "../scripts/recipe-list";

describe("starter recipes", () => {
  const foods = new Map(cleanFoods().map((f) => [f.id, f]));
  const linked = starterRecipes.map((r) => ({
    name: r.name,
    ids: toRecipeInput(r).sections.flatMap((s) =>
      s.items.map((i) => i.foodId).filter(Boolean),
    ),
  }));
  it("has between 30 and 40 differently named recipes", () => {
    expect(starterRecipes.length).toBeGreaterThanOrEqual(30);
    expect(starterRecipes.length).toBeLessThanOrEqual(40);
    expect(new Set(starterRecipes.map((r) => r.name.toLowerCase())).size).toBe(
      starterRecipes.length,
    );
  });
  it("only links foods that are on the food list", () => {
    const unknown = linked.flatMap((r) => r.ids.filter((id) => !foods.has(id)));
    expect(unknown).toEqual([]);
  });
  it("gives every recipe a fruit or vegetable, so it brings a color", () => {
    const colorless = linked.filter(
      (r) =>
        !r.ids.some((id) =>
          ["fruit", "vegetable"].includes(foods.get(id)?.category ?? ""),
        ),
    );
    expect(colorless.map((r) => r.name)).toEqual([]);
  });
});
