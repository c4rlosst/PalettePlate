import Link from "next/link";
import { Shell } from "@/components/shell";
import { Doodle } from "@/components/doodle";
import { PlateChart } from "@/components/home/plate-chart";
import { DayStrip } from "@/components/home/day-strip";
import { MealCard } from "@/components/home/meal-card";
import { JoinCard } from "@/components/join-card";
import { ReminderList } from "@/components/reminder-list";
import { mealTypes } from "@/lib/meals";
import { manilaDay, pickDay, rainbowDay } from "@/lib/rainbow";
import { currentActor } from "@/server/session";
import {
  dailyEntries,
  browseFoods,
  getProfile,
  listRecipes,
} from "@/server/data";
import { listReminders } from "@/server/reminders";
import { upcomingReminders } from "@/lib/reminders";
export const dynamic = "force-dynamic";
export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ day?: string }>;
}) {
  const today = manilaDay();
  const day = pickDay((await searchParams).day, today);
  const isToday = day === today;
  let actor = null;
  let setup = false;
  let unavailable = false;
  try {
    actor = await currentActor();
  } catch {
    setup = true;
  }
  let rows: Awaited<ReturnType<typeof dailyEntries>> = [];
  let liked: Awaited<ReturnType<typeof browseFoods>> = [];
  let reminders: Awaited<ReturnType<typeof listReminders>> = [];
  let cookbook: Awaited<ReturnType<typeof listRecipes>> = [];
  let name = "";
  if (actor?.emailVerified) {
    try {
      [rows, liked, reminders] = await Promise.all([
        dailyEntries(actor, day),
        browseFoods(actor, {}),
        listReminders(actor),
      ]);
      // Pictures for the chosen recipes.
      if (reminders.some((r) => r.recipes.length))
        cookbook = await listRecipes(actor);
      name = (await getProfile(actor))?.name.split(" ")[0] || "";
    } catch {
      unavailable = true;
    }
  }
  // Without a verified account there are no meals or dates to show.
  const member = Boolean(actor?.emailVerified);
  const rainbow = rainbowDay(rows);
  const suggestions = liked
    .filter(
      (f) =>
        f.preference === "liked" &&
        (f.category === "fruit" || f.category === "vegetable") &&
        rainbow.missing.includes(f.colour),
    )
    .slice(0, 4);
  const upcoming = upcomingReminders(reminders, today);
  const shortDate = new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    weekday: "short",
    month: "short",
    day: "numeric",
  }).format(new Date(`${day}T00:00:00Z`));
  return (
    <Shell>
      <div className="home">
        <header className="home-head">
          <div>
            <h1>Home</h1>
            <p>{name ? `Hello, ${name}!` : "A little color, every day."}</p>
          </div>
          {member && (
            <Link
              href="/calendar"
              className="calendar-pick"
              aria-label="My Calendar"
            >
              <Doodle name="calendar" size={40} />
            </Link>
          )}
        </header>
        {setup && (
          <div className="notice">
            <strong>Your plate is almost ready.</strong>
            <span>
              Finish the local MySQL and email setup in the README to start
              logging meals.
            </span>
          </div>
        )}
        {unavailable && (
          <p role="alert" className="error">
            We couldn’t load your meals. Check the database connection and
            refresh this page.
          </p>
        )}
        {member ? (
          <div className="home-columns">
            <div className="home-side">
              {/* Keyed by day, so the plate and entries animate in on a new date. */}
              <PlateChart
                key={`plate-${day}`}
                foods={rows}
                rainbowCount={rainbow.count}
                isToday={isToday}
              />
              <DayStrip selected={day} today={today} />
            </div>
            <section
              key={`entries-${day}`}
              className="entries-area"
              aria-labelledby="entries-title"
            >
              <h2 id="entries-title">
                {isToday ? "Today’s Entries" : `Entries · ${shortDate}`}
              </h2>
              {!isToday && (
                <Link href="/" scroll={false} className="back-today">
                  Back to today
                </Link>
              )}
              <div className="meal-cards">
                {mealTypes
                  .filter(
                    // "Others" only takes up room on days that have something in it.
                    (type) =>
                      type !== "other" || rows.some((r) => r.mealType === type),
                  )
                  .map((type) => (
                    <MealCard key={type} type={type} rows={rows} day={day} />
                  ))}
              </div>
              {isToday && upcoming.length > 0 && (
                <aside
                  className="upcoming home-reminders"
                  aria-labelledby="reminders-title"
                >
                  <h3 id="reminders-title">Your reminders</h3>
                  <ReminderList
                    reminders={upcoming.slice(0, 3)}
                    cookbook={cookbook}
                    today={today}
                  />
                  <Link href="/calendar" className="text-link">
                    {upcoming.length > 3
                      ? `See all ${upcoming.length} reminders`
                      : "Open My Calendar"}
                  </Link>
                </aside>
              )}
              {isToday && !rainbow.complete && (
                <aside className="color-ideas">
                  <h3>Add some color</h3>
                  {suggestions.length ? (
                    <>
                      <p>Favorites of yours that bring a new color today.</p>
                      <div>
                        {suggestions.map((f) => (
                          <Link
                            key={f.id}
                            href={`/log?food=${encodeURIComponent(f.id)}`}
                          >
                            <i className={`mini-dot ${f.colour}`} />
                            {f.filipinoName}
                          </Link>
                        ))}
                      </div>
                    </>
                  ) : (
                    <>
                      <p>
                        Heart the foods you enjoy and we’ll suggest them here.
                      </p>
                      <div>
                        <Link href="/foods">
                          <Doodle name="heart-filled" size={20} />
                          Explore foods
                        </Link>
                      </div>
                    </>
                  )}
                </aside>
              )}
            </section>
          </div>
        ) : (
          <div className="home-guest">
            <PlateChart foods={[]} rainbowCount={0} isToday showGoal={false} />
            {!setup && (
              <JoinCard
                title="A space for your everyday meals."
                text="Save your favorites and start your own palette."
              />
            )}
          </div>
        )}
      </div>
    </Shell>
  );
}
