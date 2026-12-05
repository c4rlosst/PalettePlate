import { colours, colourLabels, type Colour } from "@/lib/rainbow";
import { Doodle } from "@/components/doodle";

const centre = 100;
const radius = 84;
const point = (turn: number) => {
  const angle = turn * Math.PI * 2;
  const x = centre + radius * Math.sin(angle);
  const y = centre - radius * Math.cos(angle);
  return `${x.toFixed(2)} ${y.toFixed(2)}`;
};

/** A plate divided by the colors eaten that day. */
export function PlateChart({
  foods,
  rainbowCount,
  isToday,
  showGoal = true,
}: {
  foods: { colour: Colour }[];
  rainbowCount: number;
  isToday: boolean;
  /** Visitors have nothing to count yet, so they get the plate alone. */
  showGoal?: boolean;
}) {
  const counts = colours
    .map((colour) => ({
      colour,
      count: foods.filter((f) => f.colour === colour).length,
    }))
    .filter((c) => c.count);
  const total = foods.length;
  const slices = counts.map((slice, index) => {
    const before = counts.slice(0, index).reduce((n, c) => n + c.count, 0);
    return {
      ...slice,
      from: before / total,
      to: (before + slice.count) / total,
    };
  });
  const summary = total
    ? `Colors on your plate: ${counts.map((c) => `${colourLabels[c.colour]} ${c.count}`).join(", ")}.`
    : "Your plate is empty.";
  const goalMet = rainbowCount >= 4;

  return (
    <section className="plate-area" aria-label="Color plate">
      <div className="plate">
        <svg viewBox="0 0 200 200" role="img" aria-label={summary}>
          <circle cx="100" cy="100" r="97" className="plate-rim" />
          <circle cx="100" cy="100" r="92" className="plate-ring" />
          {!total && (
            <circle cx="100" cy="100" r={radius} className="plate-empty" />
          )}
          {slices.length === 1 && (
            <circle
              cx="100"
              cy="100"
              r={radius}
              className={`slice ${slices[0].colour}`}
            />
          )}
          {slices.length > 1 &&
            slices.map((s) => (
              <path
                key={s.colour}
                className={`slice ${s.colour}`}
                d={`M100 100 L${point(s.from)} A${radius} ${radius} 0 ${s.to - s.from > 0.5 ? 1 : 0} 1 ${point(s.to)} Z`}
              />
            ))}
        </svg>
        {total ? (
          <span className="plate-grain" aria-hidden="true" />
        ) : (
          <p className="plate-hint">
            {isToday ? "Nothing on your plate yet" : "Nothing logged that day"}
          </p>
        )}
      </div>
      {total > 0 && (
        <ul className="plate-legend">
          {counts.map((c) => (
            <li key={c.colour}>
              <i className={`mini-dot ${c.colour}`} />
              {colourLabels[c.colour]}
              <b>{c.count}</b>
            </li>
          ))}
        </ul>
      )}
      {showGoal && (
        <div className={`goal ${goalMet ? "met" : ""}`}>
          <span className="goal-marks" aria-hidden="true">
            {[0, 1, 2, 3].map((n) => (
              <span key={n}>
                {n < rainbowCount && <Doodle name="check" size={18} />}
              </span>
            ))}
          </span>
          <p>
            {goalMet
              ? `${rainbowCount} rainbow colors. Goal reached!`
              : `${rainbowCount} of 4 rainbow colors`}
            <small>
              Fruits and vegetables count; rice, grains and nuts don&apos;t.
            </small>
          </p>
        </div>
      )}
    </section>
  );
}
