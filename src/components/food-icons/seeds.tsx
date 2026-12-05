import type { ReactNode } from "react";
import { Dots, grains, heap, ink, Leaf, Line, Scatter, Shine } from "./parts";

// Pods

function pods(...children: ReactNode[]) {
  return (
    <>
      {children.map((child, i) => (
        <g key={i}>{child}</g>
      ))}
    </>
  );
}

/** A long thin pod drawn as one thick line. */
function strand(d: string, color: string, width: number) {
  return <Line d={d} color={color} width={width} />;
}

/** A plump pod with its seeds showing as bumps. */
function plump(x: number, y: number, turn: number, long: number, fill: string, bumps: number, bump = ink.pale) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      <path d={`M${-long / 2} 0Q0 -16 ${long / 2} 0Q0 16 ${-long / 2} 0Z`} fill={fill} />
      {Array.from({ length: bumps }, (_, i) => (
        <circle key={i} cx={(i - (bumps - 1) / 2) * (long / (bumps + 2))} cy="0" r="3.6" fill={bump} opacity=".75" />
      ))}
      <path d={`M${long / 2} 0l7-4`} stroke={ink.leafDark} strokeWidth="2.5" strokeLinecap="round" />
    </g>
  );
}

function openPod(skin: string, pea: string) {
  return (
    <>
      <path d="M11 30c18 34 56 40 79 8-8 40-67 41-79-8" fill={skin} />
      <g fill={pea}>
        <circle cx="29" cy="49" r="8" />
        <circle cx="43" cy="55" r="9.5" />
        <circle cx="59" cy="55" r="9.5" />
        <circle cx="73" cy="47" r="8" />
      </g>
      <Dots at={[[26, 46], [40, 51], [56, 51], [71, 44]]} r={2} color="#e6efc4" />
      <Line d="M11 30q-2-8 5-12" width={3} />
    </>
  );
}

function wingedBean() {
  const pod = (x: number, y: number, turn: number) => (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      <path d="M-34 0l6-9 6 4 6-6 6 5 6-6 6 5 6-5 5 6 7-2 4 8-4 8-7-2-5 6-6-5-6 5-6-6-6 5-6-6-6 4z" fill={ink.leafLight} />
      <path d="M-33 0H33" stroke={ink.leafDark} strokeWidth="5" strokeLinecap="round" />
    </g>
  );
  return (
    <>
      {pod(48, 29, -22)}
      {pod(53, 57, -12)}
    </>
  );
}

function peanutShells(fill: string) {
  const shell = (x: number, y: number, turn: number) => (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      <path d="M-22 0c0-15 15-15 21-7 3 2 6 2 9 0 7-7 18-3 18 7S15 14 8 7C5 5 2 5-1 7c-6 8-21 8-21-7" fill={fill} />
      <path d="M-16-5l7 11M-9-8l8 13M9-5l8 11M15-7l7 9M-17 4l8-11M10 6l9-13" stroke={ink.brown} strokeWidth="1.1" opacity=".7" />
    </g>
  );
  return (
    <>
      {shell(46, 30, -18)}
      {shell(54, 56, 14)}
    </>
  );
}

// Seeds and beans

/** The usual outline of a kidney bean, centered. */
const kidney = "M-11-2C-11-10 2-11 8-7S14 6 6 8c-5 1-4-5-8-4-5 1-9 0-9-6";

function beans(seed: ReactNode, at = heap) {
  return <Scatter at={at}>{seed}</Scatter>;
}

function kidneyBeans(fill: string, mark = "#fff") {
  return beans(
    <>
      <path d={kidney} fill={fill} transform="scale(1.15)" />
      <path d="M-6-5q6-4 11 0" stroke={mark} strokeWidth="2" opacity=".45" fill="none" strokeLinecap="round" />
    </>,
  );
}

function ovalBeans(rx: number, ry: number, fill: string, detail?: ReactNode) {
  return beans(
    <>
      <ellipse rx={rx} ry={ry} fill={fill} />
      {detail ?? <path d={`M${-rx * 0.5} ${-ry * 0.4}q${rx * 0.4} ${-ry * 0.4} ${rx * 0.8} 0`} stroke="#fff" strokeWidth="1.8" opacity=".45" fill="none" strokeLinecap="round" />}
    </>,
  );
}

function chickpeas(fill: string) {
  return beans(
    <>
      <path d="M0-12C3-8 11-7 11 1S5 11 0 11-11 9-11 1-3-8 0-12" fill={fill} />
      <path d="M0-9q-3 8 2 17" stroke={ink.brown} strokeWidth="1.2" fill="none" opacity=".6" />
    </>,
  );
}

/** Larger numbers of small flat or pointed seeds. */
function tiny(seed: ReactNode) {
  return <Scatter at={grains}>{seed}</Scatter>;
}

const drop = (fill: string, rx: number, ry: number, stripe?: string) => (
  <>
    <path d={`M0 ${-ry}C${rx} ${-ry * 0.4} ${rx} ${ry} 0 ${ry}S${-rx} ${-ry * 0.4} 0 ${-ry}`} fill={fill} />
    {stripe && <path d={`M0 ${-ry * 0.6}V${ry * 0.75}M${-rx * 0.45} ${-ry * 0.1}V${ry * 0.55}M${rx * 0.45} ${-ry * 0.1}V${ry * 0.55}`} stroke={stripe} strokeWidth="1.3" strokeLinecap="round" />}
  </>
);

// Rice and other cooked or milled grains

/** A bowl of grain; `speck` draws one grain on the heap. */
function bowl(
  mound: string,
  speck: ReactNode,
  extra?: ReactNode,
  dish = "currentColor",
) {
  return (
    <>
      <path d="M21 43c0-33 58-33 58 0z" fill={mound} />
      <Scatter at={[[33, 33, -30], [43, 26, 25], [54, 27, -15], [66, 33, 35], [38, 39, 55], [49, 36, 5], [60, 39, -45], [28, 40, 20], [72, 40, -25]]}>
        {speck}
      </Scatter>
      <path d="M17 41h66c-1 19-13 28-33 28S18 60 17 41" fill={dish} />
      <Shine d="M27 50q4 9 13 12" />
      {extra}
    </>
  );
}

const grain = (fill: string, rx = 3.6, ry = 1.7) => <ellipse rx={rx} ry={ry} fill={fill} />;

function stickyRice() {
  return (
    <>
      <path d="M8 58c20-18 62-24 84-8-20 22-62 26-84 8" fill={ink.leafDark} />
      <Line d="M12 58q38-2 76-8M30 56l10-12M48 55l12-11M34 58l12 9M54 55l13 9" color={ink.leafLight} width={1.2} />
      <path d="M24 54c-3-14 12-19 19-14 2-16 28-17 30-1 11 0 13 14 4 17-15 6-40 6-53-2" fill={ink.white} />
      <Scatter at={[[34, 48, 20], [45, 52, -30], [52, 36, 15], [62, 42, -20], [67, 52, 35], [56, 53, 0], [42, 43, 45]]}>
        <ellipse rx="3.4" ry="2" fill="#fff" stroke={ink.beige} strokeWidth=".9" />
      </Scatter>
    </>
  );
}

/** A grain head on a stalk: rows of kernels with or without whiskers. */
function stalk(x: number, turn: number, kernel: string, awn: number, wide: number) {
  return (
    <g transform={`translate(${x} 74) rotate(${turn})`}>
      <path d="M0 0V-48" stroke={ink.tan} strokeWidth="2.2" strokeLinecap="round" />
      {[-30, -38, -46, -54].map((y) => (
        <g key={y}>
          {awn > 0 && <path d={`M-4 ${y - 2}l${-awn * 0.45} ${-awn}M4 ${y - 2}l${awn * 0.45} ${-awn}`} stroke={ink.tan} strokeWidth="1" strokeLinecap="round" />}
          <ellipse cx="-3.8" cy={y} rx={wide} ry="6" transform={`rotate(-28 -3.8 ${y})`} fill={kernel} />
          <ellipse cx="3.8" cy={y} rx={wide} ry="6" transform={`rotate(28 3.8 ${y})`} fill={kernel} />
        </g>
      ))}
      <ellipse cy="-61" rx={wide * 0.85} ry="6" fill={kernel} />
      {awn > 0 && <path d={`M0 -65v${-awn * 0.8}`} stroke={ink.tan} strokeWidth="1" />}
    </g>
  );
}

function sheaf(kernel: string, awn: number, wide: number) {
  return (
    <>
      {stalk(36, -20, kernel, awn, wide)}
      {stalk(64, 20, kernel, awn, wide)}
      {stalk(50, 0, kernel, awn, wide)}
      <rect x="40" y="62" width="20" height="5" rx="2.5" fill={ink.brown} />
    </>
  );
}

function millet() {
  const head = (x: number, y: number, turn: number, long: number) => (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      <ellipse rx="8" ry={long} fill={ink.yellow} />
      {[-0.72, -0.42, -0.12, 0.18, 0.48, 0.74].map((at, row) => (
        <g key={at} fill={ink.yellowLight}>
          <circle cx={row % 2 ? -4 : -2} cy={at * long} r="2.3" />
          <circle cx={row % 2 ? 2 : 4} cy={at * long + 2} r="2.3" />
        </g>
      ))}
    </g>
  );
  return (
    <>
      <Line d="M46 74Q44 56 32 46M52 74Q54 52 50 40M56 74Q62 58 70 50" color={ink.tan} width={2.4} />
      {head(27, 29, -26, 19)}
      {head(75, 33, 28, 18)}
      {head(50, 23, -2, 20)}
      <Leaf x={48} y={72} long={30} wide={8} turn={-62} fill={ink.leafLight} />
    </>
  );
}

function corn() {
  return (
    <>
      <path d="M50 7C66 15 68 44 60 66H40C32 44 34 15 50 7" fill={ink.yellow} />
      <path d="M50 10v54M42 20v42M58 20v42" stroke={ink.yellowLight} strokeWidth="5" strokeDasharray="4 2.6" strokeLinecap="round" />
      <path d="M48 74C20 68 22 40 28 26c4 18 14 30 22 48" fill={ink.leaf} />
      <path d="M52 74c28-6 26-34 20-48-4 18-14 30-22 48" fill={ink.leafLight} />
      <Line d="M50 8q-6-6-12-5M51 8q4-6 11-5" color={ink.tan} width={1.5} />
    </>
  );
}

function scoop(seed: ReactNode) {
  return (
    <>
      <path d="M63 45l24-26q5-3 7 1t-2 6L70 54z" fill={ink.tan} />
      <path d="M12 44h62c0 17-13 27-31 27S12 61 12 44" fill={ink.brown} />
      <ellipse cx="43" cy="44" rx="31" ry="9" fill={ink.brownDark} />
      <Scatter at={[[27, 43, 20], [37, 39, -35], [48, 40, 15], [59, 43, -20], [33, 47, 55], [44, 46, 0], [54, 48, 40], [41, 33, -10], [51, 33, 30], [47, 26, 10], [66, 60, 20], [79, 66, -30], [88, 58, 5]]}>
        {seed}
      </Scatter>
    </>
  );
}

// Nuts

function almond() {
  const nut = (x: number, y: number, turn: number) => (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      <path d="M0-22C16-12 18 18 0 20-18 18-16-12 0-22" fill="#b97c4a" />
      <path d="M0-16v30M-6-9q-4 12 1 22M6-9q4 12-1 22" stroke={ink.brown} strokeWidth="1.2" fill="none" />
    </g>
  );
  return (
    <>
      {nut(34, 44, -30)}
      {nut(66, 46, 26)}
    </>
  );
}

function cashew() {
  const nut = (x: number, y: number, turn: number) => (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      <path d="M-18 4C-22-14 2-24 16-12c8 7 8 17 1 19-6 2-5-8-13-7-8 0-6 14-14 15-5 1-7-4-8-11" fill="#ddb678" />
      <path d="M-13-2q4-11 17-9" stroke="#fff" strokeWidth="3" opacity=".5" fill="none" strokeLinecap="round" />
    </g>
  );
  return (
    <>
      {nut(46, 29, 14)}
      {nut(33, 58, -34)}
      {nut(69, 53, 128)}
    </>
  );
}

function walnut() {
  return (
    <>
      <circle cx="50" cy="43" r="27" fill="#b98a57" />
      <Line d="M50 17q6 8 0 13t0 13 0 13 0 13" color={ink.brownDark} width={2.6} />
      <Line d="M39 24q-9 3-6 11t-6 10q7 4 3 10t8 8M41 36q8 5 1 10t4 11M61 24q9 3 6 11t6 10q-7 4-3 10t-8 8M59 36q-8 5-1 10t-4 11" color={ink.brownDark} width={1.8} />
    </>
  );
}

function pistachio() {
  const nut = (x: number, y: number, turn: number) => (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      <ellipse rx="14" ry="19" fill={ink.beige} />
      <path d="M0-18C9-8 9 8 0 18-9 8-9-8 0-18" fill={ink.leafLight} />
      <path d="M-2-13c5 8 5 18 1 27" stroke={ink.purple} strokeWidth="3" opacity=".6" fill="none" strokeLinecap="round" />
    </g>
  );
  return (
    <>
      {nut(32, 47, -28)}
      {nut(68, 45, 30)}
      {nut(50, 57, 82)}
    </>
  );
}

function hazelnut() {
  const nut = (x: number, y: number, size: number) => (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <path d="M0-23c4 4 20 7 20 22 0 13-9 21-20 21S-20 12-20-1c0-15 16-18 20-22" fill="#96572f" />
      <path d="M-19 6q19-11 38 0-3 14-19 14T-19 6" fill={ink.beige} />
      <path d="M-11-9q-5 5-4 11" stroke="#fff" strokeWidth="3.5" opacity=".45" fill="none" strokeLinecap="round" />
    </g>
  );
  return (
    <>
      {nut(36, 41, 1.05)}
      {nut(69, 49, 0.9)}
    </>
  );
}

function pecan() {
  const nut = (x: number, y: number, turn: number) => (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      <ellipse rx="13" ry="25" fill="#8f4f2c" />
      <path d="M0-22V22M-6-17q-4 8 0 14t-2 18M6-17q4 8 0 14t2 18" stroke={ink.brownDark} strokeWidth="2.2" fill="none" strokeLinecap="round" />
    </g>
  );
  return (
    <>
      {nut(35, 43, -26)}
      {nut(66, 45, 22)}
    </>
  );
}

function macadamia() {
  return (
    <>
      <circle cx="33" cy="48" r="19" fill={ink.brownDark} />
      <Shine d="M24 40q-4 6-2 12" />
      <circle cx="68" cy="53" r="16" fill={ink.cream} />
      <circle cx="56" cy="29" r="15" fill={ink.beige} />
      <Shine d="M49 23q-4 5-2 10" />
    </>
  );
}

function pineNuts() {
  return (
    <Scatter at={[[33, 33, -35], [53, 27, 15], [70, 38, 50], [28, 55, 40], [48, 49, -20], [64, 60, 80], [43, 66, -75]]}>
      <path d="M0-12C7-7 8 10 0 12-8 10-6-6 0-12" fill={ink.cream} />
      <circle cy="-8" r="2.2" fill={ink.tan} />
    </Scatter>
  );
}

function chestnut() {
  const nut = (x: number, y: number, size: number) => (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <path d="M0-24c3 8 24 10 24 28C24 18 14 20 0 20S-24 18-24 4c0-18 21-20 24-28" fill="#74391f" />
      <path d="M-22 10q22-9 44 0-4 10-22 10T-22 10" fill={ink.tan} />
      <path d="M-13-6q-6 6-5 12" stroke="#fff" strokeWidth="3.5" opacity=".4" fill="none" strokeLinecap="round" />
      <path d="M0-24v-6" stroke={ink.tan} strokeWidth="2.5" strokeLinecap="round" />
    </g>
  );
  return (
    <>
      {nut(37, 46, 1.05)}
      {nut(70, 52, 0.82)}
    </>
  );
}

function shelledPeanuts() {
  return (
    <>
      <path d="M12 38c0-17 21-17 29-7 4 3 8 2 11-1 9-8 22-3 20 10-2 11-15 12-23 6-4-3-8-3-11 0-9 10-26 7-26-8" fill={ink.beige} />
      <Line d="M20 33l9 13M29 29l10 15M55 31l10 12" color={ink.brown} width={1.2} />
      <Scatter at={[[40, 61, -18], [63, 58, 28], [80, 46, 62]]}>
        <ellipse rx="11" ry="8" fill="#a8503f" />
        <path d="M-6-2q6-5 11-1" stroke="#fff" strokeWidth="2" opacity=".4" fill="none" strokeLinecap="round" />
      </Scatter>
    </>
  );
}

function piliNuts() {
  const nut = (x: number, y: number, turn: number, fill: string) => (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      <path d="M0-27C8-16 14 0 8 16L0 25-8 16C-14 0-8-16 0-27" fill={fill} />
      <path d="M0-23Q-4 0 0 23" stroke={ink.beige} strokeWidth="1.6" fill="none" opacity=".8" />
      <path d="M2-22C9-10 11 2 6 15" stroke={ink.brownDark} strokeWidth="3" fill="none" opacity=".45" strokeLinecap="round" />
    </g>
  );
  return (
    <>
      {nut(33, 45, -30, ink.brown)}
      {nut(67, 43, 28, ink.brownDark)}
      {nut(50, 53, 4, "#a4713f")}
    </>
  );
}

export const seeds: Record<string, ReactNode> = {
  // Fresh pods
  sitaw: pods(
    strand("M18 15C10 52 44 76 66 62S86 30 70 28 52 47 60 55", ink.leaf, 4.5),
    strand("M26 13C22 42 38 62 58 70", ink.leafLight, 4.5),
    strand("M12 14h22", ink.leafDark, 3),
  ),
  "baguio-beans": pods(
    strand("M18 24Q36 62 76 66", ink.leaf, 8),
    strand("M30 17Q52 48 85 49", ink.leafLight, 8),
    strand("M13 41Q26 66 55 73", "#7f9c45", 8),
    <Line d="M18 24l-4-8M30 17l-5-7M13 41l-5-6" width={2.4} />,
  ),
  "kentucky-beans": pods(
    strand("M20 15Q27 50 33 70", ink.leafDark, 10),
    strand("M48 12Q55 44 52 71", ink.leaf, 10),
    strand("M75 16Q80 48 70 68", ink.leafDark, 10),
    <Line d="M20 15l-3-8M48 12l-2-8M75 16l1-9" width={2.4} />,
    <Dots at={[[24, 28], [28, 42], [30, 56], [52, 26], [54, 42], [53, 58], [77, 30], [78, 44], [74, 56]]} r={2.6} color={ink.pale} />,
  ),
  "wonder-beans": pods(
    strand("M16 22C48 8 26 46 52 42s14 30 40 24", ink.leaf, 7),
    strand("M12 44C34 36 20 66 48 68", ink.leafLight, 7),
    <Line d="M16 22l-6-5M12 44l-6-3" width={2.4} />,
  ),
  munggo: pods(
    strand("M27 18Q24 45 33 68", "#4f5b34", 4.5),
    strand("M45 16Q48 44 45 70", ink.leafDark, 4.5),
    strand("M62 18Q70 42 62 67", "#4f5b34", 4.5),
    <Line d="M45 16V8M45 12L27 18M45 12l17 6" width={2.5} />,
    <Dots at={[[76, 58], [83, 67], [70, 70], [16, 62], [85, 53]]} r={4.2} color={ink.leaf} />,
  ),
  soya: pods(
    plump(40, 28, -22, 50, ink.leafLight, 3),
    plump(58, 47, 14, 54, ink.leaf, 3),
    plump(38, 62, -6, 46, ink.leafLight, 3),
    <Line d="M18 36l-3-6M33 28l-2-8M54 38l2-8M72 42l5-6M30 52l-4-6" color={ink.tan} width={1.2} />,
  ),
  sitsaro: pods(
    plump(48, 29, -16, 68, ink.leafLight, 5, "#aac46a"),
    plump(52, 56, 12, 70, "#85a24a", 5, "#aac46a"),
  ),
  gisantes: openPod(ink.leafDark, "#93b04c"),
  kadios: pods(
    strand("M22 24L72 38", "#7d8a45", 8),
    strand("M22 53L74 62", ink.leaf, 8),
    <Dots at={[[26, 25], [38, 29], [50, 32], [62, 35], [26, 54], [39, 56], [52, 58], [64, 60]]} r={6.4} color={ink.leaf} />,
    <Dots at={[[25, 23], [37, 27], [49, 30], [61, 33], [25, 52], [38, 54], [51, 56], [63, 58]]} r={2} color={ink.pale} />,
    <Line d="M72 38l10-2M74 62l10-1" color="#8c5a48" width={2.4} />,
  ),
  paayap: pods(
    strand("M20 12C18 38 40 40 36 72", ink.leafLight, 5),
    strand("M40 10C38 34 62 44 56 72", ink.leaf, 5),
    strand("M63 11C60 32 82 42 78 66", ink.leafLight, 5),
    <Line d="M20 12L40 7l23 4" width={3} />,
  ),
  "paayap-na-berde": pods(
    plump(46, 32, 24, 66, ink.leaf, 6),
    plump(56, 55, 6, 66, ink.leafDark, 6, ink.leafLight),
  ),
  sigarilyas: wingedBean(),
  patani: pods(
    <path d="M12 35C30 8 68 9 88 29 68 31 42 49 14 47z" fill={ink.leaf} />,
    <Line d="M18 40q30-24 62-13" color={ink.pale} width={2} />,
    <g transform="translate(0 4)" fill="#c3d68e">
      <ellipse cx="29" cy="58" rx="12" ry="9" transform="rotate(-20 29 58)" />
      <ellipse cx="53" cy="62" rx="12" ry="9" />
      <ellipse cx="76" cy="55" rx="12" ry="9" transform="rotate(24 76 55)" />
    </g>,
  ),
  "bunga-ng-malunggay": pods(
    strand("M28 10Q18 40 25 72", ink.leaf, 5.5),
    strand("M46 9Q52 40 45 73", "#8a9a4e", 5.5),
    strand("M64 10Q76 38 68 71", ink.leaf, 5.5),
    <Line d="M26 14q-5 26-1 52M47 13q4 28-2 54M66 14q8 26 3 50" color={ink.pale} width={1} />,
    <Line d="M20 9h54" color={ink.brown} width={3.5} />,
  ),
  "labanos-na-bunga": pods(
    <Line d="M50 74Q46 46 52 12M50 52L30 36M50 42l20-12M51 62l20-8M51 28L36 18" width={2.4} />,
    <Scatter at={[[27, 31, -55], [73, 26, 55], [75, 52, 72], [33, 15, -50], [53, 9, 10]]}>
      <path d="M0-14C7-8 7 4 3 9H-3C-7 4-7-8 0-14" fill={ink.leafLight} />
      <circle cy="-4" r="2" fill={ink.pale} />
      <circle cy="3" r="2" fill={ink.pale} />
    </Scatter>,
  ),
  mani: peanutShells("#d3ae74"),

  // Dried beans
  "paayap-na-tuyo": beans(
    <>
      <path d={kidney} fill={ink.cream} transform="scale(1.1)" />
      <ellipse cx="-2" cy="1" rx="3.4" ry="2.4" fill={ink.seed} />
    </>,
  ),
  "kidney-beans": kidneyBeans("#9a6440"),
  "pulang-kidney-beans": kidneyBeans("#933127"),
  "puting-kidney-beans": kidneyBeans("#f4ecd8", ink.tan),
  "itim-na-beans": ovalBeans(11, 8, "#33282c", <path d="M-6 0h12" stroke="#e9e0d0" strokeWidth="1.8" strokeLinecap="round" />),
  garbanzo: chickpeas("#d9ab59"),
  "pulang-beans": ovalBeans(12, 8.5, ink.red),
  "pulang-munggo": tiny(
    <>
      <ellipse rx="6" ry="4.6" fill="#8e3228" />
      <path d="M-3 1h6" stroke={ink.white} strokeWidth="1.4" strokeLinecap="round" />
    </>,
  ),
  pusi: ovalBeans(12.5, 9, "#2c2326"),
  bitsuwelas: ovalBeans(13, 8, ink.white, <path d="M-8 2q8 5 16 0" stroke={ink.tan} strokeWidth="1.3" fill="none" />),
  "pinto-beans": beans(
    <>
      <path d={kidney} fill="#d5ae86" transform="scale(1.2)" />
      <Dots at={[[-7, -4], [-2, -7], [3, -3], [8, 1], [-5, 1], [4, 5], [1, -1]]} r={1.3} color="#8a4a30" />
    </>,
  ),
  "fava-beans": beans(
    <>
      <ellipse rx="14" ry="10" fill={ink.leafLight} />
      <path d="M-13 0q3-6 8-7" stroke={ink.leafDark} strokeWidth="3" fill="none" strokeLinecap="round" />
    </>,
  ),
  garbansos: chickpeas("#b9895a"),
  "paayap-cowpea": ovalBeans(10.5, 7.5, "#b4895e", <ellipse cy="1" rx="3.2" ry="2.2" fill={ink.white} />),
  bataw: ovalBeans(11.5, 9, "#7d6a45", <path d="M-9 3q9 7 18-1" stroke={ink.white} strokeWidth="2.8" fill="none" strokeLinecap="round" />),
  lentehas: tiny(
    <>
      <circle r="5.6" fill="#a8764a" />
      <circle r="3.4" fill="#bd8f60" />
    </>,
  ),
  "patani-lima-beans": beans(
    <>
      <path d="M-14 1C-13-11 12-12 14-1 12 10-12 11-14 1" fill="#f1e7c9" />
      <path d="M-10 1L6-5M-9 3L9 1M-6 5l11 1" stroke={ink.tan} strokeWidth=".9" />
    </>,
  ),

  // Small seeds
  linga: tiny(
    <g stroke="#a8803c" strokeWidth="1">
      {drop("#fff1c9", 4, 6)}
    </g>,
  ),
  "chia-seeds": scoop(
    <>
      <ellipse rx="3.4" ry="2.6" fill="#4a4242" />
      <circle cx="-1" cy="-1" r="1" fill="#d8d2c8" />
    </>,
  ),
  "sunflower-seeds": beans(drop("#3d3634", 9, 13, ink.white)),
  "buto-ng-kalabasa": beans(
    <>
      <path d="M0-13C7-10 10 0 8 7S3 12 0 12s-6 2-8-5S-7-10 0-13" fill={ink.cream} />
      <path d="M0-9C4-6 6 0 5 5S2 8 0 8s-4 1-5-3S-4-6 0-9" fill="#7f9a52" />
    </>,
  ),
  "buto-ng-lino": tiny(drop("#8c5527", 4.4, 7, "#c08a52")),

  // Grains
  tapol: bowl("#a8574a", grain("#e0a493")),
  pirurutong: bowl("#42303f", grain("#8d6f86")),
  pinawa: bowl("#c29461", grain("#ead0a4")),
  dinorado: bowl("#f1ead8", grain(ink.white, 5.4, 1.5), (
    <g transform="translate(77 24)">
      {[0, 72, 144, 216, 288].map((turn) => (
        <ellipse key={turn} cy="-6" rx="3.6" ry="6" transform={`rotate(${turn})`} fill="#fff" />
      ))}
      <circle r="2.8" fill={ink.yellow} />
    </g>
  )),
  couscous: bowl(
    "#e6c26f",
    <>
      <circle r="1.9" fill={ink.yellowLight} />
      <circle cx="5" cy="3" r="1.7" fill="#fff0bd" />
    </>,
    undefined,
    "#9a6a3c",
  ),
  obena: bowl("#d9bd8b", <ellipse rx="5" ry="3.6" fill={ink.cream} stroke={ink.tan} strokeWidth=".8" />),
  malagkit: stickyRice(),
  quinoa: scoop(
    <>
      <circle r="3.1" fill={ink.cream} />
      <circle r="1.4" fill="none" stroke={ink.tan} strokeWidth=".8" />
    </>,
  ),
  mais: corn(),
  trigo: sheaf("#c8943f", 0, 4.2),
  sebada: sheaf(ink.yellow, 20, 3.6),
  senteno: sheaf("#a58a55", 9, 2.8),
  dawa: millet(),

  // Nuts
  almendras: almond(),
  kasoy: cashew(),
  walnut: walnut(),
  pistasyo: pistachio(),
  abelyana: hazelnut(),
  pekan: pecan(),
  macadamia: macadamia(),
  pinyon: pineNuts(),
  kastanyas: chestnut(),
  "mani-peanut": shelledPeanuts(),
  "gisantes-green-peas": (
    <Scatter at={heap}>
      <circle r="9.5" fill={ink.leafLight} />
      <circle cx="-3" cy="-3" r="2.6" fill="#e6efc4" />
    </Scatter>
  ),
  kadyos: ovalBeans(9.5, 9, "#4a3640"),
  pili: piliNuts(),
};
