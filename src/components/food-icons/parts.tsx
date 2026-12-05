/**
 * Small pieces shared by the food drawings. Every drawing sits on a 100 x 80
 * canvas, with the ground at about y = 70.
 */
export const ink = {
  leaf: "#6f8a46",
  leafDark: "#4f6b38",
  leafLight: "#91aa60",
  pale: "#c3d193",
  stalk: "#d9e3b4",
  red: "#bf4936",
  redDark: "#8c3226",
  pink: "#d9768a",
  orange: "#da8a32",
  orangeLight: "#f0ae5c",
  yellow: "#e3b844",
  yellowLight: "#f3d985",
  purple: "#6f4a74",
  purpleDark: "#4b3153",
  brown: "#8a5a35",
  brownDark: "#5f3d26",
  tan: "#c39a68",
  beige: "#dcc49a",
  cream: "#f2e6c9",
  white: "#fbf7ec",
  seed: "#3f322a",
};

type Point = [x: number, y: number, turn?: number];

/** A pointed leaf growing from (x, y). */
export function Leaf({
  x,
  y,
  long,
  wide = long * 0.5,
  turn = 0,
  fill = ink.leaf,
  vein = ink.pale,
}: {
  x: number;
  y: number;
  long: number;
  wide?: number;
  turn?: number;
  fill?: string;
  vein?: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      <path
        d={`M0 0C${-wide} ${-long * 0.2} ${-wide * 0.9} ${-long * 0.75} 0 ${-long}C${wide * 0.9} ${-long * 0.75} ${wide} ${-long * 0.2} 0 0Z`}
        fill={fill}
      />
      <path
        d={`M0 -2V${-long * 0.78}`}
        stroke={vein}
        strokeWidth="1.4"
        strokeLinecap="round"
        fill="none"
      />
    </g>
  );
}

/** A curved or straight line, for stems, tendrils and the like. */
export function Line({
  d,
  color = ink.leafDark,
  width = 3,
  opacity,
}: {
  d: string;
  color?: string;
  width?: number;
  opacity?: number;
}) {
  return (
    <path
      d={d}
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
      opacity={opacity}
    />
  );
}

/** The soft highlight that makes a shape look rounded. */
export function Shine({ d, width = 4 }: { d: string; width?: number }) {
  return <Line d={d} color="#fff" width={width} opacity={0.45} />;
}

export function Dots({
  at,
  r = 1.4,
  color = ink.seed,
  opacity,
}: {
  at: Point[];
  r?: number;
  color?: string;
  opacity?: number;
}) {
  return (
    <g fill={color} opacity={opacity}>
      {at.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={r} />
      ))}
    </g>
  );
}

/** Copies of one small drawing, each moved and turned. */
export function Scatter({
  at,
  children,
}: {
  at: Point[];
  children: React.ReactNode;
}) {
  return (
    <>
      {at.map(([x, y, turn = 0], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${turn})`}>
          {children}
        </g>
      ))}
    </>
  );
}

/** Seven resting places for a small heap of seeds or nuts. */
export const heap: Point[] = [
  [50, 24, 8],
  [37, 39, -28],
  [63, 39, 31],
  [27, 57, 16],
  [50, 53, -10],
  [73, 57, -22],
  [39, 63, 42],
];

/** Places for a large heap of very small things. */
export const grains: Point[] = [
  [50, 20, 10],
  [42, 28, -40],
  [58, 29, 35],
  [34, 38, 25],
  [50, 37, -15],
  [66, 39, -35],
  [26, 49, -20],
  [42, 48, 55],
  [58, 49, 15],
  [74, 50, 40],
  [20, 61, 35],
  [35, 60, -5],
  [50, 62, 70],
  [65, 61, -50],
  [80, 62, -15],
];
