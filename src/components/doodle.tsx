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
