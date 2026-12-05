"use client";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { reminderAction } from "@/app/actions";
import { monthGrid, monthName, shiftMonth } from "@/lib/months";
import { usualTimes, type MealType } from "@/lib/meals";
import { alertLabels, alerts, repeatLabels, repeats } from "@/lib/reminders";
import { MealChecks } from "./meal-checks";
import { MenuChooser, type MenuFood, type MenuRecipe } from "./menu-chooser";

export function RemindForm({
  recipes,
  foods,
  today,
  startDay,
}: {
  recipes: MenuRecipe[];
  foods: MenuFood[];
  today: string;
  startDay: string;
}) {
  const [title, setTitle] = useState("");
  const [recipeIds, setRecipeIds] = useState<string[]>([]);
  const [foodIds, setFoodIds] = useState<string[]>([]);
  const [mealType, setMealType] = useState<MealType>("dinner");
  const [day, setDay] = useState(startDay);
  const [month, setMonth] = useState(startDay.slice(0, 7));
  const [time, setTime] = useState(usualTimes.dinner);
  const [timeChosen, setTimeChosen] = useState(false);
  const [repeat, setRepeat] = useState<(typeof repeats)[number]>("none");
  const [alert, setAlert] = useState<(typeof alerts)[number]>("10");
  const [message, setMessage] = useState("");
  const [saving, start] = useTransition();
  const router = useRouter();
  const count = (n: number, word: string) =>
    n ? `${n} ${word}${n === 1 ? "" : "s"}` : "";
  const chosen = [
    count(recipeIds.length, "recipe"),
    count(foodIds.length, "food"),
  ]
    .filter(Boolean)
    .join(" and ");
  const ready = Boolean(title.trim() || chosen);
  const longDay = new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    weekday: "long",
    month: "long",
    day: "numeric",
  }).format(new Date(`${day}T00:00:00Z`));

  return (
    <form
      className="remind-form"
      onSubmit={(event) => {
        event.preventDefault();
        setMessage("");
        start(async () => {
          const result = await reminderAction({
            title,
            mealType,
            date: day,
            time,
            repeat,
            alert,
            recipeIds,
            foodIds,
          });
          if (!result.ok) {
            setMessage(result.message);
            return;
          }
          router.push(`/calendar?saved=${result.id}`);
        });
      }}
    >
      <input
        className="recipe-name"
        maxLength={160}
        placeholder="Reminder name (optional)"
        aria-label="Reminder name, optional"
        autoComplete="off"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") e.preventDefault();
        }}
      />

      <MealChecks
        dots
        value={mealType}
        onChange={(type) => {
          setMealType(type);
          if (!timeChosen) setTime(usualTimes[type]);
        }}
      />

      <MenuChooser
        recipes={recipes}
        foods={foods}
        mealType={mealType}
        recipeIds={recipeIds}
        foodIds={foodIds}
        onRecipes={setRecipeIds}
        onFoods={setFoodIds}
      />

      <fieldset className="sheet-section">
        <legend>Date and time</legend>
        <div className="picker-head">
          <button
            type="button"
            className="icon-button"
            aria-label="Previous month"
            disabled={month <= today.slice(0, 7)}
            onClick={() => setMonth(shiftMonth(month, -1))}
          >
            <ChevronLeft size={22} />
          </button>
          <strong aria-live="polite">{monthName(month)}</strong>
          <button
            type="button"
            className="icon-button"
            aria-label="Next month"
            disabled={month >= shiftMonth(today.slice(0, 7), 24)}
            onClick={() => setMonth(shiftMonth(month, 1))}
          >
            <ChevronRight size={22} />
          </button>
        </div>
        <div className="picker">
          {monthGrid(month).map((week, i) => (
            <div className="week" key={i}>
              {week.map((d, j) =>
                d ? (
                  <button
                    key={d}
                    type="button"
                    disabled={d < today}
                    aria-pressed={d === day}
                    aria-label={d}
                    onClick={() => setDay(d)}
                  >
                    {Number(d.slice(8))}
                  </button>
                ) : (
                  <span key={j} />
                ),
              )}
            </div>
          ))}
        </div>
        <label className="time-row">
          <span>{longDay} at</span>
          <input
            type="time"
            required
            value={time}
            onChange={(e) => {
              setTime(e.target.value);
              setTimeChosen(true);
            }}
          />
        </label>
      </fieldset>

      <label className="choice-row">
        <span>Repeat</span>
        <select
          value={repeat}
          onChange={(e) => setRepeat(e.target.value as typeof repeat)}
        >
          {repeats.map((r) => (
            <option key={r} value={r}>
              {repeatLabels[r]}
            </option>
          ))}
        </select>
        <ArrowRight size={24} strokeWidth={3} aria-hidden="true" />
      </label>
      <label className="choice-row">
        <span>Alert</span>
        <select
          value={alert}
          onChange={(e) => setAlert(e.target.value as typeof alert)}
        >
          {alerts.map((a) => (
            <option key={a} value={a}>
              {alertLabels[a]}
            </option>
          ))}
        </select>
        <ArrowRight size={24} strokeWidth={3} aria-hidden="true" />
      </label>
      <p className="remind-note">
        Alerts ring from your phone&apos;s own calendar: after saving, tap “Add
        it”.
      </p>

      <div className="action-bar">
        <p role="status">
          {message ||
            (chosen ? `${chosen} chosen` : "Choose something to eat")}
        </p>
        <button className="big-button" disabled={saving || !ready}>
          {saving ? "Saving…" : "Set my reminder"}
        </button>
      </div>
    </form>
  );
}
