import React, { useLayoutEffect, useRef } from "react";
import { AbsoluteFill, Interactive, interpolate, random, useCurrentFrame } from "remotion";
import { Mascot } from "./pixel";
import { SandText, cellsOf, layoutText, measure, useFontsReady } from "./sand";
import { BASE_HISTORY, BODY, WIN_H, WIN_W } from "./scenes-a";
import { AiMessage, Caret, Column, PaperChat, UserBubble } from "./ui";
import { Float, Space } from "./void";
import { C, F, P, clamp, ease, prog, typed } from "./theme";

// ============ G · Arrival ============
// Far out in the dark, a tiny solar system with the mascot as its sun.
// We drift toward it, it blinks, then it comes at us.

const PLANETS = [
  { rx: 230, r: 13, speed: 0.075, ph: 0.6, color: "#E8DFF5", dark: "#5A4A6E" },
  { rx: 340, r: 22, speed: 0.052, ph: 2.4, color: "#B99BE6", dark: "#3A2852" },
  { rx: 470, r: 30, speed: 0.036, ph: 4.4, color: "#F2EBDD", dark: "#5E5146", ring: true },
  { rx: 610, r: 17, speed: 0.026, ph: 1.2, color: "#9C86C9", dark: "#2B2140" },
];
const TILT = 0.3;
export const ARRIVE = { LAUNCH: 46, FLASH: 58 };

const Planet: React.FC<{ x: number; y: number; r: number; color: string; dark: string; ring?: boolean; opacity: number }> = ({ x, y, r, color, dark, ring, opacity }) => {
  // Lit from the sun at (0,0).
  const len = Math.hypot(x, y) || 1;
  const lx = 50 - (x / len) * 32;
  const ly = 50 - (y / len) * 32;
  return (
    <div style={{ position: "absolute", left: 960 + x - r, top: 540 + y - r, width: r * 2, height: r * 2, opacity }}>
      {ring ? (
        <div style={{ position: "absolute", left: -r * 0.9, top: r * 0.62, width: r * 3.8, height: r * 0.76, borderRadius: "50%", border: `2px solid rgba(242,235,221,0.5)`, transform: "rotate(-12deg)" }} />
      ) : null}
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "50%",
          background: `radial-gradient(circle at ${lx}% ${ly}%, ${color} 0%, ${color} 18%, ${dark} 78%, #0B080B 100%)`,
          boxShadow: `0 0 ${r}px rgba(201,182,255,0.25)`,
        }}
      />
    </div>
  );
};

const ArrivalInner: React.FC = () => {
  const frame = useCurrentFrame();
  const approach = ease.inOut(prog(frame, 0, 44));
  const sys = 0.12 * Math.pow(1 / 0.12, approach);
  const L = ease.in(prog(frame, ARRIVE.LAUNCH, ARRIVE.FLASH + 4));
  const blink = interpolate(frame, [36, 38, 40, 42], [0, 1, 1, 0], clamp);
  const flash = interpolate(frame, [ARRIVE.FLASH - 2, ARRIVE.FLASH + 6], [0, 1], clamp);
  const appear = interpolate(frame, [0, 10], [0, 1], clamp);
  const orbit = (i: number) => {
    const p = PLANETS[i];
    const a = p.ph + frame * p.speed * (1 + L * 3);
    const fling = 1 + L * 2.2;
    return { a, x: Math.cos(a) * p.rx * fling, y: Math.sin(a) * p.rx * TILT * fling };
  };
  return (
    <>
      <Space zoom={1 + approach * 0.08 + L * 0.3} nebula={0.55 + approach * 0.2} />
      <AbsoluteFill style={{ opacity: appear }}>
        <AbsoluteFill style={{ transform: `scale(${sys * (1 + L * 2.5)})`, transformOrigin: "960px 540px" }}>
          <div
            style={{
              position: "absolute",
              left: 960 - 520,
              top: 540 - 520,
              width: 1040,
              height: 1040,
              borderRadius: "50%",
              background: "repeating-conic-gradient(from 0deg, rgba(201,182,255,0.10) 0deg 3deg, rgba(201,182,255,0) 3deg 15deg)",
              WebkitMaskImage: "radial-gradient(circle, black 0%, rgba(0,0,0,0.5) 25%, transparent 62%)",
              transform: `rotate(${frame * 0.4}deg)`,
              opacity: 1 - L,
            }}
          />
          <div style={{ position: "absolute", left: 960 - 420, top: 540 - 420, width: 840, height: 840, borderRadius: "50%", background: "radial-gradient(circle, rgba(201,182,255,0.42) 0%, rgba(201,182,255,0.12) 28%, rgba(201,182,255,0) 60%)" }} />
          <svg width={1920} height={1080} style={{ position: "absolute", opacity: 1 - L, overflow: "visible" }}>
            {PLANETS.map((p, i) => (
              <ellipse key={i} cx={960} cy={540} rx={p.rx} ry={p.rx * TILT} fill="none" stroke="rgba(201,182,255,0.22)" strokeWidth={1.6} />
            ))}
            {new Array(70).fill(0).map((_, k) => {
              const a = random(`ast${k}`) * 6.283 + frame * 0.02;
              const rr = 530 + random(`asr${k}`) * 34;
              return <circle key={k} cx={960 + Math.cos(a) * rr} cy={540 + Math.sin(a) * rr * TILT} r={1 + random(`asz${k}`) * 1.4} fill="#CFC2E6" opacity={0.55} />;
            })}
          </svg>
          {PLANETS.map((p, i) => {
            const o = orbit(i);
            return Math.sin(o.a) < 0 ? <Planet key={i} x={o.x} y={o.y} r={p.r} color={p.color} dark={p.dark} ring={p.ring} opacity={1 - L} /> : null;
          })}
          <div style={{ position: "absolute", left: 960 - 60, top: 540 - 52, transform: `scale(${1 + L * 22})`, transformOrigin: "60px 52px" }}>
            <Mascot size={120} blink={blink} glow={1.6} />
          </div>
          {PLANETS.map((p, i) => {
            const o = orbit(i);
            return Math.sin(o.a) >= 0 ? <Planet key={i} x={o.x} y={o.y} r={p.r} color={p.color} dark={p.dark} ring={p.ring} opacity={1 - L} /> : null;
          })}
        </AbsoluteFill>
        {L > 0 ? (
          <svg width={1920} height={1080} style={{ position: "absolute" }}>
            {new Array(160).fill(0).map((_, k) => {
              const ang = random(`wa${k}`) * 6.283;
              const sp = 0.5 + random(`ws${k}`);
              const r0 = 60 + random(`wr${k}`) * 380 + L * 1500 * sp;
              const len = 30 + L * 520 * sp;
              return (
                <line
                  key={k}
                  x1={960 + Math.cos(ang) * r0}
                  y1={540 + Math.sin(ang) * r0}
                  x2={960 + Math.cos(ang) * (r0 + len)}
                  y2={540 + Math.sin(ang) * (r0 + len)}
                  stroke={k % 3 === 0 ? C.bone : C.lilac}
                  strokeWidth={1 + random(`ww${k}`) * 2.5}
                  strokeLinecap="round"
                  opacity={Math.min(1, L * 2) * (0.3 + random(`wo${k}`) * 0.7)}
                />
              );
            })}
          </svg>
        ) : null}
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 50%, #FFFFFF 0%, #F1EAFF 35%, #D9C8FF 100%)", opacity: flash }} />
    </>
  );
};
export const Arrival = Interactive.create({ Component: ArrivalInner, layout: "absolute-fill", schema: { ...Interactive.backgroundSchema } });

// ============ H · Payoff ============

const PAY_TEXT = "let's continue";
const PAY = { LAND: 3, TYPE: 18, SPEED: 1.0, SEND: 35, CARD: 38, CHIPS: 43, REPLY: 70, RSPEED: 3.6 };
const CHIPS = ["Tobi", "300L Biochem", "Enzymes exam", "Short answers", "Quiz after each part", "Last quiz: 3/5"];
const REPLY: [string, boolean][] = [
  ["Picking up on enzymes, ", false],
  ["Tobi", true],
  [". You got ", false],
  ["3 of 5", true],
  [" on the last quiz, so let's start with ", false],
  ["inhibition", true],
  [". ", false],
  ["Short answers", true],
  [", like you like.", false],
];
const REPLY_LEN = REPLY.reduce((n, [s]) => n + s.length, 0);
export const PAYOFF = { ...PAY, PAY_TEXT, REPLY_LEN };

const Reply: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < PAY.REPLY) return null;
  let left = Math.min(REPLY_LEN, Math.floor((frame - PAY.REPLY) * PAY.RSPEED) + 1);
  return (
    <AiMessage>
      {REPLY.map(([s, hi], i) => {
        if (left <= 0) return null;
        const part = s.slice(0, left);
        left -= s.length;
        return hi ? (
          <span key={i} style={{ backgroundColor: P.lilacWash, color: P.lilacInk, borderRadius: 10, padding: "1px 8px", fontWeight: 500 }}>
            {part}
          </span>
        ) : (
          <span key={i}>{part}</span>
        );
      })}
    </AiMessage>
  );
};

const MemoryCard: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < PAY.CARD) return null;
  const open = ease.out(prog(frame, PAY.CARD, PAY.CARD + 7));
  return (
    <div
      style={{
        marginLeft: 62,
        width: 820,
        borderRadius: 26,
        backgroundColor: P.card,
        border: "1.5px solid rgba(140,107,201,0.35)",
        boxShadow: "0 14px 34px rgba(91,63,143,0.12)",
        padding: "22px 26px 24px",
        opacity: open,
        transform: `translateY(${(1 - open) * 20}px) scale(${0.97 + open * 0.03})`,
        transformOrigin: "0% 100%",
      }}
    >
      <div style={{ display: "flex", alignItems: "baseline", gap: 14 }}>
        <div style={{ fontFamily: F.body, fontWeight: 600, fontSize: 26, color: P.lilacInk }}>Cognitum remembered</div>
        <div style={{ fontFamily: F.body, fontSize: 21, color: P.soft }}>from 9 past chats</div>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 18 }}>
        {CHIPS.map((chip, i) => {
          const s = PAY.CHIPS + i * 3;
          const bg = ease.out(prog(frame, s + 10, s + 16));
          return (
            <div key={chip} style={{ padding: "8px 16px", borderRadius: 14, backgroundColor: `rgba(238,230,255,${bg})`, border: `1px solid rgba(140,107,201,${0.3 * bg})` }}>
              <SandText
                text={chip}
                font={BODY(28, 500)}
                color={P.lilacInk}
                maxWidth={600}
                lineHeight={38}
                mode="assemble"
                start={s}
                wave={5}
                lag={2}
                life={[8, 14]}
                wind={[-0.7, 1]}
                gravity={0}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};

const PayoffInner: React.FC = () => {
  const frame = useCurrentFrame();
  const p = frame / 118;
  const flash = interpolate(frame, [0, 12], [1, 0], clamp);
  const fall = ease.in(prog(frame, PAY.LAND, PAY.LAND + 8));
  const JUMP = PAY.CARD + 2;
  const jump = prog(frame, JUMP, JUMP + 11);
  const squash = Math.max(
    interpolate(frame, [PAY.LAND + 8, PAY.LAND + 10, PAY.LAND + 16], [0, 0.9, 0], clamp),
    interpolate(frame, [JUMP - 3, JUMP, JUMP + 1], [0, 0.7, 0], clamp),
    interpolate(frame, [JUMP + 11, JUMP + 13, JUMP + 18], [0, 0.8, 0], clamp),
  );
  // window coordinates: perched on the input, then on the card's top edge
  const perch = { x: 531, y: 880 - 38 - 104 - 62 };
  const onCard = { x: 1040, y: 82 + 30 + 94 + 34 - 60 };
  const je = ease.inOut(jump);
  const mX = perch.x + (onCard.x - perch.x) * je;
  const mY = perch.y + (onCard.y - perch.y) * je - Math.sin(Math.PI * jump) * 170 - (1 - fall) * 560;
  const blink = interpolate(frame, [64, 66, 68, 70], [0, 1, 1, 0], clamp) + interpolate(frame, [100, 102, 104, 106], [0, 1, 1, 0], clamp);
  const typing = frame >= PAY.TYPE && frame < PAY.SEND;
  const sent = ease.out(prog(frame, PAY.SEND, PAY.SEND + 6));
  return (
    <>
      <Space zoom={1.1 + p * 0.04} />
      <Float w={WIN_W} h={WIN_H} scale={0.97 + ease.inOut(p) * 0.09} rx={2} ry={5 - p * 8} x={-ease.inOut(p) * 90} glow="rgba(201,182,255,0.22)">
        <PaperChat
          w={WIN_W}
          h={WIN_H}
          history={[{ label: "New chat", active: true }, ...BASE_HISTORY]}
          input={
            typing ? (
              <>
                {typed(PAY_TEXT, frame, PAY.TYPE, PAY.SPEED)}
                <Caret height={44} />
              </>
            ) : undefined
          }
          sendReady={typing}
          overlay={
            <div style={{ position: "absolute", left: mX, top: mY, zIndex: 3 }}>
              <Mascot size={72} glow={0.7} squash={squash} blink={blink} />
            </div>
          }
        >
          {frame < PAY.SEND + 4 ? (
            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", opacity: 1 - prog(frame, PAY.SEND, PAY.SEND + 4) }}>
              <div style={{ fontFamily: F.display, fontWeight: 700, fontSize: 62, letterSpacing: -1.2, color: P.text }}>What are we working on today?</div>
            </div>
          ) : null}
          {frame >= PAY.SEND ? (
            <Column width={1000}>
              <UserBubble style={{ opacity: sent, transform: `translateY(${(1 - sent) * 18}px)` }}>{PAY_TEXT}</UserBubble>
              <MemoryCard frame={frame} />
              <Reply frame={frame} />
            </Column>
          ) : null}
        </PaperChat>
      </Float>
      <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 50%, #FFFFFF 0%, #F1EAFF 35%, #D9C8FF 100%)", opacity: flash }} />
    </>
  );
};
export const Payoff = Interactive.create({ Component: PayoffInner, layout: "absolute-fill", schema: { ...Interactive.backgroundSchema } });

// ============ I · End ============
// Everything that was forgotten drifts back in as orange sand. The mascot takes it in,
// and it comes back out lilac, writing the line.

const M = { x: 960, y: 640 };
const HEAD = { text: "Tell it once.", font: `800 176px "Bricolage Grotesque"`, cx: 960, cy: 390, lh: 200 };
const WORD_FONT = BODY(42, 500);
const WORDS: { text: string; from: [number, number]; rest: [number, number]; rot: number }[] = [
  { text: "we use pnpm", from: [-280, 250], rest: [360, 290], rot: -6 },
  { text: "I'm vegetarian", from: [2200, 200], rest: [1560, 250], rot: 5 },
  { text: "short answers, quiz me", from: [140, 1260], rest: [440, 880], rot: 4 },
  { text: "it's Tobi, 300L biochem", from: [1950, 1220], rest: [1480, 890], rot: -4 },
  { text: "who decided?", from: [760, -160], rest: [800, 150], rot: 3 },
  { text: "it's in CLAUDE.md", from: [-260, 700], rest: [300, 620], rot: 2 },
  { text: "check the doc", from: [2160, 660], rest: [1640, 610], rot: -3 },
];
const E = { DRIFT: 24, CRUMBLE: 8, ABSORB: 44, EMIT: 44, CRISP: 86, LOCK: 88 };
export const END = E;

const mix = (a: number[], b: number[], t: number) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
const ORANGE = [255, 138, 61];
const LILAC = [205, 184, 255];
const BONE = [242, 235, 221];

const bez = (p0: number[], p1: number[], p2: number[], q: number) => {
  const u = 1 - q;
  return [u * u * p0[0] + 2 * u * q * p1[0] + q * q * p2[0], u * u * p0[1] + 2 * u * q * p1[1] + q * q * p2[1]];
};

const EndSand: React.FC = () => {
  const frame = useCurrentFrame();
  const ready = useFontsReady();
  const ref = useRef<HTMLCanvasElement>(null);

  useLayoutEffect(() => {
    const cv = ref.current;
    if (!cv || !ready) return;
    const dpr = window.devicePixelRatio || 1;
    if (cv.width !== Math.round(1920 * dpr)) {
      cv.width = Math.round(1920 * dpr);
      cv.height = Math.round(1080 * dpr);
    }
    const ctx = cv.getContext("2d")!;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.lineCap = "round";

    // ---- inflow: the forgotten words ----
    const drift = ease.out(prog(frame, 0, E.DRIFT));
    WORDS.forEach((wd, i) => {
      const L = layoutText(wd.text, WORD_FONT, 2000, 56, 4, "left");
      const cx = wd.from[0] + (wd.rest[0] - wd.from[0]) * drift + Math.sin(frame * 0.08 + i) * 6;
      const cy = wd.from[1] + (wd.rest[1] - wd.from[1]) * drift + Math.cos(frame * 0.07 + i) * 5;
      const rot = (wd.rot * (1 - drift * 0.4) * Math.PI) / 180;
      const c0 = E.CRUMBLE + i * 2.4;
      const front = ((frame - c0) / 7) * L.w; // release front, in word-local x
      if (front < L.w) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(rot);
        ctx.beginPath();
        ctx.rect(-L.w / 2 + Math.max(0, front), -L.h / 2 - 10, L.w + 20, L.h + 20);
        ctx.clip();
        ctx.font = WORD_FONT;
        ctx.textBaseline = "middle";
        ctx.fillStyle = `rgba(255,138,61,${0.95 * Math.min(1, drift * 3)})`;
        ctx.fillText(wd.text, -L.w / 2, 0);
        ctx.restore();
      }
      if (front <= 0) return;
      const cells = cellsOf(L);
      const cos = Math.cos(rot);
      const sin = Math.sin(rot);
      for (const cl of cells) {
        if (cl.x > front) continue;
        const rel = c0 + (cl.x / L.w) * 7;
        const age = frame - rel;
        const T = 13 + cl.b * 10;
        if (age > T || age < 0) continue;
        const lx = cl.x - L.w / 2;
        const ly = cl.y - L.h / 2;
        const px = cx + lx * cos - ly * sin;
        const py = cy + lx * sin + ly * cos;
        const pos = (a: number) => {
          const e = ease.in(Math.max(0, Math.min(1, a / T)));
          const dx = px - M.x;
          const dy = py - M.y;
          const th = (i % 2 ? 1 : -1) * e * (1.3 + cl.a * 0.8);
          const k = 1 - e;
          return [M.x + (dx * Math.cos(th) - dy * Math.sin(th)) * k, M.y - 10 + (dx * Math.sin(th) + dy * Math.cos(th)) * k];
        };
        const e = age / T;
        const [x1, y1] = pos(age);
        const [x0, y0] = pos(age - 0.6);
        const [r, g, b] = mix(ORANGE, LILAC, Math.max(0, (e - 0.55) / 0.45));
        const alpha = e > 0.88 ? (1 - e) / 0.12 : 1;
        ctx.strokeStyle = `rgba(${r},${g},${b},${alpha * 0.9})`;
        ctx.lineWidth = 2.2 * (1 - e * 0.4);
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1 + 0.01, y1);
        ctx.stroke();
      }
    });

    // ---- outflow: the line, written in lilac ----
    const H = layoutText(HEAD.text, HEAD.font, 1800, HEAD.lh, 5, "center");
    const ox = HEAD.cx - H.w / 2;
    const oy = HEAD.cy - H.h / 2;
    const crisp = prog(frame, E.CRISP, E.CRISP + 10);
    const periodX = H.lineX[0] + measure("Tell it once", HEAD.font);
    if (frame >= E.EMIT) {
      const cells = cellsOf(H);
      for (const cl of cells) {
        const emit = E.EMIT + (cl.x / H.w) * 18 + cl.a * 6;
        if (frame < emit) continue;
        const D = 16 + cl.b * 8;
        const q = Math.min(1, (frame - emit) / D);
        const tx = ox + cl.x;
        const ty = oy + cl.y;
        const isDot = cl.x > periodX;
        if (q >= 1) {
          if (crisp >= 1) continue;
          const [r, g, b] = isDot ? LILAC : BONE;
          ctx.fillStyle = `rgba(${r},${g},${b},${(1 - crisp) * Math.min(1, cl.cov * 1.5)})`;
          ctx.fillRect(tx - 2.7, ty - 2.7, 5.4, 5.4);
          continue;
        }
        const p0 = [M.x + (cl.c - 0.5) * 60, M.y - 40 + (cl.d - 0.5) * 30];
        const p1 = [(p0[0] + tx) / 2 + (cl.c - 0.5) * 420, Math.min(p0[1], ty) - 200 - cl.d * 200];
        const [x1, y1] = bez(p0, p1, [tx, ty], ease.inOut(q));
        const [x0, y0] = bez(p0, p1, [tx, ty], ease.inOut(Math.max(0, q - 0.045)));
        const [r, g, b] = mix(LILAC, isDot ? LILAC : BONE, Math.max(0, (q - 0.7) / 0.3));
        ctx.strokeStyle = `rgba(${r},${g},${b},${0.35 + q * 0.65})`;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1 + 0.01, y1);
        ctx.stroke();
      }
    }
    if (crisp > 0) {
      ctx.save();
      ctx.globalAlpha = crisp;
      ctx.font = HEAD.font;
      ctx.textBaseline = "middle";
      ctx.shadowColor = "rgba(201,182,255,0.45)";
      ctx.shadowBlur = 40;
      ctx.fillStyle = C.bone;
      ctx.fillText("Tell it once", ox + H.lineX[0], oy + HEAD.lh / 2);
      ctx.fillStyle = C.lilac;
      ctx.fillText(".", ox + periodX, oy + HEAD.lh / 2);
      ctx.restore();
    }
  });

  return <canvas ref={ref} style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080 }} />;
};

const LOCK_FONT = `800 76px "Bricolage Grotesque"`;

const EndInner: React.FC = () => {
  const frame = useCurrentFrame();
  const ready = useFontsReady();
  const wordW = ready ? measure("Cognitum", LOCK_FONT) : 380;
  const mascotFinal = 70;
  const gap = 24;
  const rowW = mascotFinal + gap + wordW;
  const finalX = 960 - rowW / 2 + mascotFinal / 2;
  const finalY = 712;

  const absorbed = prog(frame, 14, E.ABSORB);
  const pulse = Math.sin(Math.PI * prog(frame, E.ABSORB - 2, E.ABSORB + 8));
  const move = ease.inOut(prog(frame, E.LOCK, E.LOCK + 16));
  const size = 150 + (mascotFinal - 150) * move;
  const mx = M.x + (finalX - M.x) * move;
  const my = M.y + (finalY - M.y) * move;
  const wordmark = ease.out(prog(frame, E.LOCK + 13, E.LOCK + 21));
  const tag = ease.out(prog(frame, E.LOCK + 17, E.LOCK + 25));
  const ring = prog(frame, E.ABSORB, E.ABSORB + 14);
  const blink = interpolate(frame, [E.ABSORB + 18, E.ABSORB + 20, E.ABSORB + 22, E.ABSORB + 24], [0, 1, 1, 0], clamp);
  return (
    <>
      <Space zoom={1.05 + frame * 0.0008} nebula={0.75} dim={0.15} />
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 50% 30% at 50% 36%, rgba(201,182,255,${0.12 * prog(frame, E.EMIT, E.CRISP)}) 0%, rgba(201,182,255,0) 70%)` }} />
      {ring > 0 && ring < 1 ? (
        <div
          style={{
            position: "absolute",
            left: M.x - 90 - ring * 460,
            top: M.y - 90 - ring * 460,
            width: 180 + ring * 920,
            height: 180 + ring * 920,
            borderRadius: "50%",
            border: `${3 - ring * 2}px solid rgba(201,182,255,${0.7 * (1 - ring)})`,
          }}
        />
      ) : null}
      <EndSand />
      <div style={{ position: "absolute", left: mx - size / 2, top: my - (size * 13) / 30, transform: `scale(${1 + pulse * 0.22})` }}>
        <Mascot size={size} glow={Math.max(0.4, 0.9 + absorbed * 1.2 - move * 1.4)} blink={blink} squash={-pulse * 0.4} />
      </div>
      <Interactive.Div
        name="Wordmark"
        style={{
          position: "absolute",
          left: finalX + mascotFinal / 2 + gap,
          top: finalY - 52,
          fontFamily: F.display,
          fontWeight: 800,
          fontSize: 76,
          lineHeight: "100px",
          letterSpacing: -1.5,
          color: C.bone,
          opacity: wordmark,
          transform: `translateX(${(1 - wordmark) * -14}px)`,
        }}
      >
        Cognitum
      </Interactive.Div>
      <Interactive.Div
        name="Tagline"
        style={{ position: "absolute", left: 0, right: 0, top: 806, textAlign: "center", fontFamily: F.body, fontSize: 38, color: "rgba(242,235,221,0.78)", opacity: tag }}
      >
        Memory for Claude and ChatGPT <span style={{ color: C.dusk }}>·</span> <span style={{ color: C.lilac }}>lamlab.ai</span>
      </Interactive.Div>
    </>
  );
};
export const End = Interactive.create({ Component: EndInner, layout: "absolute-fill", schema: { ...Interactive.backgroundSchema } });
