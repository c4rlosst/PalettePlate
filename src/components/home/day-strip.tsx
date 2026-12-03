"use client";
import { useLayoutEffect, useRef, useState } from "react";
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
  // A tapped day lights up at once, without waiting for its meals to load.
  const [picked, setPicked] = useState(selected);
  const [loaded, setLoaded] = useState(selected);
  if (loaded !== selected) {
    setLoaded(selected);
    setPicked(selected);
  }
  const strip = useRef<HTMLOListElement>(null);
  const placed = useRef(false);
  useLayoutEffect(() => {
    const list = strip.current;
    const current = list?.querySelector<HTMLElement>("[data-selected]");
    if (!list || !current) return;
    list.scrollTo({
      left: current.offsetLeft - (list.clientWidth - current.offsetWidth) / 2,
      // The first placement jumps; later ones glide, as set in the stylesheet.
      behavior: placed.current ? "auto" : "instant",
    });
    placed.current = true;
  }, [picked]);
  // Recent days share one fixed row, so moving between them can slide.
  const recent = selected >= shiftDay(today, -31);
  const first = recent ? shiftDay(today, -45) : shiftDay(selected, -14);
  // A few days past today keep today centered; they can't be opened.
  const last = recent ? shiftDay(today, 4) : shiftDay(selected, 14);
  const days: string[] = [];
  for (let day = first; day <= last; day = shiftDay(day, 1)) days.push(day);
  return (
    <nav className="day-strip" aria-label="Choose a day">
      <p key={picked.slice(0, 7)}>
        {read(picked, { month: "long", year: "numeric" })}
      </p>
      <ol ref={strip}>
        {days.map((day) => {
          const chosen = day === picked;
          const label = read(day, {
            weekday: "long",
            month: "long",
            day: "numeric",
          });
          const body = (
            <>
              <small aria-hidden="true">
                <span className="short">{read(day, { weekday: "short" })}</span>
                <span className="long">{read(day, { weekday: "long" })}</span>
              </small>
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
                  onNavigate={() => setPicked(day)}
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
