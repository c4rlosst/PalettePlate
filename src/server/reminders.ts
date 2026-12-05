import "server-only";
import { and, asc, count, eq, gte, inArray, lt } from "drizzle-orm";
import { z } from "zod";
import { getDb } from "@/db";
import {
  entries,
  foods,
  recipes,
  reminderFoods,
  reminderRecipes,
  reminders,
} from "@/db/schema";
import { dayBounds, manilaDay, shiftDay } from "@/lib/rainbow";
import { mealTypes } from "@/lib/meals";
import { alerts, repeats } from "@/lib/reminders";
import { requireOwner, requireVerified, type Actor } from "./policy";

const reminderInput = z
  .object({
    title: z.string().trim().max(160).default(""),
    mealType: z.enum(mealTypes),
    date: z.string().regex(/^20\d{2}-\d{2}-\d{2}$/, "Choose a date."),
    time: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Choose a time."),
    repeat: z.enum(repeats),
    alert: z.enum(alerts),
    recipeIds: z
      .array(z.string().uuid())
      .max(10, "Choose up to 10 recipes.")
      .default([]),
    foodIds: z
      .array(z.string().min(1).max(36))
      .max(20, "Choose up to 20 foods.")
      .default([]),
  })
  .refine((r) => r.title || r.recipeIds.length || r.foodIds.length, {
    message: "Choose something to eat, or give your reminder a name.",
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
  const recipeIds = [...new Set(data.recipeIds)];
  const foodIds = [...new Set(data.foodIds)];
  const id = crypto.randomUUID();
  await db.transaction(async (tx) => {
    if (recipeIds.length) {
      const found = await tx
        .select({ id: recipes.id })
        .from(recipes)
        .where(inArray(recipes.id, recipeIds));
      if (found.length !== recipeIds.length)
        throw new Error("A chosen recipe is gone. Refresh and choose again.");
    }
    if (foodIds.length) {
      const found = await tx
        .select({ id: foods.id })
        .from(foods)
        .where(and(inArray(foods.id, foodIds), eq(foods.archived, false)));
      if (found.length !== foodIds.length)
        throw new Error(
          "Some foods are unavailable. Refresh and choose again.",
        );
    }
    await tx.insert(reminders).values({
      id,
      userId: actor.id,
      title: data.title,
      mealType: data.mealType,
      startsAt,
      repeat: data.repeat,
      alertMinutes: data.alert === "none" ? null : Number(data.alert),
    });
    if (recipeIds.length)
      await tx
        .insert(reminderRecipes)
        .values(recipeIds.map((recipeId) => ({ reminderId: id, recipeId })));
    if (foodIds.length)
      await tx
        .insert(reminderFoods)
        .values(foodIds.map((foodId) => ({ reminderId: id, foodId })));
  });
  return id;
}

/** Adds to each reminder the recipes and foods chosen for it. */
async function withMenu<T extends { id: string }>(rows: T[]) {
  if (!rows.length) return [];
  const db = getDb();
  const ids = rows.map((r) => r.id);
  const [dishes, items] = await Promise.all([
    db
      .select({
        reminderId: reminderRecipes.reminderId,
        id: recipes.id,
        name: recipes.name,
      })
      .from(reminderRecipes)
      .innerJoin(recipes, eq(recipes.id, reminderRecipes.recipeId))
      .where(inArray(reminderRecipes.reminderId, ids))
      .orderBy(asc(recipes.name)),
    db
      .select({
        reminderId: reminderFoods.reminderId,
        id: foods.id,
        name: foods.filipinoName,
        colour: foods.colour,
        category: foods.category,
      })
      .from(reminderFoods)
      .innerJoin(foods, eq(foods.id, reminderFoods.foodId))
      .where(inArray(reminderFoods.reminderId, ids))
      .orderBy(asc(foods.filipinoName)),
  ]);
  return rows.map((row) => ({
    ...row,
    recipes: dishes.filter((d) => d.reminderId === row.id),
    foods: items.filter((i) => i.reminderId === row.id),
  }));
}

export async function listReminders(actor: Actor | null) {
  requireVerified(actor);
  const rows = await getDb()
    .select(columns)
    .from(reminders)
    .where(eq(reminders.userId, actor.id))
    .orderBy(asc(reminders.startsAt))
    .limit(100);
  return withMenu(rows);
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
  const [full] = await withMenu([reminder]);
  return full;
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
