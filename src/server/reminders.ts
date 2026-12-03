import "server-only";
import { and, asc, count, eq, gte, lt } from "drizzle-orm";
import { z } from "zod";
import { getDb } from "@/db";
import { entries, reminders } from "@/db/schema";
import { dayBounds, manilaDay, shiftDay } from "@/lib/rainbow";
import { mealTypes } from "@/lib/meals";
import { alerts, repeats } from "@/lib/reminders";
import { requireOwner, requireVerified, type Actor } from "./policy";

const reminderInput = z.object({
  title: z.string().trim().min(1, "Give your reminder a name.").max(160),
  mealType: z.enum(mealTypes),
  date: z.string().regex(/^20\d{2}-\d{2}-\d{2}$/, "Choose a date."),
  time: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Choose a time."),
  repeat: z.enum(repeats),
  alert: z.enum(alerts),
});
const columns = {
  id: reminders.id,
  title: reminders.title,
  mealType: reminders.mealType,
  startsAt: reminders.startsAt,
  repeat: reminders.repeat,
  alertMinutes: reminders.alertMinutes,
};

export async function createReminder(actor: Actor | null, input: unknown) {
  requireVerified(actor);
  const data = reminderInput.parse(input);
  const startsAt = new Date(`${data.date}T${data.time}:00+08:00`);
  if (!Number.isFinite(startsAt.getTime()) || manilaDay(startsAt) !== data.date)
    throw new Error("Choose a real date.");
  if (data.repeat === "none" && startsAt.getTime() < Date.now() - 60000)
    throw new Error("Choose a time that has not passed yet.");
  const db = getDb();
  const [{ total }] = await db
    .select({ total: count() })
    .from(reminders)
    .where(eq(reminders.userId, actor.id));
  if (Number(total) >= 100)
    throw new Error("You have 100 reminders. Delete some before adding more.");
  const id = crypto.randomUUID();
  await db.insert(reminders).values({
    id,
    userId: actor.id,
    title: data.title,
    mealType: data.mealType,
    startsAt,
    repeat: data.repeat,
    alertMinutes: data.alert === "none" ? null : Number(data.alert),
  });
  return id;
}

export async function listReminders(actor: Actor | null) {
  requireVerified(actor);
  return getDb()
    .select(columns)
    .from(reminders)
    .where(eq(reminders.userId, actor.id))
    .orderBy(asc(reminders.startsAt))
    .limit(100);
}

export async function getReminder(actor: Actor | null, input: unknown) {
  requireVerified(actor);
  const id = z.string().uuid().parse(input);
  const [reminder] = await getDb()
    .select(columns)
    .from(reminders)
    .where(and(eq(reminders.id, id), eq(reminders.userId, actor.id)))
    .limit(1);
  if (!reminder) throw new Error("This reminder was not found.");
  return reminder;
}

export async function deleteReminder(actor: Actor | null, input: unknown) {
  requireVerified(actor);
  const id = z.string().uuid().parse(input);
  const db = getDb();
  const [reminder] = await db
    .select({ userId: reminders.userId })
    .from(reminders)
    .where(eq(reminders.id, id))
    .limit(1);
  if (!reminder) throw new Error("This reminder was not found.");
  requireOwner(actor, reminder.userId);
  await db
    .delete(reminders)
    .where(and(eq(reminders.id, id), eq(reminders.userId, actor.id)));
}

/** The days between `from` and `to` (inclusive) on which this person logged a meal. */
export async function loggedDays(
  actor: Actor | null,
  from: string,
  to: string,
) {
  requireVerified(actor);
  const rows = await getDb()
    .select({ eatenAt: entries.eatenAt })
    .from(entries)
    .where(
      and(
        eq(entries.userId, actor.id),
        gte(entries.eatenAt, dayBounds(from).start),
        lt(entries.eatenAt, dayBounds(shiftDay(to, 1)).start),
      ),
    );
  return [...new Set(rows.map((r) => manilaDay(r.eatenAt)))];
}
