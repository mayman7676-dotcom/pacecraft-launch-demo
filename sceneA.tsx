import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  Bar,
  CLAMP,
  Camera,
  Cursor,
  Counter,
  Dot,
  Word,
  easeInOut,
  easeOut,
  useArc,
  useDrift,
  usePress,
  useSpring,
} from './components';
import { COLORS, COPY, FONT, SCENES } from './theme';

const PILE = [
  { x: -330, y: -210, rot: -5 },
  { x: 60, y: -252, rot: 3 },
  { x: -40, y: -118, rot: -2 },
  { x: 342, y: -150, rot: 6 },
  { x: -382, y: -38, rot: 4 },
  { x: 182, y: 22, rot: -3 },
  { x: -158, y: 122, rot: 2 },
  { x: 392, y: 112, rot: -6 },
  { x: 22, y: 252, rot: 5 },
];
const ACCENTS = [COLORS.mint, COLORS.amber, COLORS.blue, COLORS.pink];

const PileCard: React.FC<{ index: number; label: string }> = ({ index, label }) => {
  const c = PILE[index];
  const p = useSpring(-18 + index * 4, { damping: 14, mass: 0.75, stiffness: 120 });
  const drift = useDrift(2.5, 300 + index * 20);
  return (
    <div
      style={{
        position: 'absolute',
        left: 960 + c.x - 160 + drift.x,
        top: 520 + c.y - 39 + drift.y,
        width: 320,
        height: 78,
        borderRadius: 16,
        background: COLORS.panel,
        border: `1px solid ${COLORS.line}`,
        boxShadow: '0 24px 48px rgba(0,0,0,0.45)',
        display: 'flex',
        alignItems: 'center',
        gap: 14,
        padding: '0 22px',
        opacity: Math.min(1, p * 2),
        transform: `translateY(${(1 - p) * -620}px) rotate(${c.rot * (2 - p)}deg)`,
      }}
    >
      <Dot color={ACCENTS[index % ACCENTS.length]} />
      <div style={{ color: COLORS.text, fontSize: 22, fontWeight: 600, letterSpacing: '-0.01em' }}>{label}</div>
    </div>
  );
};

const Grid: React.FC = () => (
  <AbsoluteFill
    style={{
      backgroundImage: `linear-gradient(${COLORS.line} 1px, transparent 1px), linear-gradient(90deg, ${COLORS.line} 1px, transparent 1px)`,
      backgroundSize: '120px 120px',
      opacity: 0.16,
      maskImage: 'radial-gradient(900px 620px at 50% 48%, black 10%, transparent 78%)',
      WebkitMaskImage: 'radial-gradient(900px 620px at 50% 48%, black 10%, transparent 78%)',
    }}
  />
);

export const SceneHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { duration } = SCENES.hook;
  const scale = interpolate(frame, [0, duration], [1, 1.06], { ...CLAMP, easing: easeOut });
  const drift = useDrift(3);
  const counterIn = useSpring(16);
  return (
    <AbsoluteFill style={{ background: `radial-gradient(1400px 900px at 50% 46%, ${COLORS.ink2} 0%, ${COLORS.ink} 62%)` }}>
      <Grid />
      <Camera scale={scale} x={drift.x} y={drift.y}>
        <AbsoluteFill>
          {COPY.tasks.map((t, i) => (
            <PileCard key={t} index={i} label={t} />
          ))}
        </AbsoluteFill>
      </Camera>
      <div
        style={{
          position: 'absolute',
          right: 150,
          top: 150,
          textAlign: 'right',
          fontFamily: FONT,
          opacity: Math.min(1, counterIn * 1.6),
          transform: `translateY(${(1 - counterIn) * 20}px)`,
        }}
      >
        <div style={{ color: COLORS.muted, fontSize: 15, fontWeight: 600, letterSpacing: '0.2em' }}>{COPY.counterLabel}</div>
        <Counter
          from={0}
          to={200}
          start={40}
          duration={62}
          style={{ color: COLORS.mint, fontSize: 104, fontWeight: 800, lineHeight: 1.05, letterSpacing: '-0.04em' }}
        />
        <div style={{ color: COLORS.muted, fontSize: 17, fontWeight: 500 }}>+12 today</div>
      </div>
      <div style={{ position: 'absolute', left: 150, bottom: 108, fontFamily: FONT, lineHeight: 1.02 }}>
        <div style={{ color: COLORS.text, fontSize: 96, fontWeight: 800, letterSpacing: '-0.035em' }}>
          <Word text="200" start={84} />
          <span style={{ display: 'inline-block', width: 24 }} />
          <Word text="tasks." start={90} />
        </div>
        <div style={{ color: COLORS.mint, fontSize: 96, fontWeight: 800, letterSpacing: '-0.035em', marginTop: 6 }}>
          <Word text="Before" start={112} />
          <span style={{ display: 'inline-block', width: 24 }} />
          <Word text="lunch." start={119} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Window: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  start: number;
  children: React.ReactNode;
}> = ({ x, y, w, h, title, start, children }) => {
  const p = useSpring(start, { damping: 15, mass: 0.7, stiffness: 110 });
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: w,
        height: h,
        borderRadius: 18,
        background: COLORS.panel,
        border: `1px solid ${COLORS.line}`,
        boxShadow: '0 40px 80px rgba(0,0,0,0.5)',
        overflow: 'hidden',
        opacity: Math.min(1, p * 1.8),
        transform: `translateY(${(1 - p) * 40}px) scale(${0.97 + p * 0.03})`,
      }}
    >
      <div
        style={{
          height: 52,
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          padding: '0 18px',
          borderBottom: `1px solid ${COLORS.line}`,
          background: COLORS.panelHi,
        }}
      >
        {['#FF6B6B', '#FFC46B', '#6FF2C1'].map((c) => (
          <div key={c} style={{ width: 11, height: 11, borderRadius: 11, background: c, opacity: 0.55 }} />
        ))}
        <div style={{ marginLeft: 12, color: COLORS.muted, fontSize: 16, fontWeight: 500 }}>{title}</div>
      </div>
      {children}
    </div>
  );
};

const Row: React.FC<{
  y: number;
  highlight: number;
  children: React.ReactNode;
  cols?: string;
}> = ({ y, highlight, children, cols }) => (
  <div
    style={{
      position: 'absolute',
      left: 12,
      right: 12,
      top: y,
      height: 46,
      borderRadius: 9,
      display: 'grid',
      gridTemplateColumns: cols ?? '1fr',
      alignItems: 'center',
      padding: '0 12px',
      background: `rgba(111,242,193,${0.16 * highlight})`,
      border: `1px solid rgba(111,242,193,${0.5 * highlight})`,
      color: COLORS.text,
      fontSize: 17,
      fontWeight: 500,
    }}
  >
    {children}
  </div>
);

const Chip: React.FC<{ x: number; y: number; label: string; start: number }> = ({ x, y, label, start }) => {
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

export const SceneProblem: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { duration } = SCENES.problem;
  const pan = interpolate(frame, [0, 150], [16, -8], { ...CLAMP, easing: easeInOut });
  const pan2 = interpolate(frame, [150, duration], [-8, -16], { ...CLAMP, easing: easeInOut });
  const scale = interpolate(frame, [0, duration], [1.03, 1.05], { ...CLAMP, easing: easeOut });
  const pos = useArc({ x: 900, y: 640 }, { x: 820, y: 457 }, 30, 26);
  const pos2 = useArc({ x: 820, y: 457 }, { x: 262, y: 457 }, 70, 40);
  const pos3 = useArc({ x: 262, y: 457 }, { x: 1430, y: 403 }, 142, 44);
  const x = frame < 60 ? pos.x : frame < 118 ? pos2.x : pos3.x;
  const y = frame < 60 ? pos.y : frame < 118 ? pos2.y : pos3.y;
  const press = Math.max(usePress(62), usePress(117), usePress(192));
  const hlCrm = interpolate(frame, [124, 134], [0, 1], CLAMP);
  const hlSheet = interpolate(frame, [60, 66, 100, 112], [0, 1, 1, 0.15], CLAMP);
  const hlMail = interpolate(frame, [196, 206], [0, 1], CLAMP);

  return (
    <AbsoluteFill style={{ background: `radial-gradient(1200px 800px at 50% 40%, ${COLORS.ink2} 0%, ${COLORS.ink} 65%)` }}>
      <Grid />
      <Camera scale={scale} x={pan + pan2} y={0}>
        <AbsoluteFill>
          <Window x={140} y={230} w={500} h={500} title="CRM · Leads" start={-14}>
            <div style={{ position: 'absolute', left: 0, right: 0, top: 64, color: COLORS.muted, fontSize: 13, letterSpacing: '0.14em', fontWeight: 600, padding: '0 24px' }}>
              RECENT LEADS
            </div>
            {['Sara Nabil', 'Omar Fathy', 'Laila Hosny', 'Youssef Adel', 'Nourhan Ali', 'Karim Shawky', 'Hana Magdy'].map((n, i) => (
              <Row key={n} y={96 + i * 54} highlight={i === 2 ? hlCrm : 0} cols="1.4fr 1fr">
                <span>{n}</span>
                <span style={{ color: COLORS.muted, fontSize: 15 }}>{['Aurora', 'Helix', 'Vireo', 'Northwind', 'Lumen', 'Kite', 'Orbit'][i]}</span>
              </Row>
            ))}
          </Window>

          <Window x={710} y={230} w={500} h={500} title="Q3 pipeline.xlsx" start={-8}>
            <div style={{ position: 'absolute', left: 12, right: 12, top: 64, height: 40, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', alignItems: 'center', padding: '0 12px', color: COLORS.muted, fontSize: 13, letterSpacing: '0.1em', fontWeight: 700, borderBottom: `1px solid ${COLORS.line}` }}>
              <span>A · NAME</span>
              <span>B · STAGE</span>
              <span>C · OWNER</span>
            </div>
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <Row key={i} y={112 + i * 54} highlight={i === 2 ? hlSheet : 0} cols="1fr 1fr 1fr">
                <span style={{ color: COLORS.text, fontSize: 15 }}>{['Sara N', 'Omar F', 'Laila H', 'Youssef A', 'Nourhan A', 'Karim S', 'Hana M'][i]}</span>
                <span style={{ color: COLORS.muted, fontSize: 15 }}>{['Demo', 'Trial', 'Won', 'Demo', 'Trial', 'New', 'Trial'][i]}</span>
                <span style={{ color: COLORS.muted, fontSize: 15 }}>{['MA', 'MA', 'MA', 'RS', 'RS', 'MA', 'RS'][i]}</span>
              </Row>
            ))}
          </Window>

          <Window x={1280} y={230} w={500} h={500} title="Inbox · 14 unread" start={-2}>
            <div style={{ position: 'absolute', left: 0, right: 0, top: 64, color: COLORS.muted, fontSize: 13, letterSpacing: '0.14em', fontWeight: 600, padding: '0 24px' }}>
              TODAY
            </div>
            {[
              ['Nadia · Aurora', 'Re: contract redlines'],
              ['Billing', 'Invoice 2041 due'],
              ['Sam · Helix', 'Can you resend the deck?'],
              ['Ops', 'Standup moved to 10:30'],
              ['Priya · Vireo', 'Re: pricing questions'],
              ['Calendar', '3 invites need a reply'],
              ['Dev · Helix', 'PR #218 needs review'],
            ].map(([a, b], i) => (
              <Row key={b} y={96 + i * 54} highlight={i < 3 ? hlMail : 0} cols="1fr">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 16 }}>{a}</span>
                  <span style={{ color: COLORS.muted, fontSize: 14 }}>{b}</span>
                </div>
              </Row>
            ))}
          </Window>

          <Chip x={1108} y={240} label="⌘C" start={64} />
          <Chip x={538} y={240} label="⌘V" start={120} />
          {frame > 26 && <Cursor x={x} y={y} press={press} />}
        </AbsoluteFill>
      </Camera>
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 150, textAlign: 'center', fontFamily: FONT, fontSize: 68, fontWeight: 800, letterSpacing: '-0.03em', color: COLORS.text }}>
        <Word text="Copy." start={228} />
        <span style={{ display: 'inline-block', width: 20 }} />
        <Word text="Paste." start={240} />
        <span style={{ display: 'inline-block', width: 20 }} />
        <Word text="Repeat." start={252} style={{ color: COLORS.mint }} />
      </div>
    </AbsoluteFill>
  );
};
