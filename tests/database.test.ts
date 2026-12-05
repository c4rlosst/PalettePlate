import "dotenv/config";
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { eq, inArray } from "drizzle-orm";
import { getDb } from "../src/db";
import { user, preferences, foods, entries, images } from "../src/db/schema";
import {
  logMeal,
  dailyEntries,
  deleteEntry,
  setPreference,
  saveProfile,
  getProfile,
  createRecipe,
  updateRecipe,
  getRecipe,
  deleteRecipe,
} from "../src/server/data";
import {
  createReminder,
  listReminders,
  deleteReminder,
} from "../src/server/reminders";
import { manilaDay } from "../src/lib/rainbow";
const enabled = process.env.RUN_DB_TESTS === "1";
const alice = { id: crypto.randomUUID(), role: "user", emailVerified: true };
const bob = { id: crypto.randomUUID(), role: "user", emailVerified: true };
describe.skipIf(!enabled)("real MySQL account isolation", () => {
  let mealId = "";
  beforeAll(async () => {
    await getDb()
      .insert(user)
      .values(
        [alice, bob].map((actor) => ({
          id: actor.id,
          name: "Isolation test",
          email: `${actor.id}@paletteplate.test`,
          emailVerified: true,
        })),
      );
  });
  afterAll(async () => {
    await getDb()
      .delete(user)
      .where(inArray(user.id, [alice.id, bob.id]));
  });
  it("returns a logged meal only to its owner", async () => {
    const localTime = new Intl.DateTimeFormat("sv-SE", {
      timeZone: "Asia/Manila",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    })
      .format(new Date())
      .replace(" ", "T");
    mealId = await logMeal(bob, {
      mealType: "lunch",
      localTime,
      foodIds: ["kalabasa", "kamatis"],
    });
    expect(await dailyEntries(alice, manilaDay())).toHaveLength(0);
    expect((await dailyEntries(bob, manilaDay())).map((e) => e.id)).toContain(
      mealId,
    );
  });
  it("rejects deleting another account’s meal and preserves it", async () => {
    await expect(deleteEntry(alice, mealId)).rejects.toThrow("access");
    expect(
      await getDb().select().from(entries).where(eq(entries.id, mealId)),
    ).toHaveLength(1);
    await deleteEntry(bob, mealId);
    expect(
      await getDb().select().from(entries).where(eq(entries.id, mealId)),
    ).toHaveLength(0);
  });
  it("keeps preference writes on the authenticated account", async () => {
    await setPreference(alice, {
      userId: bob.id,
      foodId: "kalabasa",
      preference: "liked",
    });
    const results = await getDb()
      .select()
      .from(preferences)
      .where(inArray(preferences.userId, [alice.id, bob.id]));
    expect(results).toHaveLength(1);
    expect(results[0].userId).toBe(alice.id);
  });
  it("does not change another profile or elevate roles", async () => {
    await saveProfile(alice, {
      id: bob.id,
      name: "Updated test",
      region: "Davao Region",
      gender: "",
      contactNumber: "",
      role: "admin",
    });
    expect((await getProfile(bob))?.name).toBe("Isolation test");
    const [stored] = await getDb()
      .select()
      .from(user)
      .where(eq(user.id, alice.id));
    expect(stored.role).toBe("user");
    expect(stored.name).toBe("Updated test");
  });
  it("logs a recipe as the foods its ingredients are linked to", async () => {
    const cook = { ...bob, role: "admin" };
    const line = (item: string, foodId: string) => ({ item, foodId });
    const recipeId = await createRecipe(cook, {
      name: "Isolation soup",
      mealType: "dinner",
      sections: [{ items: [line("squash", "kalabasa"), line("salt", "")] }],
    });
    const bare = await createRecipe(cook, {
      name: "Isolation broth",
      mealType: "dinner",
      sections: [{ items: [line("water", "")] }],
    });
    const now = new Date(Date.now() + 8 * 3600000).toISOString().slice(0, 16);
    const meal = { mealType: "dinner", localTime: now };
    await expect(logMeal(bob, meal)).rejects.toThrow("at least one food");
    await expect(logMeal(bob, { ...meal, recipeIds: [bare] })).rejects.toThrow(
      "linked to a color",
    );
    const id = await logMeal(bob, {
      ...meal,
      foodIds: ["kalabasa", "kamatis"],
      recipeIds: [recipeId],
    });
    const rows = (await dailyEntries(bob, manilaDay())).filter(
      (r) => r.id === id,
    );
    expect(rows.map((r) => r.foodId).sort()).toEqual(["kalabasa", "kamatis"]);
    expect(rows[0].recipes).toEqual(["Isolation soup"]);
    await deleteEntry(bob, id);
    await deleteRecipe(cook, recipeId);
    await deleteRecipe(cook, bare);
  });
  it("attaches, keeps, replaces and removes a recipe photo", async () => {
    const cook = { ...bob, role: "admin" };
    const upload = async (ownerId: string) => {
      const id = crypto.randomUUID();
      await getDb()
        .insert(images)
        .values({
          id,
          ownerId,
          path: `recipes/${ownerId}/${id}.jpg`,
          mimeType: "image/jpeg",
          size: 1,
        });
      return id;
    };
    const stored = (id: string) =>
      getDb().select().from(images).where(eq(images.id, id));
    const dish = {
      name: "Isolation photo dish",
      mealType: "dinner",
      sections: [{ items: [{ item: "water", foodId: "" }] }],
    };
    const [first, second, third, foreign] = [
      await upload(bob.id),
      await upload(bob.id),
      await upload(bob.id),
      await upload(alice.id),
    ];
    await expect(
      createRecipe(cook, { ...dish, imageId: foreign }),
    ).rejects.toThrow("not available");
    const id = await createRecipe(cook, { ...dish, imageId: first });
    const photo = async () => (await getRecipe(cook, id)).imageId;
    expect(await photo()).toBe(first);
    await updateRecipe(cook, id, dish);
    expect(await photo()).toBe(first);
    await updateRecipe(cook, id, { ...dish, imageId: second });
    expect(await photo()).toBe(second);
    expect(await stored(first)).toHaveLength(0);
    await updateRecipe(cook, id, { ...dish, imageId: "" });
    expect(await photo()).toBeNull();
    expect(await stored(second)).toHaveLength(0);
    await updateRecipe(cook, id, { ...dish, imageId: third });
    await deleteRecipe(cook, id);
    expect(await stored(third)).toHaveLength(0);
    await getDb().delete(images).where(eq(images.id, foreign));
  });
  it("keeps the recipes and foods chosen for a reminder", async () => {
    const cook = { ...bob, role: "admin" };
    const recipeId = await createRecipe(cook, {
      name: "Isolation reminder dish",
      mealType: "lunch",
      sections: [{ items: [{ item: "water", foodId: "" }] }],
    });
    const base = {
      mealType: "lunch",
      date: "2030-01-01",
      time: "12:00",
      repeat: "none",
      alert: "10",
    };
    await expect(
      createReminder(alice, { ...base, foodIds: ["not-a-food"] }),
    ).rejects.toThrow("unavailable");
    await expect(
      createReminder(alice, { ...base, recipeIds: [crypto.randomUUID()] }),
    ).rejects.toThrow("gone");
    const id = await createReminder(alice, {
      ...base,
      recipeIds: [recipeId],
      foodIds: ["kalabasa", "kalabasa", "kamatis"],
    });
    const mine = async () =>
      (await listReminders(alice)).find((r) => r.id === id)!;
    expect((await mine()).recipes.map((r) => r.name)).toEqual([
      "Isolation reminder dish",
    ]);
    expect((await mine()).foods.map((f) => f.id).sort()).toEqual([
      "kalabasa",
      "kamatis",
    ]);
    expect(await listReminders(bob)).toEqual([]);
    // A deleted recipe leaves the reminder standing without it.
    await deleteRecipe(cook, recipeId);
    expect((await mine()).recipes).toEqual([]);
    await deleteReminder(alice, id);
  });
  it("keeps all imported nutritional values null and flagged", async () => {
    const data = await getDb().select().from(foods);
    expect(data.length).toBeGreaterThan(0);
    expect(
      data.every(
        (f) =>
          f.nutritionMissing &&
          f.energyKcal === null &&
          f.proteinG === null &&
          f.fibreG === null,
      ),
    ).toBe(true);
  });
});
