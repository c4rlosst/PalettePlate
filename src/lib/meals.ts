export const mealTypes = [
  "breakfast",
  "lunch",
  "dinner",
  "snack",
  "other",
] as const;
export type MealType = (typeof mealTypes)[number];
export const mealTitles: Record<MealType, string> = {
  breakfast: "Breakfast",
  lunch: "Lunch",
  dinner: "Dinner",
  snack: "Snacks",
  other: "Others",
};
/** A usual time of day for each meal, used when adding one to another date. */
export const usualTimes: Record<MealType, string> = {
  breakfast: "08:00",
  lunch: "12:00",
  snack: "15:00",
  dinner: "19:00",
  other: "12:00",
};
export function asMealType(value: unknown) {
  return mealTypes.find((type) => type === value);
}
/** The meal someone is most likely logging at this hour of the day (0-23). */
export function mealForHour(hour: number): MealType {
  if (hour < 11) return "breakfast";
  if (hour < 15) return "lunch";
  if (hour < 17) return "snack";
  return "dinner";
}
