import React from "react";
import { AbsoluteFill, Img, random, staticFile, useCurrentFrame } from "remotion";
import { C } from "./theme";

// ---------- Space: nebula plate + three star layers + vignette ----------
// `zoom` and `pan` are camera moves; each layer reacts with its own parallax.

type Star = { x: number; y: number; r: number; o: number; tw: number; ph: number };

const makeStars = (seed: string, n: number, rMin: number, rMax: number, oMin: number, oMax: number): Star[] =>
  new Array(n).fill(0).map((_, i) => ({
    x: random(`${seed}x${i}`) * 2400 - 240,
    y: random(`${seed}y${i}`) * 1400 - 160,
    r: rMin + random(`${seed}r${i}`) ** 2.2 * (rMax - rMin),
    o: oMin + random(`${seed}o${i}`) * (oMax - oMin),
    tw: 10 + random(`${seed}t${i}`) * 40,
    ph: random(`${seed}p${i}`) * 6.28,
  }));

const FAR = makeStars("far", 340, 0.5, 1.3, 0.15, 0.55);
const MID = makeStars("mid", 110, 0.9, 2.0, 0.35, 0.85);
const BRIGHT = makeStars("bright", 9, 1.6, 2.4, 0.8, 1);
const BOKEH = makeStars("bokeh", 12, 6, 16, 0.08, 0.22);

const STAR_TINTS = ["#F2EBDD", "#E4DAFF", "#FFF4E6", "#D8CCFF"];

const layerTransform = (zoom: number, panX: number, panY: number, depth: number) => {
  const z = 1 + (zoom - 1) * depth;
  return `translate(${panX * depth}px, ${panY * depth}px) scale(${z})`;
};

export const Space: React.FC<{
  zoom?: number;
  panX?: number;
  panY?: number;
  nebula?: number;
  stars?: number;
  dim?: number;
}> = ({ zoom = 1, panX = 0, panY = 0, nebula = 1, stars = 1, dim = 0 }) => {
  const frame = useCurrentFrame();
  const tw = (s: Star) => 0.55 + 0.45 * Math.sin(frame / s.tw * 2 + s.ph);
  return (
    <AbsoluteFill style={{ backgroundColor: "#060407", overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: layerTransform(zoom, panX, panY, 0.35), transformOrigin: "50% 50%" }}>
        <Img
          src={staticFile("img/nebula.jpg")}
          style={{ position: "absolute", left: -340, top: -210, width: 2600, height: 1500, opacity: nebula }}
        />
      </AbsoluteFill>
      <svg width={1920} height={1080} style={{ position: "absolute", opacity: stars, transform: layerTransform(zoom, panX, panY, 0.55), transformOrigin: "50% 50%" }}>
        {FAR.map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r={s.r} fill={STAR_TINTS[i % 4]} opacity={s.o * tw(s)} />
        ))}
      </svg>
      <svg width={1920} height={1080} style={{ position: "absolute", opacity: stars, transform: layerTransform(zoom, panX, panY, 0.85), transformOrigin: "50% 50%" }}>
        {MID.map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r={s.r} fill={STAR_TINTS[(i + 1) % 4]} opacity={s.o * tw(s)} />
        ))}
        {BRIGHT.map((s, i) => {
          const o = s.o * (0.7 + 0.3 * tw(s));
          const L = 9 + s.r * 5;
          return (
            <g key={`b${i}`} opacity={o}>
              <circle cx={s.x} cy={s.y} r={s.r * 4} fill="url(#starGlow)" />
              <line x1={s.x - L} y1={s.y} x2={s.x + L} y2={s.y} stroke="url(#spikeH)" strokeWidth={1} />
              <line x1={s.x} y1={s.y - L} x2={s.x} y2={s.y + L} stroke="url(#spikeV)" strokeWidth={1} />
              <circle cx={s.x} cy={s.y} r={s.r * 0.8} fill="#FFFFFF" />
            </g>
          );
        })}
        <defs>
          <radialGradient id="starGlow">
            <stop offset="0" stopColor="#E9DEFF" stopOpacity={0.7} />
            <stop offset="1" stopColor="#E9DEFF" stopOpacity={0} />
          </radialGradient>
          <linearGradient id="spikeH" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#fff" stopOpacity={0} />
            <stop offset="0.5" stopColor="#fff" stopOpacity={0.9} />
            <stop offset="1" stopColor="#fff" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="spikeV" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity={0} />
            <stop offset="0.5" stopColor="#fff" stopOpacity={0.9} />
            <stop offset="1" stopColor="#fff" stopOpacity={0} />
          </linearGradient>
        </defs>
      </svg>
      <AbsoluteFill style={{ opacity: stars, transform: layerTransform(zoom, panX, panY, 1.6), transformOrigin: "50% 50%" }}>
        {BOKEH.map((s, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: s.x - s.r * 3,
              top: s.y - s.r * 3,
              width: s.r * 6,
              height: s.r * 6,
              borderRadius: "50%",
              background: `radial-gradient(circle, rgba(225,210,255,${s.o * 1.4}) 0%, rgba(225,210,255,${s.o * 0.6}) 38%, rgba(225,210,255,0) 70%)`,
            }}
          />
        ))}
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          background: "radial-gradient(ellipse 75% 70% at 50% 50%, rgba(6,4,7,0) 45%, rgba(6,4,7,0.7) 100%)",
        }}
      />
      {dim > 0 ? <AbsoluteFill style={{ backgroundColor: C.ink, opacity: dim }} /> : null}
    </AbsoluteFill>
  );
};

// ---------- Film grain (overlay blend, moves every frame) ----------

export const Grain: React.FC<{ opacity?: number }> = ({ opacity = 0.09 }) => {
  const frame = useCurrentFrame();
  const i = frame % 6;
  const ox = Math.floor(random(`gx${frame}`) * 512);
  const oy = Math.floor(random(`gy${frame}`) * 512);
  const tiles = [];
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 5; c++) {
      tiles.push(
        <Img
          key={`${r}-${c}`}
          src={staticFile(`img/grain${i}.png`)}
          style={{ position: "absolute", left: c * 512 - ox, top: r * 512 - oy, width: 512, height: 512 }}
        />,
      );
    }
  }
  return <AbsoluteFill style={{ mixBlendMode: "overlay", opacity, pointerEvents: "none" }}>{tiles}</AbsoluteFill>;
};

// ---------- Floating window: a 3D-tilted plane hanging in the void ----------

export const Float: React.FC<{
  w: number;
  h: number;
  scale?: number;
  rx?: number;
  ry?: number;
  rz?: number;
  x?: number;
  y?: number;
  glow?: string;
  radius?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ w, h, scale = 1, rx = 0, ry = 0, rz = 0, x = 0, y = 0, glow = "rgba(242,235,221,0.10)", radius = 28, children, style }) => (
  <AbsoluteFill style={{ perspective: 2600, perspectiveOrigin: "50% 45%" }}>
    <div
      style={{
        position: "absolute",
        left: 960 - w / 2,
        top: 540 - h / 2,
        width: w,
        height: h,
        transform: `translate(${x}px, ${y}px) scale(${scale}) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg)`,
        transformStyle: "preserve-3d",
        ...style,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: radius,
          boxShadow: `0 60px 140px rgba(0,0,0,0.6), 0 0 160px ${glow}`,
        }}
      />
      {children}
    </div>
  </AbsoluteFill>
);
