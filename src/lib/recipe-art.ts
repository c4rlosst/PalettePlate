import type { Colour } from "@/lib/rainbow";

export type ArtFood = { id: string; category: string; colour: Colour };

// In nearly every savory dish, so they say the least about which one it is.
const aromatics = /^(bawang|sibuyas|luya)/;

/** Up to three of a recipe's linked foods, for the plate drawn when it has no photo. */
export function plateFoods(
  lines: {
    foodId: string | null;
    category: string | null;
    colour: Colour | null;
  }[],
): ArtFood[] {
  const found = new Map<string, ArtFood>();
  for (const line of lines)
    if (line.foodId && line.category && line.colour)
      found.set(line.foodId, {
        id: line.foodId,
        category: line.category,
        colour: line.colour,
      });
  const rank = (f: ArtFood) =>
    (aromatics.test(f.id) ? 2 : 0) +
    (f.category === "fruit" || f.category === "vegetable" ? 0 : 1);
  return [...found.values()].sort((a, b) => rank(a) - rank(b)).slice(0, 3);
}
