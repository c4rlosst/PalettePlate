import { describe, it, expect } from "vitest";
import {
  rainbowDay,
  manilaDay,
  dayBounds,
  pickDay,
  shiftDay,
  type Colour,
} from "../src/lib/rainbow";
import {
  occursOn,
  nextDay,
  reminderName,
  toCalendarFile,
  upcomingReminders,
} from "../src/lib/reminders";
import { monthGrid, shiftMonth } from "../src/lib/months";
describe("rainbow day", () => {
  const food = (colour: Colour, category = "vegetable") => ({
    colour,
    category,
  });
  it("needs four different fruit or vegetable colours", () => {
    expect(
      rainbowDay([food("red"), food("green"), food("orange")]).complete,
    ).toBe(false);
    expect(
      rainbowDay([
        food("red"),
        food("green"),
        food("orange"),
        food("blue-purple"),
      ]).complete,
    ).toBe(true);
  });
  it("counts grains and nuts but not repeated colours", () => {
    const result = rainbowDay([
      food("green"),
      food("green", "fruit"),
      food("yellow", "grain"),
      food("white-brown", "nut"),
    ]);
    expect(result.count).toBe(3);
    expect(result.eaten).toEqual(["green", "yellow", "white-brown"]);
    expect(result.missing).not.toContain("yellow");
  });
  it("handles an empty day and every colour", () => {
    expect(rainbowDay([]).count).toBe(0);
    expect(
      rainbowDay(
        ["red", "orange", "yellow", "green", "blue-purple", "white-brown"].map(
          (c) => food(c as Colour),
        ),
      ).count,
    ).toBe(6);
  });
  it("uses Philippine midnight boundaries instead of UTC midnight", () => {
    expect(manilaDay(new Date("2026-11-10T16:00:00Z"))).toBe("2026-11-11");
    const bounds = dayBounds("2026-11-11");
    expect(bounds.start.toISOString()).toBe("2026-11-10T16:00:00.000Z");
    expect(bounds.end.toISOString()).toBe("2026-11-11T16:00:00.000Z");
  });
});
describe("choosing a day", () => {
  const today = "2026-12-03";
  it("accepts today and earlier real dates", () => {
    expect(pickDay("2026-12-03", today)).toBe("2026-12-03");
    expect(pickDay("2026-11-30", today)).toBe("2026-11-30");
  });
  it("falls back to today for future, impossible or odd input", () => {
    for (const bad of [
      "2026-12-04",
      "2026-02-30",
      "2026-13-01",
      "yesterday",
      undefined,
      ["2026-12-01"],
    ])
      expect(pickDay(bad, today)).toBe(today);
  });
  it("steps across months and years", () => {
    expect(shiftDay("2026-12-31", 1)).toBe("2027-01-01");
    expect(shiftDay("2026-03-01", -1)).toBe("2026-02-28");
  });
});

describe("reminders", () => {
  it("repeats on the right days", () => {
    expect(occursOn("2026-12-03", "none", "2026-12-04")).toBe(false);
    expect(occursOn("2026-12-03", "daily", "2026-12-09")).toBe(true);
    expect(occursOn("2026-12-03", "weekly", "2026-12-17")).toBe(true);
    expect(occursOn("2026-12-03", "weekly", "2026-12-16")).toBe(false);
    expect(occursOn("2026-12-03", "monthly", "2027-01-03")).toBe(true);
    expect(occursOn("2026-12-03", "daily", "2026-12-02")).toBe(false);
  });
  it("finds the next time, if any", () => {
    expect(nextDay("2026-12-01", "none", "2026-12-03")).toBeNull();
    expect(nextDay("2026-12-01", "weekly", "2026-12-03")).toBe("2026-12-08");
    expect(nextDay("2026-10-31", "monthly", "2026-11-01")).toBe("2026-12-31");
  });
  it("lists what is still to come, soonest first", () => {
    const at = (id: string, when: string, repeat: "none" | "daily") => ({
      id,
      startsAt: new Date(when),
      repeat,
    });
    const list = upcomingReminders(
      [
        at("over", "2026-12-01T04:00:00Z", "none"),
        at("tomorrow", "2026-12-04T00:00:00Z", "none"),
        at("tonight", "2026-12-03T11:00:00Z", "none"),
        // Started days ago; today's turn is at noon, before tonight's.
        at("noon", "2026-11-28T04:00:00Z", "daily"),
      ],
      "2026-12-03",
    );
    expect(list.map((r) => r.id)).toEqual(["noon", "tonight", "tomorrow"]);
  });
  it("writes a calendar file in Philippine time with safe text", () => {
    const file = toCalendarFile({
      id: "abc",
      title: "Sinigang; with, extras\nBEGIN:VALARM",
      mealType: "dinner",
      startsAt: new Date("2026-12-31T23:30:00Z"),
      repeat: "weekly",
      alertMinutes: 10,
    });
    const lines = file.split("\r\n");
    expect(lines).toContain("DTSTART;TZID=Asia/Manila:20270101T073000");
    expect(lines).toContain("RRULE:FREQ=WEEKLY");
    expect(lines).toContain("TRIGGER:-PT10M");
    // The line break typed into the title stays text; it cannot add a second alarm.
    expect(lines).toContain(
      String.raw`SUMMARY:Sinigang\; with\, extras\nBEGIN:VALARM`,
    );
    expect(lines.filter((line) => line === "BEGIN:VALARM")).toHaveLength(1);
  });
  it("names an untitled reminder after what is to be eaten", () => {
    const reminder = {
      id: "abc",
      title: "",
      mealType: "lunch" as const,
      startsAt: new Date("2026-12-31T04:00:00Z"),
      repeat: "none" as const,
      alertMinutes: null,
      recipes: [{ name: "Pinakbet" }],
      foods: [{ name: "Saging" }],
    };
    expect(reminderName(reminder)).toBe("Pinakbet, Saging");
    expect(reminderName({ ...reminder, title: "Mama's visit" })).toBe(
      "Mama's visit",
    );
    // Join the lines that were folded to fit the calendar format.
    const lines = toCalendarFile(reminder)
      .replace(/\r\n /g, "")
      .split("\r\n");
    expect(lines).toContain(String.raw`SUMMARY:Lunch: Pinakbet\, Saging`);
    expect(lines).toContain(
      String.raw`DESCRIPTION:To eat: Pinakbet\, Saging\nReminder from PalettePlate`,
    );
  });
});
describe("month grid", () => {
  it("starts weeks on Sunday and crosses years", () => {
    expect(monthGrid("2026-12")[0]).toEqual([
      null,
      null,
      "2026-12-01",
      "2026-12-02",
      "2026-12-03",
      "2026-12-04",
      "2026-12-05",
    ]);
    expect(shiftMonth("2026-12", 1)).toBe("2027-01");
    expect(shiftMonth("2027-01", -2)).toBe("2026-11");
  });
});
