import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import {
  Bar,
  CLAMP,
  Camera,
  Check,
  Counter,
  Cursor,
  Dot,
  LogoMark,
  Word,
  easeInOut,
  easeOut,
  useArc,
  usePress,
  useSpring,
} from './components';
import { COLORS, COPY, FONT, SCENES } from './theme';

const BOARD = { x: 240, y: 100, w: 1440, h: 880 };
const CARD_W = 544;
const CARD_H = 250;
const cardPos = (i: number) => ({
  x: 272 + (i % 2) * 592,
  y: 232 + Math.floor(i / 2) * 274,
});

const AGENTS = [
  { name: 'CRM Agent', sub: 'Updates every deal', accent: COLORS.mint, chips: ['4 fields', '2 deals'] },
  { name: 'Data Agent', sub: 'Keeps the sheet true', accent: COLORS.blue, chips: ['18 rows', '3 tabs'] },
  { name: 'Inbox Agent', sub: 'Clears and drafts', accent: COLORS.amber, chips: ['9 threads', '4 drafts'] },
  { name: 'Report Agent', sub: 'Builds the weekly', accent: COLORS.pink, chips: ['1 doc', '6 charts'] },
];

const NAV = ['Board', 'Agents', 'Inbox', 'Reports', 'Settings'];

const AgentCard: React.FC<{ i: number; start: number; bar: number; check: number; chipStart: number }> = ({
  i,
  start,
  bar,
  check,
  chipStart,
}) => {
  const a = AGENTS[i];
  const p = useSpring(start, { damping: 14, mass: 0.75, stiffness: 120 });
  const pos = cardPos(i);
  const chip2 = useSpring(chipStart + 16, { damping: 15, stiffness: 150 });
  return (
    <div
      style={{
        position: 'absolute',
        left: pos.x,
        top: pos.y,
        width: CARD_W,
        height: CARD_H,
        borderRadius: 18,
        background: COLORS.panelHi,
        border: `1px solid ${check > 0.2 ? 'rgba(111,242,193,0.45)' : COLORS.line}`,
        opacity: Math.min(1, p * 1.8),
        transform: `translateY(${(1 - p) * 46}px) scale(${0.94 + p * 0.06})`,
        boxShadow: '0 18px 36px rgba(0,0,0,0.3)',
      }}
    >
      <div style={{ position: 'absolute', left: 24, top: 24, width: 48, height: 48, borderRadius: 12, background: `${a.accent}22`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Dot color={a.accent} size={16} />
      </div>
      <div style={{ position: 'absolute', left: 88, top: 26, color: COLORS.text, fontSize: 23, fontWeight: 700, letterSpacing: '-0.01em' }}>{a.name}</div>
      <div style={{ position: 'absolute', left: 88, top: 60, color: COLORS.muted, fontSize: 16 }}>{a.sub}</div>
      <div style={{ position: 'absolute', right: 24, top: 26 }}>
        <Check progress={check} size={30} />
      </div>
      <div style={{ position: 'absolute', left: 24, top: 120, display: 'flex', gap: 10 }}>
        <div style={{ padding: '8px 14px', borderRadius: 9, background: `${a.accent}1F`, color: a.accent, fontSize: 15, fontWeight: 600 }}>{a.chips[0]}</div>
        <div
          style={{
            padding: '8px 14px',
            borderRadius: 9,
            background: '#1B2436',
            color: COLORS.muted,
            fontSize: 15,
            fontWeight: 600,
            opacity: Math.min(1, chip2 * 1.6),
            transform: `translateX(${(1 - chip2) * -16}px)`,
          }}
        >
          {a.chips[1]}
        </div>
      </div>
      <div style={{ position: 'absolute', left: 24, right: 24, top: 186, display: 'flex', justifyContent: 'space-between', color: COLORS.muted, fontSize: 13, letterSpacing: '0.1em', fontWeight: 600 }}>
        <span>{bar >= 1 ? 'DONE' : 'WORKING'}</span>
        <span style={{ color: bar >= 1 ? COLORS.mint : COLORS.muted }}>{Math.round(bar * 100)}%</span>
      </div>
      <div style={{ position: 'absolute', left: 24, top: 208 }}>
        <Bar progress={bar} width={CARD_W - 48} height={8} color={a.accent} />
      </div>
    </div>
  );
};

const FlyChip: React.FC<{ to: { x: number; y: number }; start: number; label: string; color: string }> = ({
  to,
  start,
  label,
  color,
}) => {
  const from = { x: 120, y: 806 };
  const pos = useArc(from, to, start, 34, { bend: 0.22, settle: 2 });
  const opacity = interpolate(pos.t, [0, 0.15, 0.9, 1], [0, 1, 1, 0], CLAMP);
  return (
    <div
      style={{
        position: 'absolute',
        left: pos.x,
        top: pos.y,
        padding: '8px 14px',
        borderRadius: 9,
        background: `${color}2A`,
        border: `1px solid ${color}66`,
        color,
        fontSize: 15,
        fontWeight: 600,
        opacity,
        whiteSpace: 'nowrap',
      }}
    >
      {label}
    </div>
  );
};

export const Dashboard: React.FC<{
  enter: number;
  typed: number;
  runPress: number;
  cardStarts: number[];
  bars: number[];
  checks: number[];
  chipStarts: number[];
  counter: React.ReactNode;
  queue: number;
}> = ({ enter, typed, runPress, cardStarts, bars, checks, chipStarts, counter, queue }) => {
  const prompt = COPY.promptText;
  const shown = prompt.slice(0, Math.max(0, Math.min(prompt.length, Math.floor(typed))));
  const caret = Math.floor(useCurrentFrame() / 22) % 2 === 0;
  return (
    <div
      style={{
        position: 'absolute',
        left: BOARD.x,
        top: BOARD.y,
        width: BOARD.w,
        height: BOARD.h,
        borderRadius: 22,
        background: '#0D1320',
        border: `1px solid ${COLORS.line}`,
        boxShadow: '0 60px 120px rgba(0,0,0,0.6)',
        overflow: 'hidden',
        opacity: enter,
        transform: `scale(${0.97 + enter * 0.03})`,
        transformOrigin: 'center',
      }}
    >
      {/* sidebar */}
      <div style={{ position: 'absolute', left: 0, top: 0, width: 240, height: '100%', background: '#0A0F1A', borderRight: `1px solid ${COLORS.line}` }}>
        <div style={{ position: 'absolute', left: 24, top: 26, display: 'flex', alignItems: 'center', gap: 10 }}>
          <LogoMark size={30} progress={1} />
          <span style={{ color: COLORS.text, fontSize: 19, fontWeight: 700, letterSpacing: '-0.01em' }}>pacecraft</span>
        </div>
        {NAV.map((n, i) => (
          <div
            key={n}
            style={{
              position: 'absolute',
              left: 16,
              right: 16,
              top: 92 + i * 46,
              height: 38,
              borderRadius: 10,
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '0 12px',
              background: i === 0 ? 'rgba(111,242,193,0.10)' : 'transparent',
              color: i === 0 ? COLORS.mint : COLORS.muted,
              fontSize: 16,
              fontWeight: i === 0 ? 600 : 500,
            }}
          >
            <div style={{ width: 14, height: 14, borderRadius: 4, border: `2px solid ${i === 0 ? COLORS.mint : COLORS.line}` }} />
            {n}
          </div>
        ))}
        <div style={{ position: 'absolute', left: 16, right: 16, bottom: 24, height: 104, borderRadius: 14, background: '#111A28', border: `1px solid ${COLORS.line}`, padding: '14px 16px' }}>
          <div style={{ color: COLORS.muted, fontSize: 12, letterSpacing: '0.14em', fontWeight: 700 }}>TASK QUEUE</div>
          <div style={{ color: COLORS.text, fontSize: 30, fontWeight: 800, marginTop: 4, fontVariantNumeric: 'tabular-nums' }}>{queue}</div>
          <div style={{ marginTop: 8 }}>
            <Bar progress={queue / 200} width={176} height={6} color={queue > 0 ? COLORS.amber : COLORS.mint} />
          </div>
        </div>
      </div>

      {/* top bar */}
      <div style={{ position: 'absolute', left: 240, right: 0, top: 0, height: 72, borderBottom: `1px solid ${COLORS.line}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 32px' }}>
        <div style={{ color: COLORS.text, fontSize: 21, fontWeight: 700, letterSpacing: '-0.01em' }}>Today&rsquo;s board</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
          {counter}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '7px 14px', borderRadius: 999, border: `1px solid ${COLORS.line}`, color: COLORS.muted, fontSize: 14, fontWeight: 600 }}>
            <Dot color={COLORS.mint} size={8} /> 4 agents online
          </div>
        </div>
      </div>

      {/* prompt bar */}
      <div style={{ position: 'absolute', left: 272, top: 96, width: 1136, height: 64, borderRadius: 14, background: '#131B2A', border: `1px solid ${COLORS.line}`, display: 'flex', alignItems: 'center', padding: '0 12px 0 20px' }}>
        <svg width={20} height={20} viewBox="0 0 24 24" style={{ marginRight: 14 }}>
          <path d="M12 2 L14 9 L21 12 L14 15 L12 22 L10 15 L3 12 L10 9 Z" fill={COLORS.mint} opacity={0.9} />
        </svg>
        <div style={{ flex: 1, color: shown.length ? COLORS.text : COLORS.muted, fontSize: 19, fontWeight: 500 }}>
          {shown}
          <span style={{ display: 'inline-block', width: 2, height: 22, background: COLORS.mint, marginLeft: 2, verticalAlign: 'middle', opacity: caret ? 1 : 0 }} />
        </div>
        <div
          style={{
            width: 108,
            height: 44,
            borderRadius: 11,
            background: COLORS.mint,
            color: '#06120D',
            fontSize: 17,
            fontWeight: 700,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `scale(${1 - 0.04 * runPress})`,
          }}
        >
          Run
        </div>
      </div>

      <div style={{ position: 'absolute', left: 272, top: 190, color: COLORS.muted, fontSize: 14, letterSpacing: '0.14em', fontWeight: 700 }}>
        {COPY.productLine.toUpperCase()}
      </div>

      {AGENTS.map((a, i) => (
        <AgentCard key={a.name} i={i} start={cardStarts[i]} bar={bars[i]} check={checks[i]} chipStart={chipStarts[i]} />
      ))}

      {chipStarts.map((s, i) =>
        s > 0 ? (
          <FlyChip key={`fly-${i}`} start={s} label={AGENTS[i].chips[0]} color={AGENTS[i].accent} to={{ x: cardPos(i).x + 24, y: cardPos(i).y + 120 }} />
        ) : null
      )}

      <div style={{ position: 'absolute', left: 272, right: 32, bottom: 24, height: 64, borderRadius: 14, background: '#111A28', border: `1px solid ${COLORS.line}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px' }}>
        <div style={{ color: COLORS.muted, fontSize: 15 }}>Last run 2m ago · 0 errors · 1,284 tasks completed this week</div>
        <div style={{ display: 'flex', gap: 4, alignItems: 'flex-end' }}>
          {[10, 18, 12, 24, 16, 28, 20, 32, 26, 36].map((h, i) => (
            <div key={i} style={{ width: 6, height: h, borderRadius: 3, background: i === 9 ? COLORS.mint : '#2A3550' }} />
          ))}
        </div>
      </div>
    </div>
  );
};

const HeaderCounter: React.FC<{ from: number; to: number; start: number; duration: number; accent: string }> = ({
  from,
  to,
  start,
  duration,
  accent,
}) => (
  <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
    <span style={{ color: COLORS.muted, fontSize: 12, letterSpacing: '0.16em', fontWeight: 700 }}>{COPY.counterLabel}</span>
    <Counter from={from} to={to} start={start} duration={duration} style={{ color: accent, fontSize: 30, fontWeight: 800, letterSpacing: '-0.02em' }} />
  </div>
);

export const SceneProduct: React.FC = () => {
  const frame = useCurrentFrame();
  const { duration } = SCENES.product;
  const zoom = interpolate(frame, [100, 168, 210, 268], [1, 1.22, 1.22, 1], { ...CLAMP, easing: easeInOut });
  const drift = interpolate(frame, [268, duration], [1, 1.02], { ...CLAMP, easing: easeOut });
  const scale = frame < 268 ? zoom : drift;
  const tx = (1080 - 960) * (1 - scale);
  const ty = (228 - 540) * (1 - scale);
  const pos = useArc({ x: 1150, y: 760 }, { x: 1576, y: 232 }, 128, 36, { bend: 0.12 });
  const press = usePress(166);
  const typed = interpolate(frame, [42, 132], [0, COPY.promptText.length], CLAMP);
  const cardStarts = [228, 240, 252, 264];
  const chipStarts = [300, 312, 324, 336];
  const bars = cardStarts.map((s) => interpolate(frame, [s + 60, s + 170], [0, 1], { ...CLAMP, easing: easeOut }));

  return (
    <AbsoluteFill style={{ background: `radial-gradient(1400px 900px at 50% 40%, ${COLORS.ink2} 0%, ${COLORS.ink} 62%)` }}>
      <Camera scale={scale} x={tx} y={ty}>
        <AbsoluteFill>
          <Dashboard
            enter={useSpring(-16)}
            typed={typed}
            runPress={press}
            cardStarts={cardStarts}
            bars={bars}
            checks={[0, 0, 0, 0]}
            chipStarts={chipStarts}
            counter={<HeaderCounter from={200} to={200} start={0} duration={1} accent={COLORS.text} />}
            queue={200}
          />
          {frame > 34 && (
            <Cursor x={pos.x} y={pos.y} press={press} opacity={interpolate(frame, [34, 44, 196, 226], [0, 1, 1, 0], CLAMP)} />
          )}
        </AbsoluteFill>
      </Camera>
    </AbsoluteFill>
  );
};

export const ScenePayoff: React.FC = () => {
  const frame = useCurrentFrame();
  const { duration } = SCENES.payoff;
  const pull = interpolate(frame, [0, 110], [1.12, 0.88], { ...CLAMP, easing: easeInOut });
  const push = interpolate(frame, [110, duration], [0.88, 0.9], { ...CLAMP, easing: easeInOut });
  const scale = frame < 110 ? pull : push;
  const ty = interpolate(frame, [0, 110], [0, -26], { ...CLAMP, easing: easeInOut });
  const checks = [6, 18, 30, 42].map((s) => interpolate(frame, [s, s + 22], [0, 1], CLAMP));
  const headline = useSpring(96, { damping: 16, mass: 0.7, stiffness: 120 });
  const countDown = frame > 44;

  return (
    <AbsoluteFill style={{ background: `radial-gradient(1400px 900px at 50% 40%, ${COLORS.ink2} 0%, ${COLORS.ink} 62%)` }}>
      <Camera scale={scale} x={0} y={ty}>
        <AbsoluteFill>
          <Dashboard
            enter={1}
            typed={COPY.promptText.length}
            runPress={0}
            cardStarts={[-100, -100, -100, -100]}
            bars={[1, 1, 1, 1]}
            checks={checks}
            chipStarts={[-100, -100, -100, -100]}
            counter={<HeaderCounter from={200} to={0} start={44} duration={62} accent={COLORS.mint} />}
            queue={0}
          />
        </AbsoluteFill>
      </Camera>
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 74,
          textAlign: 'center',
          fontFamily: FONT,
          fontSize: 74,
          fontWeight: 800,
          letterSpacing: '-0.03em',
          color: COLORS.text,
          opacity: Math.min(1, headline * 1.8),
          transform: `translateY(${(1 - headline) * 30}px)`,
        }}
      >
        <Word text="Zero" start={96} />
        <span style={{ display: 'inline-block', width: 18 }} />
        <Word text="busywork." start={104} style={{ color: COLORS.mint }} />
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 40, textAlign: 'center', color: COLORS.muted, fontSize: 17, letterSpacing: '0.18em', fontWeight: 600, opacity: interpolate(frame, [120, 145], [0, 1], CLAMP) }}>
        {countDown ? '1,284 TASKS THIS WEEK' : ''}
      </div>
    </AbsoluteFill>
  );
};
