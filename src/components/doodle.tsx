import { useId } from "react";

/** The group's hand-drawn icons, stored in public/icons. */
export type DoodleName =
  | "broken-heart"
  | "broken-heart-filled"
  | "calendar"
  | "check"
  | "gingerbread"
  | "heart"
  | "heart-filled"
  | "house"
  | "house-decorated"
  | "menu"
  | "pencil"
  | "plus"
  | "salad";

export function Doodle({
  name,
  size = 24,
  className = "",
}: {
  name: DoodleName;
  size?: number;
  className?: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/icons/${name}.png`}
      width={size}
      height={size}
      alt=""
      aria-hidden="true"
      draggable={false}
      className={`doodle ${className}`}
    />
  );
}

/*
 * Loose bristles beside a brush stroke: sideways and lengthways offset (as a share
 * of the stroke's width), then where along the stroke each one starts and ends.
 */
const bristles = [
  [-0.8, 0.5, 6, 78],
  [-0.62, -0.7, 34, 100],
  [0.64, 0.6, 0, 62],
  [0.82, -0.5, 22, 94],
  [0.1, -1, 58, 100],
] as const;

function brush(d: string, width: number) {
  return (
    <>
      <path d={d} strokeWidth={width} />
      {bristles.map(([x, y, from, to]) => (
        <path
          key={from}
          d={d}
          pathLength={100}
          strokeWidth="0.65"
          strokeDasharray={`${to - from} 200`}
          strokeDashoffset={-from}
          transform={`translate(${x * width} ${y * width})`}
        />
      ))}
    </>
  );
}

/** A crossed fork and spoon, dry-brushed like the fork in the logo. */
export function UtensilsDoodle({
  size = 24,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  const handle = "M24 20.5C25 27 23.2 35 24.4 44.5";
  const bowl =
    "M24 3.5C19.4 3.8 17.2 8.4 17.8 13C18.4 17.6 21 20.6 24.2 20.5C27.4 20.4 29.9 17.2 30.3 12.8C30.7 8.2 28.4 3.4 24 3.5Z";
  // Each copy needs its own filter: one inside a hidden copy would not paint.
  const filter = `dry-brush-${useId().replace(/[^\w-]/g, "")}`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      stroke="#4a4441"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`doodle ${className}`}
    >
      {/* Roughens every edge, as a dry brush on paper would. */}
      <filter id={filter} x="-20%" y="-20%" width="140%" height="140%">
        <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" />
        <feDisplacementMap in="SourceGraphic" scale="1.5" />
      </filter>
      <g filter={`url(#${filter})`}>
        {/* They cross low on the handles, so the two heads stay apart. */}
        <g transform="rotate(-40 24 30)">
          {brush(
            "M17 4.5C16.7 10 16.2 15 18.4 18C20.8 21.2 27.4 21.2 29.8 18C32 15 31.4 10 31 4.5",
            2.3,
          )}
          {brush("M24 4.8C24.4 9 23.7 14 24 20", 2.1)}
          {brush(handle, 3.3)}
        </g>
        <g transform="rotate(40 24 30)">
          <path d={bowl} fill="#4a4441" strokeWidth="1.2" />
          {brush(bowl, 1.2)}
          {/* Paper showing through the paint. */}
          <path
            d="M21.2 8.5C20.4 11 20.6 14 21.8 16.4M23.4 7.6C22.8 9.4 22.7 11 22.9 12.4"
            stroke="#ebe6dc"
            strokeWidth="0.7"
          />
          {brush(handle, 3.3)}
        </g>
      </g>
    </svg>
  );
}

/** Temporary stand-in until the group draws a chef: same ink, same doubled strokes. */
export function ChefDoodle({ size = 24 }: { size?: number }) {
  const hat =
    "M13 29c-6-1-8-12 1-14 1-8 12-10 15-3 8-5 17 4 11 11-1 3-3 5-6 5l-1 12H15Z";
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      stroke="#443e3a"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="doodle"
    >
      <path d={hat} fill="#fdfaf2" strokeWidth="2.8" />
      <path d={hat} strokeWidth="1" transform="translate(1.2 1)" />
      <path d="M17 35h14" stroke="#b92d49" strokeWidth="2.6" />
      <path d="M19 23v6M27 22v7" strokeWidth="1.8" />
    </svg>
  );
}
