import React from 'react';
import { Composition } from 'remotion';
import { LaunchVideo } from './scenes';
import { VIDEO } from './theme';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="PacecraftLaunch" component={LaunchVideo} durationInFrames={VIDEO.durationInFrames} fps={VIDEO.fps} width={1920} height={1080} />
    <Composition id="PacecraftVertical" component={LaunchVideo} durationInFrames={VIDEO.durationInFrames} fps={VIDEO.fps} width={1080} height={1920} />
    <Composition id="PacecraftSquare" component={LaunchVideo} durationInFrames={VIDEO.durationInFrames} fps={VIDEO.fps} width={1080} height={1080} />
  </>
);
