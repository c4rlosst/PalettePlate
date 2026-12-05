import type { ReactNode } from "react";
import { Dots, ink, Leaf, Line, Scatter } from "./parts";

/** A rubber band or tie around a bunch of stems. */
const tie = <rect x="40" y="56" width="20" height="6" rx="3" fill={ink.tan} />;

type Shape = "point" | "heart" | "round" | "jagged" | "frill" | "lobed";

const shapes: Record<Shape, string> = {
  point: "M0 0C-9-4-9-17 0-24C9-17 9-4 0 0Z",
  heart: "M0 0C-6 1-14-6-12-13S-3-21 0-15C3-21 11-20 12-13S6 1 0 0Z",
  round: "M0 0C-12-1-13-20 0-21C13-20 12-1 0 0Z",
  jagged:
    "M0 0L-6-3-5-6-10-8-6-11-9-15-4-16-5-20 0-25 5-20 4-16 9-15 6-11 10-8 5-6 6-3Z",
  frill:
    "M0 0C-8 1-14-5-9-8C-15-11-11-18-7-17C-9-24-2-27 0-23C2-27 9-24 7-17C11-18 15-11 9-8C14-5 8 1 0 0Z",
  lobed:
    "M0 0C-4-2-12 0-11-7C-16-12-9-16-5-13C-9-20-3-25 0-21C3-25 9-20 5-13C9-16 16-12 11-7C12 0 4-2 0 0Z",
};

/** One leaf of a given outline, base at (x, y). */
function Blade({
  at: [x, y, turn, size = 1],
  shape,
  fill,
  vein = ink.pale,
}: {
  at: [number, number, number, number?];
  shape: Shape;
  fill: string;
  vein?: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${size})`}>
      <path d={shapes[shape]} fill={fill} />
      <path d="M0-1V-17" stroke={vein} strokeWidth="1.2" fill="none" />
    </g>
  );
}

/** Leaves on stems gathered at the bottom: the usual market bunch. */
function bunch({
  shape,
  fill = ink.leaf,
  alt = ink.leafDark,
  stem = ink.leafLight,
  vein,
  size = 1,
  tied = true,
  extra,
}: {
  shape: Shape;
  fill?: string;
  alt?: string;
  stem?: string;
  vein?: string;
  size?: number;
  tied?: boolean;
  extra?: ReactNode;
}) {
  return (
    <>
      <Line d="M49 72Q44 52 28 42M50 72V32M51 72Q57 52 72 42M49 70Q40 58 24 57M51 70Q61 58 77 57" color={stem} width={3} />
      <Blade at={[28, 43, -50, size]} shape={shape} fill={alt} vein={vein} />
      <Blade at={[72, 43, 50, size]} shape={shape} fill={alt} vein={vein} />
      <Blade at={[25, 58, -88, size * 0.85]} shape={shape} fill={fill} vein={vein} />
      <Blade at={[76, 58, 88, size * 0.85]} shape={shape} fill={fill} vein={vein} />
      <Blade at={[50, 34, 0, size * 1.12]} shape={shape} fill={fill} vein={vein} />
      <Blade at={[44, 50, -22, size * 0.9]} shape={shape} fill={fill} vein={vein} />
      <Blade at={[57, 50, 24, size * 0.9]} shape={shape} fill={alt} vein={vein} />
      {extra}
      {tied && tie}
    </>
  );
}

/** One upright stem carrying leaves in pairs. */
function sprig({
  shape,
  fill = ink.leaf,
  stem = ink.leafDark,
  size = 1,
  top,
}: {
  shape: Shape;
  fill?: string;
  stem?: string;
  size?: number;
  top?: ReactNode;
}) {
  return (
    <>
      <Line d="M52 73Q47 48 50 18" color={stem} width={3} />
      <Blade at={[49, 60, -72, size]} shape={shape} fill={fill} />
      <Blade at={[50, 56, 74, size]} shape={shape} fill={fill} />
      <Blade at={[48, 42, -58, size * 0.9]} shape={shape} fill={fill} />
      <Blade at={[49, 38, 60, size * 0.9]} shape={shape} fill={fill} />
      {top ?? <Blade at={[50, 22, 2, size * 0.8]} shape={shape} fill={fill} />}
    </>
  );
}

/** Leaves spaced along a slanting vine. */
function vine(shape: Shape, fill: string, size: number, extra?: ReactNode) {
  return (
    <>
      <Line d="M14 67Q40 66 52 44T86 15" width={2.8} />
      <Blade at={[27, 65, -38, size]} shape={shape} fill={fill} />
      <Blade at={[39, 60, 126, size * 0.9]} shape={shape} fill={fill} />
      <Blade at={[49, 49, -52, size]} shape={shape} fill={fill} />
      <Blade at={[61, 34, 112, size * 0.95]} shape={shape} fill={fill} />
      <Blade at={[73, 24, -34, size * 0.8]} shape={shape} fill={fill} />
      <Blade at={[85, 16, 58, size * 0.65]} shape={shape} fill={fill} />
      {extra}
    </>
  );
}

/** A few separate leaves laid side by side. */
function spread(shape: Shape, fill: string, alt: string, extra?: ReactNode) {
  return (
    <>
      <Line d="M50 73L30 55M50 73V50M50 73L70 55" width={2.5} />
      <Blade at={[31, 57, -38, 1.45]} shape={shape} fill={alt} />
      <Blade at={[69, 57, 38, 1.45]} shape={shape} fill={alt} />
      <Blade at={[50, 55, 0, 1.75]} shape={shape} fill={fill} />
      {extra}
    </>
  );
}

function blossom(x: number, y: number, petal: string, heart = ink.yellow) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {[0, 72, 144, 216, 288].map((turn) => (
        <ellipse key={turn} cy="-4.5" rx="3" ry="4.5" transform={`rotate(${turn})`} fill={petal} />
      ))}
      <circle r="2.6" fill={heart} />
    </g>
  );
}

function cabbage() {
  return (
    <>
      <circle cx="50" cy="43" r="27" fill="#9db56c" />
      <path d="M50 70C24 66 18 46 26 27c14 6 23 22 24 43" fill={ink.leaf} />
      <path d="M50 70c26-4 32-24 24-43-14 6-23 22-24 43" fill={ink.leafLight} />
      <path d="M50 66C37 52 37 30 50 18c13 12 13 34 0 48" fill={ink.pale} />
      <Line d="M50 62V28M50 46l-7-7M50 41l7-8M31 36q7 12 15 27M69 36q-7 12-15 27" color={ink.cream} width={1.5} />
    </>
  );
}

function lettuce() {
  return (
    <>
      <Blade at={[44, 69, -52, 2]} shape="frill" fill={ink.leaf} />
      <Blade at={[56, 69, 52, 2]} shape="frill" fill={ink.leaf} />
      <Blade at={[46, 70, -22, 2.25]} shape="frill" fill={ink.leafLight} />
      <Blade at={[54, 70, 24, 2.25]} shape="frill" fill={ink.leafLight} />
      <Blade at={[50, 70, 0, 1.9]} shape="frill" fill="#b2cb70" vein={ink.cream} />
    </>
  );
}

/** Bok choy and its cousins: pale thick stalks under rounded leaves. */
function bokChoy(heads: number) {
  const head = (x: number, turn: number, size: number) => (
    <g transform={`translate(${x} 72) rotate(${turn}) scale(${size})`}>
      <ellipse cx="-11" cy="-44" rx="11" ry="17" transform="rotate(-28 -11 -44)" fill={ink.leafDark} />
      <ellipse cx="11" cy="-44" rx="11" ry="17" transform="rotate(28 11 -44)" fill={ink.leafDark} />
      <ellipse cy="-52" rx="11" ry="17" fill={ink.leaf} />
      <path d="M-4-1C-18-6-15-25-13-38l7 2C-5-24-3-14 0-8 3-14 5-24 6-36l7-2C15-25 18-6 4-1z" fill={ink.white} />
      <path d="M-4-2V-40q4-6 8 0V-2z" fill={ink.cream} />
    </g>
  );
  return heads === 1 ? (
    head(50, 0, 1)
  ) : (
    <>
      {head(32, -18, 0.68)}
      {head(68, 18, 0.68)}
      {head(50, 0, 0.82)}
    </>
  );
}

function wongbok() {
  return (
    <>
      <path d="M50 74C27 72 29 47 33 26c1-9 7-4 9-12 4-8 12-6 15 0 5 6 10 1 11 12 4 21 5 46-18 48" fill={ink.pale} />
      <path d="M50 73c-12-6-12-30-8-49 8 3 12-8 17 1 5 18 5 42-9 48" fill="#e4eec0" />
      <Line d="M50 71V28M50 56l-9-13M50 48l9-12M50 38l-6-9M40 68q-8-16-5-36M61 68q8-16 5-36" color={ink.white} width={2.4} />
    </>
  );
}

function celery(thick: boolean) {
  const width = thick ? 7 : 3;
  return (
    <>
      <Line d="M46 72Q42 50 32 28M50 72V24M54 72Q58 50 69 28" color={ink.leafLight} width={width} />
      {!thick && <Line d="M43 72Q32 54 22 42M57 72Q68 54 78 42" color={ink.leafLight} width={width} />}
      <Blade at={[31, 30, -28, 0.95]} shape="lobed" fill={ink.leaf} />
      <Blade at={[50, 27, 0, 1.05]} shape="lobed" fill={ink.leafDark} />
      <Blade at={[70, 30, 30, 0.95]} shape="lobed" fill={ink.leaf} />
      {!thick && (
        <>
          <Blade at={[22, 44, -62, 0.75]} shape="lobed" fill={ink.leafDark} />
          <Blade at={[78, 44, 62, 0.75]} shape="lobed" fill={ink.leafDark} />
        </>
      )}
      {thick && <path d="M38 72q-5-16-2-24l8 2 2 20zM62 72q5-16 2-24l-8 2-2 20z" fill={ink.stalk} />}
      {tie}
    </>
  );
}

/** Long flat or thin blades rising from one base. */
function blades(
  paths: string[],
  colors: string[],
  width: number,
  base?: ReactNode,
) {
  return (
    <>
      {paths.map((d, i) => (
        <Line key={d} d={d} color={colors[i % colors.length]} width={width} />
      ))}
      {base}
    </>
  );
}

function lemongrass() {
  return (
    <>
      <Line d="M44 46Q34 24 17 15M50 44Q50 20 42 7M56 46Q64 22 83 13M53 45Q57 28 66 9" color={ink.leaf} width={3.5} />
      <path d="M40 73c-6-8-2-24 2-32h6l2 28zM50 74c-2-12 0-26 1-33h7c5 10 6 24-1 33z" fill={ink.stalk} />
      <path d="M45 73c-3-14-2-28 0-34h9c2 8 3 22 0 34z" fill="#eef0cd" />
      <Line d="M49 70V42M43 70q-2-12 2-26M57 70q2-12-2-26" color={ink.leafLight} width={1.2} />
      {tie}
    </>
  );
}

function leek() {
  return (
    <>
      <path d="M46 44C36 30 28 22 13 22c13 8 18 18 26 30zM54 44c10-14 18-22 33-22-13 8-18 18-26 30z" fill={ink.leafDark} />
      <path d="M44 44C40 26 42 16 50 6c8 10 10 20 6 38z" fill={ink.leaf} />
      <path d="M40 44h20l-3 26q-7 6-14 0z" fill={ink.white} />
      <path d="M40 44h20l-1 8H41z" fill={ink.stalk} />
      <Line d="M45 72l-4 4M50 73v4M55 72l4 4" color={ink.tan} width={1.5} />
    </>
  );
}

function springOnion() {
  return (
    <>
      <Line d="M38 62Q32 36 18 14M46 62Q45 32 36 8M54 62Q57 32 66 9M62 62Q68 38 84 18" color={ink.leaf} width={4.5} />
      {[38, 46, 54, 62].map((x) => (
        <g key={x}>
          <ellipse cx={x} cy="64" rx="4.5" ry="9" fill={ink.white} />
          <path d={`M${x - 2} 72l-2 4M${x + 2} 72l2 4`} stroke={ink.tan} strokeWidth="1.2" />
        </g>
      ))}
    </>
  );
}

function garlicGreens() {
  return (
    <>
      <path d="M46 60C34 42 28 28 12 20c20 2 32 16 40 36zM52 58C44 36 44 22 52 7c8 17 8 33 4 51zM55 60c8-20 20-34 35-36-13 10-22 22-29 38z" fill={ink.leafLight} />
      <Line d="M49 58Q40 36 22 23M53 56Q50 34 52 14M57 58Q66 40 82 28" color={ink.leaf} width={1.4} />
      <ellipse cx="52" cy="65" rx="12" ry="9" fill={ink.white} />
      <Line d="M47 58q-3 8 1 15M57 58q3 8-1 15" color={ink.tan} width={1.2} />
    </>
  );
}

function fern() {
  const curl = (x: number, y: number, flip: number, size: number) => (
    <g transform={`translate(${x} ${y}) scale(${flip * size} ${size})`}>
      <Line d="M0 40C-1 20 0 4 8-3s19-1 17 8-14 9-13 2" color={ink.leaf} width={5.5} />
      <Dots at={[[-5, 30], [4, 22], [-5, 14], [3, 8], [1, -5], [12, -10], [23, -6], [29, 3]]} r={2.4} color={ink.leafLight} />
    </g>
  );
  return (
    <>
      {curl(30, 38, -1, 0.8)}
      {curl(68, 40, 1, 0.76)}
      {curl(46, 23, 1, 1.2)}
    </>
  );
}

function waterClover() {
  const clover = (x: number, y: number, size: number) => (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      {[45, 135, 225, 315].map((turn) => (
        <Blade key={turn} at={[0, 0, turn, 0.8]} shape="heart" fill={ink.leaf} />
      ))}
      <circle r="2.2" fill={ink.pale} />
    </g>
  );
  return (
    <>
      <Line d="M50 74Q40 52 31 31M50 74Q60 56 70 38M50 74V54" width={2.4} />
      {clover(31, 30, 1.1)}
      {clover(70, 37, 0.95)}
      {clover(50, 54, 0.7)}
    </>
  );
}

function watercress() {
  return (
    <>
      <Line d="M48 73Q40 50 24 32M50 73V22M52 73Q62 50 77 34" width={2.2} />
      <Scatter
        at={[[24, 31], [30, 44], [36, 34], [41, 54], [34, 58], [50, 21], [43, 30], [57, 33], [50, 44], [76, 33], [68, 41], [66, 55], [59, 56], [74, 52]]}
      >
        <ellipse rx="6.5" ry="5.5" fill={ink.leaf} />
        <path d="M-3 0h6" stroke={ink.pale} strokeWidth="1" />
      </Scatter>
    </>
  );
}

function moringaLeaves() {
  const frond = (x: number, y: number, turn: number, size: number) => (
    <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${size})`}>
      <Line d="M0 0V-48" width={1.8} />
      {[-10, -21, -32, -43].map((at) => (
        <g key={at} fill={ink.leaf}>
          <ellipse cx="-7" cy={at} rx="6" ry="4" transform={`rotate(25 -7 ${at})`} />
          <ellipse cx="7" cy={at} rx="6" ry="4" transform={`rotate(-25 7 ${at})`} />
        </g>
      ))}
      <ellipse cy="-52" rx="4" ry="6" fill={ink.leafLight} />
    </g>
  );
  return (
    <>
      {frond(48, 72, -48, 0.9)}
      {frond(52, 72, 48, 0.9)}
      {frond(50, 73, 0, 1.12)}
    </>
  );
}

function bayLeaves() {
  return (
    <>
      <Leaf x={20} y={68} long={66} wide={19} turn={38} fill="#8a9358" vein={ink.beige} />
      <Leaf x={78} y={70} long={60} wide={18} turn={-30} fill="#6f7a47" vein={ink.beige} />
      <Line d="M34 51l-9-2M40 43l-2-10M46 37l11 1M71 55l10-5M65 45l-9-4" color={ink.beige} width={1.1} />
    </>
  );
}

function butterflyLeaf() {
  return (
    <>
      <Line d="M50 74V58" width={3.5} />
      <path d="M50 62C26 70 8 52 14 32c6-18 28-20 36-4 8-16 30-14 36 4 6 20-12 38-36 30" fill={ink.leaf} />
      <Line d="M50 60V31M50 59Q36 48 24 28M50 59Q64 48 76 28M50 61Q34 60 18 45M50 61Q66 60 82 45" color={ink.pale} width={1.5} />
    </>
  );
}

function alukonCatkins() {
  const catkin = (d: string) => (
    <>
      <path d={d} stroke={ink.leafLight} strokeWidth="9" strokeLinecap="round" fill="none" />
      <path d={d} stroke={ink.pale} strokeWidth="7" strokeLinecap="round" strokeDasharray="0.5 7" fill="none" />
    </>
  );
  return (
    <>
      <Line d="M16 16q34-4 68 2" color={ink.brown} width={4} />
      {catkin("M31 20q-8 20 2 46")}
      {catkin("M50 19q8 22-2 51")}
      {catkin("M69 20q10 16 0 40")}
      <Leaf x={78} y={17} long={20} turn={110} />
    </>
  );
}

function sesbaniaFlower() {
  const flower = (x: number, y: number, turn: number) => (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      <path d="M0 0C-17 6-20 31-7 45c2-11 6-14 9-15 11-4 12-22-2-30" fill={ink.white} />
      <path d="M0 4C8 18 5 36-6 44c0-14 0-28 6-40" fill={ink.cream} />
      <path d="M-5-5q8-6 12 2-4 7-10 5z" fill={ink.leafLight} />
    </g>
  );
  return (
    <>
      <Line d="M14 12q36-6 72 6" width={3} />
      {flower(33, 17, 20)}
      {flower(68, 20, -12)}
      <Leaf x={50} y={13} long={18} turn={168} />
    </>
  );
}

function bagbagkong() {
  const pod = (x: number, y: number, turn: number) => (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      <path d="M0 0C-12 10-11 28 0 40 11 28 12 10 0 0" fill={ink.leafLight} />
      <path d="M0 4v32" stroke={ink.pale} strokeWidth="1.6" />
    </g>
  );
  return (
    <>
      <Line d="M14 15q36 8 72-2" width={3} />
      {pod(30, 20, 18)}
      {pod(52, 24, -2)}
      {pod(73, 17, -24)}
      <Leaf x={44} y={19} long={18} turn={22} fill={ink.leafDark} />
    </>
  );
}

function tabonTabon() {
  return (
    <>
      <ellipse cx="34" cy="43" rx="19" ry="24" transform="rotate(-18 34 43)" fill="#77703f" />
      <Dots at={[[28, 31], [39, 36], [26, 47], [38, 52], [31, 60]]} r={1.8} color={ink.beige} />
      <circle cx="66" cy="53" r="18" fill="#77703f" />
      <circle cx="66" cy="53" r="13" fill={ink.beige} />
      <Line d="M66 42q-8 11 0 22M66 47q7 6 1 13" color={ink.brown} width={2} />
      <Leaf x={36} y={22} long={18} turn={55} />
    </>
  );
}

export const greens: Record<string, ReactNode> = {
  repolyo: cabbage(),
  letsugas: lettuce(),
  pechay: bokChoy(1),
  "pechay-na-native": bokChoy(3),
  "pechay-baguio": wongbok(),
  kangkong: bunch({ shape: "point", stem: "#a9c06f", size: 1.05 }),
  spinach: bunch({ shape: "round", fill: "#587a3c", alt: ink.leafDark }),
  mustasa: bunch({ shape: "frill", fill: "#8caa4c", alt: ink.leaf, vein: ink.cream }),
  "chay-sim": bunch({
    shape: "round",
    fill: ink.leaf,
    alt: ink.leafLight,
    stem: ink.stalk,
    extra: (
      <>
        {blossom(41, 15, ink.yellow, ink.orange)}
        {blossom(61, 20, ink.yellow, ink.orange)}
      </>
    ),
  }),
  kulitis: bunch({ shape: "point", fill: ink.leaf, alt: "#8c4a5c", stem: "#9c4b52", vein: "#d79aa6" }),
  parsley: bunch({ shape: "frill", fill: "#5c8238", alt: ink.leafDark, size: 0.85 }),
  wansoy: bunch({ shape: "lobed", fill: ink.leafLight, alt: ink.leaf, size: 0.88 }),
  saluyot: sprig({ shape: "jagged", size: 1.15 }),
  basil: sprig({ shape: "round", fill: "#5f8b3d", size: 1.1 }),
  "yerba-buena": sprig({ shape: "jagged", fill: ink.leafLight, stem: "#7c5a50", size: 0.92 }),
  sangig: sprig({
    shape: "point",
    fill: ink.leaf,
    stem: ink.purple,
    top: <Dots at={[[50, 10], [45, 15], [55, 16], [47, 22], [54, 24], [50, 28]]} r={3.2} color={ink.purple} />,
  }),
  "bawing-sulasi": sprig({
    shape: "jagged",
    fill: ink.leafDark,
    stem: ink.purple,
    size: 0.95,
    top: <Dots at={[[50, 9], [48, 16], [53, 22]]} r={3} color="#b58ab8" />,
  }),
  talinum: sprig({
    shape: "round",
    fill: ink.leafLight,
    size: 0.95,
    top: (
      <>
        {blossom(42, 14, ink.pink)}
        {blossom(61, 20, ink.pink)}
      </>
    ),
  }),
  watercress: watercress(),
  "chinese-malunggay": moringaLeaves(),
  alugbati: vine("heart", ink.leafDark, 1.35, <Dots at={[[56, 56], [61, 60], [55, 63]]} r={3.4} color={ink.purple} />),
  kulibangbang: butterflyLeaf(),
  laurel: bayLeaves(),
  pako: fern(),
  "apat-apat": waterClover(),
  kintsay: celery(true),
  kinchay: celery(false),
  tanglad: lemongrass(),
  leeks: leek(),
  "sibuyas-mura": springOnion(),
  "dahon-ng-bawang": garlicGreens(),
  kutsay: blades(
    ["M42 72Q34 40 18 18", "M46 72Q42 36 34 11", "M50 72V8", "M54 72Q58 36 66 13", "M58 72Q66 40 82 22", "M48 72Q46 44 52 24"],
    [ink.leaf, ink.leafDark],
    2.6,
    <>
      {blossom(50, 10, "#d9c3e0")}
      {tie}
    </>,
  ),
  pandan: blades(
    ["M46 74Q40 48 15 27", "M54 74Q60 48 85 29", "M48 74Q42 40 31 11", "M52 74Q58 40 69 10", "M50 74V15"],
    [ink.leaf, ink.leafDark, ink.leafLight],
    7,
    <path d="M40 74q10-16 20 0z" fill={ink.stalk} />,
  ),
  alucon: alukonCatkins(),
  katuray: sesbaniaFlower(),
  bagbagkong: bagbagkong(),
  "tabon-tabon": tabonTabon(),

  // Local greens without a well-known silhouette: each gets its own leaf mix.
  "pao-galiang": spread("lobed", ink.leaf, ink.leafDark),
  likway: spread("heart", ink.leafLight, ink.leaf),
  sabidokong: spread("jagged", ink.leaf, ink.leafLight),
  ballaiba: spread("round", ink.leafDark, ink.leaf, blossom(66, 22, ink.white)),
  camangeg: spread("frill", ink.leaf, ink.leafDark),
  alubihod: vine("round", ink.leaf, 0.95, blossom(70, 56, ink.yellow, ink.orange)),
  tawri: vine("jagged", ink.leafDark, 1),
  sugodsugod: vine("point", ink.leaf, 1.1),
  agitway: vine("lobed", ink.leafLight, 1.05),
  lupo: bunch({ shape: "point", fill: ink.leafLight, alt: ink.leaf, size: 0.72, tied: false }),
  papait: bunch({
    shape: "point",
    fill: ink.leaf,
    alt: ink.leafLight,
    stem: "#8d7a4c",
    size: 0.55,
    extra: <Dots at={[[38, 26], [63, 27], [16, 52], [85, 50], [52, 62]]} r={2.2} color={ink.white} />,
  }),
  samsamping: sprig({
    shape: "round",
    fill: ink.leafDark,
    size: 0.8,
    top: blossom(50, 19, "#5a6fa8", ink.yellowLight),
  }),
  "sayung-sayong": sprig({ shape: "heart", fill: ink.leafLight, size: 1.15 }),
};
