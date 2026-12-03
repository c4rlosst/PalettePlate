export const colours = [
  "red",
  "orange",
  "yellow",
  "green",
  "blue-purple",
  "white-brown",
] as const;
export type Colour = (typeof colours)[number];
export const colourLabels: Record<Colour, string> = {
  red: "Red",
  orange: "Orange",
  yellow: "Yellow",
  green: "Green",
  "blue-purple": "Blue / purple",
  "white-brown": "Brown / white / black",
};
/** One-word names, for places such as "Red fruit". */
export const colourShort: Record<Colour, string> = {
  red: "Red",
  orange: "Orange",
  yellow: "Yellow",
  green: "Green",
  "blue-purple": "Purple",
  "white-brown": "Brown",
};
export function rainbowDay(foods: { colour: Colour; category: string }[]) {
  const eaten = [
    ...new Set(
      foods
        .filter((f) => f.category === "fruit" || f.category === "vegetable")
        .map((f) => f.colour),
    ),
  ];
  return {
    eaten,
    missing: colours.filter((c) => !eaten.includes(c)),
    count: eaten.length,
    complete: eaten.length >= 4,
  };
}
export function manilaDay(date = new Date()) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Manila",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}
export function shiftDay(day: string, days: number) {
  const at = Date.parse(`${day}T00:00:00Z`) + days * 86400000;
  return new Date(at).toISOString().slice(0, 10);
}
/** The day asked for in the address bar, or today if it is missing, invalid or in the future. */
export function pickDay(value: unknown, today = manilaDay()) {
  if (typeof value !== "string" || !/^20\d{2}-\d{2}-\d{2}$/.test(value))
    return today;
  if (Number.isNaN(Date.parse(`${value}T00:00:00Z`))) return today;
  return shiftDay(value, 0) === value && value <= today ? value : today;
}
export function dayBounds(day: string) {
  const start = new Date(`${day}T00:00:00+08:00`);
  return { start, end: new Date(start.getTime() + 86400000) };
}
