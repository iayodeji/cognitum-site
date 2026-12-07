import React from "react";
import { Audio } from "@remotion/media";
import { Interactive, staticFile, Track } from "remotion";
import "./theme";
import { Studying, VoidOpen } from "./scenes-a";
import { Building, Everyday } from "./scenes-b";
import { Teams, Zero } from "./scenes-c";
import { Arrival, End, Payoff } from "./scenes-turn";
import { Grain } from "./void";

const GrainInner: React.FC = () => <Grain opacity={0.1} />;
const FilmGrain = Interactive.create({ Component: GrainInner, layout: "absolute-fill", schema: {} });

// Scene start frames. Mirrored in scripts/make_sound.py; change both together.
export const SCENES = { A: 0, B: 45, C: 285, D: 390, E: 465, F: 540, G: 596, H: 664, I: 782, END: 900 };
const bg = { backgroundColor: "#060407" };

// 30-second social cut of "Tell it once."
export const Launch30: React.FC = () => {
  const S = SCENES;
  return (
    <>
      <Track name="Scenes">
        <VoidOpen name="A · Void" from={S.A} durationInFrames={S.B - S.A} style={bg} />
        <Studying name="B · Studying" from={S.B} durationInFrames={S.C - S.B} style={bg} />
        <Building name="C · Building" from={S.C} durationInFrames={S.D - S.C} style={bg} />
        <Everyday name="D · Everyday" from={S.D} durationInFrames={S.E - S.D} style={bg} />
        <Teams name="E · Teams → wall" from={S.E} durationInFrames={S.F - S.E} style={bg} />
        <Zero name="F · Lights out" from={S.F} durationInFrames={S.G - S.F} style={bg} />
        <Arrival name="G · Arrival" from={S.G} durationInFrames={S.H - S.G} style={bg} />
        <Payoff name="H · Payoff" from={S.H} durationInFrames={S.I - S.H} style={bg} />
        <End name="I · Tell it once" from={S.I} durationInFrames={S.END - S.I} style={bg} />
      </Track>
      <Track name="Finish">
        <FilmGrain name="Film grain" durationInFrames={S.END} />
      </Track>
      <Track name="Sound">
        <Audio name="Soundtrack" src={staticFile("sfx/mix.wav")} />
      </Track>
    </>
  );
};
