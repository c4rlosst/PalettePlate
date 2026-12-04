import Link from "next/link";
import { CalendarPlus } from "lucide-react";
import { Shell } from "@/components/shell";
import { Setup } from "@/components/setup";
import { PageTop } from "@/components/page-top";
import { DeleteReminder, ScrollToMonth } from "@/components/calendar-tools";
import { pageActor } from "@/server/page-access";
import { listReminders, loggedDays } from "@/server/reminders";
import { manilaDay } from "@/lib/rainbow";
import { mealTitles, mealTypes } from "@/lib/meals";
import { monthGrid, monthName, shiftMonth } from "@/lib/months";
import { nextDay, occursOn, reminderDay, repeatLabels } from "@/lib/reminders";
export const dynamic = "force-dynamic";

export default async function Calendar({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  const actor = await pageActor();
  if (!actor)
    return (
      <Shell active="Calendar">
        <Setup />
      </Shell>
    );
  const today = manilaDay();
  const thisMonth = today.slice(0, 7);
  const months = [-2, -1, 0, 1, 2, 3].map((n) => shiftMonth(thisMonth, n));
  const first = `${months[0]}-01`;
  const [reminders, logged] = await Promise.all([
    listReminders(actor),
    loggedDays(actor, first, today),
  ]);
  const { saved } = await searchParams;
  const fresh = reminders.find((r) => r.id === saved);
  const upcoming = reminders
    .map((r) => ({
      ...r,
      next: nextDay(reminderDay(r), r.repeat, today),
    }))
    .filter((r) => r.next)
    .sort((a, b) => a.next!.localeCompare(b.next!));
  const clock = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Manila",
    hour: "numeric",
    minute: "2-digit",
  });
  const short = (day: string) =>
    new Intl.DateTimeFormat("en-US", {
      timeZone: "UTC",
      weekday: "short",
      month: "short",
      day: "numeric",
    }).format(new Date(`${day}T00:00:00Z`));

  return (
    <Shell active="Calendar" bare>
      <div className="sheet-page calendar-page">
        <PageTop title="My Calendar" back="/" backLabel="Back to Home" />
        {fresh && (
          <div className="saved-note" role="status">
            <p>
              <strong>“{fresh.title}” is saved.</strong> To get alerted, add it
              to your phone’s calendar.
            </p>
            <a
              className="button button-small"
              href={`/api/reminders/${fresh.id}/ics`}
            >
              <CalendarPlus size={17} /> Add it
            </a>
          </div>
        )}
        <ul className="calendar-key" aria-label="What the marks mean">
          {mealTypes.map((type) => (
            <li key={type}>
              <i className={`meal-dot ${type}`} />
              {mealTitles[type]}
            </li>
          ))}
          <li>
            <i className="logged-mark" />
            Meal logged
          </li>
        </ul>

        {upcoming.length > 0 && (
          <section className="upcoming" aria-labelledby="upcoming-title">
            <h2 id="upcoming-title">Coming up</h2>
            <ul>
              {upcoming.slice(0, 20).map((r) => (
                <li key={r.id}>
                  <i className={`meal-dot ${r.mealType}`} />
                  <div>
                    <strong>{r.title}</strong>
                    <small>
                      {short(r.next!)} · {clock.format(r.startsAt)}
                      {r.repeat !== "none" &&
                        ` · ${repeatLabels[r.repeat].toLowerCase()}`}
                    </small>
                  </div>
                  <a
                    className="icon-button"
                    href={`/api/reminders/${r.id}/ics`}
                    aria-label={`Add ${r.title} to your phone calendar`}
                    title="Add to phone calendar"
                  >
                    <CalendarPlus size={19} />
                  </a>
                  <DeleteReminder id={r.id} title={r.title} />
                </li>
              ))}
            </ul>
          </section>
        )}

        <ScrollToMonth id={`month-${thisMonth}`} />
        {months.map((month) => (
          <section className="month" id={`month-${month}`} key={month}>
            <h2>{monthName(month)}</h2>
            <div className="weekdays" aria-hidden="true">
              {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
                <span key={i}>{d}</span>
              ))}
            </div>
            {monthGrid(month).map((week, i) => (
              <div className="week" key={i}>
                {week.map((day, j) => {
                  if (!day) return <span key={j} />;
                  const marks = [
                    ...new Set(
                      reminders
                        .filter((r) => occursOn(reminderDay(r), r.repeat, day))
                        .map((r) => r.mealType),
                    ),
                  ];
                  const ate = logged.includes(day);
                  const label = [
                    short(day),
                    ate ? "meal logged" : "",
                    marks.length
                      ? `reminder for ${marks.map((m) => mealTitles[m]).join(", ")}`
                      : "",
                    day > today ? "set a reminder" : "view this day",
                  ]
                    .filter(Boolean)
                    .join(", ");
                  return (
                    <Link
                      key={day}
                      prefetch={false}
                      aria-label={label}
                      aria-current={day === today ? "date" : undefined}
                      className={ate ? "ate" : undefined}
                      href={
                        day > today
                          ? `/calendar/remind?day=${day}`
                          : day === today
                            ? "/"
                            : `/?day=${day}`
                      }
                    >
                      <b>{Number(day.slice(8))}</b>
                      <span>
                        {marks.slice(0, 4).map((m) => (
                          <i key={m} className={`meal-dot ${m}`} />
                        ))}
                      </span>
                    </Link>
                  );
                })}
              </div>
            ))}
          </section>
        ))}
        <div className="action-bar">
          <Link className="big-button" href="/calendar/remind">
            Remind me!
          </Link>
        </div>
      </div>
    </Shell>
  );
}
