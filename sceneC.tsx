import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { CLAMP, Camera, LogoMark, Pill, Word, easeInOut, easeOut, useSpring } from './components';
import { COLORS, COPY, FONT } from './theme';
import { useLayout } from './sceneA';

const LETTERS = COPY.product.toUpperCase().split('');

export const SceneLogo: React.FC = () => {
  const frame = useCurrentFrame();
  const L = useLayout();
  const { centerY, scale: base } = L.logo;
  const D = 285;
  const scale = interpolate(frame, [0, D], [1, 1.04], { ...CLAMP, easing: easeOut });
  const glow = interpolate(frame, [0, 120, D], [0.35, 0.7, 0.5], { ...CLAMP, easing: easeInOut });
  const mark = useSpring(-14, { damping: 15, mass: 0.8, stiffness: 90 });
  const tagline = useSpring(96, { damping: 16, mass: 0.7, stiffness: 120 });
  const cta = useSpring(140, { damping: 14, mass: 0.8, stiffness: 130 });
  const markProgress = interpolate(frame, [-14, 34], [0, 1], { ...CLAMP, easing: easeOut });

  return (
    <AbsoluteFill style={{ background: COLORS.ink }}>
      <AbsoluteFill style={{ background: `radial-gradient(760px 620px at 50% ${(centerY / 1080) * 100}%, rgba(111,242,193,${0.16 * glow}) 0%, rgba(111,242,193,0.02) 45%, transparent 70%)` }} />
      <Camera scale={scale}>
        <AbsoluteFill>
          <div style={{ position: 'absolute', left: 0, right: 0, top: centerY - 240 * base, display: 'flex', justifyContent: 'center', opacity: Math.min(1, mark * 1.8), transform: `scale(${0.86 + mark * 0.14})` }}>
            <LogoMark size={132 * base} progress={markProgress} />
          </div>
          <div style={{ position: 'absolute', left: 0, right: 0, top: centerY - 70 * base, textAlign: 'center', fontFamily: FONT, fontSize: 92 * base, fontWeight: 800, letterSpacing: `${0.14 * base}em`, color: COLORS.text, textIndent: `${0.14 * base}em` }}>
            {LETTERS.map((ch, i) => (
              <Word key={`${ch}-${i}`} text={ch} start={34 + i * 2.6} />
            ))}
          </div>
          <div style={{ position: 'absolute', left: 0, right: 0, top: centerY + 66 * base, textAlign: 'center', fontFamily: FONT, fontSize: 34 * base, fontWeight: 500, color: COLORS.muted, opacity: Math.min(1, tagline * 1.8), transform: `translateY(${(1 - tagline) * 22}px)` }}>
            {COPY.tagline}
          </div>
          <div style={{ position: 'absolute', left: 0, right: 0, top: centerY + 160 * base, display: 'flex', justifyContent: 'center', opacity: Math.min(1, cta * 1.8), transform: `translateY(${(1 - cta) * 24}px) scale(${0.94 + cta * 0.06})` }}>
            <Pill style={{ fontSize: 21 * base, padding: `${15 * base}px ${28 * base}px` }}>
              <span style={{ width: 8, height: 8, borderRadius: 8, background: COLORS.mint }} />
              {COPY.cta} · {COPY.domain}
            </Pill>
          </div>
        </AbsoluteFill>
      </Camera>
    </AbsoluteFill>
  );
};
