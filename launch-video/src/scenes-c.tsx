import React from "react";
import { AbsoluteFill, Interactive, random, useCurrentFrame } from "remotion";
import { PixelAvatar, PixelIcon } from "./pixel";
import { SandText } from "./sand";
import { BODY, WIN_H, WIN_W } from "./scenes-a";
import { TrafficLights } from "./ui";
import { Space } from "./void";
import { C, F, P, ease, prog } from "./theme";

// ============ E · Teams ============

type Msg = { who: string; time: string; text: string; at: number; tag?: string; crumble?: number; react?: boolean };
const MSGS: Msg[] = [
  { who: "ada", time: "9:02 AM", text: "already fixed the onboarding bug", at: -99, react: true, crumble: 7 },
  { who: "kemi", time: "2:14 PM", text: "who fixed the onboarding bug?", at: 4 },
  { who: "sam", time: "2:14 PM", text: "which one", at: 8 },
  { who: "kemi", time: "2:15 PM", text: "the one from tuesday", at: 11 },
  { who: "tolu", time: "2:15 PM", text: "who decided we're dropping the Pro plan??", at: 14 },
  { who: "ada", time: "2:16 PM", text: "it was in a thread", at: 18 },
  { who: "tolu", time: "2:16 PM", text: "which thread", at: 21 },
  { who: "sam", time: "2:16 PM", text: "check the doc", at: 24 },
  { who: "tolu", time: "2:17 PM", text: "which doc", at: 27 },
  { who: "jo", time: "2:20 PM", text: "hey all! where's the context for this project?", at: 31, tag: "new" },
];
const ROW = 100;
const VIEW = 600;
export const PULL = { START: 44, END: 75, MIN: 0.072 };

const scrollAt = (frame: number) => {
  let s = 0;
  let prev = 0;
  MSGS.forEach((m, i) => {
    const target = Math.max(0, (i + 1) * ROW + 70 - VIEW);
    if (m.at < 0) {
      prev = target;
      s = target;
      return;
    }
    s += (target - prev) * ease.out(prog(frame, m.at, m.at + 5));
    prev = target;
  });
  return s;
};

const TeamChat: React.FC<{ frame: number }> = ({ frame }) => {
  const scroll = scrollAt(frame);
  const channels: [string, number][] = [
    ["general", 12 + Math.floor(frame / 2)],
    ["product", 0],
    ["eng", 31 + Math.floor(frame / 3)],
    ["design", 4 + Math.floor(frame / 9)],
    ["random", 58 + Math.floor(frame / 4)],
  ];
  return (
    <div style={{ position: "absolute", inset: 0, borderRadius: 28, overflow: "hidden", display: "flex", backgroundColor: P.panel }}>
      {/* rail */}
      <div style={{ width: 92, backgroundColor: "#1A131A", display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 70, gap: 22 }}>
        <div style={{ width: 54, height: 54, borderRadius: 16, backgroundColor: C.bone, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F.display, fontWeight: 800, fontSize: 28, color: "#1A131A" }}>
          T
        </div>
        <div style={{ width: 54, height: 54, borderRadius: 16, border: "1.5px solid rgba(242,235,221,0.18)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <PixelIcon name="plus" px={3} color="rgba(242,235,221,0.5)" />
        </div>
      </div>
      {/* sidebar */}
      <div style={{ width: 310, backgroundColor: "#241C24", padding: "24px 18px", position: "relative" }}>
        <TrafficLights size={14} />
        <div style={{ marginTop: 30, display: "flex", alignItems: "center", gap: 10, fontFamily: F.display, fontWeight: 700, fontSize: 30, color: C.bone, paddingLeft: 10 }}>
          Team
          <PixelIcon name="down" px={3} color="rgba(242,235,221,0.6)" />
        </div>
        <div style={{ marginTop: 26, display: "flex", flexDirection: "column", gap: 2 }}>
          {channels.map(([name, n]) => (
            <div
              key={name}
              style={{
                height: 48,
                borderRadius: 12,
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "0 12px",
                backgroundColor: name === "product" ? "rgba(242,235,221,0.13)" : "transparent",
                fontFamily: F.body,
                fontWeight: n > 0 || name === "product" ? 600 : 400,
                fontSize: 25,
                color: name === "product" ? C.bone : "rgba(242,235,221,0.78)",
              }}
            >
              <PixelIcon name="hash" px={3} color="rgba(242,235,221,0.5)" />
              <span style={{ flex: 1 }}>{name}</span>
              {n > 0 ? (
                <span style={{ minWidth: 34, padding: "2px 9px", borderRadius: 12, backgroundColor: "#C2786A", color: C.bone, fontSize: 18, fontWeight: 600, textAlign: "center" }}>{n}</span>
              ) : null}
            </div>
          ))}
        </div>
        <div style={{ marginTop: 26, paddingLeft: 12, fontFamily: F.body, fontSize: 20, color: "rgba(242,235,221,0.5)" }}>Direct messages</div>
        <div style={{ marginTop: 10, display: "flex", flexDirection: "column", gap: 6 }}>
          {["ada", "kemi", "sam", "tolu"].map((w) => (
            <div key={w} style={{ display: "flex", alignItems: "center", gap: 12, padding: "6px 12px", fontFamily: F.body, fontSize: 24, color: "rgba(242,235,221,0.78)" }}>
              <PixelAvatar who={w} size={32} />
              {w}
            </div>
          ))}
        </div>
      </div>
      {/* main */}
      <div style={{ flex: 1, position: "relative", minWidth: 0 }}>
        <div style={{ height: 84, borderBottom: `1px solid ${P.line}`, display: "flex", alignItems: "center", padding: "0 36px", gap: 14 }}>
          <PixelIcon name="hash" px={4} color={P.text} />
          <div style={{ fontFamily: F.display, fontWeight: 700, fontSize: 32, color: P.text }}>product</div>
          <div style={{ fontFamily: F.body, fontSize: 22, color: P.soft, marginLeft: 10 }}>launch prep</div>
          <div style={{ flex: 1 }} />
          <div style={{ display: "flex" }}>
            {["ada", "kemi", "sam", "tolu", "jo"].map((w, i) => (
              <div key={w} style={{ marginLeft: i ? -10 : 0, borderRadius: 10, boxShadow: `0 0 0 3px ${P.panel}` }}>
                <PixelAvatar who={w} size={36} />
              </div>
            ))}
          </div>
          <div style={{ fontFamily: F.body, fontWeight: 600, fontSize: 22, color: P.soft }}>14</div>
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 84, height: VIEW + 40, overflow: "hidden" }}>
          <div style={{ position: "absolute", left: 36, right: 36, top: 24 - scroll }}>
            {MSGS.map((m, i) => {
              if (frame < m.at) return null;
              const pop = ease.out(prog(frame, m.at, m.at + 4));
              return (
                <div key={i} style={{ height: ROW, display: "flex", gap: 20, opacity: pop, transform: `translateY(${(1 - pop) * 14}px)` }}>
                  <PixelAvatar who={m.who} size={58} />
                  <div style={{ minWidth: 0 }}>
                    <div style={{ display: "flex", alignItems: "baseline", gap: 12, fontFamily: F.body }}>
                      <span style={{ fontWeight: 700, fontSize: 27, color: P.text }}>{m.who}</span>
                      {m.tag ? <span style={{ fontSize: 18, fontWeight: 600, color: "#6E7FB8", padding: "1px 10px", borderRadius: 10, backgroundColor: "#E6EAF8" }}>{m.tag}</span> : null}
                      <span style={{ fontSize: 20, color: P.faint }}>{m.time}</span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 4 }}>
                      {m.crumble !== undefined ? (
                        <SandText text={m.text} font={BODY(31)} color={P.text} maxWidth={900} lineHeight={42} start={m.crumble} wave={9} lag={3} life={[16, 28]} wind={[1, -0.15]} />
                      ) : (
                        <div style={{ fontFamily: F.body, fontSize: 31, lineHeight: "42px", color: P.text, whiteSpace: "nowrap" }}>{m.text}</div>
                      )}
                      {m.react ? (
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 8,
                            padding: "3px 12px",
                            borderRadius: 14,
                            border: `1px solid ${P.line}`,
                            backgroundColor: P.card,
                            fontFamily: F.body,
                            fontSize: 20,
                            color: P.soft,
                            opacity: 1 - prog(frame, (m.crumble ?? 0) + 6, (m.crumble ?? 0) + 12),
                          }}
                        >
                          <PixelIcon name="eyes" px={3} colors={{ W: "#FFFFFF", K: "#211B21" }} color="#211B21" />4
                        </div>
                      ) : null}
                    </div>
                  </div>
                </div>
              );
            })}
            {frame >= 35 ? (
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginLeft: 78, marginTop: -18, opacity: ease.out(prog(frame, 35, 39)), fontFamily: F.body, fontSize: 20, color: P.faint }}>
                Seen by 14
              </div>
            ) : null}
          </div>
        </div>
        <div style={{ position: "absolute", left: 36, right: 36, bottom: 54, height: 78, borderRadius: 20, border: `1.5px solid ${P.lineStrong}`, backgroundColor: P.card, display: "flex", alignItems: "center", padding: "0 26px", fontFamily: F.body, fontSize: 26, color: P.faint }}>
          Message #product
        </div>
        {frame >= 10 ? (
          <div style={{ position: "absolute", left: 40, bottom: 16, fontFamily: F.body, fontSize: 20, color: P.soft }}>
            <b style={{ fontWeight: 600 }}>ada, sam</b> and {Math.min(5, 1 + Math.floor((frame - 10) / 6))} others are typing…
          </div>
        ) : null}
      </div>
    </div>
  );
};

// ---------- The wall: every window, everywhere, starting over ----------

const PITCH_X = WIN_W + 110;
const PITCH_Y = WIN_H + 100;
const COLS = 19;
const ROWS = 19;

type TileKind = "paper" | "paperBubble" | "ide" | "team";
const tileKind = (i: number, j: number): TileKind => {
  const r = random(`tk${i}_${j}`);
  return r < 0.42 ? "paper" : r < 0.66 ? "paperBubble" : r < 0.84 ? "ide" : "team";
};

const Bars: React.FC<{ seed: string; n: number; x: number; y: number; w: number; gap: number; h: number; color: string }> = ({ seed, n, x, y, w, gap, h, color }) => (
  <>
    {new Array(n).fill(0).map((_, k) => (
      <div key={k} style={{ position: "absolute", left: x, top: y + k * gap, width: w * (0.45 + random(`${seed}b${k}`) * 0.55), height: h, borderRadius: h / 2, backgroundColor: color }} />
    ))}
  </>
);

const MiniTile: React.FC<{ kind: TileKind; seed: string; detail: boolean }> = ({ kind, seed, detail }) => {
  const dark = kind === "ide";
  const base: React.CSSProperties = { position: "absolute", inset: 0, borderRadius: 28, overflow: "hidden", backgroundColor: dark ? "#141014" : P.panel };
  if (!detail) {
    return (
      <div style={base}>
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: kind === "team" ? 400 : 330, backgroundColor: kind === "team" ? "#241C24" : dark ? "#100C10" : P.side }} />
        {kind === "paperBubble" ? <div style={{ position: "absolute", right: 300, top: 140, width: 620, height: 170, borderRadius: 34, backgroundColor: P.userBubble }} /> : null}
        {kind === "paperBubble"
          ? new Array(7).fill(0).map((_, k) => (
              <div key={k} style={{ position: "absolute", right: 120 + random(`${seed}o${k}`) * 160, top: 120 + random(`${seed}p${k}`) * 200, width: 22, height: 22, backgroundColor: C.orange }} />
            ))
          : null}
        {kind === "paper" ? <div style={{ position: "absolute", left: 640, top: 380, width: 820, height: 64, borderRadius: 32, backgroundColor: "rgba(33,27,33,0.65)" }} /> : null}
        {kind === "ide" ? <Bars seed={seed} n={9} x={400} y={120} w={700} gap={64} h={26} color="rgba(183,174,219,0.5)" /> : null}
        {kind === "team" ? <Bars seed={seed} n={6} x={480} y={140} w={900} gap={100} h={30} color="rgba(33,27,33,0.25)" /> : null}
        <div style={{ position: "absolute", left: dark ? 1100 : 500, right: 150, bottom: 50, height: 100, borderRadius: 40, border: `6px solid ${dark ? "rgba(242,235,221,0.14)" : "rgba(33,27,33,0.16)"}` }} />
      </div>
    );
  }
  return (
    <div style={base}>
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: kind === "team" ? 400 : 330, backgroundColor: kind === "team" ? "#241C24" : dark ? "#100C10" : P.side }} />
      <Bars seed={seed} n={8} x={36} y={210} w={240} gap={56} h={20} color={dark || kind === "team" ? "rgba(242,235,221,0.16)" : "rgba(33,27,33,0.12)"} />
      {kind === "paper" ? (
        <div style={{ position: "absolute", left: 330, right: 0, top: 330, textAlign: "center", fontFamily: F.display, fontWeight: 700, fontSize: 62, color: P.text }}>What are we working on today?</div>
      ) : null}
      {kind === "paperBubble" ? (
        <>
          <div style={{ position: "absolute", right: 300, top: 120, maxWidth: 760, padding: "20px 30px", borderRadius: "32px 32px 10px 32px", backgroundColor: P.userBubble, fontFamily: F.body, fontWeight: 500, fontSize: 40, lineHeight: 1.36, color: C.bone }}>
            {["hi again. it's me, same project as before.", "as I said yesterday, I'm on the Pro plan.", "context: we use pnpm, not npm.", "I'm vegetarian, remember?"][Math.floor(random(`${seed}t`) * 4)]}
          </div>
          {new Array(16).fill(0).map((_, k) => (
            <div key={k} style={{ position: "absolute", left: 700 + random(`${seed}o${k}`) * 800, top: 330 + random(`${seed}p${k}`) * 160, width: 4 + random(`${seed}s${k}`) * 6, height: 4 + random(`${seed}s${k}`) * 6, backgroundColor: C.orange, opacity: 0.8 }} />
          ))}
          <div style={{ position: "absolute", left: 420, top: 400, fontFamily: F.body, fontSize: 40, color: P.text }}>I don't have memory of previous conversations.</div>
        </>
      ) : null}
      {kind === "ide" ? (
        <>
          <Bars seed={seed} n={10} x={400} y={110} w={640} gap={50} h={22} color="rgba(183,174,219,0.45)" />
          <div style={{ position: "absolute", left: 1040, top: 0, bottom: 0, right: 0, backgroundColor: "#1A141A" }} />
          <div style={{ position: "absolute", left: 1090, top: 140, fontFamily: F.body, fontSize: 30, color: "#E9E1D2" }}>
            I'll install dependencies with <span style={{ color: C.orange }}>npm</span>.
          </div>
        </>
      ) : null}
      {kind === "team" ? (
        <>
          {new Array(6).fill(0).map((_, k) => (
            <React.Fragment key={k}>
              <div style={{ position: "absolute", left: 440, top: 120 + k * 110, width: 58, height: 58, borderRadius: 13, backgroundColor: ["#EEE6FF", "#FBE7E1", "#E2F0EA", "#F6ECD3"][k % 4] }} />
              <div style={{ position: "absolute", left: 520, top: 136 + k * 110, fontFamily: F.body, fontSize: 30, color: P.text }}>
                {["which thread?", "check the doc", "which doc", "who decided this?", "where's the context?", "can someone catch me up?"][(k + Math.floor(random(`${seed}m`) * 6)) % 6]}
              </div>
            </React.Fragment>
          ))}
        </>
      ) : null}
      <div style={{ position: "absolute", left: kind === "ide" ? 1066 : 470, right: kind === "ide" ? 26 : 170, bottom: 38, height: 104, borderRadius: 36, border: `1.5px solid ${dark ? "rgba(242,235,221,0.14)" : P.lineStrong}`, backgroundColor: dark ? "#231C23" : P.card }} />
    </div>
  );
};

// CRT power-off for one tile, `t` frames after it was switched off.
const crt = (t: number) => {
  if (t < 0) return { sx: 1, sy: 1, white: 0, gone: false };
  if (t < 3) return { sx: 1, sy: 1 - ease.in(t / 3) * 0.97, white: (t / 3) * 0.85, gone: false };
  if (t < 6) return { sx: 1 - ease.in((t - 3) / 3), sy: 0.03, white: 0.95, gone: false };
  return { sx: 0, sy: 0, white: 1, gone: true };
};

export const offTime = (i: number, j: number) => (i === 0 && j === 0 ? 24 : 1 + random(`off${i}_${j}`) * 22 + Math.hypot(i, j) * 0.15);

export const Wall: React.FC<{ zoom: number; center?: React.ReactNode; offFrame?: number }> = ({ zoom, center, offFrame }) => {
  const detail = zoom * WIN_W > 260;
  const tiles: React.ReactNode[] = [];
  const hw = Math.ceil(COLS / 2);
  const hh = Math.ceil(ROWS / 2);
  for (let j = -hh; j <= hh; j++) {
    for (let i = -hw; i <= hw; i++) {
      const cx = 960 + i * PITCH_X * zoom;
      const cy = 540 + j * PITCH_Y * zoom;
      if (cx + (WIN_W / 2) * zoom < -10 || cx - (WIN_W / 2) * zoom > 1930 || cy + (WIN_H / 2) * zoom < -10 || cy - (WIN_H / 2) * zoom > 1090) continue;
      const c = offFrame === undefined ? crt(-1) : crt(offFrame - offTime(i, j));
      if (c.gone) continue;
      tiles.push(
        <div
          key={`${i}_${j}`}
          style={{
            position: "absolute",
            left: cx - WIN_W / 2,
            top: cy - WIN_H / 2,
            width: WIN_W,
            height: WIN_H,
            transform: `scale(${zoom * c.sx}, ${zoom * c.sy})`,
            transformOrigin: "50% 50%",
          }}
        >
          {i === 0 && j === 0 && center ? center : <MiniTile kind={tileKind(i, j)} seed={`${i}_${j}`} detail={detail} />}
          {c.white > 0 ? <div style={{ position: "absolute", inset: 0, borderRadius: 28, backgroundColor: "#F6F1FF", opacity: c.white }} /> : null}
        </div>,
      );
    }
  }
  return <AbsoluteFill>{tiles}</AbsoluteFill>;
};

const TeamsInner: React.FC = () => {
  const frame = useCurrentFrame();
  const pull = ease.inOut(prog(frame, PULL.START, PULL.END));
  const zoom = Math.exp(Math.log(0.97 + (frame / PULL.START) * 0.04) * (1 - pull) + Math.log(PULL.MIN) * pull);
  return (
    <>
      <Space zoom={1.15 - pull * 0.12} nebula={1 - pull * 0.35} />
      <Wall zoom={zoom} center={<TeamChat frame={frame} />} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 62% 62% at 50% 50%, rgba(6,4,7,0) 30%, rgba(6,4,7,0.85) 100%)", opacity: pull }} />
    </>
  );
};
export const Teams = Interactive.create({ Component: TeamsInner, layout: "absolute-fill", schema: { ...Interactive.backgroundSchema } });

// ============ F · Zero ============
// Every window goes dark, one by one, like a city switching off.

const ZeroInner: React.FC = () => {
  const frame = useCurrentFrame();
  const zoom = PULL.MIN * (1 - frame * 0.0018);
  const text = ease.out(prog(frame, 22, 34));
  return (
    <>
      <Space zoom={1.03} nebula={0.65 - prog(frame, 0, 30) * 0.25} dim={0.2} />
      <Wall zoom={zoom} offFrame={frame} center={<TeamChat frame={75} />} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 62% 62% at 50% 50%, rgba(6,4,7,0) 30%, rgba(6,4,7,0.85) 100%)" }} />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <div
          style={{
            fontFamily: F.display,
            fontWeight: 700,
            fontSize: 92,
            letterSpacing: -2,
            color: C.bone,
            opacity: text,
            filter: `blur(${(1 - text) * 10}px)`,
            transform: `scale(${1.04 - text * 0.04})`,
          }}
        >
          Every new chat starts from <span style={{ color: C.orange }}>zero.</span>
        </div>
      </AbsoluteFill>
    </>
  );
};
export const Zero = Interactive.create({ Component: ZeroInner, layout: "absolute-fill", schema: { ...Interactive.backgroundSchema } });
