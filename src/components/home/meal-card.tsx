import Link from "next/link";
import { colourLabels } from "@/lib/rainbow";
import { mealTitles, type MealType } from "@/lib/meals";
import type { dailyEntries } from "@/server/data";
import { Doodle } from "@/components/doodle";
import { DeleteMeal } from "@/components/forms";

type Row = Awaited<ReturnType<typeof dailyEntries>>[number];

const clock = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Manila",
  hour: "numeric",
  minute: "2-digit",
});

/** One card per meal of the day; tap it to see times, add more or delete. */
export function MealCard({
  type,
  rows,
  day,
}: {
  type: MealType;
  rows: Row[];
  day: string;
}) {
  const mine = rows.filter((r) => r.mealType === type);
  const add = `/log?meal=${type}&day=${day}`;
  if (!mine.length)
    return (
      <Link className="meal-card empty" href={add}>
        <span className="meal-name">{mealTitles[type]}</span>
        <span className="meal-foods">Add food</span>
        <span className="meal-add">
          <Doodle name="plus" size={18} className="on-dark" />
        </span>
      </Link>
    );
  const names = [
    ...new Set([
      ...mine.flatMap((r) => r.recipes),
      ...mine.map((r) => r.filipinoName),
    ]),
  ];
  const dots = [...new Set(mine.map((r) => r.colour))];
  const entries = [...new Set(mine.map((r) => r.id))]
    .map((id) => mine.filter((r) => r.id === id))
    .sort((a, b) => a[0].eatenAt.getTime() - b[0].eatenAt.getTime());
  return (
    <details className="meal-card">
      <summary>
        <span className="meal-name">{mealTitles[type]}</span>
        <span className="meal-foods">
          {names.slice(0, 3).map((name) => (
            <span key={name}>{name}</span>
          ))}
          {names.length > 3 && <em>+{names.length - 3} more</em>}
        </span>
        <span className="meal-dots">
          {dots.map((colour) => (
            <i key={colour} className={`${colour}`}>
              <span className="visually-hidden">{colourLabels[colour]}</span>
            </i>
          ))}
        </span>
      </summary>
      <div className="meal-detail">
        {entries.map((entry) => (
          <div key={entry[0].id} className="meal-entry">
            <div>
              <time>{clock.format(entry[0].eatenAt)}</time>
              <ul>
                {entry[0].recipes.map((name) => (
                  <li key={`recipe-${name}`}>
                    <strong>{name}</strong> <small>Recipe</small>
                  </li>
                ))}
                {entry.map((food) => (
                  <li key={food.foodId}>
                    <i className={`mini-dot ${food.colour}`} />
                    {food.filipinoName} <small>{food.englishName}</small>
                  </li>
                ))}
              </ul>
            </div>
            <DeleteMeal id={entry[0].id} />
          </div>
        ))}
        <Link className="text-link" href={add}>
          Add more to {mealTitles[type].toLowerCase()}
        </Link>
      </div>
    </details>
  );
}
