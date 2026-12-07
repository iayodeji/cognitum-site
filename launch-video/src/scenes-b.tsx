import React from "react";
import { AbsoluteFill, Interactive, random, useCurrentFrame } from "remotion";
import { PixelIcon } from "./pixel";
import { SandText } from "./sand";
import { BODY, WIN_H, WIN_W } from "./scenes-a";
import { AiMessage, Caret, Phone, TrafficLights, UserBubble } from "./ui";
import { Float, Space } from "./void";
import { C, F, P, ease, prog, typed, typingEnd } from "./theme";

// ============ C · Building ============
// A polished dark IDE. Six context files in the tree, pnpm in package.json,
// and an agent that starts every session at npm.

const D = {
  bg: "#141014",
  side: "#100C10",
  editor: "#171217",
  panel: "#1A141A",
  term: "#0E0A0E",
  line: "rgba(242,235,221,0.08)",
  text: "#E9E1D2",
  soft: "#9A8B98",
  dim: "#6E5E6E",
  key: "#B7AEDB",
  str: "#E3D3B0",
  num: "#D6C7E8",
  bool: "#9FC2B5",
};

const CODE: [string, string][][] = [
  [["{", D.soft]],
  [['  "name"', D.key], [": ", D.soft], ['"shop-api"', D.str], [",", D.soft]],
  [['  "private"', D.key], [": ", D.soft], ["true", D.bool], [",", D.soft]],
  [['  "packageManager"', D.key], [": ", D.soft], ['"pnpm@9.12.0"', D.str], [",", D.soft]],
  [['  "scripts"', D.key], [": {", D.soft]],
  [['    "dev"', D.key], [": ", D.soft], ['"tsx watch src/index.ts"', D.str], [",", D.soft]],
  [['    "test"', D.key], [": ", D.soft], ['"vitest"', D.str]],
  [["  },", D.soft]],
  [['  "dependencies"', D.key], [": {", D.soft]],
  [['    "hono"', D.key], [": ", D.soft], ['"^4.6.3"', D.num], [",", D.soft]],
  [['    "zod"', D.key], [": ", D.soft], ['"^3.23.8"', D.num]],
  [["  }", D.soft]],
  [["}", D.soft]],
];

type TreeRow = { name: string; kind: "folder" | "file"; depth: number; tone?: "dim" | "active" | "new"; at?: number };
const TREE: TreeRow[] = [
  { name: "shop-api", kind: "folder", depth: 0 },
  { name: "src", kind: "folder", depth: 1 },
  { name: "node_modules", kind: "folder", depth: 1, tone: "dim" },
  { name: "CLAUDE.md", kind: "file", depth: 1 },
  { name: "AGENTS.md", kind: "file", depth: 1 },
  { name: ".cursorrules", kind: "file", depth: 1 },
  { name: "GEMINI.md", kind: "file", depth: 1 },
  { name: "context-FINAL-v4.md", kind: "file", depth: 1 },
  { name: "notes-old.md", kind: "file", depth: 1 },
  { name: "package.json", kind: "file", depth: 1, tone: "active" },
  { name: "package-lock.json", kind: "file", depth: 1, tone: "new", at: 60 },
  { name: "pnpm-lock.yaml", kind: "file", depth: 1 },
  { name: "README.md", kind: "file", depth: 1 },
];

const U1 = "we use pnpm. it's in CLAUDE.md";
const U1_START = 2;
const U1_SPEED = 2.6;
const U1_SEND = typingEnd(U1, U1_START, U1_SPEED) + 2;
const A2 = "Sorry! Switching to pnpm.";
const A2_AT = U1_SEND + 3;
const SESSION = 31;
const A3 = "I'll install dependencies with npm.";
const A3_AT = 42;
const TERM_AT = 50;
const KB = 66; // cut to the keyboard

export const BUILD = { U1_START, U1_SPEED, U1_SEND, A2_AT, SESSION, A3_AT, TERM_AT, KB };

const devCrumble = { wave: 8, lag: 3, life: [14, 24] as [number, number], wind: [1, -0.2] as [number, number] };

const IDE: React.FC = () => {
  const frame = useCurrentFrame();
  const a3 = typed(A3, frame, A3_AT, 3.4);
  const npmIdx = A3.indexOf("npm");
  const divider = ease.out(prog(frame, SESSION, SESSION + 6));
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        borderRadius: 28,
        overflow: "hidden",
        backgroundColor: D.bg,
        boxShadow: `inset 0 0 0 1px ${D.line}`,
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* title bar */}
      <div style={{ height: 58, display: "flex", alignItems: "center", padding: "0 24px", borderBottom: `1px solid ${D.line}`, position: "relative" }}>
        <TrafficLights />
        <div style={{ position: "absolute", left: 0, right: 0, textAlign: "center", fontFamily: F.mono, fontSize: 21, color: D.soft }}>shop-api — package.json</div>
      </div>
      <div style={{ flex: 1, display: "flex", minHeight: 0 }}>
        {/* explorer */}
        <div style={{ width: 340, backgroundColor: D.side, borderRight: `1px solid ${D.line}`, padding: "18px 10px" }}>
          {TREE.map((r) => {
            if (r.at !== undefined && frame < r.at) return null;
            const grow = r.at === undefined ? 1 : ease.out(prog(frame, r.at, r.at + 5));
            const color = r.tone === "dim" ? D.dim : r.tone === "new" ? C.orange : r.tone === "active" ? C.bone : D.text;
            return (
              <div
                key={r.name}
                style={{
                  height: 44 * grow,
                  opacity: grow,
                  overflow: "hidden",
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  paddingLeft: 14 + r.depth * 22,
                  borderRadius: 10,
                  backgroundColor: r.tone === "active" ? "rgba(242,235,221,0.08)" : r.tone === "new" ? "rgba(255,138,61,0.10)" : "transparent",
                  fontFamily: F.mono,
                  fontSize: 23,
                  fontWeight: r.depth === 0 ? 600 : 400,
                  color,
                  whiteSpace: "nowrap",
                }}
              >
                <PixelIcon name={r.kind} px={2.4} color={r.tone === "new" ? C.orange : r.kind === "folder" ? D.soft : D.dim} />
                {r.name}
              </div>
            );
          })}
        </div>
        {/* editor + terminal */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", backgroundColor: D.editor, minWidth: 0 }}>
          <div style={{ height: 54, display: "flex", alignItems: "flex-end", borderBottom: `1px solid ${D.line}`, backgroundColor: D.side }}>
            <div style={{ height: 54, padding: "0 26px", display: "flex", alignItems: "center", gap: 12, backgroundColor: D.editor, borderRight: `1px solid ${D.line}`, fontFamily: F.mono, fontSize: 21, color: C.bone }}>
              <PixelIcon name="file" px={2.2} color={D.soft} />
              package.json
            </div>
          </div>
          <div style={{ flex: 1, padding: "20px 0", fontFamily: F.mono, fontSize: 24, lineHeight: "40px" }}>
            {CODE.map((line, i) => (
              <div key={i} style={{ display: "flex", whiteSpace: "pre", backgroundColor: i === 3 ? "rgba(242,235,221,0.05)" : "transparent" }}>
                <span style={{ width: 64, textAlign: "right", paddingRight: 22, color: D.dim }}>{i + 1}</span>
                {line.map(([t, c], j) => (
                  <span key={j} style={{ color: c }}>
                    {t}
                  </span>
                ))}
              </div>
            ))}
          </div>
          <div style={{ height: 190, backgroundColor: D.term, borderTop: `1px solid ${D.line}`, padding: "16px 24px", fontFamily: F.mono, fontSize: 24, lineHeight: "40px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 19, color: D.dim, marginBottom: 6 }}>
              <PixelIcon name="term" px={2.4} color={D.dim} />
              Terminal
            </div>
            <div style={{ whiteSpace: "pre", color: D.soft }}>
              ~/shop-api ${" "}
              {frame >= TERM_AT ? <span style={{ color: C.orange }}>{typed("npm install", frame, TERM_AT, 1.6)}</span> : null}
              {frame < TERM_AT + 12 ? <Caret color={D.text} height={28} width={12} /> : null}
            </div>
            {frame >= TERM_AT + 9 ? <div style={{ color: D.soft }}>added 214 packages in 3s</div> : null}
          </div>
        </div>
        {/* agent panel */}
        <div style={{ width: 640, backgroundColor: D.panel, borderLeft: `1px solid ${D.line}`, position: "relative" }}>
          <div style={{ height: 56, display: "flex", alignItems: "center", gap: 14, padding: "0 28px", borderBottom: `1px solid ${D.line}`, fontFamily: F.body, fontWeight: 600, fontSize: 24, color: C.bone }}>
            <PixelIcon name="spark" px={3} color={C.bone} />
            Agent
          </div>
          <div style={{ padding: "30px 32px", display: "flex", flexDirection: "column", gap: 26 }}>
            <DevAi>
              <SandText text="I'll install dependencies with npm." font={BODY(30)} color={D.text} maxWidth={500} lineHeight={42} start={SESSION} {...devCrumble} />
            </DevAi>
            {frame >= U1_SEND ? (
              <UserBubble fontSize={30} maxWidth={480} padding="14px 22px" bg="rgba(242,235,221,0.09)" deflate={ease.in(prog(frame, SESSION + 10, SESSION + 15))}>
                <SandText text={U1} font={BODY(30, 500)} color={C.bone} maxWidth={440} lineHeight={41} start={SESSION + 2} {...devCrumble} />
              </UserBubble>
            ) : null}
            {frame >= A2_AT ? (
              <DevAi>
                <SandText text={typed(A2, frame, A2_AT, 3)} font={BODY(30)} color={D.text} maxWidth={500} lineHeight={42} start={frame >= SESSION ? SESSION + 4 : undefined} {...devCrumble} />
              </DevAi>
            ) : null}
            <div style={{ display: "flex", alignItems: "center", gap: 18, opacity: divider, marginTop: 6 }}>
              <div style={{ flex: 1, height: 1, backgroundColor: D.line }} />
              <div style={{ fontFamily: F.mono, fontSize: 19, color: D.soft, padding: "6px 14px", borderRadius: 20, border: `1px solid ${D.line}` }}>New session</div>
              <div style={{ flex: 1, height: 1, backgroundColor: D.line }} />
            </div>
            {a3 ? (
              <DevAi>
                <span style={{ fontFamily: F.body, fontSize: 30, lineHeight: "42px", color: D.text }}>
                  {a3.slice(0, npmIdx)}
                  <span style={{ color: C.orange, textDecoration: a3.length >= npmIdx + 3 ? "underline wavy rgba(255,138,61,0.7)" : "none", textUnderlineOffset: 8 }}>
                    {a3.slice(npmIdx, npmIdx + 3)}
                  </span>
                  {a3.slice(npmIdx + 3)}
                </span>
              </DevAi>
            ) : null}
          </div>
          <div
            style={{
              position: "absolute",
              left: 26,
              right: 26,
              bottom: 26,
              minHeight: 78,
              borderRadius: 24,
              backgroundColor: "#231C23",
              border: `1px solid ${D.line}`,
              display: "flex",
              alignItems: "center",
              padding: "10px 24px",
              fontFamily: F.body,
              fontSize: 28,
              color: C.bone,
            }}
          >
            {frame >= U1_START && frame < U1_SEND ? (
              <>
                {typed(U1, frame, U1_START, U1_SPEED)}
                <Caret color={C.bone} height={34} />
              </>
            ) : (
              <span style={{ color: D.dim }}>Ask the agent</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const DevAi: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ display: "flex", gap: 18, alignItems: "flex-start" }}>
    <div style={{ paddingTop: 13 }}>
      <PixelIcon name="spark" px={3} color={D.soft} />
    </div>
    {children}
  </div>
);

// ---------- The keyboard (top-down, on a desk, under one warm light) ----------

const ROWS: [string, number][][] = [
  [["esc", 1], ["1", 1], ["2", 1], ["3", 1], ["4", 1], ["5", 1], ["6", 1], ["7", 1], ["8", 1], ["9", 1], ["0", 1], ["-", 1], ["=", 1], ["del", 2]],
  [["tab", 1.5], ["Q", 1], ["W", 1], ["E", 1], ["R", 1], ["T", 1], ["Y", 1], ["U", 1], ["I", 1], ["O", 1], ["P", 1], ["[", 1], ["]", 1], ["\\", 1.5]],
  [["caps", 1.75], ["A", 1], ["S", 1], ["D", 1], ["F", 1], ["G", 1], ["H", 1], ["J", 1], ["K", 1], ["L", 1], [";", 1], ["'", 1], ["return", 2.25]],
  [["shift", 2.25], ["Z", 1], ["X", 1], ["C", 1], ["V", 1], ["B", 1], ["N", 1], ["M", 1], [",", 1], [".", 1], ["/", 1], ["shift", 2.75]],
  [["ctrl", 1.25], ["opt", 1.25], ["cmd", 1.25], ["", 7.5], ["cmd", 1.25], ["opt", 1.25], ["fn", 1.25]],
];
const KU = 72;
const KB_W = 15 * KU + 52;
const KB_H = 5 * KU + 52;
const KB_X = 960 - KB_W / 2;
const KB_Y = 560 - KB_H / 2;

type Key = { id: string; label: string; x: number; y: number; w: number; mod: boolean };
const KEYS: Key[] = ROWS.flatMap((row, r) => {
  let x = 0;
  return row.map(([label, w], i) => {
    const k = { id: `${r}-${i}`, label, x: KB_X + 26 + x * KU, y: KB_Y + 26 + r * KU, w: w * KU, mod: label.length > 1 || label === "" };
    x += w;
    return k;
  });
});

const NPM = ["N", "P", "M"];
const FLYING = new Set(
  KEYS.filter((k, i) => NPM.includes(k.label) || (!k.mod && random(`fly${i}`) < 0.55) || (k.mod && k.w <= 1.5 * KU && random(`flym${i}`) < 0.3)).map((k) => k.id),
);
const THROW = 7;

const KeyCap: React.FC<{ k: Key; style?: React.CSSProperties; lift?: number }> = ({ k, style, lift = 0 }) => (
  <div
    style={{
      position: "absolute",
      width: k.w - 8,
      height: KU - 8,
      borderRadius: 11,
      background: k.mod ? "linear-gradient(180deg, #D8CDB7, #C8BCA4)" : "linear-gradient(180deg, #F7F1E5, #E8DFCD)",
      boxShadow: `0 ${6 - lift * 2}px 0 ${k.mod ? "#A99D86" : "#C4B9A2"}, 0 ${8 + lift * 50}px ${12 + lift * 30}px rgba(0,0,0,${0.4 - lift * 0.15})`,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: F.mono,
      fontWeight: 600,
      fontSize: k.mod ? 16 : 27,
      color: k.mod ? "#625667" : "#3F3541",
      ...style,
    }}
  >
    {k.label}
  </div>
);

const Keyboard: React.FC<{ k: number }> = ({ k }) => {
  const fly = ease.in(prog(k, THROW, THROW + 10));
  const capsOff = k >= THROW;
  return (
    <div
      style={{
        position: "absolute",
        left: KB_X,
        top: KB_Y,
        width: KB_W,
        height: KB_H,
        transform: `translate(${fly * 420}px, ${-fly * 1500}px) rotate(${-fly * 38}deg) scale(${1 + fly * 0.45})`,
        transformOrigin: "50% 50%",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: 28,
          background: "linear-gradient(180deg, #D3C8B1, #BCB098)",
          boxShadow: "0 34px 70px rgba(0,0,0,0.6), inset 0 2px 0 rgba(255,255,255,0.35), inset 0 -4px 0 rgba(0,0,0,0.12)",
        }}
      />
      <div style={{ position: "absolute", inset: 18, borderRadius: 14, backgroundColor: "#A2967F", boxShadow: "inset 0 3px 8px rgba(0,0,0,0.35)" }} />
      {KEYS.map((key) => {
        const local = { left: key.x - KB_X + 4, top: key.y - KB_Y + 4 };
        if (capsOff && FLYING.has(key.id)) {
          return (
            <div key={key.id} style={{ position: "absolute", ...local, width: key.w - 8, height: KU - 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{ width: 18, height: 18, position: "relative" }}>
                <div style={{ position: "absolute", left: 7, top: 0, width: 4, height: 18, backgroundColor: "#6E5E6E" }} />
                <div style={{ position: "absolute", left: 0, top: 7, width: 18, height: 4, backgroundColor: "#6E5E6E" }} />
              </div>
            </div>
          );
        }
        return <KeyCap key={key.id} k={key} style={local} />;
      })}
    </div>
  );
};

const FlyingCaps: React.FC<{ k: number }> = ({ k }) => {
  if (k < THROW) return null;
  const t = k - THROW;
  const caps = KEYS.filter((key) => FLYING.has(key.id));
  return (
    <>
      {caps.map((key, i) => {
        const sx = key.x + key.w / 2;
        const sy = key.y + KU / 2;
        const npm = NPM.indexOf(key.label);
        let x: number, y: number, rot: number, h: number;
        if (npm >= 0) {
          const T = 14 + npm * 3;
          const tx = 960 + (npm - 1) * 104;
          const ty = 560;
          const q = ease.out(Math.min(1, t / T));
          x = sx + (tx - sx) * q;
          y = sy + (ty - sy) * q - Math.sin(Math.PI * Math.min(1, t / T)) * 120;
          rot = (1 - q) * (npm === 1 ? 300 : npm === 0 ? -260 : 240) + [-4, 3, -2][npm];
          h = t < T ? Math.sin(Math.PI * (t / T)) * 1.1 : t < T + 5 ? Math.sin((Math.PI * (t - T)) / 5) * 0.14 : 0;
        } else {
          const dx = sx - 960 + (random(`cdx${i}`) - 0.5) * 300;
          const dy = sy - 820 + (random(`cdy${i}`) - 0.5) * 200;
          const len = Math.hypot(dx, dy) || 1;
          const dist = 260 + random(`cd${i}`) * 620;
          const tau = 5;
          const q = (1 - Math.exp(-t / tau)) / (1 - Math.exp(-30 / tau));
          x = sx + (dx / len) * dist * q;
          y = sy + (dy / len) * dist * q;
          rot = (random(`cr${i}`) - 0.5) * 720 * (1 - Math.exp(-t / 6));
          const T = 7 + random(`ct${i}`) * 6;
          const H = 0.5 + random(`ch${i}`) * 0.7;
          h = t < T ? Math.sin(Math.PI * (t / T)) * H : t < T * 1.5 ? Math.sin((Math.PI * (t - T)) / (T * 0.5)) * H * 0.18 : 0;
        }
        return (
          <KeyCap
            key={key.id}
            k={key}
            lift={h}
            style={{
              left: x - (key.w - 8) / 2,
              top: y - (KU - 8) / 2,
              transform: `rotate(${rot}deg) scale(${1 + h * 0.55})`,
              zIndex: npm >= 0 ? 10 : Math.round(h * 5),
            }}
          />
        );
      })}
    </>
  );
};

const Desk: React.FC<{ k: number }> = ({ k }) => {
  const shake = k >= THROW ? 26 * Math.exp(-(k - THROW) / 4) : 0;
  const sx = (random(`dsx${k}`) - 0.5) * shake;
  const sy = (random(`dsy${k}`) - 0.5) * shake;
  const push = 1 + 0.75 * ease.inOut(prog(k, 22, 39));
  return (
    <AbsoluteFill style={{ backgroundColor: "#140F14", overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `translate(${sx}px, ${sy}px) scale(${push})`, transformOrigin: "960px 560px" }}>
        <AbsoluteFill style={{ background: "radial-gradient(ellipse 55% 60% at 50% 48%, rgba(255,226,190,0.16) 0%, rgba(255,226,190,0.05) 45%, rgba(0,0,0,0) 75%)" }} />
        {/* wood-ish grain: long soft streaks */}
        <svg width={1920} height={1080} style={{ position: "absolute", opacity: 0.18 }}>
          {new Array(26).fill(0).map((_, i) => (
            <path
              key={i}
              d={`M -20 ${i * 44 + random(`wg${i}`) * 20} C 600 ${i * 44 + 18 * Math.sin(i)}, 1300 ${i * 44 - 14}, 1940 ${i * 44 + random(`wh${i}`) * 26}`}
              stroke="#3A2B36"
              strokeWidth={2 + random(`ww${i}`) * 3}
              fill="none"
            />
          ))}
        </svg>
        {/* mug ring */}
        <div style={{ position: "absolute", left: 250, top: 120, width: 190, height: 190, borderRadius: "50%", border: "9px solid rgba(120,84,62,0.22)", filter: "blur(1px)" }} />
        {/* sticky note */}
        <div
          style={{
            position: "absolute",
            left: 1450,
            top: 120,
            width: 250,
            height: 230,
            backgroundColor: "#F3E9C9",
            transform: "rotate(6deg)",
            boxShadow: "0 18px 30px rgba(0,0,0,0.45)",
            padding: "52px 28px",
            boxSizing: "border-box",
            fontFamily: F.mono,
            fontWeight: 600,
            fontSize: 34,
            lineHeight: 1.25,
            color: "#3B2F3B",
          }}
        >
          <div style={{ position: "absolute", top: -14, left: 80, width: 96, height: 32, backgroundColor: "rgba(201,182,255,0.55)", transform: "rotate(-4deg)" }} />
          use pnpm!!
          <br />
          <span style={{ fontWeight: 400, fontSize: 24, color: "#6E5E6E" }}>(tell the AI)</span>
        </div>
        <Keyboard k={k} />
        <FlyingCaps k={k} />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 75% 70% at 50% 50%, rgba(0,0,0,0) 50%, rgba(0,0,0,0.65) 100%)" }} />
    </AbsoluteFill>
  );
};

const BuildingInner: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame >= KB) return <Desk k={frame - KB} />;
  const p = frame / KB;
  // Punch in on the agent saying npm again.
  const punch = ease.inOut(prog(frame, 50, 64));
  const s = 0.94 + p * 0.04 + punch * 0.42;
  const q = { x: 1220, y: 520 };
  return (
    <>
      <Space zoom={1.1 + p * 0.04} panX={40} nebula={0.8} />
      <Float
        w={WIN_W}
        h={WIN_H}
        scale={s}
        rx={3 * (1 - punch)}
        ry={6 * (1 - p) * (1 - punch)}
        x={-(q.x - WIN_W / 2) * (s - 0.94) * 0.95}
        y={-(q.y - WIN_H / 2) * (s - 0.94) * 0.95}
        glow="rgba(201,182,255,0.06)"
      >
        <IDE />
      </Float>
    </>
  );
};
export const Building = Interactive.create({ Component: BuildingInner, layout: "absolute-fill", schema: { ...Interactive.backgroundSchema } });

// ============ D · Everyday ============

const E_U2 = "I'm vegetarian. I keep telling you.";
const E_U2_START = 18;
const E_U2_SPEED = 2.2;
const E_SEND = typingEnd(E_U2, E_U2_START, E_U2_SPEED) + 2;
const GHOSTS_AT = E_SEND + 3;
const GHOST_CRUMBLE = GHOSTS_AT + 13;

export const EVERY = { E_U2_START, E_U2_SPEED, E_SEND, GHOSTS_AT, GHOST_CRUMBLE };

const phoneCrumble = { wave: 8, lag: 2, life: [14, 24] as [number, number], wind: [0.9, -0.35] as [number, number] };

const RecipeCard: React.FC<{ appear: number }> = ({ appear }) => (
  <div
    style={{
      width: 330,
      borderRadius: 24,
      overflow: "hidden",
      backgroundColor: P.card,
      border: `1px solid ${P.line}`,
      boxShadow: "0 10px 24px rgba(33,27,33,0.08)",
      opacity: appear,
      transform: `translateY(${(1 - appear) * 24}px)`,
      marginLeft: 44,
    }}
  >
    <div style={{ height: 150, backgroundColor: "#F4DCC3", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
      <PixelIcon name="drum" px={9} colors={{ A: "#B8612F", B: "#E59A5C", W: "#F7F1E6" }} />
      <div style={{ position: "absolute", right: 14, top: 14, padding: "4px 12px", borderRadius: 12, backgroundColor: "rgba(255,253,248,0.85)", fontFamily: F.body, fontSize: 19, fontWeight: 600, color: P.text }}>
        25 min
      </div>
    </div>
    <div style={{ padding: "16px 20px 18px" }}>
      <div style={{ fontFamily: F.body, fontWeight: 600, fontSize: 26, color: P.text }}>Chicken suya skewers</div>
      <div style={{ fontFamily: F.body, fontSize: 20, color: P.soft, marginTop: 4 }}>Grilled, spicy, serves 2</div>
    </div>
  </div>
);

const Ghost: React.FC<{ side: -1 | 1; label: string; frame: number; crumbleAt: number }> = ({ side, label, frame, crumbleAt }) => {
  const out = ease.out(prog(frame, GHOSTS_AT, GHOSTS_AT + 11));
  const fade = prog(frame, crumbleAt + 14, crumbleAt + 26);
  return (
    <div
      style={{
        position: "absolute",
        left: 960 - 240,
        top: 50,
        transform: `translateX(${side * out * 560}px) rotate(${side * out * 5}deg) scale(${1 - out * 0.12}) translateY(${fade * 40}px)`,
        opacity: out * (1 - fade) * 0.95,
        filter: `saturate(${1 - out * 0.3})`,
      }}
    >
      <Phone dateLabel={label}>
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <UserBubble fontSize={28} maxWidth={330} padding="14px 22px" deflate={ease.in(prog(frame, crumbleAt + 9, crumbleAt + 14))}>
            <SandText text="I'm vegetarian btw" font={BODY(28, 500)} color={C.bone} maxWidth={300} lineHeight={38} start={crumbleAt} {...phoneCrumble} />
          </UserBubble>
          <AiMessage fontSize={28} iconPx={3} iconOpacity={1 - prog(frame, crumbleAt + 6, crumbleAt + 12)}>
            <SandText text="Got it!" font={BODY(28)} color={P.text} maxWidth={300} lineHeight={40} start={crumbleAt + 3} {...phoneCrumble} />
          </AiMessage>
        </div>
      </Phone>
    </div>
  );
};

const EverydayInner: React.FC = () => {
  const frame = useCurrentFrame();
  const p = frame / 75;
  const card = ease.out(prog(frame, 6, 14));
  const typing = frame >= E_U2_START && frame < E_SEND;
  const u2 = ease.out(prog(frame, E_SEND, E_SEND + 5));
  return (
    <>
      <Space zoom={1.12 + p * 0.05} panX={-60} />
      <AbsoluteFill style={{ perspective: 2400 }}>
        <Ghost side={-1} label="Monday" frame={frame} crumbleAt={GHOST_CRUMBLE} />
        <Ghost side={1} label="Thursday" frame={frame} crumbleAt={GHOST_CRUMBLE + 3} />
        <div
          style={{
            position: "absolute",
            left: 960 - 240,
            top: 50,
            transform: `rotateY(${-8 + p * 10}deg) rotateX(${3 - p * 2}deg) scale(${1 + p * 0.05})`,
          }}
        >
          <Phone input={typing ? <>{typed(E_U2, frame, E_U2_START, E_U2_SPEED)}<Caret height={32} /></> : undefined} sendReady={typing}>
            <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
              <UserBubble fontSize={28} maxWidth={330} padding="14px 22px" style={{ opacity: ease.out(prog(frame, 0, 4)) }}>
                dinner idea? something quick
              </UserBubble>
              <div style={{ opacity: ease.out(prog(frame, 4, 9)) }}>
                <AiMessage fontSize={28} iconPx={3}>
                  Try this one:
                </AiMessage>
              </div>
              <RecipeCard appear={card} />
              {frame >= E_SEND ? (
                <UserBubble fontSize={28} maxWidth={330} padding="14px 22px" style={{ opacity: u2, transform: `translateY(${(1 - u2) * 16}px)` }}>
                  {E_U2}
                </UserBubble>
              ) : null}
            </div>
          </Phone>
        </div>
      </AbsoluteFill>
    </>
  );
};
export const Everyday = Interactive.create({ Component: EverydayInner, layout: "absolute-fill", schema: { ...Interactive.backgroundSchema } });
