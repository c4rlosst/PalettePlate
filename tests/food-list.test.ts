import { describe, it, expect } from "vitest";
import { cleanFoods } from "../scripts/food-list";

describe("food list", () => {
  const list = cleanFoods();
  it("loads every food with its own id", () => {
    expect(list).toHaveLength(241);
    expect(new Set(list.map((f) => f.id)).size).toBe(list.length);
  });
  it("keeps the ids that earlier meals and likes point at", () => {
    const ids = new Set(list.map((f) => f.id));
    for (const id of [
      "ampalaya",
      "talong",
      "pechay",
      "sitaw",
      "kalabasa",
      "kamatis",
      "karot",
      "sayote",
      "patatas",
      "bawang",
      "papaya",
      "mangga",
      "saging",
      "pakwan",
      "abokado",
      "kanin",
    ])
      expect(ids).toContain(id);
  });
});
