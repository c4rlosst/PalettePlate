"use client";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { mealAction, preferenceAction } from "@/app/actions";
import type { browseFoods } from "@/server/data";
import {
  colourLabels,
  colourShort,
  colours,
  manilaDay,
  type Colour,
} from "@/lib/rainbow";
import type { MealType } from "@/lib/meals";
import { FoodArt, RecipeArt } from "./food-art";
import { Doodle } from "./doodle";
import { MealChecks } from "./meal-checks";

type Food = Awaited<ReturnType<typeof browseFoods>>[number];
type Preference = Food["preference"];
type Recipe = { id: string; name: string; colours: Colour[] };

const kinds = [
  ["fruit", "Fruits"],
  ["vegetable", "Vegetables"],
  ["grain", "Grains"],
  ["nut", "Nuts"],
  ["recipe", "Recipes"],
] as const;
type Kind = (typeof kinds)[number][0];

const count = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

export function MealLog({
  foods,
  recipes,
  initialFood,
  initialType,
  startAt,
  now,
}: {
  foods: Food[];
  recipes: Recipe[];
  initialFood?: string;
  initialType: MealType;
  /** Philippine wall time, YYYY-MM-DDTHH:mm */
  startAt: string;
  now: string;
}) {
  const [mealType, setMealType] = useState<MealType>(initialType);
  const [when, setWhen] = useState(startAt);
  const [selected, setSelected] = useState<string[]>(
    initialFood && foods.some((f) => f.id === initialFood) ? [initialFood] : [],
  );
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState<"all" | "liked">("all");
  const [colour, setColour] = useState<Colour | "">("");
  const [kind, setKind] = useState<Kind | "">("");
  const [cooked, setCooked] = useState<string[]>([]);
  const [filtering, setFiltering] = useState(false);
  const [preferred, setPreferred] = useState<Record<string, Preference>>({});
  const [message, setMessage] = useState("");
  const [pending, start] = useTransition();
  const [saving, startSave] = useTransition();
  const router = useRouter();
  const preferenceOf = (food: Food) =>
    food.id in preferred ? preferred[food.id] : food.preference;
  const words = search.trim().toLowerCase();
  const shown = foods.filter(
    (f) =>
      `${f.filipinoName} ${f.englishName}`.toLowerCase().includes(words) &&
      (tab === "all" || preferenceOf(f) === "liked") &&
      (!colour || f.colour === colour) &&
      (!kind || f.category === kind),
  );
  const cookbook = kind === "recipe";
  const shownRecipes = recipes.filter(
    (r) =>
      r.name.toLowerCase().includes(words) &&
      (!colour || r.colours.includes(colour)),
  );
  const onPlate = [
    selected.length ? count(selected.length, "food") : "",
    cooked.length ? count(cooked.length, "recipe") : "",
  ]
    .filter(Boolean)
    .join(" and ");

  function prefer(food: Food, choice: "liked" | "disliked") {
    const before = preferenceOf(food);
    const next = before === choice ? null : choice;
    setPreferred((all) => ({ ...all, [food.id]: next }));
    setMessage("");
    start(async () => {
      const result = await preferenceAction({
        foodId: food.id,
        preference: next ?? "clear",
      });
      if (!result.ok) {
        setPreferred((all) => ({ ...all, [food.id]: before }));
        setMessage(result.message);
      }
    });
  }

  return (
    <form
      className="meal-log"
      onSubmit={(event) => {
        event.preventDefault();
        setMessage("");
        startSave(async () => {
          const result = await mealAction({
            mealType,
            localTime: when,
            foodIds: selected,
            recipeIds: cooked,
          });
          if (!result.ok) {
            setMessage(result.message);
            return;
          }
          const day = when.slice(0, 10);
          router.push(day === manilaDay() ? "/" : `/?day=${day}`);
          router.refresh();
        });
      }}
    >
      <MealChecks value={mealType} onChange={setMealType} />
      <fieldset className="sheet-section">
        <legend>Date and time</legend>
        <input
          required
          type="datetime-local"
          aria-label="When you ate, Philippine time"
          className="when-input"
          value={when}
          max={now}
          onChange={(e) => setWhen(e.target.value)}
        />
      </fieldset>

      <div className="food-search">
        <button
          type="button"
          className="filter-button"
          aria-label="Filter by color and type"
          aria-expanded={filtering}
          onClick={() => setFiltering((open) => !open)}
        >
          <i />
          <i />
          <i />
        </button>
        <input
          type="search"
          aria-label="Search foods"
          placeholder="Search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") e.preventDefault();
          }}
        />
      </div>
      {filtering && (
        <div
          className="colour-filter kind-filter"
          role="group"
          aria-label="Food types"
        >
          {kinds.map(([value, label]) => (
            <button
              key={value}
              type="button"
              aria-pressed={kind === value}
              onClick={() => setKind((old) => (old === value ? "" : value))}
            >
              {label}
            </button>
          ))}
        </div>
      )}
      {filtering && (
        <div className="colour-filter" role="group" aria-label="Food colors">
          {colours.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={colour === c}
              onClick={() => setColour((old) => (old === c ? "" : c))}
            >
              <i className={`mini-dot ${c}`} />
              {colourLabels[c]}
            </button>
          ))}
        </div>
      )}
      {!cookbook && (
        <div className="food-tabs" role="group" aria-label="Which foods">
          <button
            type="button"
            className="tab-all"
            aria-pressed={tab === "all"}
            onClick={() => setTab("all")}
          >
            All
          </button>
          <button
            type="button"
            className="tab-liked"
            aria-pressed={tab === "liked"}
            onClick={() => setTab("liked")}
          >
            Liked
          </button>
        </div>
      )}

      <div className="food-columns" aria-hidden="true">
        <span>{cookbook ? "Recipes" : "Foods"}</span>
        <span>Description</span>
      </div>
      <ul className="food-list">
        {cookbook &&
          shownRecipes.map((recipe) => {
            const chosen = cooked.includes(recipe.id);
            return (
              <li key={recipe.id} className={chosen ? "chosen" : undefined}>
                <span
                  className={`food-shot ${recipe.colours[0] ?? "white-brown"}`}
                  aria-hidden="true"
                >
                  <RecipeArt />
                </span>
                <div className="food-words">
                  <strong>{recipe.name}</strong>
                  <span>
                    {recipe.colours.length
                      ? recipe.colours.map((c) => colourShort[c]).join(", ")
                      : "No colors linked yet, so it can’t be logged"}
                  </span>
                </div>
                <button
                  type="button"
                  className="food-add"
                  disabled={!recipe.colours.length}
                  aria-pressed={chosen}
                  aria-label={`${chosen ? "Remove" : "Add"} ${recipe.name}`}
                  onClick={() =>
                    setCooked((old) =>
                      chosen
                        ? old.filter((x) => x !== recipe.id)
                        : [...old, recipe.id],
                    )
                  }
                >
                  <Doodle name={chosen ? "check" : "plus"} size={30} />
                </button>
              </li>
            );
          })}
        {(cookbook ? [] : shown).map((food) => {
          const chosen = selected.includes(food.id);
          const preference = preferenceOf(food);
          return (
            <li key={food.id} className={chosen ? "chosen" : undefined}>
              <span className={`food-shot ${food.colour}`} aria-hidden="true">
                <FoodArt id={food.id} category={food.category} />
              </span>
              <div className="food-words">
                <strong>
                  {food.filipinoName}, <em>{food.englishName}</em>
                </strong>
                <span>
                  {colourShort[food.colour]}{" "}
                  <span className="capitalize">{food.category}</span>
                </span>
              </div>
              <button
                type="button"
                className="food-add"
                aria-pressed={chosen}
                aria-label={`${chosen ? "Remove" : "Add"} ${food.filipinoName}`}
                onClick={() =>
                  setSelected((old) =>
                    chosen
                      ? old.filter((x) => x !== food.id)
                      : [...old, food.id],
                  )
                }
              >
                <Doodle name={chosen ? "check" : "plus"} size={30} />
              </button>
              <div className="food-hearts">
                <button
                  type="button"
                  disabled={pending}
                  aria-label={`Like ${food.filipinoName}`}
                  aria-pressed={preference === "liked"}
                  onClick={() => prefer(food, "liked")}
                >
                  <Doodle
                    name={preference === "liked" ? "heart-filled" : "heart"}
                    size={28}
                  />
                </button>
                <button
                  type="button"
                  disabled={pending}
                  aria-label={`Dislike ${food.filipinoName}`}
                  aria-pressed={preference === "disliked"}
                  onClick={() => prefer(food, "disliked")}
                >
                  <Doodle
                    name={
                      preference === "disliked"
                        ? "broken-heart-filled"
                        : "broken-heart"
                    }
                    size={28}
                  />
                </button>
              </div>
            </li>
          );
        })}
      </ul>
      {!cookbook && !shown.length && (
        <p className="food-none">
          {tab === "liked" && !words && !colour && !kind
            ? "Tap the heart on a food and it will show up here."
            : "No foods match that."}
        </p>
      )}
      {cookbook && !shownRecipes.length && (
        <p className="food-none">
          {recipes.length
            ? "No recipes match that."
            : "There are no recipes in the cookbook yet."}
        </p>
      )}

      <div className="action-bar">
        <p role="status">
          {message ||
            (onPlate ? `${onPlate} on your plate` : "Add at least one food")}
        </p>
        <button className="big-button" disabled={saving || !onPlate}>
          {saving ? "Saving…" : "Yum!"}
        </button>
      </div>
    </form>
  );
}
