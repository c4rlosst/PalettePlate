"use client";
import { useState } from "react";
import { X } from "lucide-react";
import type { browseFoods, listRecipes } from "@/server/data";
import { colourLabels, colourShort, colours, type Colour } from "@/lib/rainbow";
import { mealTitles, type MealType } from "@/lib/meals";
import { Doodle } from "./doodle";
import { FoodArt } from "./food-art";
import { RecipeVisual } from "./recipe-visual";

export type MenuFood = Awaited<ReturnType<typeof browseFoods>>[number];
export type MenuRecipe = Pick<
  Awaited<ReturnType<typeof listRecipes>>[number],
  "id" | "name" | "mealType" | "imageId" | "art" | "colours"
>;

const kinds = [
  ["fruit", "Fruits"],
  ["vegetable", "Vegetables"],
  ["grain", "Grains"],
  ["nut", "Nuts"],
] as const;
type Kind = (typeof kinds)[number][0];

const flip = (list: string[], id: string) =>
  list.includes(id) ? list.filter((x) => x !== id) : [...list, id];

/** Picks what to eat at a reminder: recipes first, single foods a tap away. */
export function MenuChooser({
  recipes,
  foods,
  mealType,
  recipeIds,
  foodIds,
  onRecipes,
  onFoods,
}: {
  recipes: MenuRecipe[];
  foods: MenuFood[];
  mealType: MealType;
  recipeIds: string[];
  foodIds: string[];
  onRecipes: (ids: string[]) => void;
  onFoods: (ids: string[]) => void;
}) {
  const [view, setView] = useState<"recipes" | "foods">("recipes");
  const [search, setSearch] = useState("");
  const [filtering, setFiltering] = useState(false);
  const [colour, setColour] = useState<Colour | "">("");
  const [kind, setKind] = useState<Kind | "">("");
  const cookbook = view === "recipes";
  const words = search.trim().toLowerCase();
  // Dishes meant for the chosen meal come first; the rest stay within reach.
  const shownRecipes = recipes
    .filter(
      (r) =>
        r.name.toLowerCase().includes(words) &&
        (!colour || r.colours.includes(colour)),
    )
    .sort(
      (a, b) =>
        Number(b.mealType === mealType) - Number(a.mealType === mealType) ||
        a.name.localeCompare(b.name),
    );
  const shownFoods = foods.filter(
    (f) =>
      `${f.filipinoName} ${f.englishName}`.toLowerCase().includes(words) &&
      (!colour || f.colour === colour) &&
      (!kind || f.category === kind),
  );
  const chosen = [
    ...recipeIds.map((id) => ({
      id,
      name: recipes.find((r) => r.id === id)?.name ?? "",
      remove: () => onRecipes(flip(recipeIds, id)),
    })),
    ...foodIds.map((id) => ({
      id,
      name: foods.find((f) => f.id === id)?.filipinoName ?? "",
      remove: () => onFoods(flip(foodIds, id)),
    })),
  ];

  return (
    <fieldset className="sheet-section menu-chooser">
      <legend>What to eat</legend>
      {chosen.length > 0 && (
        <ul className="menu-chosen" aria-label="Chosen">
          {chosen.map((c) => (
            <li key={c.id}>
              <button
                type="button"
                onClick={c.remove}
                aria-label={`Remove ${c.name}`}
              >
                {c.name}
                <X size={14} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}
      <div className="menu-views" role="group" aria-label="Choose from">
        {(["recipes", "foods"] as const).map((v) => (
          <button
            key={v}
            type="button"
            aria-pressed={view === v}
            onClick={() => setView(v)}
          >
            {v === "recipes" ? "Recipes" : "Foods"}
          </button>
        ))}
      </div>
      <div className="food-search">
        <button
          type="button"
          className="filter-button"
          aria-label={cookbook ? "Filter by color" : "Filter by color and type"}
          aria-expanded={filtering}
          onClick={() => setFiltering((open) => !open)}
        >
          <i />
          <i />
          <i />
        </button>
        <input
          type="search"
          aria-label={cookbook ? "Search recipes" : "Search foods"}
          placeholder={cookbook ? "Search recipes" : "Search foods"}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => {
            // Never set the reminder from here.
            if (e.key === "Enter") e.preventDefault();
          }}
        />
      </div>
      {filtering && !cookbook && (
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
        <div className="colour-filter" role="group" aria-label="Colors">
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

      {/* Keyed so switching lists starts again at the top. */}
      <ul className="food-list menu-list" key={view}>
        {cookbook &&
          shownRecipes.map((recipe) => {
            const picked = recipeIds.includes(recipe.id);
            return (
              <li key={recipe.id} className={picked ? "chosen" : undefined}>
                <span className="food-shot" aria-hidden="true">
                  <RecipeVisual
                    name={recipe.name}
                    imageId={recipe.imageId}
                    art={recipe.art}
                    lazy
                  />
                </span>
                <div className="food-words">
                  <strong>{recipe.name}</strong>
                  <span className="capitalize">{recipe.mealType}</span>
                </div>
                <button
                  type="button"
                  className="food-add"
                  aria-pressed={picked}
                  aria-label={`${picked ? "Remove" : "Add"} ${recipe.name}`}
                  onClick={() => onRecipes(flip(recipeIds, recipe.id))}
                >
                  <Doodle name={picked ? "check" : "plus"} size={30} />
                </button>
              </li>
            );
          })}
        {!cookbook &&
          shownFoods.map((food) => {
            const picked = foodIds.includes(food.id);
            return (
              <li key={food.id} className={picked ? "chosen" : undefined}>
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
                  aria-pressed={picked}
                  aria-label={`${picked ? "Remove" : "Add"} ${food.filipinoName}`}
                  onClick={() => onFoods(flip(foodIds, food.id))}
                >
                  <Doodle name={picked ? "check" : "plus"} size={30} />
                </button>
              </li>
            );
          })}
        {!(cookbook ? shownRecipes : shownFoods).length && (
          <li className="food-none">
            {cookbook
              ? recipes.length
                ? "No recipes match that."
                : "There are no recipes in the cookbook yet."
              : "No foods match that."}
          </li>
        )}
      </ul>
      {mealType !== "other" && cookbook && !words && (
        <p className="remind-note">
          {mealTitles[mealType]} recipes are listed first.
        </p>
      )}
    </fieldset>
  );
}
