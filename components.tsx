import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS } from './theme';

export const easeInOut = Easing.bezier(0.4, 0, 0.2, 1);
export const easeOut = Easing.bezier(0.16, 1, 0.3, 1);
export const easeIn = Easing.bezier(0.7, 0, 0.84, 0);
export const CLAMP = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

export const useRange = (start: number, duration: number, easing = easeOut) =>
  interpolate(useCurrentFrame(), [start, start + duration], [0, 1], { ...CLAMP, easing });

export const useSpring = (start: number, cfg: { damping?: number; mass?: number; stiffness?: number } = {}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({
    frame: Math.max(0, frame - start),
    fps,
    config: { damping: 14, mass: 0.7, stiffness: 130, ...cfg },
  });
};

/** Slow, never-stopping drift: the golden rule. */
export const useDrift = (amplitude = 4, period = 260) => {
  const frame = useCurrentFrame();
  return {
    x: Math.sin((frame / period) * Math.PI * 2) * amplitude,
    y: Math.cos((frame / (period * 1.3)) * Math.PI * 2) * amplitude * 0.6,
  };
};

export const Camera: React.FC<{
  scale: number;
  x?: number;
  y?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ scale, x = 0, y = 0, children, style }) => (
  <AbsoluteFill style={{ transform: `translate3d(${x}px, ${y}px, 0) scale(${scale})`, ...style }}>
    {children}
  </AbsoluteFill>
);

/** Quadratic-bezier cursor path with a damped settle. */
export const useArc = (
  from: { x: number; y: number },
  to: { x: number; y: number },
  start: number,
  duration: number,
  opts: { bend?: number; settle?: number } = {}
) => {
  const frame = useCurrentFrame();
  const bend = opts.bend ?? 0.15;
  const settle = opts.settle ?? 5;
  const t = interpolate(frame, [start, start + duration], [0, 1], {
    ...CLAMP,
    easing: Easing.bezier(0.45, 0, 0.3, 1),
  });
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const dist = Math.hypot(dx, dy) || 1;
  const nx = -dy / dist;
  const ny = dx / dist;
  const cx = (from.x + to.x) / 2 + nx * dist * bend;
  const cy = (from.y + to.y) / 2 + ny * dist * bend;
  const mt = 1 - t;
  let x = mt * mt * from.x + 2 * mt * t * cx + t * t * to.x;
  let y = mt * mt * from.y + 2 * mt * t * cy + t * t * to.y;
  const after = frame - (start + duration);
  if (after > 0) {
    const k = Math.sin(after / 4) * Math.exp(-after / 9) * settle;
    x += nx * k;
    y += ny * k;
  }
  return { x, y, t };
};

export const Cursor: React.FC<{ x: number; y: number; press?: number; opacity?: number }> = ({
  x,
  y,
  press = 0,
  opacity = 1,
}) => {
  const s = 1 - 0.12 * press;
  return (
    <div style={{ position: 'absolute', left: x, top: y, opacity, transform: `scale(${s})`, transformOrigin: '0 0' }}>
      <svg width={34} height={44} viewBox="0 0 34 44" style={{ filter: 'drop-shadow(0 8px 14px rgba(0,0,0,0.55))' }}>
        <path d="M4 2 L4 33 L12 25.5 L17.5 39 L23.5 36.5 L18 23 L29 22.5 Z" fill="#FFFFFF" stroke="#0B0F18" strokeWidth={2} strokeLinejoin="round" />
      </svg>
    </div>
  );
};

/** A click: 1 -> 0.96 -> 1 over ~8 frames. */
export const usePress = (clickFrame: number) => {
  const frame = useCurrentFrame();
  return interpolate(frame, [clickFrame - 4, clickFrame, clickFrame + 4], [0, 1, 0], CLAMP);
};

export const Counter: React.FC<{
  from: number;
  to: number;
  start: number;
  duration: number;
  style?: React.CSSProperties;
  suffix?: string;
}> = ({ from, to, start, duration, style, suffix = '' }) => {
  const frame = useCurrentFrame();
  const v = interpolate(frame, [start, start + duration], [from, to], { ...CLAMP, easing: Easing.out(Easing.cubic) });
  return (
    <span style={{ fontVariantNumeric: 'tabular-nums', ...style }}>
      {Math.round(v)}
      {suffix}
    </span>
  );
};

export const LogoMark: React.FC<{ size?: number; progress?: number }> = ({ size = 96, progress = 1 }) => {
  const bars = [0, 1, 2];
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      {bars.map((i) => {
        const local = Math.max(0, Math.min(1, progress * 3 - i));
        const w = [58, 42, 26][i];
        return (
          <rect
            key={i}
            x={50 - w / 2}
            y={20 + i * 22}
            width={w}
            height={13}
            rx={6.5}
            fill={i === 0 ? COLORS.mint : i === 1 ? '#4FD8A8' : '#2FA383'}
            opacity={local}
            transform={`translate(${(1 - local) * -26} 0)`}
          />
        );
      })}
    </svg>
  );
};

export const Check: React.FC<{ progress: number; size?: number }> = ({ progress, size = 26 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <circle cx={12} cy={12} r={11} fill={COLORS.mint} opacity={Math.min(1, progress * 2)} />
    <path
      d="M6.6 12.4 L10.4 16.1 L17.6 8.6"
      fill="none"
      stroke="#08130E"
      strokeWidth={2.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray={22}
      strokeDashoffset={22 * (1 - Math.max(0, progress * 1.6 - 0.45))}
    />
  </svg>
);

export const Bar: React.FC<{ progress: number; width: number; height?: number; color?: string }> = ({
  progress,
  width,
  height = 8,
  color = COLORS.mint,
}) => (
  <div style={{ width, height, borderRadius: height / 2, background: '#1E2739', overflow: 'hidden' }}>
    <div style={{ width: width * Math.max(0, Math.min(1, progress)), height: '100%', borderRadius: height / 2, background: color }} />
  </div>
);

/** Kinetic word: springs up into place with a slight overshoot. */
export const Word: React.FC<{ text: string; start: number; style?: React.CSSProperties; delay?: number }> = ({
  text,
  start,
  style,
}) => {
  const p = useSpring(start, { damping: 16, mass: 0.6, stiffness: 150 });
  return (
    <span
      style={{
        display: 'inline-block',
        opacity: Math.min(1, Math.max(0, p * 1.8)),
        transform: `translateY(${(1 - p) * 26}px)`,
        ...style,
      }}
    >
      {text}
    </span>
  );
};

export const Pill: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      padding: '12px 22px',
      borderRadius: 999,
      border: `1px solid ${COLORS.mintDim}`,
      background: 'rgba(111,242,193,0.08)',
      color: COLORS.mint,
      fontSize: 20,
      fontWeight: 600,
      letterSpacing: '0.01em',
      ...style,
    }}
  >
    {children}
  </div>
);

export const Dot: React.FC<{ color: string; size?: number }> = ({ color, size = 10 }) => (
  <div style={{ width: size, height: size, borderRadius: size, background: color, flexShrink: 0 }} />
);

/** Renders fixed-size artwork at a uniform scale, anchored top-left. */
export const ScaleBox: React.FC<{ k: number; children: React.ReactNode; style?: React.CSSProperties }> = ({
  k,
  children,
  style,
}) => (
  <div style={{ transform: `scale(${k})`, transformOrigin: 'top left', ...style }}>{children}</div>
);

export const Chip: React.FC<{ x: number; y: number; label: string; start: number }> = ({ x, y, label, start }) => {
  const p = useSpring(start, { damping: 14, stiffness: 160 });
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        padding: '7px 14px',
        borderRadius: 9,
        background: COLORS.mint,
        color: '#07120E',
        fontSize: 17,
        fontWeight: 700,
        opacity: Math.min(1, p * 1.8),
        transform: `translateY(${(1 - p) * 14}px) scale(${0.9 + p * 0.1})`,
      }}
    >
      {label}
    </div>
  );
};
