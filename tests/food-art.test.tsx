import { describe, it, expect } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { drawings, FoodArt, ownCase } from "../src/components/food-art";
import { cleanFoods } from "../scripts/food-list";

describe("food drawings", () => {
  const list = cleanFoods();
  it("has its own picture for every food on the list", () => {
    const missing = list.filter(
      (f) => !(f.id in drawings) && !ownCase.includes(f.id),
    );
    expect(missing.map((f) => f.id)).toEqual([]);
  });
  it("draws no two foods the same", () => {
    const seen = new Map<string, string[]>();
    for (const food of list) {
      const markup = renderToStaticMarkup(
        <FoodArt id={food.id} category={food.category} />,
      );
      seen.set(markup, [...(seen.get(markup) ?? []), food.id]);
    }
    expect([...seen.values()].filter((ids) => ids.length > 1)).toEqual([]);
  });
});
