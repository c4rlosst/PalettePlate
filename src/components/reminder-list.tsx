import Link from "next/link";
import { FoodArt } from "@/components/food-art";
import { RecipeVisual } from "@/components/recipe-visual";
import type { listRecipes } from "@/server/data";
import type { listReminders } from "@/server/reminders";
import { mealTitles } from "@/lib/meals";
import { repeatLabels } from "@/lib/reminders";

type Upcoming = Awaited<ReturnType<typeof listReminders>>[number] & {
  next: string;
};

const clock = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Manila",
  hour: "numeric",
  minute: "2-digit",
});
const date = new Intl.DateTimeFormat("en-US", {
  timeZone: "UTC",
  weekday: "short",
  month: "short",
  day: "numeric",
});

/** Reminders still to happen, each with what is to be eaten. */
export function ReminderList({
  reminders,
  cookbook,
  today,
  actions,
}: {
  reminders: Upcoming[];
  /** Where the chosen recipes get their pictures. */
  cookbook: Awaited<ReturnType<typeof listRecipes>>;
  today: string;
  actions?: (reminder: Upcoming) => React.ReactNode;
}) {
  return (
    <ul>
      {reminders.map((r) => (
        <li key={r.id}>
          <i className={`meal-dot ${r.mealType}`} />
          <div>
            <strong>{r.title || mealTitles[r.mealType]}</strong>
            <small>
              {r.next === today
                ? "Today"
                : date.format(new Date(`${r.next}T00:00:00Z`))}
              {` · ${clock.format(r.startsAt)}`}
              {r.repeat !== "none" &&
                ` · ${repeatLabels[r.repeat].toLowerCase()}`}
            </small>
          </div>
          {actions?.(r)}
          {r.recipes.length + r.foods.length > 0 && (
            <ul className="menu-eat">
              {r.recipes.map((dish) => {
                const recipe = cookbook.find((c) => c.id === dish.id);
                return (
                  <li key={dish.id}>
                    <Link href={`/recipes/${dish.id}`} prefetch={false}>
                      <span aria-hidden="true">
                        <RecipeVisual
                          name={dish.name}
                          imageId={recipe?.imageId ?? null}
                          art={recipe?.art ?? []}
                          lazy
                        />
                      </span>
                      {dish.name}
                    </Link>
                  </li>
                );
              })}
              {r.foods.map((food) => (
                <li key={food.id}>
                  <span className={food.colour} aria-hidden="true">
                    <FoodArt id={food.id} category={food.category} />
                  </span>
                  {food.name}
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ul>
  );
}
