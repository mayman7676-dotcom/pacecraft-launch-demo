import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  CLAMP,
  Camera,
  Chip,
  Counter,
  Cursor,
  Dot,
  ScaleBox,
  Word,
  easeInOut,
  easeOut,
  useArc,
  useDrift,
  usePress,
  useSpring,
} from './components';
import { COLORS, COPY, FONT } from './theme';
import { LAYOUT, Layout, fit, variantOf } from './layout';

export const useLayout = (): Layout => {
  const { width, height } = useVideoConfig();
  return LAYOUT[variantOf(width, height)];
};

const ACCENTS = [COLORS.mint, COLORS.amber, COLORS.blue, COLORS.pink];

const PileCard: React.FC<{ index: number; label: string; L: Layout }> = ({ index, label, L }) => {
  const h = L.hook;
  const c = h.offsets[index];
  const k = h.cardScale;
  const p = useSpring(-18 + index * 4, { damping: 14, mass: 0.75, stiffness: 120 });
  const drift = useDrift(2.5, 300 + index * 20);
  return (
    <div
      style={{
        position: 'absolute',
        left: h.center.x + c.x - (h.cardBase.w * k) / 2 + drift.x,
        top: h.center.y + c.y - (h.cardBase.h * k) / 2 + drift.y,
        width: h.cardBase.w * k,
        height: h.cardBase.h * k,
        opacity: Math.min(1, p * 2),
        transform: `translateY(${(1 - p) * -620}px) rotate(${c.rot * (2 - p)}deg)`,
      }}
    >
      <ScaleBox k={k}>
        <div
          style={{
            width: h.cardBase.w,
            height: h.cardBase.h,
            borderRadius: 16,
            background: COLORS.panel,
            border: `1px solid ${COLORS.line}`,
            boxShadow: '0 24px 48px rgba(0,0,0,0.45)',
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            padding: '0 22px',
            boxSizing: 'border-box',
          }}
        >
          <Dot color={ACCENTS[index % ACCENTS.length]} />
          <div style={{ color: COLORS.text, fontSize: 22, fontWeight: 600, letterSpacing: '-0.01em' }}>{label}</div>
        </div>
      </ScaleBox>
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
  const L = useLayout();
  const D = 303;
  const scale = interpolate(frame, [0, D], [1, 1.06], { ...CLAMP, easing: easeOut });
  const drift = useDrift(3);
  const counterIn = useSpring(16);
  const h = L.hook;
  const centered = h.headline.align === 'center';
  const ctr = h.counter;

  return (
    <AbsoluteFill style={{ background: `radial-gradient(1400px 900px at 50% 46%, ${COLORS.ink2} 0%, ${COLORS.ink} 62%)` }}>
      <Grid />
      <Camera scale={scale} x={drift.x} y={drift.y}>
        <AbsoluteFill>
          {COPY.tasks.map((t, i) => (
            <PileCard key={t} index={i} label={t} L={L} />
          ))}
        </AbsoluteFill>
      </Camera>
      <div
        style={{
          position: 'absolute',
          ...(ctr.align === 'center'
            ? { left: 0, right: 0, top: ctr.top, textAlign: 'center' as const }
            : { right: ctr.right, top: ctr.top, textAlign: 'right' as const }),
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
          style={{ color: COLORS.mint, fontSize: ctr.font, fontWeight: 800, lineHeight: 1.05, letterSpacing: '-0.04em' }}
        />
        <div style={{ color: COLORS.muted, fontSize: 17, fontWeight: 500 }}>+12 today</div>
      </div>
      <div
        style={{
          position: 'absolute',
          ...(centered ? { left: 0, right: 0, bottom: h.headline.bottom, textAlign: 'center' as const } : { left: h.headline.x, bottom: h.headline.bottom }),
          fontFamily: FONT,
          lineHeight: h.headline.line,
        }}
      >
        <div style={{ color: COLORS.text, fontSize: h.headline.font, fontWeight: 800, letterSpacing: '-0.035em' }}>
          <Word text="200" start={84} />
          <span style={{ display: 'inline-block', width: 24 }} />
          <Word text="tasks." start={90} />
        </div>
        <div style={{ color: COLORS.mint, fontSize: h.headline.font, fontWeight: 800, letterSpacing: '-0.035em', marginTop: 6 }}>
          <Word text="Before" start={112} />
          <span style={{ display: 'inline-block', width: 24 }} />
          <Word text="lunch." start={119} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

const BASE_ROWS = 7;
const NAMES = ['Sara Nabil', 'Omar Fathy', 'Laila Hosny', 'Youssef Adel', 'Nourhan Ali', 'Karim Shawky', 'Hana Magdy'];
const COMPANIES = ['Aurora', 'Helix', 'Vireo', 'Northwind', 'Lumen', 'Kite', 'Orbit'];
const SHEET = [
  ['Sara N', 'Demo', 'MA'],
  ['Omar F', 'Trial', 'MA'],
  ['Laila H', 'Won', 'MA'],
  ['Youssef A', 'Demo', 'RS'],
  ['Nourhan A', 'Trial', 'RS'],
  ['Karim S', 'New', 'MA'],
  ['Hana M', 'Trial', 'RS'],
];
const MAIL = [
  ['Nadia · Aurora', 'Re: contract redlines'],
  ['Billing', 'Invoice 2041 due'],
  ['Sam · Helix', 'Can you resend the deck?'],
  ['Ops', 'Standup moved to 10:30'],
  ['Priya · Vireo', 'Re: pricing questions'],
  ['Calendar', '3 invites need a reply'],
  ['Dev · Helix', 'PR #218 needs review'],
];

const Win: React.FC<{ title: string; start: number; children: React.ReactNode; bw: number; bh: number }> = ({ title, start, children, bw, bh }) => {
  const p = useSpring(start, { damping: 15, mass: 0.7, stiffness: 110 });
  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        width: bw,
        height: bh,
        opacity: Math.min(1, p * 1.8),
        transform: `translateY(${(1 - p) * 40}px) scale(${0.97 + p * 0.03})`,
        transformOrigin: 'center',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: 18,
          background: COLORS.panel,
          border: `1px solid ${COLORS.line}`,
          boxShadow: '0 40px 80px rgba(0,0,0,0.5)',
          overflow: 'hidden',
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
            boxSizing: 'border-box',
          }}
        >
          {['#FF6B6B', '#FFC46B', '#6FF2C1'].map((c) => (
            <div key={c} style={{ width: 11, height: 11, borderRadius: 11, background: c, opacity: 0.55 }} />
          ))}
          <div style={{ marginLeft: 12, color: COLORS.muted, fontSize: 16, fontWeight: 500 }}>{title}</div>
        </div>
        {children}
      </div>
    </div>
  );
};

const Row: React.FC<{ y: number; highlight: number; children: React.ReactNode; cols?: string }> = ({ y, highlight, children, cols }) => (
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
      boxSizing: 'border-box',
    }}
  >
    {children}
  </div>
);

export const SceneProblem: React.FC = () => {
  const frame = useCurrentFrame();
  const L = useLayout();
  const p = L.problem;
  const { duration } = { duration: 454 };
  const pan = interpolate(frame, [0, 150], [p.pan.from, p.pan.mid], { ...CLAMP, easing: easeInOut });
  const pan2 = interpolate(frame, [150, duration], [p.pan.mid, p.pan.to], { ...CLAMP, easing: easeInOut });
  const scale = interpolate(frame, [0, duration], [p.pan.scale[0], p.pan.scale[1]], { ...CLAMP, easing: easeOut });

  const fits = p.slots.map((s) => fit(p.base, s));
  const crm = fits[0];
  const sheet = fits[1];
  const mail = fits[2];
  const startPt = sheet.map(250, 380);
  const sheetPt = sheet.map(110, 227);
  const crmPt = crm.map(120, 227);
  const mailPt = mail.map(150, 173);

  const pos = useArc(startPt, sheetPt, 30, 26);
  const pos2 = useArc(sheetPt, crmPt, 70, 40);
  const pos3 = useArc(crmPt, mailPt, 142, 44);
  const x = frame < 60 ? pos.x : frame < 118 ? pos2.x : pos3.x;
  const y = frame < 60 ? pos.y : frame < 118 ? pos2.y : pos3.y;
  const press = Math.max(usePress(62), usePress(117), usePress(192));
  const hlCrm = interpolate(frame, [124, 134], [0, 1], CLAMP);
  const hlSheet = interpolate(frame, [60, 66, 100, 112], [0, 1, 1, 0.15], CLAMP);
  const hlMail = interpolate(frame, [196, 206], [0, 1], CLAMP);

  const WinSlot: React.FC<{ i: number; title: string; start: number; children: React.ReactNode }> = ({ i, title, start, children }) => {
    const f = fits[i];
    return (
      <div style={{ position: 'absolute', left: f.ox, top: f.oy, width: p.base.w, height: p.base.h }}>
        <ScaleBox k={f.k}>
          <Win title={title} start={start} bw={p.base.w} bh={p.base.h}>
            {children}
          </Win>
        </ScaleBox>
      </div>
    );
  };

  return (
    <AbsoluteFill style={{ background: `radial-gradient(1200px 800px at 50% 40%, ${COLORS.ink2} 0%, ${COLORS.ink} 65%)` }}>
      <Grid />
      <Camera scale={scale} x={pan + pan2} y={0}>
        <AbsoluteFill>
          <WinSlot i={0} title="CRM · Leads" start={-14}>
            <div style={{ position: 'absolute', left: 0, right: 0, top: 64, color: COLORS.muted, fontSize: 13, letterSpacing: '0.14em', fontWeight: 600, padding: '0 24px' }}>
              RECENT LEADS
            </div>
            {NAMES.slice(0, BASE_ROWS).map((n, i) => (
              <Row key={n} y={96 + i * 54} highlight={i === 2 ? hlCrm : 0} cols="1.4fr 1fr">
                <span>{n}</span>
                <span style={{ color: COLORS.muted, fontSize: 15 }}>{COMPANIES[i]}</span>
              </Row>
            ))}
          </WinSlot>

          <WinSlot i={1} title="Q3 pipeline.xlsx" start={-8}>
            <div style={{ position: 'absolute', left: 12, right: 12, top: 64, height: 40, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', alignItems: 'center', padding: '0 12px', color: COLORS.muted, fontSize: 13, letterSpacing: '0.1em', fontWeight: 700, borderBottom: `1px solid ${COLORS.line}`, boxSizing: 'border-box' }}>
              <span>A · NAME</span>
              <span>B · STAGE</span>
              <span>C · OWNER</span>
            </div>
            {SHEET.map((r, i) => (
              <Row key={i} y={112 + i * 54} highlight={i === 2 ? hlSheet : 0} cols="1fr 1fr 1fr">
                <span style={{ color: COLORS.text, fontSize: 15 }}>{r[0]}</span>
                <span style={{ color: COLORS.muted, fontSize: 15 }}>{r[1]}</span>
                <span style={{ color: COLORS.muted, fontSize: 15 }}>{r[2]}</span>
              </Row>
            ))}
          </WinSlot>

          <WinSlot i={2} title="Inbox · 14 unread" start={-2}>
            <div style={{ position: 'absolute', left: 0, right: 0, top: 64, color: COLORS.muted, fontSize: 13, letterSpacing: '0.14em', fontWeight: 600, padding: '0 24px' }}>
              TODAY
            </div>
            {MAIL.map(([a, b], i) => (
              <Row key={b} y={96 + i * 54} highlight={i < 3 ? hlMail : 0} cols="1fr">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 16 }}>{a}</span>
                  <span style={{ color: COLORS.muted, fontSize: 14 }}>{b}</span>
                </div>
              </Row>
            ))}
          </WinSlot>

          <Chip x={sheet.ox + (p.base.w - 102) * sheet.k} y={sheet.oy + 10 * sheet.k} label="⌘C" start={64} />
          <Chip x={crm.ox + (p.base.w - 102) * crm.k} y={crm.oy + 10 * crm.k} label="⌘V" start={120} />
          {frame > 26 && <Cursor x={x} y={y} press={press} />}
        </AbsoluteFill>
      </Camera>
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: p.headline.bottom, textAlign: 'center', fontFamily: FONT, fontSize: p.headline.font, fontWeight: 800, letterSpacing: '-0.03em', color: COLORS.text }}>
        <Word text="Copy." start={228} />
        <span style={{ display: 'inline-block', width: 20 }} />
        <Word text="Paste." start={240} />
        <span style={{ display: 'inline-block', width: 20 }} />
        <Word text="Repeat." start={252} style={{ color: COLORS.mint }} />
      </div>
    </AbsoluteFill>
  );
};
