import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

// Cognitum brand: tape orange = forgotten, lilac = remembered.
export const C = {
  ink: "#0B080B",
  plum: "#211B21",
  surface: "#171217",
  surface2: "#1E181E",
  lilac: "#C9B6FF",
  orange: "#FF8A3D",
  bone: "#F2EBDD",
  dusk: "#6E5E6E",
  line: "rgba(242,235,221,0.12)",
  boneSoft: "rgba(242,235,221,0.72)",
};

export const F = {
  display: "Bricolage Grotesque",
  body: "Schibsted Grotesk",
  mono: "JetBrains Mono",
  pixel: "Silkscreen",
};

const fonts: { family: string; file: string; weight: string }[] = [
  { family: F.display, file: "bricolage-grotesque-latin-600-normal.woff2", weight: "600" },
  { family: F.display, file: "bricolage-grotesque-latin-700-normal.woff2", weight: "700" },
  { family: F.display, file: "bricolage-grotesque-latin-800-normal.woff2", weight: "800" },
  { family: F.body, file: "schibsted-grotesk-latin-400-normal.woff2", weight: "400" },
  { family: F.body, file: "schibsted-grotesk-latin-500-normal.woff2", weight: "500" },
  { family: F.body, file: "schibsted-grotesk-latin-600-normal.woff2", weight: "600" },
  { family: F.mono, file: "jetbrains-mono-latin-400-normal.woff2", weight: "400" },
  { family: F.mono, file: "jetbrains-mono-latin-600-normal.woff2", weight: "600" },
  { family: F.pixel, file: "silkscreen-latin-400-normal.woff2", weight: "400" },
];

// Canvas code needs real metrics, so it waits on this before measuring text.
export const fontState = { ready: false };
export const fontsReady: Promise<void> = Promise.all(
  fonts.map((f) => loadFont({ family: f.family, url: staticFile(`fonts/${f.file}`), weight: f.weight })),
).then(() => {
  fontState.ready = true;
});

export const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

// Characters of `text` visible at `frame`, typing from `start` at `perFrame` chars per frame.
export const typed = (text: string, frame: number, start: number, perFrame: number) => {
  if (frame < start) return "";
  return text.slice(0, Math.min(text.length, Math.floor((frame - start) * perFrame) + 1));
};

export const typingEnd = (text: string, start: number, perFrame: number) =>
  start + Math.ceil(text.length / perFrame);

// Paper UI (the generic chat app Tobi uses). Light, warm, tactile.
export const P = {
  desk: "#E9E1D0",
  bg: "#F3EDE1",
  panel: "#FBF7EF",
  card: "#FFFDF8",
  side: "#ECE4D4",
  text: "#211B21",
  soft: "#6E5E6E",
  faint: "#A79A9F",
  line: "rgba(33,27,33,0.10)",
  lineStrong: "rgba(33,27,33,0.16)",
  userBubble: "#2A222A",
  lilacWash: "#EEE6FF",
  lilacInk: "#5B3F8F",
};

export const ease = {
  out: (t: number) => 1 - Math.pow(1 - t, 3),
  inOut: (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
  in: (t: number) => t * t * t,
  outExpo: (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t)),
};

export const prog = (frame: number, a: number, b: number) => Math.max(0, Math.min(1, (frame - a) / (b - a)));
