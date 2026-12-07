import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { PixelIcon } from "./pixel";
import { C, F, P, clamp } from "./theme";

// ---------- Shared chrome ----------

export const TrafficLights: React.FC<{ dim?: boolean; size?: number }> = ({ dim = false, size = 16 }) => (
  <div style={{ display: "flex", gap: size * 0.62 }}>
    {["#E0705C", "#E3B04B", "#6DB36F"].map((c) => (
      <div
        key={c}
        style={{
          width: size,
          height: size,
          borderRadius: "50%",
          backgroundColor: dim ? "rgba(242,235,221,0.16)" : c,
          boxShadow: dim ? "none" : "inset 0 0 0 1px rgba(0,0,0,0.12)",
        }}
      />
    ))}
  </div>
);

export const Caret: React.FC<{ color?: string; height?: number; width?: number }> = ({ color = P.text, height = 40, width = 3 }) => {
  const frame = useCurrentFrame();
  return (
    <span
      style={{
        display: "inline-block",
        width,
        height,
        marginLeft: 2,
        verticalAlign: "middle",
        backgroundColor: color,
        opacity: Math.floor(frame / 9) % 2 === 0 ? 1 : 0,
      }}
    />
  );
};

// ---------- Paper chat app (generic, unbranded) ----------

export type HistoryItem = { label: string; at?: number; active?: boolean; tone?: "normal" | "dim" };

const SIDEBAR_W = 330;

export const PaperChat: React.FC<{
  w: number;
  h: number;
  history: HistoryItem[];
  newChatPress?: number;
  children?: React.ReactNode;
  input?: React.ReactNode;
  sendReady?: boolean;
  inputExtra?: React.ReactNode;
  overlay?: React.ReactNode;
  inputWidth?: number;
}> = ({ w, h, history, newChatPress = 0, children, input, sendReady = false, inputExtra, overlay, inputWidth = 1000 }) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        borderRadius: 28,
        overflow: "hidden",
        backgroundColor: P.panel,
        display: "flex",
        boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.6)",
      }}
    >
      {/* Sidebar */}
      <div
        style={{
          width: SIDEBAR_W,
          flexShrink: 0,
          backgroundColor: P.side,
          borderRight: `1px solid ${P.line}`,
          position: "relative",
          padding: "26px 22px 0",
          overflow: "hidden",
        }}
      >
        <TrafficLights />
        <div
          style={{
            marginTop: 40,
            height: 64,
            borderRadius: 18,
            backgroundColor: newChatPress > 0 ? `rgba(33,27,33,${0.06 + newChatPress * 0.1})` : P.card,
            border: `1px solid ${P.line}`,
            boxShadow: "0 2px 0 rgba(33,27,33,0.05)",
            display: "flex",
            alignItems: "center",
            gap: 16,
            padding: "0 20px",
            fontFamily: F.body,
            fontWeight: 600,
            fontSize: 26,
            color: P.text,
            transform: `scale(${1 - newChatPress * 0.04})`,
          }}
        >
          <PixelIcon name="plus" px={3} color={P.text} />
          New chat
        </div>
        <div style={{ marginTop: 34, marginBottom: 10, paddingLeft: 12, fontFamily: F.body, fontSize: 21, fontWeight: 500, color: P.soft }}>Recent</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          {history.map((it, i) => {
            if (it.at !== undefined && frame < it.at) return null;
            const grow = it.at === undefined ? 1 : interpolate(frame, [it.at, it.at + 5], [0, 1], clamp);
            return (
              <div
                key={`${it.label}-${i}`}
                style={{
                  height: 54 * grow,
                  opacity: grow,
                  overflow: "hidden",
                  borderRadius: 14,
                  backgroundColor: it.active ? "rgba(33,27,33,0.075)" : "transparent",
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  padding: "0 14px",
                  fontFamily: F.body,
                  fontSize: 24,
                  color: it.tone === "dim" ? P.faint : P.text,
                  whiteSpace: "nowrap",
                  flexShrink: 0,
                }}
              >
                <PixelIcon name="chat" px={2.6} color={it.active ? P.text : P.faint} />
                {it.label}
              </div>
            );
          })}
        </div>
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: 120,
            background: `linear-gradient(rgba(236,228,212,0), ${P.side} 70%)`,
          }}
        />
      </div>

      {/* Main */}
      <div style={{ flex: 1, position: "relative" }}>
        <div
          style={{
            height: 82,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 12,
            fontFamily: F.body,
            fontSize: 25,
            fontWeight: 500,
            color: P.soft,
          }}
        >
          Assistant
          <PixelIcon name="down" px={3} color={P.soft} />
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 82, bottom: 150 }}>{children}</div>
        <div
          style={{
            position: "absolute",
            left: "50%",
            bottom: 38,
            width: inputWidth,
            transform: "translateX(-50%)",
          }}
        >
          {inputExtra}
          <div
            style={{
              minHeight: 104,
              borderRadius: 36,
              backgroundColor: P.card,
              border: `1.5px solid ${P.lineStrong}`,
              boxShadow: "0 14px 40px rgba(33,27,33,0.08), 0 2px 0 rgba(33,27,33,0.04)",
              display: "flex",
              alignItems: "flex-end",
              gap: 18,
              padding: "20px 20px 20px 24px",
              boxSizing: "border-box",
            }}
          >
            <div style={{ width: 62, height: 62, borderRadius: 31, border: `1.5px solid ${P.line}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <PixelIcon name="plus" px={3.4} color={P.soft} />
            </div>
            <div
              style={{
                flex: 1,
                minHeight: 62,
                display: "flex",
                alignItems: "center",
                fontFamily: F.body,
                fontSize: 38,
                lineHeight: 1.34,
                color: P.text,
                overflowWrap: "anywhere",
              }}
            >
              <div>{input ?? <span style={{ color: P.faint }}>Ask anything</span>}</div>
            </div>
            <div style={{ width: 62, height: 62, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <PixelIcon name="mic" px={3.4} color={P.soft} />
            </div>
            <div
              style={{
                width: 62,
                height: 62,
                borderRadius: 31,
                flexShrink: 0,
                backgroundColor: sendReady ? P.userBubble : "rgba(33,27,33,0.12)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <PixelIcon name="send" px={3.6} color={sendReady ? C.bone : P.card} />
            </div>
          </div>
        </div>
      </div>
      {overlay}
    </div>
  );
};

export const PAPER = { SIDEBAR_W, NEWCHAT: { x: 22 + 150, y: 26 + 16 + 40 + 32 } };

// Conversation column inside the main panel.
export const Column: React.FC<{ children: React.ReactNode; width?: number; style?: React.CSSProperties }> = ({ children, width = 1000, style }) => (
  <div
    style={{
      position: "absolute",
      left: "50%",
      top: 30,
      width,
      transform: "translateX(-50%)",
      display: "flex",
      flexDirection: "column",
      gap: 34,
      ...style,
    }}
  >
    {children}
  </div>
);

export const Greeting: React.FC<{ opacity?: number; text?: string }> = ({ opacity = 1, text = "What are we working on today?" }) => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: 30,
      opacity,
      paddingBottom: 40,
    }}
  >
    <PixelIcon name="spark" px={8} color={P.text} />
    <div style={{ fontFamily: F.display, fontWeight: 700, fontSize: 62, letterSpacing: -1.2, color: P.text }}>{text}</div>
  </div>
);

export const UserBubble: React.FC<{
  children: React.ReactNode;
  opacity?: number;
  bg?: string;
  deflate?: number; // 0..1: the emptied bubble squashes flat instead of fading to gray
  style?: React.CSSProperties;
  fontSize?: number;
  maxWidth?: number;
  padding?: string;
}> = ({ children, opacity = 1, bg = P.userBubble, deflate = 0, style, fontSize = 40, maxWidth = 820, padding = "20px 30px" }) => (
  <div style={{ display: "flex", justifyContent: "flex-end", ...style }}>
    <div style={{ maxWidth, padding, fontFamily: F.body, fontWeight: 500, fontSize, lineHeight: 1.36, color: C.bone, opacity, position: "relative" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "32px 32px 10px 32px",
          backgroundColor: bg,
          opacity: deflate >= 1 ? 0 : 1 - Math.max(0, (deflate - 0.65) / 0.35),
          transform: `scale(${1 - deflate * 0.1}, ${Math.max(0.02, 1 - deflate)})`,
          transformOrigin: "100% 50%",
        }}
      />
      <div style={{ position: "relative" }}>{children}</div>
    </div>
  </div>
);

export const AiMessage: React.FC<{ children: React.ReactNode; opacity?: number; fontSize?: number; iconPx?: number; iconOpacity?: number }> = ({
  children,
  opacity = 1,
  fontSize = 40,
  iconPx = 4,
  iconOpacity = 1,
}) => (
  <div style={{ display: "flex", gap: 22, alignItems: "flex-start", opacity }}>
    <div style={{ paddingTop: fontSize * 0.36, opacity: iconOpacity }}>
      <PixelIcon name="spark" px={iconPx} color={P.text} />
    </div>
    <div style={{ fontFamily: F.body, fontSize, lineHeight: 1.42, color: P.text, maxWidth: 900, position: "relative" }}>{children}</div>
  </div>
);

// ---------- Phone ----------

export const Phone: React.FC<{
  w?: number;
  h?: number;
  children?: React.ReactNode;
  input?: React.ReactNode;
  sendReady?: boolean;
  dateLabel?: string;
  style?: React.CSSProperties;
}> = ({ w = 480, h = 980, children, input, sendReady = false, dateLabel, style }) => (
  <div
    style={{
      width: w,
      height: h,
      borderRadius: 78,
      padding: 14,
      boxSizing: "border-box",
      background: "linear-gradient(160deg, #2B232B, #120D12)",
      boxShadow: "0 50px 120px rgba(0,0,0,0.6), inset 0 0 0 2px rgba(255,255,255,0.08)",
      position: "relative",
      ...style,
    }}
  >
    <div style={{ position: "absolute", inset: 14, borderRadius: 64, overflow: "hidden", backgroundColor: P.panel }}>
      <div style={{ height: 70, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 42px 0 50px" }}>
        <div style={{ fontFamily: F.body, fontWeight: 600, fontSize: 25, color: P.text }}>9:41</div>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <PixelIcon name="signal" px={3} color={P.text} />
          <PixelIcon name="battery" px={3} color={P.text} />
        </div>
      </div>
      <div style={{ position: "absolute", top: 18, left: "50%", width: 128, height: 38, borderRadius: 19, backgroundColor: "#0B080B", transform: "translateX(-50%)" }} />
      <div
        style={{
          height: 74,
          display: "flex",
          alignItems: "center",
          padding: "0 30px",
          gap: 18,
          borderBottom: `1px solid ${P.line}`,
          fontFamily: F.body,
          fontWeight: 600,
          fontSize: 27,
          color: P.text,
        }}
      >
        <PixelIcon name="back" px={3.4} color={P.text} />
        <div style={{ flex: 1, textAlign: "center", marginRight: 28 }}>Assistant</div>
      </div>
      {dateLabel ? (
        <div style={{ textAlign: "center", fontFamily: F.body, fontSize: 21, color: P.soft, marginTop: 18 }}>{dateLabel}</div>
      ) : null}
      <div style={{ position: "absolute", left: 24, right: 24, top: dateLabel ? 200 : 170, bottom: 130 }}>{children}</div>
      <div
        style={{
          position: "absolute",
          left: 20,
          right: 20,
          bottom: 44,
          minHeight: 80,
          borderRadius: 40,
          backgroundColor: P.card,
          border: `1.5px solid ${P.lineStrong}`,
          display: "flex",
          alignItems: "center",
          gap: 14,
          padding: "10px 12px 10px 22px",
          boxSizing: "border-box",
        }}
      >
        <PixelIcon name="plus" px={3} color={P.soft} />
        <div style={{ flex: 1, fontFamily: F.body, fontSize: 26, lineHeight: 1.3, color: P.text }}>{input ?? <span style={{ color: P.faint }}>Message</span>}</div>
        <div
          style={{
            width: 54,
            height: 54,
            borderRadius: 27,
            backgroundColor: sendReady ? P.userBubble : "rgba(33,27,33,0.12)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <PixelIcon name="send" px={3} color={sendReady ? C.bone : P.card} />
        </div>
      </div>
      <div style={{ position: "absolute", bottom: 14, left: "50%", width: 150, height: 6, borderRadius: 3, backgroundColor: P.text, opacity: 0.85, transform: "translateX(-50%)" }} />
    </div>
  </div>
);
