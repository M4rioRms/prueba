import React from "react";
import { Composition } from "remotion";
import { FPS, TOTAL } from "./data";
import { Main } from "./Main";

export const RemotionRoot: React.FC = () => (
  <Composition id="SurvivalGuide" component={Main} durationInFrames={TOTAL} fps={FPS} width={1920} height={1080} />
);
