import type { ReactNode } from "react";
import { Dots, ink, Leaf, Line, Scatter, Shine } from "./parts";

// Bananas

/** One banana curving down from its stem at (0, 0). */
function finger(turn: number, long: number, thick: number, fill: string) {
  return (
    <g transform={`rotate(${turn})`}>
      <path
        d={`M-3 0C${-thick - 6} ${long * 0.4} ${-thick * 0.6} ${long * 0.85} ${thick} ${long}C${thick * 0.7} ${long * 0.65} ${thick * 0.4} ${long * 0.3} 4 0Z`}
        fill={fill}
      />
      <path d={`M${thick - 2} ${long - 2}l4 3`} stroke={ink.brownDark} strokeWidth="2.6" strokeLinecap="round" />
    </g>
  );
}

function bananas(
  x: number,
  y: number,
  hand: { turn: number; long: number; thick: number; fill: string }[],
) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {hand.map((b) => (
        <g key={b.turn}>{finger(b.turn, b.long, b.thick, b.fill)}</g>
      ))}
      <path d="M-6 3l1-12h9l2 12z" fill="#6d6a3c" />
    </g>
  );
}

const hand = (
  turns: number[],
  long: number,
  thick: number,
  fills: string[],
) => turns.map((turn, i) => ({ turn, long, thick, fill: fills[i % fills.length] }));

function saba() {
  const one = (x: number, turn: number, fill: string) => (
    <g transform={`translate(${x} 18) rotate(${turn})`}>
      <path d="M-6 0C-16 12-16 36-5 48l9 1C14 36 14 14 6 0Z" fill={fill} />
      <path d="M-1 3C-7 16-7 32-2 46" stroke={ink.brown} strokeWidth="1.4" fill="none" opacity=".6" />
      <path d="M-1 47v6" stroke={ink.brownDark} strokeWidth="3" strokeLinecap="round" />
    </g>
  );
  return (
    <>
      {one(32, 26, "#cfa93c")}
      {one(68, -22, "#cfa93c")}
      {one(50, 3, ink.yellow)}
      <path d="M30 20q20-15 42-1l-3 5q-18-8-36 0z" fill="#6d6a3c" />
    </>
  );
}

// Round and oval fruit

function stemLeaf(x: number, y: number) {
  return (
    <>
      <Line d={`M${x} ${y + 3}q0-8 4-11`} color={ink.brownDark} width={2.8} />
      <Leaf x={x + 2} y={y - 3} long={18} wide={9} turn={64} />
    </>
  );
}

/** A round fruit with a stem and leaf. */
function orb(fill: string, rx: number, ry: number, detail?: ReactNode, top = true) {
  const cy = 70 - ry;
  return (
    <>
      <ellipse cx="50" cy={cy} rx={rx} ry={ry} fill={fill} />
      <Shine d={`M${50 - rx * 0.62} ${cy - ry * 0.3}q${-rx * 0.18} ${ry * 0.35} 0 ${ry * 0.65}`} width={4.5} />
      {detail}
      {top && stemLeaf(50, cy - ry)}
    </>
  );
}

/** A whole fruit on the left and a cut half on the right. */
function halved({
  skin,
  flesh,
  rind = skin,
  centre,
}: {
  skin: string;
  flesh: string;
  rind?: string;
  centre: ReactNode;
}) {
  return (
    <>
      <circle cx="34" cy="40" r="21" fill={skin} />
      <Shine d="M21 33q-4 7 0 14" />
      {stemLeaf(34, 19)}
      <circle cx="64" cy="50" r="21" fill={rind} />
      <circle cx="64" cy="50" r="16.5" fill={flesh} />
      <g transform="translate(64 50)">{centre}</g>
    </>
  );
}

/** Wedges around a middle, as in cut citrus. */
const segments = (color: string, r = 14) => (
  <>
    {[0, 45, 90, 135, 180, 225, 270, 315].map((turn) => (
      <path key={turn} d={`M0 -2L${-r * 0.32} ${-r + 2}Q0 ${-r - 1} ${r * 0.32} ${-r + 2}Z`} transform={`rotate(${turn})`} fill={color} />
    ))}
    <circle r="2.2" fill={ink.white} />
  </>
);

const pips = (color: string, at: [number, number][], r = 2.4) => <Dots at={at} r={r} color={color} />;

/** Small fruit hanging together from a twig. */
function cluster({
  fill,
  alt = fill,
  rx = 8,
  ry = rx,
  at,
  detail,
}: {
  fill: string;
  alt?: string;
  rx?: number;
  ry?: number;
  at: [number, number][];
  detail?: ReactNode;
}) {
  return (
    <>
      <Line d="M50 6v14" color={ink.brown} width={3} />
      {at.map(([x, y], i) => (
        <g key={i}>
          <Line d={`M50 14Q${(x + 50) / 2} 16 ${x} ${y - ry + 2}`} color={ink.brown} width={1.5} />
          <g transform={`translate(${x} ${y})`}>
            <ellipse rx={rx} ry={ry} fill={i % 3 ? fill : alt} />
            <path d={`M${-rx * 0.55} ${-ry * 0.15}q0 ${-ry * 0.45} ${rx * 0.5} ${-ry * 0.55}`} stroke="#fff" strokeWidth="1.6" fill="none" opacity=".5" strokeLinecap="round" />
            {detail}
          </g>
        </g>
      ))}
      <Leaf x={51} y={11} long={22} wide={10} turn={68} />
    </>
  );
}

function grapes(fill: string, alt: string, at: [number, number][]) {
  return cluster({ fill, alt, rx: 8.2, at });
}

/** Berries made of many little round parts. */
function berry(x: number, y: number, fill: string, tall: boolean) {
  const rows = tall
    ? [[-4, 4], [-8, 0, 8], [-8, 0, 8], [-8, 0, 8], [-4, 4], [0]]
    : [[-6, 2], [-10, -2, 6], [-12, -4, 4, 12], [-10, -2, 6], [-6, 2]];
  return (
    <g transform={`translate(${x} ${y})`}>
      {rows.map((row, r) =>
        row.map((dx) => (
          <g key={`${r}${dx}`}>
            <circle cx={dx} cy={r * 7} r="5" fill={fill} />
            <circle cx={dx - 1.5} cy={r * 7 - 1.5} r="1.2" fill="#fff" opacity=".5" />
          </g>
        )),
      )}
      <path d="M-9-2q9-9 18 0-9 4-18 0" fill={ink.leafDark} />
      <path d="M0-5v-8" stroke={ink.leafDark} strokeWidth="2.5" strokeLinecap="round" />
    </g>
  );
}

function mango(shape: "round" | "small" | "long", skin: string, blush: string) {
  const body = {
    round: "M60 17c24 7 24 45-8 52-25 5-39-14-26-27 10-10 10-27 34-25",
    small: "M54 25c20-3 29 20 16 33-14 13-40 11-43-6-2-14 12-25 27-27",
    long: "M70 13c17 13 3 38-20 50-17 9-33 11-35 4-1-6 12-10 18-21 8-16 18-38 37-33",
  }[shape];
  const stem = { round: "M60 18l3-10", small: "M55 26l2-11", long: "M70 14l6-8" }[shape];
  return (
    <>
      <path d={body} fill={skin} />
      <path d={shape === "long" ? "M58 24q-12 10-18 24" : "M60 28q10 10 4 24"} stroke={blush} strokeWidth="8" strokeLinecap="round" fill="none" opacity=".55" />
      <Line d={stem} color={ink.brownDark} width={3} />
      <Leaf x={shape === "long" ? 71 : shape === "small" ? 56 : 61} y={shape === "small" ? 22 : 14} long={22} wide={10} turn={-72} />
    </>
  );
}

function pineapple() {
  return (
    <>
      <path d="M50 29C38 24 33 16 34 8c8 3 11 9 12 13 0-8 1-14 4-18 4 5 5 11 4 18 2-5 5-10 13-13 1 9-5 17-17 21" fill={ink.leafDark} />
      <ellipse cx="50" cy="49" rx="21" ry="24" fill={ink.yellow} />
      <Line d="M33 36l28 32M30 49l20 22M44 27l27 30M67 36L39 68M70 49L50 71M56 27L29 57" color={ink.brown} width={1.2} opacity={0.65} />
    </>
  );
}

function abiu() {
  return (
    <>
      <path d="M50 13c3 8 25 14 25 34 0 15-11 23-25 23S25 62 25 47c0-20 22-26 25-34" fill={ink.yellow} />
      <Shine d="M33 40q-4 9 0 18" width={5} />
      <Line d="M50 15q-2-6 4-9" color={ink.brownDark} width={3} />
      <Leaf x={73} y={68} long={30} wide={11} turn={52} />
    </>
  );
}

function custardApple() {
  return (
    <>
      <path d="M50 24c9-10 31-2 29 17-2 18-19 29-29 29S23 59 21 41c-2-19 20-27 29-17" fill="#a9754d" />
      <Line d="M34 28l7 10-9 9 8 11M53 26l-6 12 9 10-8 12M68 30l-7 10 9 9-10 12M41 38h6M56 48h14M32 47h-10M48 60h8" color="#d9ad82" width={1.4} />
      {stemLeaf(50, 21)}
    </>
  );
}

function sweetsop() {
  return (
    <>
      <g fill="#8c9a63">
        <circle cx="50" cy="46" r="21" />
        {[[50, 25], [36, 28], [64, 28], [28, 40], [72, 40], [28, 54], [72, 54], [38, 65], [62, 65], [50, 68]].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="7.5" />
        ))}
      </g>
      <g fill="#b3bf88">
        {[[50, 28], [37, 33], [63, 33], [44, 42], [57, 42], [32, 47], [68, 47], [38, 56], [51, 55], [64, 57], [50, 66]].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="4" />
        ))}
      </g>
      <Line d="M50 19V9" color={ink.brownDark} width={3.5} />
    </>
  );
}

function jamaicanCherry() {
  const one = (x: number, y: number) => (
    <>
      <circle cx={x} cy={y} r="11" fill={ink.red} />
      <circle cx={x - 4} cy={y - 4} r="2.6" fill="#fff" opacity=".5" />
      <path d={`M${x - 5} ${y - 10}l5 4 5-4`} stroke={ink.leafDark} strokeWidth="2.2" fill="none" />
    </>
  );
  return (
    <>
      <Line d="M14 15q38 14 72-4" color={ink.brown} width={3} />
      <Line d="M33 21l-2 22M58 21l6 32" width={1.8} />
      <Leaf x={46} y={21} long={30} wide={10} turn={142} />
      <Leaf x={70} y={17} long={26} wide={9} turn={112} fill={ink.leafDark} />
      {one(30, 53)}
      {one(65, 61)}
    </>
  );
}

function avocado() {
  return (
    <>
      <path d="M32 12c10 0 8 15 17 27 12 17 1 31-17 31S3 56 15 39c9-12 7-27 17-27" fill={ink.leafDark} transform="translate(2 0)" />
      <path d="M68 10c10 0 8 15 17 27 12 18 1 33-17 33S39 55 51 37c9-12 7-27 17-27" fill={ink.leafDark} />
      <path d="M68 15c6 0 5 13 13 25 9 14 1 26-13 26S46 54 55 40c8-12 7-25 13-25" fill="#d6dd8c" />
      <circle cx="68" cy="49" r="11" fill={ink.brown} />
      <circle cx="65" cy="45" r="3" fill="#fff" opacity=".35" />
      <Shine d="M22 42q-6 9-2 18" />
    </>
  );
}

function starFruit() {
  return (
    <>
      <path d="M31 8c13 6 18 24 13 38-3 9-8 15-13 18-7-5-13-15-14-28C17 22 22 12 31 8" fill={ink.yellow} />
      <Line d="M31 10q-6 26 0 52M31 12q10 22 4 46" color="#b98d25" width={1.8} />
      <path d="M66 24l6 18 19 2-15 12 6 19-16-11-16 11 6-19-15-12 19-2z" fill={ink.yellow} strokeLinejoin="round" stroke={ink.yellow} strokeWidth="4" transform="translate(0 -2)" />
      <path d="M66 31l4 13 12 2-10 8 4 12-10-7-10 7 4-12-10-8 12-2z" fill={ink.yellowLight} />
      <circle cx="66" cy="50" r="2.4" fill={ink.brown} />
    </>
  );
}

function breadfruit() {
  return (
    <>
      <ellipse cx="50" cy="45" rx="24" ry="25" fill="#92a653" />
      <Line d="M38 25l8 8-8 9-9-9zM62 25l8 8-8 9-8-9zM50 37l8 9-8 8-8-8zM37 49l9 8-8 9-8-8zM63 49l8 9-8 8-9-9z" color={ink.pale} width={1.3} />
      <Line d="M50 20V9" color={ink.brownDark} width={3.5} />
      <Leaf x={52} y={15} long={30} wide={15} turn={78} fill={ink.leafDark} />
    </>
  );
}

function manilaTamarind() {
  const pod = "M24 22C60 4 90 28 74 52S36 66 34 48s20-24 28-13";
  return (
    <>
      <Line d={pod} color={ink.pink} width={14} />
      <path d={pod} stroke={ink.red} strokeWidth="9" strokeLinecap="round" strokeDasharray="1 15" fill="none" />
      <Line d="M24 22L12 18" color={ink.brown} width={3} />
      <Dots at={[[17, 62], [28, 69]]} r={5} color={ink.seed} />
      <Dots at={[[17, 58], [28, 65]]} r={3.5} color={ink.white} />
    </>
  );
}

function eggfruit() {
  return (
    <>
      <path d="M72 10c9 14 6 32-4 43-11 14-35 24-44 12s2-24 17-33c13-8 18-19 31-22" fill="#e39f2e" />
      <Shine d="M39 45q-12 9-9 18" width={5} />
      <path d="M62 13q9-4 15 3-8 4-15-3" fill={ink.leafDark} />
      <Line d="M72 11l4-8" color={ink.brownDark} width={3} />
    </>
  );
}

function dragonFruit() {
  return (
    <>
      <ellipse cx="50" cy="45" rx="22" ry="25" fill="#c63f6c" />
      <path d="M31 33C18 29 16 19 17 12c9 4 17 9 21 15M69 33c13-4 15-14 14-21-9 4-17 9-21 15M29 51c-13 2-18-5-20-11 9-1 17 1 22 4M71 51c13 2 18-5 20-11-9-1-17 1-22 4M43 22C40 14 43 8 50 3c7 5 10 11 7 19" fill={ink.leafLight} />
      <path d="M38 45q-6 11-14 12 5 6 18-2zM62 45q6 11 14 12-5 6-18-2zM44 33q6 10 12 0-6 3-12 0" fill="#e06c91" />
    </>
  );
}

function durian() {
  const spikes: [number, number][] = [[50, 12], [37, 16], [63, 16], [28, 26], [72, 26], [23, 39], [77, 39], [24, 53], [76, 53], [33, 63], [67, 63], [50, 68]];
  return (
    <>
      <ellipse cx="50" cy="41" rx="25" ry="27" fill="#a9a34a" />
      {spikes.map(([x, y]) => (
        <path key={`${x}-${y}`} d={`M${x - 6} ${y + 3}L${x + (x - 50) * 0.16} ${y - 3 + (y - 41) * 0.1}L${x + 6} ${y + 3}Z`} fill="#a9a34a" />
      ))}
      {[[42, 24], [58, 24], [34, 37], [50, 35], [66, 37], [42, 49], [58, 49], [34, 57], [50, 60], [66, 57]].map(([x, y]) => (
        <path key={`${x}-${y}`} d={`M${x - 5} ${y + 3}l5-8 5 8z`} fill="#d3c969" />
      ))}
      <Line d="M50 12V4" color={ink.brownDark} width={4} />
    </>
  );
}

function pomegranate() {
  return (
    <>
      <circle cx="36" cy="43" r="23" fill={ink.red} />
      <path d="M27 22l-1-12 6 5 4-8 4 8 6-5-1 12z" fill={ink.redDark} />
      <Shine d="M22 35q-4 8 0 17" />
      <circle cx="69" cy="53" r="19" fill={ink.red} />
      <circle cx="69" cy="53" r="14.5" fill="#f3ddc0" />
      <Dots at={[[63, 46], [71, 44], [77, 51], [60, 54], [68, 52], [75, 60], [65, 62], [70, 66]]} r={3.4} color="#b73350" />
    </>
  );
}

function jackfruit() {
  return (
    <>
      <ellipse cx="38" cy="42" rx="24" ry="28" transform="rotate(-14 38 42)" fill="#a9a13f" />
      <Dots at={[[30, 21], [42, 19], [23, 32], [35, 31], [48, 29], [27, 43], [40, 42], [52, 41], [24, 54], [36, 53], [48, 52], [33, 64], [46, 62]]} r={3} color="#cfc563" />
      <Line d="M33 15l-3-10" color={ink.brownDark} width={4} />
      <g fill="#f0b531">
        <path d="M66 44c13-6 22 8 15 20-8 9-18 2-21-6s1-12 6-14" />
        <path d="M54 56c8 0 10 10 6 17-9 3-16-3-14-9s4-8 8-8" />
      </g>
      <Line d="M69 49q8 5 7 14M54 61q4 3 2 9" color="#c98a1c" width={1.6} />
    </>
  );
}

function marang() {
  return (
    <>
      <ellipse cx="50" cy="43" rx="27" ry="26" fill="#a3a84e" />
      <Line d="M25 33l-6-3M23 45h-7M28 57l-6 4M40 68l-3 6M59 68l3 6M72 57l6 4M77 45h7M75 33l6-3M63 21l4-6M37 21l-4-6" color="#a3a84e" width={3.2} />
      <Dots at={[[36, 28], [46, 24], [58, 27], [66, 36], [31, 40], [43, 37], [55, 40], [67, 50], [34, 53], [46, 50], [58, 54], [44, 62], [57, 64]]} r={2.2} color="#e1dd8a" />
      <Line d="M50 17V7" color={ink.brownDark} width={3.5} />
    </>
  );
}

function melon(skin: string, flesh: string, net: boolean) {
  return (
    <>
      <circle cx="39" cy="40" r="26" fill={skin} />
      {net ? (
        <Line d="M17 28q22 16 46 2M14 44q26 12 50 0M22 58q18 6 34-2M30 17q-12 22 3 47M47 16q13 22-2 49" color={ink.cream} width={1.2} />
      ) : (
        <Line d="M39 15q-20 24 0 50M39 15q20 24 0 50" color="#fff" width={1.6} opacity={0.5} />
      )}
      <Line d="M39 14l2-9" color={ink.leafDark} width={3.5} />
      <path d="M52 50h40c-2 14-10 22-21 22s-18-9-19-22" fill={skin} />
      <path d="M55 50h34c-2 11-8 17-17 17s-15-6-17-17" fill={flesh} />
      <Dots at={[[63, 54], [69, 57], [75, 56], [81, 53], [72, 53]]} r={1.7} color={ink.cream} />
    </>
  );
}

function goldenMelon() {
  return (
    <>
      <ellipse cx="50" cy="45" rx="23" ry="26" fill="#eabd31" />
      <Line d="M50 20q-9 25 0 50M50 20q9 25 0 50M38 24q-13 20 0 42M62 24q13 20 0 42" color={ink.yellowLight} width={1.8} />
      <Line d="M50 19V8l9-1" color={ink.leafDark} width={3.5} />
    </>
  );
}

function mulberry() {
  return (
    <>
      {berry(34, 24, ink.purpleDark, true)}
      {berry(66, 20, ink.purple, true)}
      <Leaf x={50} y={16} long={24} wide={12} turn={180} />
    </>
  );
}

function raspberry() {
  return (
    <>
      {berry(35, 28, ink.red, false)}
      {berry(68, 34, "#a93a45", false)}
    </>
  );
}

function strawberry() {
  const one = (x: number, y: number, turn: number, size: number) => (
    <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${size})`}>
      <path d="M0 30C-14 22-24 6-20-7S-4-17 0-11C4-17 16-20 20-7S14 22 0 30" fill={ink.red} />
      <path d="M-14-12l14 3 14-3-8 9-6-4-6 4z" fill={ink.leafDark} />
      <path d="M0-12v-8" stroke={ink.leafDark} strokeWidth="2.6" strokeLinecap="round" />
      <Dots at={[[-11, -1], [0, 1], [11, -1], [-7, 9], [5, 10], [-1, 19]]} r={1.3} color={ink.yellowLight} />
    </g>
  );
  return (
    <>
      {one(37, 36, 14, 1.05)}
      {one(68, 44, -18, 0.82)}
    </>
  );
}

function rambutan() {
  const one = (x: number, y: number, r: number) => (
    <g transform={`translate(${x} ${y})`}>
      {Array.from({ length: 18 }, (_, i) => (
        <path key={i} d={`M0 ${-r + 2}q-2-7 4-10`} transform={`rotate(${i * 20})`} stroke={i % 3 ? "#d3573f" : ink.leafLight} strokeWidth="2.2" strokeLinecap="round" fill="none" />
      ))}
      <circle r={r} fill={ink.red} />
      <circle cx={-r * 0.35} cy={-r * 0.35} r={r * 0.2} fill="#fff" opacity=".4" />
    </g>
  );
  return (
    <>
      {one(36, 37, 16)}
      {one(68, 49, 13)}
    </>
  );
}

function rattanFruit() {
  const one = (x: number, y: number) => (
    <g transform={`translate(${x} ${y})`}>
      <ellipse rx="12" ry="15" fill="#cba24e" />
      <path d="M-9-6l4 4 5-4 5 4 4-4M-11 2l5 4 6-4 6 4 5-4M-7 9l3 3 4-3 4 3 3-3M-5-12l5 3 5-3" stroke={ink.brown} strokeWidth="1.2" fill="none" />
    </g>
  );
  return (
    <>
      <Line d="M50 5v14M50 14L31 28M50 16l20 14M50 18v28" color={ink.brown} width={2.2} />
      {one(30, 39)}
      {one(71, 42)}
      {one(49, 56)}
    </>
  );
}

function tamarind() {
  const pod = (d: string, color: string) => (
    <>
      <path d={d} stroke={color} strokeWidth="12" strokeLinecap="round" fill="none" />
      <path d={d} stroke={color} strokeWidth="15" strokeLinecap="round" strokeDasharray="1 17" fill="none" />
    </>
  );
  return (
    <>
      <Line d="M20 11q24 10 52-3M32 15v2M60 12v2" color={ink.brown} width={3} />
      {pod("M32 16Q16 46 42 67", "#a57345")}
      {pod("M60 14Q46 42 76 62", ink.brown)}
    </>
  );
}

function bellFruit(fill: string, count: number) {
  const bell = (x: number, y: number, turn: number, size: number) => (
    <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${size})`}>
      <path d="M0-22C8-22 8-9 14 0S20 22 11 22C6 22 4 18 0 18S-6 22-11 22C-20 22-20 9-14 0S-8-22 0-22" fill={fill} />
      <path d="M-9 3q-5 7-3 14" stroke="#fff" strokeWidth="3" opacity=".45" fill="none" strokeLinecap="round" />
      <path d="M-5 20l2-6M3 14l3 8" stroke={ink.leafDark} strokeWidth="2" strokeLinecap="round" />
      <path d="M0-21v-8" stroke={ink.brownDark} strokeWidth="2.5" strokeLinecap="round" />
    </g>
  );
  return count === 2 ? (
    <>
      {bell(35, 40, 12, 1.15)}
      {bell(67, 46, -14, 1)}
      <Leaf x={50} y={17} long={22} wide={10} turn={5} />
    </>
  ) : (
    <>
      <Line d="M50 6v12M50 12L28 26M50 12l22 14" color={ink.brown} width={2} />
      {bell(27, 45, 18, 0.82)}
      {bell(73, 45, -18, 0.82)}
      {bell(50, 48, 0, 0.95)}
    </>
  );
}

function pear() {
  return (
    <>
      <path d="M50 14c12 0 9 16 18 26 13 15 4 30-18 30S19 55 32 40c9-10 6-26 18-26" fill="#a8b653" />
      <Dots at={[[40, 47], [58, 42], [47, 57], [63, 56], [36, 59], [52, 33]]} r={1.2} color={ink.brown} />
      <Shine d="M35 47q-6 8-2 16" />
      {stemLeaf(50, 12)}
    </>
  );
}

function persimmon() {
  return (
    <>
      <path d="M50 27c20-3 31 8 31 21 0 15-14 22-31 22S19 63 19 48c0-13 11-24 31-21" fill="#d9772b" />
      <Shine d="M28 40q-4 9 2 18" width={5} />
      <path d="M50 30c-7 10-18 7-22 3 8-4 13-5 17-4-5-5-5-10-3-14 6 3 8 7 8 11 1-5 5-9 11-10 0 6-2 10-6 13 6 0 11 1 17 5-6 5-16 6-22-4" fill={ink.leafDark} />
      <Line d="M50 25V13" color={ink.brownDark} width={3.5} />
    </>
  );
}

function passionFruit() {
  return halved({
    skin: "#d8b13e",
    rind: "#d8b13e",
    flesh: ink.cream,
    centre: (
      <>
        <circle r="12" fill="#e9a92c" />
        <Dots at={[[-6, -4], [1, -7], [7, -2], [-2, 1], [5, 6], [-6, 6], [0, 8]]} r={2.2} color={ink.seed} />
      </>
    ),
  });
}

function papayas(kind: "pear" | "long" | "small") {
  if (kind === "long")
    return (
      <>
        <path d="M14 56c-2-14 14-16 28-21 16-6 28-22 41-16s7 25-9 34c-20 13-56 19-60 3" fill="#d58f35" />
        <path d="M22 58q26 0 54-24" stroke={ink.leafLight} strokeWidth="6" opacity=".75" fill="none" strokeLinecap="round" />
        <Shine d="M24 49q14-4 24-11" />
        <Line d="M83 22l8-8" color={ink.leafDark} width={4} />
      </>
    );
  if (kind === "small")
    return (
      <>
        <path d="M33 14c10 0 8 15 17 27 12 17 0 29-17 29S4 58 16 41c9-12 7-27 17-27" fill="#e39b30" />
        <path d="M68 20c9 0 7 13 16 24 11 15 0 26-16 26s-27-11-16-26c9-11 7-24 16-24" fill="#e39b30" />
        <path d="M68 26c6 0 5 11 11 21 8 11 0 19-11 19s-19-8-11-19c6-10 5-21 11-21" fill="#f2b45c" />
        <Dots at={[[68, 45], [65, 50], [71, 51], [68, 56], [64, 57], [72, 58]]} r={2.4} color={ink.seed} />
        <Line d="M33 14V6" color={ink.leafDark} width={3.5} />
      </>
    );
  return (
    <>
      <path d="M50 9c13 0 11 17 20 29 13 18 1 33-20 33S17 56 30 38c9-12 7-29 20-29" fill="#e2a334" />
      <path d="M38 57q4 10 16 10" stroke={ink.leafLight} strokeWidth="6" opacity=".7" fill="none" strokeLinecap="round" />
      <Shine d="M36 42q-6 8-3 17" width={5} />
      <Line d="M50 9V3" color={ink.leafDark} width={4} />
      <Leaf x={70} y={68} long={26} wide={13} turn={58} />
    </>
  );
}

function peeled(skin: string, flesh: string, seed: string) {
  return (
    <>
      <Line d="M20 12q22 8 44-3" color={ink.brown} width={3} />
      <circle cx="31" cy="35" r="15" fill={skin} />
      <circle cx="57" cy="28" r="14" fill={skin} />
      <Line d="M31 20l8-7M57 14l-8-3" color={ink.brown} width={1.8} />
      <path d="M45 58a19 19 0 0 0 38 0z" fill={skin} />
      <circle cx="64" cy="55" r="14" fill={flesh} />
      <circle cx="64" cy="55" r="6" fill={seed} />
      <circle cx="62" cy="53" r="1.8" fill="#fff" opacity=".6" />
      <Dots at={[[26, 31], [36, 40], [55, 23], [61, 33]]} r={1.1} color={ink.brownDark} />
    </>
  );
}

const crown = (
  <path d="M0-3l-9-5 2 8-8 4 9 3 1 8 5-7 5 7 1-8 9-3-8-4 2-8z" fill={ink.leafDark} />
);

export const fruits: Record<string, ReactNode> = {
  "saging-banana": bananas(48, 17, hand([24, -8], 46, 9, [ink.yellow, "#eecb55"])),
  "saging-bungulan": bananas(48, 18, hand([42, 14, -16], 44, 9, ["#a9b64a", "#bcc65c"])),
  "saging-cavendish": bananas(58, 15, hand([58, 36, 14], 55, 7, ["#e8c746", "#f2d863"])),
  "saging-latundan": bananas(50, 22, hand([52, 26, 0, -28], 34, 10, ["#e6c24e", "#f0d36b"])),
  "saging-saba": saba(),
  "iba-pang-saging": bananas(50, 18, hand([40, 4, -34], 44, 9, ["#9aae45", ink.yellow, "#a9503c"])),

  "mangga-mango": mango("round", "#e9b437", "#d9702f"),
  "mangga-piko": mango("small", "#efc84a", "#e08a2f"),
  "manggang-indian": mango("long", "#93a845", "#c6cd62"),

  pinya: pineapple(),
  abiu: abiu(),
  anonas: custardApple(),
  atis: sweetsop(),
  aratilis: jamaicanCherry(),
  abokado: avocado(),
  balimbing: starFruit(),
  rimas: breadfruit(),
  camatchili: manilaTamarind(),
  chesa: eggfruit(),
  "prutas-ng-dragon": dragonFruit(),
  durian: durian(),
  granada: pomegranate(),
  langka: jackfruit(),
  marang: marang(),
  moras: mulberry(),
  sampinit: raspberry(),
  strawberry: strawberry(),
  rambutan: rambutan(),
  "prutas-ng-yantok": rattanFruit(),
  sampalok: tamarind(),
  makopa: bellFruit(ink.red, 2),
  tambis: bellFruit("#d9677a", 3),
  peras: pear(),
  persimmon: persimmon(),
  "passion-fruit": passionFruit(),

  // Citrus
  kalamansi: halved({ skin: "#7f9a3c", flesh: "#f2c45a", centre: segments("#e89b2b") }),
  dalandan: halved({ skin: "#b0a23c", flesh: ink.cream, centre: segments("#efa332") }),
  "dalandan-orange": halved({ skin: ink.orange, flesh: ink.cream, centre: segments("#ee9a2c") }),
  mandarin: (
    <>
      <path d="M44 28c21-3 34 8 34 21s-15 21-34 21S11 63 11 50s13-24 33-22" fill="#e57f27" />
      <Shine d="M20 42q-3 8 3 15" />
      {stemLeaf(44, 25)}
      <path d="M62 64c0-16 8-24 19-24 5 12 2 27-8 31-6 1-10-2-11-7" fill="#f6a53e" />
      <Line d="M66 64q3-14 13-20M72 69q9-9 8-22" color="#fbd08a" width={1.4} />
    </>
  ),
  limon: (
    <>
      <path d="M13 47c6-3 8-20 37-20s31 17 37 20c-6 4-8 22-37 22S19 51 13 47" fill="#ecc83f" />
      <Shine d="M30 38q8-6 18-6" width={5} />
      {stemLeaf(50, 25)}
    </>
  ),
  dayap: halved({ skin: "#6c8a34", flesh: "#e4ecb0", centre: segments("#a8c24e") }),
  suha: halved({ skin: "#c3c25a", rind: "#c3c25a", flesh: ink.cream, centre: segments("#e68a80", 11) }),

  // Guavas, apples of many kinds, and other cut fruit
  bayabas: orb("#91a94a", 23, 24, <g transform="translate(50 67) scale(.55)">{crown}</g>),
  guapple: orb("#b6c46c", 29, 28, <><Dots at={[[40, 30], [57, 26], [66, 39], [36, 47], [53, 42], [63, 55], [45, 59]]} r={1.7} color={ink.cream} /><g transform="translate(50 66) scale(.65)">{crown}</g></>),
  "bayabas-na-native": halved({
    skin: "#a3ad4c",
    rind: "#a3ad4c",
    flesh: "#e7a096",
    centre: <><circle r="9" fill="#d97a72" />{pips(ink.cream, [[-4, -3], [3, -4], [5, 3], [-1, 5], [-6, 2], [0, 0]], 1.7)}</>,
  }),
  santol: halved({
    skin: "#d9a23c",
    rind: "#d9a23c",
    flesh: "#e8b45c",
    centre: <><circle r="11" fill={ink.white} />{segments("#f0e3c2", 10)}</>,
  }),
  kaimito: halved({
    skin: ink.purple,
    rind: ink.purple,
    flesh: "#e4d5e0",
    centre: <path d="M0-13l3 9 10-1-8 7 4 10-9-6-9 6 4-10-8-7 10 1z" fill={ink.white} stroke={ink.purple} strokeWidth="1" />,
  }),
  chico: halved({
    skin: "#a5784e",
    rind: "#a5784e",
    flesh: "#d39a5f",
    centre: (
      <Scatter at={[[0, -7, 0], [7, 0, 90], [0, 7, 0], [-7, 0, 90]]}>
        <ellipse rx="2.6" ry="5" fill={ink.seed} />
      </Scatter>
    ),
  }),
  "chico-sapote": halved({
    skin: "#7d5836",
    rind: "#7d5836",
    flesh: "#dd7f3a",
    centre: <><ellipse rx="7" ry="11" fill={ink.brownDark} /><path d="M-3-6q-2 6 0 11" stroke="#fff" strokeWidth="1.8" opacity=".4" fill="none" /></>,
  }),
  mangosteen: (
    <>
      <circle cx="34" cy="43" r="22" fill={ink.purpleDark} />
      <path d="M18 27q6-12 16-6 10-6 16 6-8 7-16 1-8 6-16-1" fill={ink.leafDark} />
      <Line d="M34 21V10" color={ink.leafDark} width={3.5} />
      <circle cx="68" cy="52" r="20" fill={ink.purple} />
      <circle cx="68" cy="52" r="14" fill="#e8c8cf" />
      <g fill={ink.white}>
        {[0, 60, 120, 180, 240, 300].map((turn) => (
          <ellipse key={turn} cx="68" cy="45" rx="4.2" ry="6.5" transform={`rotate(${turn} 68 52)`} />
        ))}
      </g>
    </>
  ),
  mabolo: orb("#a4553c", 25, 23, <><Dots at={[[36, 38], [47, 31], [60, 34], [68, 46], [33, 52], [45, 47], [57, 52], [42, 62], [62, 63]]} r={1} color="#e3b49a" /><path d="M36 25q14 11 28 0-4 10-14 8-10 2-14-8" fill={ink.leafDark} /></>),
  pangi: (
    <>
      <path d="M16 51c0-18 24-27 45-24 18 3 27 12 24 23-3 13-24 21-44 20S16 62 16 51" fill="#9a7148" />
      <Dots at={[[30, 45], [42, 37], [56, 42], [70, 40], [36, 58], [52, 55], [66, 57], [76, 49]]} r={2} color="#caa271" />
      <Line d="M18 48L8 40" color={ink.brownDark} width={4.5} />
      <Leaf x={18} y={42} long={24} wide={13} turn={38} />
    </>
  ),
  batwan: orb("#8aa044", 27, 22, <Line d="M50 27q-15 21 0 42M50 27q15 21 0 42M38 30q-20 18-5 36M62 30q20 18 5 36" color={ink.leafDark} width={1.4} />),
  melon: melon("#d9b96a", "#f4dc92", true),
  honeydew: melon("#bccd84", "#dbe9a8", false),
  "melon-na-muskmelon": melon("#b6a271", "#ee9d4d", true),
  "golden-melon": goldenMelon(),
  guyabano: (
    <>
      <path d="M44 14c20-4 37 14 35 31-2 18-18 27-33 25-17-2-30-16-27-31 2-12 11-23 25-25" fill="#6f8c3e" />
      <Line d="M31 27l-3-6M47 20l1-7M62 23l5-6M72 36l7-3M70 52l8 3M58 63l3 7M40 63l-3 7M27 52l-8 3M26 40l-8-2M40 34l-2-6M56 38l3-6M45 49l-2-6M62 52l4-5M33 47l-4-4M52 61l1-7" color="#b4c877" width={2.4} />
      <Line d="M44 15l-4-9" color={ink.brownDark} width={3.5} />
    </>
  ),
  "papayang-hawaiian": papayas("small"),
  "papayang-native": papayas("long"),
  "papayang-solo": papayas("pear"),

  // Small fruit in bunches
  ubas: grapes(ink.purple, ink.purpleDark, [[37, 28], [53, 26], [68, 31], [30, 41], [45, 41], [61, 43], [38, 54], [53, 56], [46, 67]]),
  "ubas-na-berde": grapes("#a6bb58", "#8aa244", [[34, 29], [50, 27], [66, 28], [42, 41], [58, 41], [73, 40], [50, 54], [65, 54], [58, 66]]),
  "ubas-na-pula": grapes("#b34a50", "#8f3442", [[41, 27], [58, 28], [27, 36], [43, 41], [59, 43], [72, 39], [33, 53], [49, 55], [64, 57]]),
  duhat: cluster({ fill: ink.purpleDark, alt: ink.purple, rx: 8.5, ry: 12, at: [[31, 35], [50, 41], [69, 34], [39, 57], [62, 57]] }),
  lanzones: cluster({ fill: "#d9bd7d", alt: "#c9a763", rx: 9, ry: 10, at: [[38, 29], [59, 30], [29, 45], [49, 44], [70, 45], [39, 60], [60, 60]], detail: <circle cy="6" r="1.4" fill={ink.brown} /> }),
  longgan: peeled("#b98d58", "#f4ecda", "#35251c"),
  bignay: cluster({ fill: ink.red, alt: ink.purpleDark, rx: 5.2, at: [[44, 24], [56, 25], [38, 33], [50, 34], [63, 33], [43, 43], [56, 43], [33, 45], [67, 45], [49, 53], [38, 55], [60, 54], [52, 65]] }),
  lipote: cluster({ fill: "#7c2c35", alt: ink.redDark, rx: 10, at: [[32, 35], [55, 31], [72, 42], [43, 52], [62, 59]], detail: <circle cy="7" r="2" fill="#4a1b22" /> }),
  kalumpit: cluster({ fill: "#b4432f", alt: "#d06a3c", rx: 7, ry: 11, at: [[28, 37], [43, 31], [60, 33], [74, 42], [36, 57], [53, 53], [67, 62]] }),
  karamay: cluster({
    fill: "#d9d36a",
    alt: "#c3c552",
    rx: 9.5,
    ry: 8,
    at: [[36, 28], [56, 27], [70, 39], [29, 43], [49, 42], [38, 58], [60, 56]],
    detail: <path d="M0-7V7M-5-5q-2 5 0 10M5-5q2 5 0 10" stroke="#8e8c34" strokeWidth=".9" fill="none" />,
  }),
  serales: cluster({ fill: "#c33f45", rx: 8.5, at: [[30, 40], [48, 32], [68, 36], [42, 55], [62, 55]], detail: <path d="M-4 7l4-3 4 3" stroke={ink.brownDark} strokeWidth="1.4" fill="none" /> }),
  sineguelas: cluster({ fill: "#e0ab38", alt: "#b9533a", rx: 9, ry: 12.5, at: [[32, 37], [53, 44], [71, 35], [41, 58], [65, 58]] }),
  "miracle-fruit": (
    <>
      <Line d="M50 74Q44 46 52 12" color={ink.brown} width={2.8} />
      <Leaf x={48} y={50} long={30} wide={12} turn={-62} />
      <Leaf x={50} y={36} long={30} wide={12} turn={58} fill={ink.leafDark} />
      <Leaf x={52} y={18} long={16} wide={8} turn={8} />
      <g fill={ink.red}>
        <ellipse cx="34" cy="58" rx="7" ry="11" transform="rotate(32 34 58)" />
        <ellipse cx="62" cy="52" rx="7" ry="11" transform="rotate(-28 62 52)" />
        <ellipse cx="52" cy="66" rx="7" ry="10" transform="rotate(-6 52 66)" />
      </g>
    </>
  ),
  manguelas: orb("#d9b23c", 18, 25, <Dots at={[[44, 36], [57, 43], [46, 54], [58, 60]]} r={1.8} color={ink.brown} />),

  // Less familiar fruit: told apart by shape and markings
  ariwat: orb("#e6b840", 25, 20, <Dots at={[[38, 44], [52, 38], [63, 52], [45, 58], [58, 62]]} r={2.4} color={ink.orange} />),
  arius: halved({ skin: "#e4c04a", flesh: ink.yellowLight, centre: pips(ink.brown, [[-6, -4], [5, -5], [0, 7]], 3.6) }),
  hevi: orb("#cdb93f", 22, 26, <Line d="M38 30q-9 18 0 34M62 30q9 18 0 34" color={ink.yellowLight} width={2.2} />),
};
