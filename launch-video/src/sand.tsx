import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { continueRender, delayRender, useCurrentFrame } from "remotion";
import { C, fontState, fontsReady } from "./theme";

// ---------- Fonts gate for canvas code ----------

export const useFontsReady = () => {
  const [ready, setReady] = useState(fontState.ready);
  const handle = useRef<number | null>(null);
  if (!ready && handle.current === null) handle.current = delayRender("Waiting for fonts before measuring canvas text");
  useEffect(() => {
    let live = true;
    if (!ready) fontsReady.then(() => live && setReady(true));
    else if (handle.current !== null) {
      continueRender(handle.current);
      handle.current = null;
    }
    return () => {
      live = false;
    };
  }, [ready]);
  useEffect(
    () => () => {
      if (handle.current !== null) continueRender(handle.current);
    },
    [],
  );
  return ready;
};

// ---------- Glyph sampling ----------

export type Cell = { x: number; y: number; cov: number; a: number; b: number; c: number; d: number };
export type TextLayout = {
  key: string;
  font: string;
  lineHeight: number;
  cell: number;
  lines: string[];
  widths: number[];
  w: number;
  h: number;
  lineX: number[];
  cells: Cell[] | null;
};

const hash = (s: string) => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
};
const rng = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const cache = new Map<string, TextLayout>();
let mctx: CanvasRenderingContext2D | null = null;

export const measure = (text: string, font: string) => {
  if (!mctx) mctx = document.createElement("canvas").getContext("2d")!;
  mctx.font = font;
  return mctx.measureText(text).width;
};

export const layoutText = (
  text: string,
  font: string,
  maxWidth: number,
  lineHeight: number,
  cell: number,
  align: "left" | "center" | "right" = "left",
): TextLayout => {
  const key = [text, font, maxWidth, lineHeight, cell, align].join("§");
  const hit = cache.get(key);
  if (hit) return hit;
  const words = text.split(" ");
  const lines: string[] = [];
  let cur = "";
  for (const word of words) {
    const t = cur ? `${cur} ${word}` : word;
    if (cur && measure(t, font) > maxWidth) {
      lines.push(cur);
      cur = word;
    } else cur = t;
  }
  if (cur) lines.push(cur);
  const widths = lines.map((l) => measure(l, font));
  const w = Math.ceil(Math.max(...widths)) + 2;
  const h = Math.ceil(lines.length * lineHeight);
  const lineX = widths.map((lw) => (align === "left" ? 0 : align === "center" ? (w - lw) / 2 : w - lw));
  const out: TextLayout = { key, font, lineHeight, cell, lines, widths, w, h, lineX, cells: null };
  cache.set(key, out);
  return out;
};

// Sample the glyphs into `cell`-sized grains (computed once, on first need).
export const cellsOf = (L: TextLayout): Cell[] => {
  if (L.cells) return L.cells;
  const { w, h, cell } = L;
  const cv = document.createElement("canvas");
  cv.width = w;
  cv.height = h;
  const g = cv.getContext("2d", { willReadFrequently: true })!;
  g.font = L.font;
  g.textBaseline = "middle";
  g.fillStyle = "#000";
  L.lines.forEach((l, i) => g.fillText(l, L.lineX[i], i * L.lineHeight + L.lineHeight / 2));
  const data = g.getImageData(0, 0, w, h).data;
  const r = rng(hash(L.key));
  const cells: Cell[] = [];
  for (let y0 = 0; y0 < h; y0 += cell) {
    for (let x0 = 0; x0 < w; x0 += cell) {
      let m = 0;
      for (let yy = y0; yy < Math.min(h, y0 + cell); yy++) {
        for (let xx = x0; xx < Math.min(w, x0 + cell); xx++) {
          const a = data[(yy * w + xx) * 4 + 3];
          if (a > m) m = a;
        }
      }
      if (m > 10) cells.push({ x: x0 + cell / 2, y: y0 + cell / 2, cov: m / 255, a: r(), b: r(), c: r(), d: r() });
    }
  }
  L.cells = cells;
  return cells;
};

// ---------- Sand physics (closed form, so any frame renders on its own) ----------

export const SAND = ["#FF8A3D", "#FF9D57", "#F07A2E", "#FFB27A", "#E86A24"];

export type SandOpts = {
  start: number;
  wave: number; // frames for the orange front to cross the text
  lag: number; // frames between turning orange and letting go
  life: [number, number];
  wind: [number, number];
  gravity: number;
  cell: number;
};

export const sandTotal = (o: SandOpts) => o.wave + o.lag + 4 + o.life[1];

export const releaseTime = (cellX: number, cellY: number, jitter: number, w: number, h: number, o: SandOpts) =>
  o.start + ((cellX + cellY * 0.4) / (w + h * 0.4)) * o.wave + o.lag + jitter * 4;

// Position, alpha and size of a released grain `age` frames after it let go.
export const grain = (cellX: number, cellY: number, cl: Cell, age: number, o: SandOpts) => {
  const L = o.life[0] + cl.b * (o.life[1] - o.life[0]);
  const k = age / L;
  if (k >= 1 || age < 0) return null;
  const push = (0.8 + cl.c * 1.5) * age * age * 0.2;
  const pop = 0.9 * age;
  const x =
    cellX + o.wind[0] * push + (cl.c - 0.5) * pop + Math.sin(age * 0.31 + cl.a * 6.28) * age * 0.35;
  const y =
    cellY + o.wind[1] * push + (cl.d - 0.72) * pop + o.gravity * 0.028 * age * age * (0.5 + cl.b) + Math.cos(age * 0.27 + cl.d * 6.28) * age * 0.3;
  return { x, y, alpha: (1 - k * k) * Math.min(1, cl.cov * 1.6), size: o.cell * (1.05 - 0.45 * k) * (0.75 + 0.5 * cl.a) };
};

const hexToRgb = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};

// ---------- SandText: text that turns orange and blows away, or assembles from sand ----------

export const SandText: React.FC<{
  text: string;
  font: string;
  color: string;
  maxWidth: number;
  lineHeight: number;
  mode?: "crumble" | "assemble";
  start?: number;
  wave?: number;
  lag?: number;
  life?: [number, number];
  wind?: [number, number];
  gravity?: number;
  cell?: number;
  align?: "left" | "center" | "right";
  pad?: number;
  sandColors?: string[];
  style?: React.CSSProperties;
}> = ({
  text,
  font,
  color,
  maxWidth,
  lineHeight,
  mode = "crumble",
  start,
  wave = 10,
  lag = 5,
  life = [18, 34],
  wind = [1, -0.25],
  gravity = 1,
  cell = 3,
  align = "left",
  pad = 320,
  sandColors = SAND,
  style,
}) => {
  const frame = useCurrentFrame();
  const ready = useFontsReady();
  const ref = useRef<HTMLCanvasElement>(null);
  const layout = ready ? layoutText(text, font, maxWidth, lineHeight, cell, align) : null;

  useLayoutEffect(() => {
    const cv = ref.current;
    if (!cv || !layout) return;
    const dpr = window.devicePixelRatio || 1;
    const W = layout.w + pad * 2;
    const H = layout.h + pad * 2;
    if (cv.width !== Math.round(W * dpr)) cv.width = Math.round(W * dpr);
    if (cv.height !== Math.round(H * dpr)) cv.height = Math.round(H * dpr);
    const ctx = cv.getContext("2d")!;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.setTransform(dpr, 0, 0, dpr, pad * dpr, pad * dpr);

    const o: SandOpts = { start: start ?? 1e9, wave, lag, life, wind, gravity, cell };
    const total = sandTotal(o);
    // Assembling is crumbling played backwards.
    const vf = mode === "assemble" ? (start === undefined ? 1e9 : 2 * o.start + total - frame) : frame;
    if (mode === "assemble" && start !== undefined && frame < start) return;

    // 1. the text, with an orange front sweeping across it
    ctx.font = font;
    ctx.textBaseline = "middle";
    const span = layout.w + layout.h * 0.4;
    if (vf < o.start) ctx.fillStyle = color;
    else {
      const front = ((vf - o.start) / wave) * span;
      const k = 1 / 1.16;
      const g = ctx.createLinearGradient((front - 90) * k, (front - 90) * k * 0.4, (front + 6) * k, (front + 6) * k * 0.4);
      g.addColorStop(0, C.orange);
      g.addColorStop(1, color);
      ctx.fillStyle = g;
    }
    layout.lines.forEach((l, i) => ctx.fillText(l, layout.lineX[i], i * lineHeight + lineHeight / 2));
    if (vf < o.start) return;

    // 2. erase every cell that has let go
    const cells = cellsOf(layout);
    ctx.globalCompositeOperation = "destination-out";
    ctx.fillStyle = "#000";
    const rel: number[] = [];
    for (let i = 0; i < cells.length; i++) {
      const cl = cells[i];
      const rt = releaseTime(cl.x, cl.y, cl.a, layout.w, layout.h, o);
      rel.push(rt);
      if (vf >= rt) ctx.fillRect(cl.x - cell / 2 - 0.6, cl.y - cell / 2 - 0.6, cell + 1.2, cell + 1.2);
    }
    // 3. the grains
    ctx.globalCompositeOperation = "source-over";
    const rgbs = sandColors.map(hexToRgb);
    for (let i = 0; i < cells.length; i++) {
      const cl = cells[i];
      if (vf < rel[i]) continue;
      const p = grain(cl.x, cl.y, cl, vf - rel[i], o);
      if (!p) continue;
      const [r, gg, b] = rgbs[Math.floor(cl.d * rgbs.length) % rgbs.length];
      ctx.fillStyle = `rgba(${r},${gg},${b},${p.alpha})`;
      ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
    }
  });

  return (
    <div style={{ position: "relative", width: layout?.w ?? 0, height: layout?.h ?? lineHeight, ...style }}>
      <canvas
        ref={ref}
        style={{
          position: "absolute",
          left: -pad,
          top: -pad,
          width: layout ? layout.w + pad * 2 : 0,
          height: layout ? layout.h + pad * 2 : 0,
          pointerEvents: "none",
        }}
      />
    </div>
  );
};
