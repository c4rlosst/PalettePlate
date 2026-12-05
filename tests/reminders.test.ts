import { describe, it, expect, vi, beforeEach } from "vitest";
import { drizzle } from "drizzle-orm/mysql-proxy";
import * as schema from "../src/db/schema";
import type { Actor } from "../src/server/policy";
const state = vi.hoisted(() => ({
  rows: [] as unknown[][],
  calls: [] as { sql: string; params: unknown[] }[],
}));
vi.mock("@/db", () => ({
  getDb: () =>
    drizzle(
      async (sql, params, method) => {
        state.calls.push({ sql, params });
        return {
          rows: method === "execute" ? [{ affectedRows: 1 }] : state.rows,
        };
      },
      { schema },
    ),
}));
import {
  createReminder,
  deleteReminder,
  getReminder,
  listReminders,
} from "../src/server/reminders";
const alice: Actor = { id: "alice", role: "user", emailVerified: true };
const uuid = "43cf301d-fdf4-4079-a52c-dd440b9c43a2";
beforeEach(() => {
  state.calls = [];
  state.rows = [];
});
describe("reminder permissions", () => {
  it("does not touch the database for anonymous or unverified users", async () => {
    for (const actor of [null, { ...alice, emailVerified: false }]) {
      await expect(listReminders(actor)).rejects.toThrow();
      await expect(createReminder(actor, {})).rejects.toThrow();
      await expect(deleteReminder(actor, uuid)).rejects.toThrow();
    }
    expect(state.calls).toHaveLength(0);
  });
  it("only reads reminders that belong to the person asking", async () => {
    await expect(getReminder(alice, uuid)).rejects.toThrow("not found");
    expect(state.calls[0].sql).toContain("user_id");
    expect(state.calls[0].params).toContain("alice");
  });
  it("refuses to delete someone else's reminder, even for an admin", async () => {
    state.rows = [["bob"]];
    await expect(
      deleteReminder({ ...alice, role: "admin" }, uuid),
    ).rejects.toThrow("access");
    expect(state.calls.some((c) => c.sql.startsWith("delete"))).toBe(false);
  });
  it("needs a name or something to eat", async () => {
    await expect(
      createReminder(alice, {
        mealType: "dinner",
        date: "2030-01-01",
        time: "19:00",
        repeat: "none",
        alert: "10",
      }),
    ).rejects.toThrow("Choose something to eat");
    expect(state.calls).toHaveLength(0);
  });
  it("rejects past one-off times and impossible dates", async () => {
    const base = {
      title: "Sinigang",
      mealType: "dinner",
      time: "19:00",
      repeat: "none",
      alert: "10",
    };
    await expect(
      createReminder(alice, { ...base, date: "2020-01-01" }),
    ).rejects.toThrow("passed");
    await expect(
      createReminder(alice, { ...base, date: "2030-02-30" }),
    ).rejects.toThrow("real date");
  });
});
