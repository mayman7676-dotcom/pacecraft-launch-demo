import React from 'react';
import { Composition } from 'remotion';
import { LaunchVideo } from './scenes';
import { VIDEO } from './theme';

export const RemotionRoot: React.FC = () => (
  <Composition
    id="PacecraftLaunch"
    component={LaunchVideo}
    durationInFrames={VIDEO.durationInFrames}
    fps={VIDEO.fps}
    width={VIDEO.width}
    height={VIDEO.height}
  />
);
