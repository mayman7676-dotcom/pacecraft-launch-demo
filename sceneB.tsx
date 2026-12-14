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
  ScaleBox,
  Word,
  easeInOut,
  easeOut,
  useArc,
  usePress,
  useSpring,
} from './components';
import { COLORS, COPY, FONT } from './theme';
import { Layout } from './layout';
import { useLayout } from './sceneA';

const CARD_BASE = { w: 544, h: 250 };
const AGENTS = [
  { name: 'CRM Agent', sub: 'Updates every deal', accent: COLORS.mint, chips: ['4 fields', '2 deals'] },
  { name: 'Data Agent', sub: 'Keeps the sheet true', accent: COLORS.blue, chips: ['18 rows', '3 tabs'] },
  { name: 'Inbox Agent', sub: 'Clears and drafts', accent: COLORS.amber, chips: ['9 threads', '4 drafts'] },
  { name: 'Report Agent', sub: 'Builds the weekly', accent: COLORS.pink, chips: ['1 doc', '6 charts'] },
];
const NAV = ['Board', 'Agents', 'Inbox', 'Reports', 'Settings'];

export type BoardGeo = ReturnType<typeof boardGeo>;

const boardGeo = (L: Layout) => {
  const { x, y, w, h } = L.board;
  const sidebarW = L.sidebar ? 240 : 0;
  const pad = L.sidebar ? 32 : 26;
  const innerX = sidebarW + pad;          // board-local
  const innerW = w - sidebarW - pad * 2;
  const topBarH = 72;
  const promptY = topBarH + 24;           // board-local
  const promptH = 64;
  const labelY = promptY + promptH + 26;
  const cardsY = labelY + 40;
  const footerH = 64;
  const footerY = h - 24 - footerH;       // board-local
  const rows = 4 / L.boardCols;
  const gap = 24;
  const cardW = (innerW - gap * (L.boardCols - 1)) / L.boardCols;
  const cardH = (footerY - 16 - cardsY - gap * (rows - 1)) / rows;
  const k = Math.min(cardW / CARD_BASE.w, cardH / CARD_BASE.h);
  const slot = (i: number) => {
    const cx = innerX + (i % L.boardCols) * (cardW + gap);
    const cy = cardsY + Math.floor(i / L.boardCols) * (cardH + gap);
    return { x: cx + (cardW - CARD_BASE.w * k) / 2, y: cy + (cardH - CARD_BASE.h * k) / 2, cx, cy };
  };
  return {
    x, y, w, h, sidebarW, innerX, innerW, topBarH, promptY, promptH, labelY, cardsY, footerY, footerH, cardW, cardH, k, slot,
    promptCx: x + innerX + innerW / 2,
    promptCy: y + promptY + promptH / 2,
    runCx: x + innerX + innerW - 12 - 54 * k,
    runCy: y + promptY + promptH / 2,
    queuePt: { x: x + innerX + innerW - 150 * k, y: y + topBarH / 2 },
  };
};

const AgentCard: React.FC<{ i: number; start: number; bar: number; check: number; chipStart: number; G: BoardGeo }> = ({
  i,
  start,
  bar,
  check,
  chipStart,
  G,
}) => {
  const a = AGENTS[i];
  const p = useSpring(start, { damping: 14, mass: 0.75, stiffness: 120 });
  const chip2 = useSpring(chipStart + 16, { damping: 15, stiffness: 150 });
  const s = G.slot(i);
  return (
    <div
      style={{
        position: 'absolute',
        left: s.x,
        top: s.y,
        width: CARD_BASE.w * G.k,
        height: CARD_BASE.h * G.k,
        opacity: Math.min(1, p * 1.8),
        transform: `translateY(${(1 - p) * 46}px) scale(${0.94 + p * 0.06})`,
      }}
    >
      <ScaleBox k={G.k}>
        <div
          style={{
            width: CARD_BASE.w,
            height: CARD_BASE.h,
            borderRadius: 18,
            background: COLORS.panelHi,
            border: `1px solid ${check > 0.2 ? 'rgba(111,242,193,0.45)' : COLORS.line}`,
            boxShadow: '0 18px 36px rgba(0,0,0,0.3)',
            position: 'relative',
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
            <div style={{ padding: '8px 14px', borderRadius: 9, background: '#1B2436', color: COLORS.muted, fontSize: 15, fontWeight: 600, opacity: Math.min(1, chip2 * 1.6), transform: `translateX(${(1 - chip2) * -16}px)` }}>
              {a.chips[1]}
            </div>
          </div>
          <div style={{ position: 'absolute', left: 24, right: 24, top: 186, display: 'flex', justifyContent: 'space-between', color: COLORS.muted, fontSize: 13, letterSpacing: '0.1em', fontWeight: 600 }}>
            <span>{bar >= 1 ? 'DONE' : 'WORKING'}</span>
            <span style={{ color: bar >= 1 ? COLORS.mint : COLORS.muted }}>{Math.round(bar * 100)}%</span>
          </div>
          <div style={{ position: 'absolute', left: 24, top: 208 }}>
            <Bar progress={bar} width={CARD_BASE.w - 48} height={8} color={a.accent} />
          </div>
        </div>
      </ScaleBox>
    </div>
  );
};

const FlyChip: React.FC<{ to: { x: number; y: number }; from: { x: number; y: number }; start: number; label: string; color: string }> = ({ to, from, start, label, color }) => {
  const pos = useArc(from, to, start, 34, { bend: 0.22, settle: 2 });
  const opacity = interpolate(pos.t, [0, 0.15, 0.9, 1], [0, 1, 1, 0], CLAMP);
  return (
    <div style={{ position: 'absolute', left: pos.x, top: pos.y, padding: '8px 14px', borderRadius: 9, background: `${color}2A`, border: `1px solid ${color}66`, color, fontSize: 15, fontWeight: 600, opacity, whiteSpace: 'nowrap' }}>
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
  L: Layout;
}> = ({ enter, typed, runPress, cardStarts, bars, checks, chipStarts, counter, queue, L }) => {
  const frame = useCurrentFrame();
  const G = boardGeo(L);
  const k = G.k;
  const prompt = COPY.promptText;
  const shown = prompt.slice(0, Math.max(0, Math.min(prompt.length, Math.floor(typed))));
  const caret = Math.floor(frame / 22) % 2 === 0;

  return (
    <div
      style={{
        position: 'absolute',
        left: G.x,
        top: G.y,
        width: G.w,
        height: G.h,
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
      {L.sidebar && (
        <div style={{ position: 'absolute', left: 0, top: 0, width: G.sidebarW, height: '100%', background: '#0A0F1A', borderRight: `1px solid ${COLORS.line}` }}>
          <div style={{ position: 'absolute', left: 24, top: 26, display: 'flex', alignItems: 'center', gap: 10 }}>
            <LogoMark size={30} progress={1} />
            <span style={{ color: COLORS.text, fontSize: 19, fontWeight: 700, letterSpacing: '-0.01em' }}>pacecraft</span>
          </div>
          {NAV.map((n, i) => (
            <div key={n} style={{ position: 'absolute', left: 16, right: 16, top: 92 + i * 46, height: 38, borderRadius: 10, display: 'flex', alignItems: 'center', gap: 12, padding: '0 12px', background: i === 0 ? 'rgba(111,242,193,0.10)' : 'transparent', color: i === 0 ? COLORS.mint : COLORS.muted, fontSize: 16, fontWeight: i === 0 ? 600 : 500 }}>
              <div style={{ width: 14, height: 14, borderRadius: 4, border: `2px solid ${i === 0 ? COLORS.mint : COLORS.line}` }} />
              {n}
            </div>
          ))}
        </div>
      )}

      {/* top bar */}
      <div style={{ position: 'absolute', left: G.innerX, top: 0, width: G.innerW, height: G.topBarH * k, borderBottom: `1px solid ${COLORS.line}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 * k }}>
          {!L.sidebar && <LogoMark size={26 * k} progress={1} />}
          <div style={{ color: COLORS.text, fontSize: 21 * k, fontWeight: 700, letterSpacing: '-0.01em', whiteSpace: 'nowrap' }}>Today&rsquo;s board</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 * k }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 * k, padding: `${5 * k}px ${12 * k}px`, borderRadius: 999, border: `1px solid ${COLORS.line}`, color: COLORS.muted, fontSize: 13 * k, fontWeight: 600, whiteSpace: 'nowrap' }}>
            QUEUE <span style={{ color: COLORS.amber, fontVariantNumeric: 'tabular-nums' }}>{queue}</span>
          </div>
          {counter}
        </div>
      </div>

      {/* prompt bar */}
      <div style={{ position: 'absolute', left: G.innerX, top: G.promptY, width: G.innerW, height: G.promptH * k, borderRadius: 14 * k, background: '#131B2A', border: `1px solid ${COLORS.line}`, display: 'flex', alignItems: 'center', padding: `0 ${12 * k}px 0 ${18 * k}px`, boxSizing: 'border-box' }}>
        <svg width={20 * k} height={20 * k} viewBox="0 0 24 24" style={{ marginRight: 12 * k, flexShrink: 0 }}>
          <path d="M12 2 L14 9 L21 12 L14 15 L12 22 L10 15 L3 12 L10 9 Z" fill={COLORS.mint} opacity={0.9} />
        </svg>
        <div style={{ flex: 1, color: shown.length ? COLORS.text : COLORS.muted, fontSize: 19 * k, fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden' }}>
          {shown}
          <span style={{ display: 'inline-block', width: 2, height: 22 * k, background: COLORS.mint, marginLeft: 2, verticalAlign: 'middle', opacity: caret ? 1 : 0 }} />
        </div>
        <div style={{ width: 108 * k, height: 44 * k, borderRadius: 11 * k, background: COLORS.mint, color: '#06120D', fontSize: 17 * k, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 - 0.04 * runPress})`, flexShrink: 0 }}>
          Run
        </div>
      </div>

      <div style={{ position: 'absolute', left: G.innerX, top: G.labelY, color: COLORS.muted, fontSize: 14 * k, letterSpacing: '0.14em', fontWeight: 700, whiteSpace: 'nowrap' }}>
        {COPY.productLine.toUpperCase()}
      </div>

      {AGENTS.map((a, i) => (
        <AgentCard key={a.name} i={i} start={cardStarts[i]} bar={bars[i]} check={checks[i]} chipStart={chipStarts[i]} G={G} />
      ))}

      {chipStarts.map((s, i) => (s > 0 ? <FlyChip key={`fly-${i}`} start={s} from={G.queuePt} label={AGENTS[i].chips[0]} color={AGENTS[i].accent} to={{ x: G.slot(i).cx + 24 * k, y: G.slot(i).cy + 120 * k }} /> : null))}

      <div style={{ position: 'absolute', left: G.innerX, top: G.footerY, width: G.innerW, height: G.footerH * k, borderRadius: 14 * k, background: '#111A28', border: `1px solid ${COLORS.line}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: `0 ${20 * k}px`, boxSizing: 'border-box', gap: 12 }}>
        <div style={{ color: COLORS.muted, fontSize: 15 * k, whiteSpace: 'nowrap', overflow: 'hidden' }}>Last run 2m ago · 0 errors · 1,284 done this week</div>
        <div style={{ display: 'flex', gap: 4, alignItems: 'flex-end', flexShrink: 0 }}>
          {[10, 18, 12, 24, 16, 28, 20, 32, 26, 36].map((h, i) => (
            <div key={i} style={{ width: 6 * k, height: h * k, borderRadius: 3 * k, background: i === 9 ? COLORS.mint : '#2A3550' }} />
          ))}
        </div>
      </div>
    </div>
  );
};

const HeaderCounter: React.FC<{ from: number; to: number; start: number; duration: number; accent: string; k: number }> = ({ from, to, start, duration, accent, k }) => (
  <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 * k }}>
    <span style={{ color: COLORS.muted, fontSize: 12 * k, letterSpacing: '0.16em', fontWeight: 700, whiteSpace: 'nowrap' }}>{COPY.counterLabel}</span>
    <Counter from={from} to={to} start={start} duration={duration} style={{ color: accent, fontSize: 30 * k, fontWeight: 800, letterSpacing: '-0.02em' }} />
  </div>
);

export const SceneProduct: React.FC = () => {
  const frame = useCurrentFrame();
  const L = useLayout();
  const G = boardGeo(L);
  const D = 454;
  const z = L.problem.zoom;
  const zoom = interpolate(frame, [100, 168, 210, 268], [z[0], z[1], z[2], z[3]], { ...CLAMP, easing: easeInOut });
  const drift = interpolate(frame, [268, D], [1, 1.02], { ...CLAMP, easing: easeOut });
  const scale = frame < 268 ? zoom : drift;
  const tx = (G.promptCx - 960) * (1 - scale);
  const ty = (G.promptCy - 540) * (1 - scale);
  const pos = useArc({ x: G.promptCx - 220, y: G.promptCy + 320 }, { x: G.runCx, y: G.runCy }, 128, 36, { bend: 0.12 });
  const press = usePress(166);
  const typed = interpolate(frame, [42, 132], [0, COPY.promptText.length], CLAMP);
  const cardStarts = [228, 240, 252, 264];
  const chipStarts = [300, 312, 324, 336];
  const bars = cardStarts.map((s) => interpolate(frame, [s + 55, s + 160], [0, 1], { ...CLAMP, easing: easeOut }));

  return (
    <AbsoluteFill style={{ background: `radial-gradient(1400px 900px at 50% 40%, ${COLORS.ink2} 0%, ${COLORS.ink} 62%)` }}>
      <Camera scale={scale} x={tx} y={ty}>
        <AbsoluteFill>
          <Dashboard enter={useSpring(-16)} typed={typed} runPress={press} cardStarts={cardStarts} bars={bars} checks={[0, 0, 0, 0]} chipStarts={chipStarts} counter={<HeaderCounter from={200} to={200} start={0} duration={1} accent={COLORS.text} k={G.k} />} queue={200} L={L} />
          {frame > 34 && <Cursor x={pos.x} y={pos.y} press={press} opacity={interpolate(frame, [34, 44, 196, 226], [0, 1, 1, 0], CLAMP)} />}
        </AbsoluteFill>
      </Camera>
    </AbsoluteFill>
  );
};

export const ScenePayoff: React.FC = () => {
  const frame = useCurrentFrame();
  const L = useLayout();
  const G = boardGeo(L);
  const D = 304;
  const P = L.payoff;
  const pull = interpolate(frame, [0, 110], [P.pull[0], P.pull[1]], { ...CLAMP, easing: easeInOut });
  const push = interpolate(frame, [110, D], [P.pull[1], P.pull[1] + 0.02], { ...CLAMP, easing: easeInOut });
  const scale = frame < 110 ? pull : push;
  const ty = interpolate(frame, [0, 110], [0, P.yShift], { ...CLAMP, easing: easeInOut });
  const checks = [6, 18, 30, 42].map((s) => interpolate(frame, [s, s + 22], [0, 1], CLAMP));
  const headline = useSpring(96, { damping: 16, mass: 0.7, stiffness: 120 });

  return (
    <AbsoluteFill style={{ background: `radial-gradient(1400px 900px at 50% 40%, ${COLORS.ink2} 0%, ${COLORS.ink} 62%)` }}>
      <Camera scale={scale} x={0} y={ty}>
        <AbsoluteFill>
          <Dashboard enter={1} typed={COPY.promptText.length} runPress={0} cardStarts={[-100, -100, -100, -100]} bars={[1, 1, 1, 1]} checks={checks} chipStarts={[-100, -100, -100, -100]} counter={<HeaderCounter from={200} to={0} start={44} duration={62} accent={COLORS.mint} k={G.k} />} queue={0} L={L} />
        </AbsoluteFill>
      </Camera>
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: P.headline.bottom, textAlign: 'center', fontFamily: FONT, fontSize: P.headline.font, fontWeight: 800, letterSpacing: '-0.03em', color: COLORS.text, opacity: Math.min(1, headline * 1.8), transform: `translateY(${(1 - headline) * 30}px)` }}>
        <Word text="Zero" start={96} />
        <span style={{ display: 'inline-block', width: 18 }} />
        <Word text="busywork." start={104} style={{ color: COLORS.mint }} />
      </div>
    </AbsoluteFill>
  );
};
