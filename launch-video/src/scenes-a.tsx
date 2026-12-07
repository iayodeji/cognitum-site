import React from "react";
import { Interactive, interpolate, random, useCurrentFrame } from "remotion";
import { Pointer } from "./pixel";
import { SandText } from "./sand";
import { AiMessage, Caret, Column, Greeting, HistoryItem, PAPER, PaperChat, UserBubble } from "./ui";
import { Float, Space } from "./void";
import { P, clamp, ease, prog, typed, typingEnd } from "./theme";

export const WIN_W = 1640;
export const WIN_H = 880;

export const BODY = (size: number, weight = 400) => `${weight} ${size}px "Schibsted Grotesk"`;

// The chats Tobi already had. The repetition in this list is the point.
export const BASE_HISTORY: HistoryItem[] = [
  { label: "Enzymes tutoring" },
  { label: "Biochem exam prep" },
  { label: "Enzymes, quiz me" },
  { label: "Biochem help" },
  { label: "Enzyme basics" },
  { label: "Exam prep: enzymes" },
  { label: "Biochem, short answers" },
  { label: "Enzymes again" },
  { label: "Biochem 300L" },
];

// ============ A · The void ============
// Out of the dark, one small warm window drifts in from far away.

const A_END_SCALE = 0.9;

const VoidOpenInner: React.FC = () => {
  const frame = useCurrentFrame();
  const fade = interpolate(frame, [0, 16], [0, 1], clamp);
  const p = ease.inOut(prog(frame, 4, 45));
  const scale = 0.035 * Math.pow(A_END_SCALE / 0.035, p);
  return (
    <>
      <Space zoom={1 + frame * 0.0016} nebula={fade} stars={fade} />
      <Float
        w={WIN_W}
        h={WIN_H}
        scale={scale}
        rx={14 * (1 - p) + 4 * p}
        ry={-22 * (1 - p) - 6 * p}
        rz={-4 * (1 - p)}
        y={-60 * (1 - p)}
        style={{ opacity: interpolate(frame, [4, 12], [0, 1], clamp) }}
      >
        <PaperChat w={WIN_W} h={WIN_H} history={[{ label: "New chat", active: true }, ...BASE_HISTORY]}>
          <Greeting />
        </PaperChat>
      </Float>
    </>
  );
};
export const VoidOpen = Interactive.create({ Component: VoidOpenInner, layout: "absolute-fill", schema: { ...Interactive.backgroundSchema } });

// ============ B · Studying ============

const R1 = "Hey! I'm Tobi, 300L Biochem. Exam is on enzymes. Explain like a tutor, keep answers short, quiz me after each part.";
const R1_START = 4;
const R1_SPEED = 2.6;
const SEND1 = typingEnd(R1, R1_START, R1_SPEED) + 3;
const AI1 = "Got it, Tobi. Let's start with how enzymes lower activation energy.";
const AI1_AT = SEND1 + 4;
const NEWCHAT2 = 86;
const R2 = "it's tobi. 300L biochem. enzymes. short answers. quiz me.";
const R2_START = 102;
const R2_SPEED = 2.6;
const SEND2 = typingEnd(R2, R2_START, R2_SPEED) + 3;
const AI2 = "Sure! Let's go through enzymes.";
const AI2_AT = SEND2 + 4;
const NEWCHAT3 = 150;
const R3 = "biochem. we did tihs yesterday";
const R3_START = 164;
const R3_SPEED = 1.5;
const SEND3 = typingEnd(R3, R3_START, R3_SPEED) + 3;
const AI3 = "I don't have memory of previous conversations. Could you share some context?";
const AI3_AT = SEND3 + 4;
const ARGH_START = 214;
const ARGH = "AAAAAAAAARRRRRRRGGGGHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH";
const ARGH_SPEED = 2.8;

export const STUDY = { R1_START, R1_SPEED, R1, SEND1, AI1_AT, NEWCHAT2, R2, R2_START, R2_SPEED, SEND2, AI2_AT, NEWCHAT3, R3, R3_START, R3_SPEED, SEND3, AI3_AT, ARGH_START, ARGH_SPEED };

const STREAM = 3.2;
const crumble = { wave: 10, lag: 3, life: [14, 26] as [number, number], wind: [1, -0.3] as [number, number] };

const Exchange: React.FC<{
  user: string;
  ai: string;
  sentAt: number;
  aiAt: number;
  crumbleAt?: number;
  aiSpeed?: number;
}> = ({ user, ai, sentAt, aiAt, crumbleAt, aiSpeed = STREAM }) => {
  const frame = useCurrentFrame();
  if (frame < sentAt) return null;
  const pop = ease.out(prog(frame, sentAt, sentAt + 6));
  const deflate = crumbleAt === undefined ? 0 : ease.in(prog(frame, crumbleAt + 12, crumbleAt + 17));
  const aiText = typed(ai, frame, aiAt, aiSpeed);
  return (
    <Column width={1000}>
      <UserBubble
        deflate={deflate}
        style={{ transform: `translateY(${(1 - pop) * 18}px)`, opacity: pop }}
      >
        <SandText text={user} font={BODY(40, 500)} color="#F2EBDD" maxWidth={760} lineHeight={54} start={crumbleAt} {...crumble} />
      </UserBubble>
      {aiText ? (
        <AiMessage iconOpacity={crumbleAt === undefined ? 1 : 1 - prog(frame, crumbleAt + 6, crumbleAt + 12)}>
          <SandText text={aiText} font={BODY(40)} color={P.text} maxWidth={880} lineHeight={57} start={crumbleAt === undefined ? undefined : crumbleAt + 3} {...crumble} />
        </AiMessage>
      ) : null}
    </Column>
  );
};

const StudyingInner: React.FC = () => {
  const frame = useCurrentFrame();

  // Camera: a slow push and turn, then the shake as Tobi loses it.
  const shake = interpolate(frame, [ARGH_START, 240], [0, 20], clamp);
  const sx = (random(`shx${frame}`) - 0.5) * 2 * shake;
  const sy = (random(`shy${frame}`) - 0.5) * 2 * shake;
  const p = frame / 240;

  // Sidebar: every new chat adds a row; during the scream they flood in.
  const flood: HistoryItem[] = [];
  for (let k = 13; k >= 0; k--) flood.push({ label: "New chat", at: ARGH_START + 2 + k * 2 });
  const history: HistoryItem[] = [
    ...flood,
    { label: "New chat", at: NEWCHAT3, active: frame >= NEWCHAT3 },
    { label: frame >= NEWCHAT3 ? "Enzymes, short" : "New chat", at: NEWCHAT2, active: frame >= NEWCHAT2 && frame < NEWCHAT3 },
    { label: frame >= NEWCHAT2 ? "Tobi's enzyme tutor" : "New chat", active: frame < NEWCHAT2 },
    ...BASE_HISTORY,
  ];

  // Pointer: to "New chat", click; again.
  const target = { x: PAPER.NEWCHAT.x, y: PAPER.NEWCHAT.y };
  const m1 = ease.inOut(prog(frame, 66, NEWCHAT2 - 2));
  const m2 = ease.inOut(prog(frame, 134, NEWCHAT3 - 2));
  const second = frame >= 120;
  const from = second ? { x: 900, y: 640 } : { x: 1050, y: 700 };
  const mm = second ? m2 : m1;
  const px = from.x + (target.x - from.x) * mm;
  const py = from.y + (target.y - from.y) * mm;
  const pointerOn = (frame >= 64 && frame < NEWCHAT2 + 8) || (frame >= 132 && frame < NEWCHAT3 + 8);
  const press = Math.max(
    interpolate(frame, [NEWCHAT2 - 2, NEWCHAT2, NEWCHAT2 + 4], [0, 1, 0], clamp),
    interpolate(frame, [NEWCHAT3 - 2, NEWCHAT3, NEWCHAT3 + 4], [0, 1, 0], clamp),
  );

  // Input content.
  let input: React.ReactNode = null;
  let sendReady = false;
  const typing = (text: string, start: number, speed: number, send: number) => {
    if (frame >= start && frame < send) {
      input = (
        <>
          {typed(text, frame, start, speed)}
          <Caret height={44} />
        </>
      );
      sendReady = true;
    }
  };
  typing(R1, R1_START, R1_SPEED, SEND1);
  typing(R2, R2_START, R2_SPEED, SEND2);
  typing(R3, R3_START, R3_SPEED, SEND3);
  if (frame >= ARGH_START) {
    input = (
      <span style={{ fontWeight: 600, letterSpacing: 1 }}>
        {typed(ARGH, frame, ARGH_START, ARGH_SPEED)}
        <Caret height={44} />
      </span>
    );
    sendReady = true;
  }

  const greet = (a: number, b: number) =>
    frame >= a && frame < b + 4 ? Math.min(prog(frame, a, a + 7), 1 - prog(frame, b, b + 4)) : 0;
  const greeting = Math.max(greet(-10, SEND1), greet(NEWCHAT2 + 22, SEND2), greet(NEWCHAT3 + 22, SEND3));

  return (
    <>
      <Space zoom={1.07 + p * 0.05} panX={-p * 40} />
      <Float
        w={WIN_W}
        h={WIN_H}
        scale={A_END_SCALE + ease.inOut(p) * 0.16}
        rx={4 - p * 2}
        ry={-6 + p * 8}
        x={sx - ease.inOut(p) * 110}
        y={sy + ease.inOut(p) * 20}
        rz={(random(`shr${frame}`) - 0.5) * shake * 0.06}
      >
        <PaperChat
          w={WIN_W}
          h={WIN_H}
          history={history}
          newChatPress={press}
          input={input}
          sendReady={sendReady}
          overlay={pointerOn ? <Pointer x={px} y={py} press={press} /> : null}
        >
          {greeting > 0 ? <Greeting opacity={greeting} /> : null}
          {frame < NEWCHAT2 + 60 ? <Exchange user={R1} ai={AI1} sentAt={SEND1} aiAt={AI1_AT} crumbleAt={NEWCHAT2 + 1} /> : null}
          {frame >= SEND2 && frame < NEWCHAT3 + 60 ? <Exchange user={R2} ai={AI2} sentAt={SEND2} aiAt={AI2_AT} crumbleAt={NEWCHAT3 + 1} /> : null}
          {frame >= SEND3 ? <Exchange user={R3} ai={AI3} sentAt={SEND3} aiAt={AI3_AT} aiSpeed={4} /> : null}
        </PaperChat>
      </Float>
    </>
  );
};
export const Studying = Interactive.create({ Component: StudyingInner, layout: "absolute-fill", schema: { ...Interactive.backgroundSchema } });
