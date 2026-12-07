import React from "react";
import { random } from "remotion";
import { C } from "./theme";

// ---------- Custom pixel icons (no icon kits) ----------
// Each icon is a grid; letters map to colors, "." is empty.

const ICONS: Record<string, string[]> = {
  spark: ["...X...", "...X...", "..XXX..", "XXXXXXX", "..XXX..", "...X...", "...X..."],
  send: ["...X...", "..XXX..", ".XXXXX.", "XX.X.XX", "...X...", "...X...", "...X..."],
  plus: ["...X...", "...X...", "...X...", "XXXXXXX", "...X...", "...X...", "...X..."],
  mic: ["..XXX..", "..XXX..", "..XXX..", "X.XXX.X", "X.....X", ".XXXXX.", "...X...", ".XXXXX."],
  chat: [".XXXXXXX.", "X.......X", "X.......X", "X.......X", ".XXXXXXX.", "..X......", ".X......."],
  file: ["XXXXX...", "X...XX..", "X...X.X.", "X...XXXX", "X......X", "X......X", "X......X", "X......X", "XXXXXXXX"],
  folder: ["XXXX......", "X...X.....", "XXXXXXXXXX", "X........X", "X........X", "X........X", "XXXXXXXXXX"],
  chevron: ["X....", ".X...", "..X..", ".X...", "X...."],
  down: ["X...X", ".X.X.", "..X.."],
  back: ["...X", "..X.", ".X..", "X...", ".X..", "..X.", "...X"],
  eyes: [".XX..XX.", "XWWXXWWX", "XWKXXWKX", ".XX..XX."],
  drum: [
    ".....AAAA.",
    "....AAAAAA",
    "...AABAAAA",
    "...ABAAAAA",
    "....AAAAA.",
    "...AAAA...",
    "..WW......",
    ".WWW......",
    "WW.W......",
    ".W........",
  ],
  battery: ["XXXXXXXXXX.", "X........XX", "X.XXXXXX.XX", "X........XX", "XXXXXXXXXX."],
  signal: ["......X", "....X.X", "..X.X.X", "X.X.X.X"],
  term: ["X.....", ".X....", "..X...", ".X....", "X..XXX"],
  hash: [".X.X.", "XXXXX", ".X.X.", "XXXXX", ".X.X."],
};

export const PixelIcon: React.FC<{
  name: keyof typeof ICONS | string;
  px: number;
  color?: string;
  colors?: Record<string, string>;
  style?: React.CSSProperties;
}> = ({ name, px, color = C.bone, colors = {}, style }) => {
  const grid = ICONS[name];
  const w = grid[0].length;
  const h = grid.length;
  return (
    <svg width={w * px} height={h * px} viewBox={`0 0 ${w} ${h}`} shapeRendering="crispEdges" style={{ display: "block", flexShrink: 0, ...style }}>
      {grid.flatMap((row, y) =>
        row.split("").map((ch, x) =>
          ch === "." ? null : <rect key={`${x}-${y}`} x={x} y={y} width={1.02} height={1.02} fill={ch === "X" ? color : colors[ch] ?? color} />,
        ),
      )}
    </svg>
  );
};

// ---------- Pixel identicon avatars (5x5, mirrored) ----------

const AVATAR_TINTS: Record<string, [string, string]> = {
  ada: ["#8C6BC9", "#EEE6FF"],
  kemi: ["#C2786A", "#FBE7E1"],
  sam: ["#5E8A7A", "#E2F0EA"],
  tolu: ["#B8913E", "#F6ECD3"],
  jo: ["#6E7FB8", "#E6EAF8"],
  you: ["#211B21", "#E9E1D0"],
};

export const PixelAvatar: React.FC<{ who: string; size: number }> = ({ who, size }) => {
  const [fg, bg] = AVATAR_TINTS[who] ?? ["#6E5E6E", "#ECE4D4"];
  const cells: React.ReactNode[] = [];
  for (let y = 0; y < 5; y++) {
    for (let x = 0; x < 3; x++) {
      if (random(`av-${who}-${x}-${y}`) > 0.48) {
        cells.push(<rect key={`${x}-${y}`} x={x + 1} y={y + 1} width={1.02} height={1.02} fill={fg} />);
        if (x < 2) cells.push(<rect key={`m${x}-${y}`} x={5 - x} y={y + 1} width={1.02} height={1.02} fill={fg} />);
      }
    }
  }
  return (
    <svg width={size} height={size} viewBox="0 0 7 7" shapeRendering="crispEdges" style={{ borderRadius: size * 0.22, backgroundColor: bg, flexShrink: 0, display: "block" }}>
      {cells}
    </svg>
  );
};

// ---------- Mascot (pixel brain, traced from v1) ----------

const MASCOT = [
  "....HHH.HHH....",
  "...HHHHHHHHH...",
  "..MMMMMMMMMMM..",
  ".MMMDDMMMDDMMM.",
  ".MMDDDMMMMDDMM.",
  ".MMDMMMMMMMMMM.",
  ".MMMMEMMMEMMMM.",
  ".MMMMEMMMEMMMM.",
  "DDMMMMMMMMMMMDD",
  "...MMMMMMMMM...",
  "....DD...DD....",
  "....DD...DD....",
  "...DDD...DDD...",
];
const MASCOT_COLORS: Record<string, string> = { H: "#D9C2F1", M: "#BF9AEB", D: "#976DC2", E: "#261B27" };

export const Mascot: React.FC<{
  size: number;
  blink?: number;
  glow?: number;
  squash?: number;
  style?: React.CSSProperties;
}> = ({ size, blink = 0, glow = 1, squash = 0, style }) => {
  const h = (size * 13) / 15;
  return (
    <div style={{ width: size, height: h, position: "relative", ...style }}>
      {glow > 0 ? (
        <div
          style={{
            position: "absolute",
            inset: -size * 0.7,
            borderRadius: "50%",
            background: `radial-gradient(circle, rgba(201,182,255,${0.5 * glow}) 0%, rgba(201,182,255,${0.16 * glow}) 35%, rgba(201,182,255,0) 68%)`,
          }}
        />
      ) : null}
      <svg
        viewBox="0 0 15 13"
        width={size}
        height={h}
        shapeRendering="crispEdges"
        style={{ position: "absolute", transform: `scale(${1 + squash * 0.18}, ${1 - squash * 0.2})`, transformOrigin: "50% 100%" }}
      >
        {MASCOT.flatMap((row, y) =>
          row.split("").map((ch, x) => {
            if (ch === ".") return null;
            if (ch === "E") {
              const k = 1 - blink * 0.85;
              const isTop = MASCOT[y - 1]?.[x] !== "E";
              return isTop ? <rect key={`${x}-${y}`} x={x} y={y + (2 - 2 * k)} width={1} height={2 * k} fill={MASCOT_COLORS.E} /> : null;
            }
            return <rect key={`${x}-${y}`} x={x} y={y} width={1.02} height={1.02} fill={MASCOT_COLORS[ch]} />;
          }),
        )}
      </svg>
    </div>
  );
};

// ---------- Pointer (macOS-ish arrow; dark on paper, light in the void) ----------

export const Pointer: React.FC<{ x: number; y: number; press?: number; dark?: boolean; scale?: number }> = ({
  x,
  y,
  press = 0,
  dark = true,
  scale = 1,
}) => (
  <svg
    width={46}
    height={63}
    viewBox="0 0 19 26"
    style={{
      position: "absolute",
      left: x,
      top: y,
      transform: `scale(${scale * (1 - press * 0.14)})`,
      transformOrigin: "0 0",
      filter: "drop-shadow(0 3px 5px rgba(0,0,0,0.35))",
      zIndex: 50,
    }}
  >
    <path
      d="M1 1 L1 20 L6 15.5 L9.5 23.5 L13 22 L9.6 14.2 L16 14 Z"
      fill={dark ? "#141014" : C.bone}
      stroke={dark ? "#FFFFFF" : "#0B080B"}
      strokeWidth={1.5}
      strokeLinejoin="round"
    />
  </svg>
);
