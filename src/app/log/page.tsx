import { Shell } from "@/components/shell";
import { Setup } from "@/components/setup";
import { MealLog } from "@/components/meal-log";
import { PageTop } from "@/components/page-top";
import { pageActor } from "@/server/page-access";
import { browseFoods, listRecipes } from "@/server/data";
import { manilaDay, pickDay } from "@/lib/rainbow";
import { asMealType, mealForHour, usualTimes } from "@/lib/meals";
export const dynamic = "force-dynamic";
export default async function Log({
  searchParams,
}: {
  searchParams: Promise<{ food?: string; meal?: string; day?: string }>;
}) {
  const actor = await pageActor();
  if (!actor)
    return (
      <Shell active="Log meal">
        <Setup />
      </Shell>
    );
  const [foods, recipes] = await Promise.all([
    browseFoods(actor, {}),
    listRecipes(actor),
  ]);
  const params = await searchParams;
  const now = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Asia/Manila",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  })
    .format(new Date())
    .replace(" ", "T");
  const today = manilaDay();
  const day = pickDay(params.day, today);
  const mealType =
    asMealType(params.meal) ?? mealForHour(Number(now.slice(11, 13)));
  const earlier = day !== today;
  const title = earlier
    ? `On ${new Intl.DateTimeFormat("en-US", { timeZone: "UTC", month: "short", day: "numeric" }).format(new Date(`${day}T00:00:00Z`))} I ate..`
    : "Today I ate..";
  return (
    <Shell active="Log meal" bare>
      <div className="sheet-page">
        <PageTop
          title={title}
          back={earlier ? `/?day=${day}` : "/"}
          backLabel="Back to Home"
        />
        {foods.length ? (
          <MealLog
            key={`${day}-${mealType}`}
            foods={foods}
            recipes={recipes.map(({ id, name, colours }) => ({
              id,
              name,
              colours,
            }))}
            initialFood={params.food}
            initialType={mealType}
            startAt={earlier ? `${day}T${usualTimes[mealType]}` : now}
            now={now}
          />
        ) : (
          <Setup />
        )}
      </div>
    </Shell>
  );
}
