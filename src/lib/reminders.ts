import { manilaDay, shiftDay } from "./rainbow";
import { mealTitles, type MealType } from "./meals";

export const repeats = ["none", "daily", "weekly", "monthly"] as const;
export type Repeat = (typeof repeats)[number];
export const repeatLabels: Record<Repeat, string> = {
  none: "Never",
  daily: "Every day",
  weekly: "Every week",
  monthly: "Every month",
};
export const alerts = ["none", "0", "10", "60", "1440"] as const;
export const alertLabels: Record<(typeof alerts)[number], string> = {
  none: "No alert",
  "0": "At the time",
  "10": "10 minutes before",
  "60": "1 hour before",
  "1440": "1 day before",
};
export type Reminder = {
  id: string;
  title: string;
  mealType: MealType;
  startsAt: Date;
  repeat: Repeat;
  alertMinutes: number | null;
  /** What was chosen to eat. */
  recipes?: { name: string }[];
  foods?: { name: string }[];
};

type Named = Pick<Reminder, "title" | "mealType" | "recipes" | "foods">;
const menu = (reminder: Named) =>
  [...(reminder.recipes ?? []), ...(reminder.foods ?? [])].map((x) => x.name);

/** What to call a reminder: its own name, or else what is to be eaten. */
export const reminderName = (reminder: Named) =>
  reminder.title ||
  menu(reminder).join(", ") ||
  `${mealTitles[reminder.mealType]} reminder`;

/** Does a reminder that first happens on `start` also happen on `day`? */
export function occursOn(start: string, repeat: Repeat, day: string) {
  if (day < start) return false;
  if (repeat === "none") return day === start;
  if (repeat === "daily") return true;
  if (repeat === "monthly") return day.slice(8) === start.slice(8);
  const apart = (Date.parse(day) - Date.parse(start)) / 86400000;
  return apart % 7 === 0;
}

/** The next day (today or later) the reminder happens, or null if it is over. */
export function nextDay(start: string, repeat: Repeat, today: string) {
  if (start >= today) return start;
  if (repeat === "none") return null;
  for (let i = 0; i <= 62; i++) {
    const day = shiftDay(today, i);
    if (occursOn(start, repeat, day)) return day;
  }
  return null;
}

const text = (value: string) =>
  value
    .replace(/\\/g, "\\\\")
    .replace(/[;,]/g, "\\$&")
    .replace(/\r?\n/g, "\\n");
// Calendar files limit lines to 75 bytes; longer ones continue after a space.
function fold(line: string) {
  const encoder = new TextEncoder();
  const parts: string[] = [""];
  for (const char of line) {
    const last = parts.length - 1;
    if (encoder.encode(parts[last] + char).length > 73) parts.push(char);
    else parts[last] += char;
  }
  return parts.join("\r\n ");
}
const stamp = (date: Date) =>
  date.toISOString().replace(/[-:]/g, "").slice(0, 15);

/** A calendar file, so the phone's own calendar can alert and repeat the reminder. */
export function toCalendarFile(reminder: Reminder, now = new Date()) {
  // Manila is UTC+8 all year, so local wall time is just a fixed shift.
  const local = stamp(new Date(reminder.startsAt.getTime() + 8 * 3600000));
  const eat = menu(reminder);
  // On a phone's calendar the meal matters as much as the dish.
  const summary =
    reminder.title ||
    (eat.length
      ? `${mealTitles[reminder.mealType]}: ${eat.join(", ")}`
      : reminderName(reminder));
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//PalettePlate//Reminders//EN",
    "BEGIN:VTIMEZONE",
    "TZID:Asia/Manila",
    "BEGIN:STANDARD",
    "DTSTART:19700101T000000",
    "TZOFFSETFROM:+0800",
    "TZOFFSETTO:+0800",
    "TZNAME:PHT",
    "END:STANDARD",
    "END:VTIMEZONE",
    "BEGIN:VEVENT",
    `UID:${reminder.id}@paletteplate`,
    `DTSTAMP:${stamp(now)}Z`,
    `DTSTART;TZID=Asia/Manila:${local}`,
    "DURATION:PT30M",
    `SUMMARY:${text(summary)}`,
    `DESCRIPTION:${text(
      [eat.length ? `To eat: ${eat.join(", ")}` : "", "Reminder from PalettePlate"]
        .filter(Boolean)
        .join("\n"),
    )}`,
    ...(reminder.repeat === "none"
      ? []
      : [`RRULE:FREQ=${reminder.repeat.toUpperCase()}`]),
    ...(reminder.alertMinutes === null
      ? []
      : [
          "BEGIN:VALARM",
          "ACTION:DISPLAY",
          `DESCRIPTION:${text(summary)}`,
          `TRIGGER:-PT${reminder.alertMinutes}M`,
          "END:VALARM",
        ]),
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  return lines.map(fold).join("\r\n") + "\r\n";
}

export const reminderDay = (reminder: { startsAt: Date }) =>
  manilaDay(reminder.startsAt);

/** Reminders still to happen (today counts), soonest first. */
export function upcomingReminders<T extends { startsAt: Date; repeat: Repeat }>(
  list: T[],
  today: string,
) {
  const timeOfDay = (r: T) => (r.startsAt.getTime() + 8 * 3600000) % 86400000;
  return list
    .flatMap((r) => {
      const next = nextDay(reminderDay(r), r.repeat, today);
      return next ? [{ ...r, next }] : [];
    })
    .sort(
      (a, b) => a.next.localeCompare(b.next) || timeOfDay(a) - timeOfDay(b),
    );
}
