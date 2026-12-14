import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { SceneHook, SceneProblem } from './sceneA';
import { ScenePayoff, SceneProduct } from './sceneB';
import { SceneLogo } from './sceneC';
import { COLORS, FONT, SCENES } from './theme';

export const LaunchVideo: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: COLORS.ink, fontFamily: FONT }}>
    <Sequence from={SCENES.hook.from} durationInFrames={SCENES.hook.duration} name="1 Hook">
      <SceneHook />
    </Sequence>
    <Sequence from={SCENES.problem.from} durationInFrames={SCENES.problem.duration} name="2 Problem">
      <SceneProblem />
    </Sequence>
    <Sequence from={SCENES.product.from} durationInFrames={SCENES.product.duration} name="3 Product">
      <SceneProduct />
    </Sequence>
    <Sequence from={SCENES.payoff.from} durationInFrames={SCENES.payoff.duration} name="4 Payoff">
      <ScenePayoff />
    </Sequence>
    <Sequence from={SCENES.logo.from} durationInFrames={SCENES.logo.duration} name="5 Logo">
      <SceneLogo />
    </Sequence>
  </AbsoluteFill>
);
