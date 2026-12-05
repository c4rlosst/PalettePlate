import type { ReactNode } from "react";
import { Dots, ink, Leaf, Line, Scatter, Shine } from "./parts";

// Roots and tubers

function sweetPotato() {
  return (
    <>
      <path
        d="M14 54C22 36 44 26 64 29c12 2 22-4 24-3-3 8-5 24-24 31-20 8-36 2-50-3"
        fill="currentColor"
      />
      <ellipse cx="33" cy="58" rx="13" ry="9" fill={ink.orangeLight} />
      <ellipse cx="33" cy="58" rx="7" ry="4.5" fill="#f7c98a" />
      <Line d="M52 36l5 2M68 42l5-1M55 50l6 1" color={ink.brownDark} width={2} />
    </>
  );
}

function cassava() {
  return (
    <>
      <path d="M17 31c10-8 44 3 69 22-4 9-8 10-14 11C48 62 24 49 17 31" fill={ink.brown} />
      <ellipse cx="22" cy="35" rx="8" ry="11" transform="rotate(-35 22 35)" fill={ink.cream} />
      <ellipse cx="22" cy="35" rx="2" ry="3" transform="rotate(-35 22 35)" fill={ink.tan} />
      <Line d="M38 35q-4 7-2 12M53 42q-4 7-2 13M67 50q-3 5-1 10" color={ink.brownDark} width={2} />
      <Line d="M84 54l9 6" color={ink.brownDark} width={2.5} />
    </>
  );
}

function taro() {
  return (
    <>
      <path d="M50 17C73 22 80 38 76 52c-5 20-47 20-52 0-4-14 4-30 26-35" fill={ink.brown} />
      <Line d="M32 31q18 8 36 0M26 43q24 10 48 0M28 56q22 9 44 0" color={ink.cream} width={2} opacity={0.65} />
      <path d="M50 18c-4-5-3-10 0-13 3 3 4 8 0 13" fill={ink.pink} />
      <Line d="M31 64l-5 5M66 65l6 4" color={ink.brownDark} width={1.8} />
    </>
  );
}

function greaterYam() {
  return (
    <>
      <path d="M20 40c4-17 20-12 27-19 12-9 27 0 24 11 14 4 16 22 3 28-9 5-14-1-24 5-14 7-35-4-30-25" fill={ink.brownDark} />
      <ellipse cx="53" cy="46" rx="20" ry="17" fill={ink.purple} />
      <Line d="M44 40q8-5 14 1t3 12M45 50q4 6 10 4" color="#c9a7cd" width={2.2} />
      <Line d="M24 49l-7 4M68 27l7-6" color={ink.brownDark} width={2} />
    </>
  );
}

function lesserYam() {
  return (
    <>
      <Line d="M50 12q-6 12-18 24M50 12q2 18 2 30M50 12q10 10 21 22" color={ink.brown} width={2.5} />
      <ellipse cx="29" cy="48" rx="14" ry="17" transform="rotate(25 29 48)" fill={ink.tan} />
      <ellipse cx="53" cy="54" rx="13" ry="16" fill={ink.brown} />
      <ellipse cx="75" cy="45" rx="12" ry="15" transform="rotate(-28 75 45)" fill={ink.tan} />
      <Dots at={[[25, 45], [33, 55], [50, 50], [57, 62], [74, 40], [78, 52]]} color={ink.brownDark} />
    </>
  );
}

function yacon() {
  return (
    <>
      <path d="M48 17C34 28 17 40 20 60c14 3 24-14 30-40" fill={ink.tan} />
      <path d="M52 17c16 11 33 25 28 45-15 1-23-17-30-42" fill={ink.brown} />
      <path d="M50 19c-9 18-13 38-1 50 12-11 10-32 3-50" fill={ink.beige} />
      <Line d="M50 19v-9" color={ink.leafDark} width={4} />
      <Shine d="M44 42q-3 9 1 17" />
    </>
  );
}

function arrowroot() {
  return (
    <>
      <path d="M17 62c4-20 20-38 35-44 2 13-9 36-25 47z" fill={ink.cream} />
      <path d="M45 66c3-24 18-43 37-48 1 19-13 42-28 50z" fill={ink.beige} />
      <Line d="M25 49l12 7M31 40l12 7M40 31l9 6M54 49l13 6M60 39l13 6M70 29l9 5" color={ink.brown} width={2} />
    </>
  );
}

function jicama() {
  return (
    <>
      <path d="M50 21c27-1 36 16 29 29-6 12-18 11-29 20-11-9-23-8-29-20-7-13 2-30 29-29" fill={ink.tan} />
      <Shine d="M32 35q-6 7-3 16" width={5} />
      <Line d="M50 21V10M50 70v6" color={ink.brownDark} width={2.5} />
      <Line d="M40 25q-5 22 8 41M61 25q6 21-9 41" color={ink.brownDark} width={1.2} opacity={0.5} />
    </>
  );
}

function potato() {
  return (
    <>
      <path d="M26 28c14-16 46-9 53 9 9 25-17 33-39 28-24-5-27-21-14-37" fill={ink.tan} />
      <Shine d="M30 37q-5 7-3 15" />
      <Dots at={[[40, 30], [64, 39], [47, 52], [69, 55], [33, 50]]} r={2} color={ink.brownDark} />
    </>
  );
}

function radish() {
  return (
    <>
      <Leaf x={48} y={28} long={22} turn={-35} />
      <Leaf x={52} y={28} long={24} turn={25} fill={ink.leafDark} />
      <path d="M38 27c10-6 24-3 25 6 0 14-9 25-24 39-3-16-12-34-1-45" fill={ink.white} />
      <Line d="M39 41l9 2M45 55l7 1M53 35l8 3" color={ink.tan} width={1.6} />
    </>
  );
}

function beetroot() {
  return (
    <>
      <Line d="M47 36L35 13M50 35V10M54 36l13-21" color={ink.redDark} width={3} />
      <Leaf x={36} y={20} long={16} turn={-45} />
      <Leaf x={66} y={20} long={16} turn={45} />
      <circle cx="50" cy="48" r="19" fill={ink.redDark} />
      <Line d="M50 66q2 6 9 7" color={ink.redDark} width={2.5} />
      <Shine d="M38 41q-4 7-1 14" />
    </>
  );
}

function ginger(skin: string, flesh: string) {
  return (
    <>
      <path d="M17 47c2-9 13-7 18-4 0-9 1-20 11-20s9 10 9 17c6-4 11-11 19-7s3 12-3 15c9 0 16 5 12 13s-15 5-23 2c-6 8-19 9-25 1-9 6-21-4-18-17" fill={skin} />
      <ellipse cx="46" cy="27" rx="7" ry="4.5" fill={flesh} />
      <ellipse cx="78" cy="59" rx="4.5" ry="6" transform="rotate(30 78 59)" fill={flesh} />
      <Line d="M36 47q5 7 2 14M55 44q-2 9 3 16M25 46l3 9" color={ink.brownDark} width={1.6} opacity={0.55} />
    </>
  );
}

// Onions and garlic

function onion(skin: string, lines: string, wide = 26) {
  return (
    <>
      <path d={`M50 17c3 12 ${wide} 13 ${wide} 33 0 12-12 19-${wide} 19s-${wide}-7-${wide}-19c0-20 ${wide - 3}-21 ${wide}-33`} fill={skin} />
      <Line d="M50 22c-15 14-18 33-6 45M50 22c15 14 18 33 6 45M50 24v43" color={lines} width={1.5} opacity={0.75} />
      <Line d="M50 18q-1-7 4-11" color={ink.tan} width={3} />
      <Line d="M44 69l-3 5M50 70v5M56 69l3 5" color={ink.tan} width={1.6} />
    </>
  );
}

function shallots() {
  const one = (x: number, turn: number, fill: string) => (
    <g transform={`translate(${x} 68) rotate(${turn})`}>
      <path d="M0-44c3 13 15 17 14 30C13-4 7 0 0 0s-13-4-14-14c-1-13 11-17 14-30" fill={fill} />
      <Line d="M0-39c-8 12-9 27-3 37M0-39c8 12 9 27 3 37" color="#e7b4bd" width={1.2} />
    </g>
  );
  return (
    <>
      {one(32, -16, ink.redDark)}
      {one(68, 16, ink.redDark)}
      {one(50, 0, "#a94a5a")}
    </>
  );
}

function garlic() {
  return (
    <>
      <path d="M50 16c2 11 29 18 29 36 0 22-58 22-58 0 0-18 27-25 29-36" fill={ink.white} />
      <Line d="M50 22c-13 15-17 30-8 45M50 22c13 15 17 30 8 45M50 25v43" color={ink.tan} width={1.6} />
      <Line d="M50 17l3-9" color={ink.tan} width={3.5} />
      <Line d="M43 68l-4 5M50 69v5M57 68l4 5" color={ink.brown} width={1.5} />
    </>
  );
}

// Gourds and other fruiting vegetables

function bitterGourd() {
  return (
    <>
      <path d="M14 56c8-26 40-42 66-36 8 3 4 13-2 18C62 52 42 68 22 65c-6-1-9-4-8-9" fill={ink.leaf} />
      <Line d="M23 57q22-4 51-31M30 62q22-5 42-23M20 50q18-10 42-28" color={ink.pale} width={3} />
      <Dots at={[[28, 46], [40, 36], [54, 28], [68, 24], [36, 55], [50, 45], [63, 36], [47, 60], [61, 49]]} r={2.4} color={ink.leafLight} />
      <Line d="M81 21l9-7" width={3} />
    </>
  );
}

function bottleGourd() {
  return (
    <>
      <path d="M54 14c8-2 11 6 8 13-4 9 2 13 9 19 14 13 2 29-22 24-23-4-25-24-8-31 8-4 5-8 4-14-1-6 3-10 9-11" fill={ink.leafLight} />
      <Line d="M55 14q-1-7 7-9" width={3.5} />
      <Shine d="M35 49q-4 7 3 13" width={5} />
    </>
  );
}

function ridgeGourd() {
  return (
    <>
      <path d="M17 62c-3-8 10-15 22-22 16-10 30-26 40-21 11 8-5 29-24 37-15 8-33 15-38 6" fill={ink.leaf} />
      <Line d="M20 60q30-10 58-39M26 66q34-8 55-37M18 54q22-13 51-36" color={ink.leafDark} width={2.2} />
      <Line d="M80 20l8-8" width={3.5} />
    </>
  );
}

function waxGourd() {
  return (
    <>
      <rect x="18" y="25" width="64" height="43" rx="21" transform="rotate(-8 50 46)" fill="#a9bd96" />
      <Dots at={[[34, 36], [46, 31], [60, 34], [70, 42], [28, 50], [43, 46], [57, 49], [68, 55], [38, 60], [52, 61]]} color={ink.white} />
      <Shine d="M29 37q10-7 26-9" width={5} />
      <Line d="M79 38q8-3 8-11" width={3.5} />
    </>
  );
}

function zucchini() {
  return (
    <>
      <path d="M17 64c-6-9 5-17 20-26 17-11 29-24 39-18 12 9-3 24-22 35-17 11-31 18-37 9" fill={ink.leafDark} />
      <Line d="M24 62q27-12 50-33M22 55q22-11 40-26" color={ink.leafLight} width={2} />
      <Line d="M77 21l9-9" color={ink.tan} width={6} />
    </>
  );
}

function cucumber() {
  return (
    <>
      <path d="M14 47C9 35 22 27 40 25c23-4 46 3 45 15S61 55 39 58c-14 2-22-2-25-11" fill={ink.leaf} />
      <Dots at={[[30, 34], [44, 31], [60, 33], [72, 38], [38, 45], [54, 43]]} color={ink.pale} />
      <circle cx="64" cy="57" r="13" fill={ink.leafDark} />
      <circle cx="64" cy="57" r="10" fill={ink.stalk} />
      <Dots at={[[64, 52], [59, 59], [69, 59]]} r={1.8} color={ink.leafLight} />
    </>
  );
}

function chayote() {
  return (
    <>
      <path d="M50 17c14 0 12 13 20 23 14 18 1 31-12 28-5-1-6-4-8-4s-4 4-10 4c-14 2-24-13-10-29 8-10 6-22 20-22" fill={ink.leafLight} />
      <Line d="M50 24q-3 22 0 40M39 40q-7 12-2 22M62 39q8 11 3 23" color={ink.leafDark} width={1.8} />
      <Line d="M50 17l5-9" width={3.5} />
    </>
  );
}

function okra() {
  const pod = (x: number, turn: number, fill: string) => (
    <g transform={`translate(${x} 68) rotate(${turn})`}>
      <path d="M-9-45C-9-28-5-12 0 0 5-12 9-28 9-45q-9-4-18 0" fill={fill} />
      <Line d="M-3-44Q-3-22 0-4M4-44Q5-28 3-16" color={ink.pale} width={1.4} />
      <path d="M-10-44q10-9 20 0-10 4-20 0" fill={ink.leafDark} />
      <Line d="M0-48v-8" width={3} />
    </g>
  );
  return (
    <>
      {pod(37, -24, ink.leafLight)}
      {pod(60, 14, ink.leaf)}
    </>
  );
}

function tomato() {
  return (
    <>
      <path d="M50 27c8-9 31-3 31 18 0 15-14 25-31 25S19 60 19 45c0-21 23-27 31-18" fill="currentColor" />
      <path d="M50 29L36 22l11 0-3-10 8 8 9-8-3 11 12 0z" fill={ink.leafDark} />
      <Shine d="M29 40q-4 8 1 17" width={5} />
    </>
  );
}

function bellPepper() {
  return (
    <>
      <path d="M50 24c9-8 29-3 29 16 0 17-8 30-18 30-5 0-7-4-11-4s-6 4-11 4c-10 0-18-13-18-30 0-19 20-24 29-16" fill={ink.leaf} />
      <Line d="M50 26q-8 18 0 39M50 26q8 18 0 39" color={ink.leafDark} width={2} />
      <Line d="M50 24q-1-10 8-15" width={5} />
      <Shine d="M30 37q-4 10 2 20" />
    </>
  );
}

function chilli(x: number, y: number, turn: number, long: number, fill: string) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      <path d={`M-5 0C-7 ${long * 0.45} -2 ${long * 0.8} 6 ${long}C5 ${long * 0.65} 8 ${long * 0.35} 5 0Z`} fill={fill} />
      <path d="M-6 1q6-7 12 0-6 4-12 0" fill={ink.leafDark} />
      <Line d="M0-2q0-6 5-8" width={2.5} />
    </g>
  );
}

function peppercornSpike() {
  return (
    <>
      <Line d="M50 12q-3 28 2 56" width={3} />
      <Dots at={[[45, 24], [55, 29], [43, 34], [56, 39], [45, 44], [58, 49], [46, 54], [56, 59], [50, 66], [52, 20]]} r={5.6} color={ink.leaf} />
      <Dots at={[[43, 22], [53, 27], [41, 32], [54, 37], [43, 42], [56, 47], [44, 52], [54, 57]]} r={1.5} color={ink.pale} />
      <Leaf x={48} y={16} long={22} turn={-70} fill={ink.leafDark} />
    </>
  );
}

function peppercorns() {
  return (
    <>
      <Scatter at={[[36, 57], [52, 60], [67, 55], [44, 44], [60, 43], [51, 30], [28, 45], [75, 40]]}>
        <circle r="8.5" fill={ink.seed} />
        <path d="M-4-2q4-5 7 0M-3 4q3-2 6 0" stroke="#8d7866" strokeWidth="1.4" fill="none" />
      </Scatter>
    </>
  );
}

function broccoli() {
  return (
    <>
      <path d="M42 44h17l-3 25H45z" fill={ink.stalk} />
      <Line d="M45 52l-12-9M56 52l12-9" color={ink.stalk} width={7} />
      <g fill={ink.leaf}>
        <circle cx="32" cy="37" r="13" />
        <circle cx="50" cy="26" r="16" />
        <circle cx="69" cy="37" r="13" />
        <circle cx="50" cy="42" r="12" />
      </g>
      <Dots at={[[28, 33], [38, 40], [45, 19], [56, 25], [47, 31], [66, 32], [73, 41], [51, 44]]} r={2.2} color={ink.leafDark} />
    </>
  );
}

function cauliflower() {
  return (
    <>
      <Leaf x={46} y={68} long={48} wide={22} turn={-55} fill={ink.leaf} />
      <Leaf x={54} y={68} long={48} wide={22} turn={55} fill={ink.leaf} />
      <g fill={ink.white}>
        <circle cx="36" cy="43" r="13" />
        <circle cx="50" cy="31" r="15" />
        <circle cx="65" cy="43" r="13" />
        <circle cx="50" cy="48" r="14" />
      </g>
      <Dots at={[[34, 40], [43, 48], [48, 25], [56, 33], [62, 39], [69, 47], [51, 50]]} r={2} color={ink.beige} />
      <path d="M26 54q24 28 48 0-24 12-48 0" fill={ink.leafLight} />
    </>
  );
}

function asparagus() {
  const spear = (x: number, top: number, turn: number) => (
    <g transform={`translate(${x} 70) rotate(${turn})`}>
      <rect x="-4" y={-top} width="8" height={top} rx="3" fill={ink.leaf} />
      <path d={`M0 ${-top - 11}q8 8 4 16h-8q-4-8 4-16`} fill={ink.leafDark} />
      <path d={`M-4 ${-top * 0.55}l6-7M4 ${-top * 0.32}l-6-7`} stroke={ink.pale} strokeWidth="1.5" />
    </g>
  );
  return (
    <>
      {spear(36, 46, -10)}
      {spear(50, 52, 0)}
      {spear(64, 44, 11)}
      <rect x="30" y="52" width="40" height="7" rx="3" fill={ink.tan} />
    </>
  );
}

function annatto() {
  const pod = (x: number, y: number, turn: number) => (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      <path d="M0-22C18-12 18 12 0 20-18 12-18-12 0-22" fill={ink.redDark} />
      <path d="M-15-6l-7-3M-14 7l-7 3M15-6l7-3M14 7l7 3M-7-18l-4-7M7-18l4-7" stroke={ink.redDark} strokeWidth="2" strokeLinecap="round" />
      <ellipse rx="7" ry="14" fill={ink.orangeLight} />
      <Dots at={[[-2, -7], [2, -1], [-2, 5], [2, 10]]} r={2.6} color={ink.red} />
    </g>
  );
  return (
    <>
      {pod(33, 44, -20)}
      {pod(68, 42, 22)}
    </>
  );
}

function bilimbi() {
  const one = (x: number, y: number, turn: number, fill: string) => (
    <ellipse cx={x} cy={y} rx="7" ry="16" transform={`rotate(${turn} ${x} ${y})`} fill={fill} />
  );
  return (
    <>
      <Line d="M16 17q34-9 68 3" color={ink.brown} width={4} />
      <Line d="M33 15v9M50 13v14M68 16v8" width={2} />
      {one(31, 40, 14, ink.leafLight)}
      {one(50, 46, 0, ink.leaf)}
      {one(70, 41, -16, ink.leafLight)}
      {one(41, 53, 20, "#a8bc5c")}
      {one(61, 55, -12, "#a8bc5c")}
    </>
  );
}

function roselle() {
  return (
    <>
      <Line d="M50 62v12" width={3.5} />
      <path d="M50 12c8 10 20 11 20 27 0 15-9 26-20 26S30 54 30 39c0-16 12-17 20-27" fill={ink.red} />
      <path d="M50 65C36 61 30 50 31 38c8 5 10 14 19 27M50 65c14-4 20-15 19-27-8 5-10 14-19 27" fill={ink.redDark} />
      <Line d="M50 19v38" color="#e58a78" width={2} />
      <Leaf x={48} y={70} long={22} turn={-70} />
    </>
  );
}

function babyCorn() {
  const cob = (x: number, turn: number) => (
    <g transform={`translate(${x} 68) rotate(${turn})`}>
      <path d="M0-58C9-46 10-20 7-4H-7C-10-20-9-46 0-58" fill={ink.yellowLight} />
      <path d="M-4-42v34M0-50v42M4-42v34" stroke={ink.yellow} strokeWidth="1.6" strokeDasharray="3 2" />
      <path d="M-8-14q2 15 8 16 6-1 8-16-5 8-8 8t-8-8" fill={ink.leafLight} />
    </g>
  );
  return (
    <>
      {cob(32, -20)}
      {cob(68, 20)}
      {cob(50, 0)}
    </>
  );
}

function breadnut() {
  return (
    <>
      <circle cx="50" cy="44" r="25" fill={ink.leaf} />
      <Line d="M50 15v-7M30 26l-6-6M70 26l6-6M25 44h-8M75 44h8M30 61l-6 6M70 61l6 6M50 69v6M39 21l-3-7M61 21l3-7" color={ink.leaf} width={3} />
      <Dots at={[[40, 32], [57, 30], [33, 45], [49, 43], [66, 44], [40, 57], [57, 57]]} r={3} color={ink.pale} />
    </>
  );
}

export const vegetables: Record<string, ReactNode> = {
  kamote: sweetPotato(),
  "kamoteng-kahoy": cassava(),
  gabi: taro(),
  ubi: greaterYam(),
  tugue: lesserYam(),
  yakon: yacon(),
  ararut: arrowroot(),
  singkamas: jicama(),
  patatas: potato(),
  labanos: radish(),
  beets: beetroot(),
  luya: ginger("#d3ad66", ink.yellowLight),
  "luyang-dilaw": ginger("#b06a2c", "#f09a2e"),
  sibuyas: onion("#c99a5c", ink.cream),
  "sibuyas-bermuda": onion(ink.white, ink.tan, 29),
  "sibuyas-na-dilaw": onion(ink.yellow, ink.yellowLight, 28),
  "sibuyas-na-pula": onion("#8e3a52", "#e0aab9"),
  "sibuyas-tagalog": shallots(),
  bawang: garlic(),
  ampalaya: bitterGourd(),
  upo: bottleGourd(),
  patola: ridgeGourd(),
  kundol: waxGourd(),
  zukini: zucchini(),
  pipino: cucumber(),
  sayote: chayote(),
  okra: okra(),
  kamatis: tomato(),
  "bell-pepper": bellPepper(),
  "siling-haba": (
    <>
      {chilli(36, 17, 20, 56, ink.leafLight)}
      {chilli(64, 14, -14, 58, ink.leaf)}
    </>
  ),
  "siling-labuyo": (
    <>
      {chilli(30, 30, 30, 32, ink.red)}
      {chilli(52, 18, -4, 36, ink.redDark)}
      {chilli(71, 32, -34, 32, ink.red)}
      {chilli(50, 45, 12, 24, ink.orange)}
    </>
  ),
  paminta: peppercornSpike(),
  "paminta-black-pepper": peppercorns(),
  broccoli: broccoli(),
  koliplor: cauliflower(),
  asparagus: asparagus(),
  atsuete: annatto(),
  kamias: bilimbi(),
  labog: roselle(),
  "mais-na-mura": babyCorn(),
  kamansi: breadnut(),
};
