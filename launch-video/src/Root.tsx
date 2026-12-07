import React from "react";
import { Composition, Folder } from "remotion";
import { Launch30 } from "./Launch30";

export const RemotionRoot: React.FC = () => {
  return (
    <Folder name="Cognitum">
      <Composition id="Launch30" component={Launch30} durationInFrames={900} fps={30} width={1920} height={1080} />
    </Folder>
  );
};
