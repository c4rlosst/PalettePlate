"use client";
import { useLayoutEffect, useRef } from "react";
import Link from "next/link";
import { shiftDay } from "@/lib/rainbow";

const read = (day: string, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-US", { timeZone: "UTC", ...options }).format(
    new Date(`${day}T00:00:00Z`),
  );

/** Swipeable row of dates with the chosen day held in the middle. */
export function DayStrip({
  selected,
  today,
}: {
  selected: string;
  today: string;
}) {
  const strip = useRef<HTMLOListElement>(null);
  useLayoutEffect(() => {
    const list = strip.current;
    const current = list?.querySelector<HTMLElement>("[data-selected]");
    if (list && current)
      list.scrollLeft =
        current.offsetLeft - (list.clientWidth - current.offsetWidth) / 2;
  }, [selected]);
  const days = Array.from({ length: 29 }, (_, i) => shiftDay(selected, i - 14))
    // A few days past today keep the chosen date centered; they can't be opened.
    .filter((day) => day <= shiftDay(today, 4));
  return (
    <nav className="day-strip" aria-label="Choose a day">
      <p>{read(selected, { month: "long", year: "numeric" })}</p>
      <ol ref={strip}>
        {days.map((day) => {
          const chosen = day === selected;
          const label = read(day, {
            weekday: "long",
            month: "long",
            day: "numeric",
          });
          const body = (
            <>
              {chosen && <small>{read(day, { weekday: "long" })}</small>}
              <strong>{read(day, { day: "numeric" })}</strong>
              {day === today && <i aria-hidden="true" />}
            </>
          );
          return (
            <li key={day} data-selected={chosen || undefined}>
              {day > today ? (
                <span className="day future" aria-hidden="true">
                  {body}
                </span>
              ) : (
                <Link
                  className="day"
                  href={day === today ? "/" : `/?day=${day}`}
                  scroll={false}
                  prefetch={false}
                  aria-label={label}
                  aria-current={chosen ? "date" : undefined}
                >
                  {body}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
