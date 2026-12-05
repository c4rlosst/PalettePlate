import { readdirSync } from "node:fs";
import { describe, it, expect } from "vitest";
import { starterRecipes } from "../scripts/recipe-list";
import { stockPhoto, stockPhotos } from "../src/lib/stock-photos";

describe("stock recipe photos", () => {
  it("each belongs to a starter recipe", () => {
    const names = new Set(starterRecipes.map((r) => r.name));
    expect(stockPhotos.filter((p) => !names.has(p.recipe))).toEqual([]);
  });
  it("match the files that ship with the site, one for one", () => {
    expect(stockPhotos.map((p) => p.file).sort()).toEqual(
      readdirSync("public/recipe-photos").sort(),
    );
  });
  it("all carry an author and a Commons source", () => {
    for (const photo of stockPhotos) {
      expect(photo.author).not.toBe("");
      expect(photo.source).toMatch(
        /^https:\/\/commons\.wikimedia\.org\/wiki\/File:/,
      );
    }
  });
  it("is found by recipe name, whatever the casing", () => {
    expect(stockPhoto(" kare-kare ")?.file).toBe("kare-kare.jpg");
    expect(stockPhoto("Ginisang Upo")).toBeUndefined();
  });
});
