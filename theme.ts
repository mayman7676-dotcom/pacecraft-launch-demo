import { loadFont } from '@remotion/google-fonts/Inter';

const inter = loadFont('normal', { weights: ['400', '500', '600', '700', '800'], subsets: ['latin'] });

/** Loaded before frame 0 renders - a fallback font would be a bug. */
export const FONT = `${inter.fontFamily}, system-ui, sans-serif`;

export const VIDEO = {
  fps: 60,
  durationInFrames: 1800, // exactly 30.0s
} as const;

export const COLORS = {
  ink: '#07090F',
  ink2: '#0B0F18',
  panel: '#111726',
  panelHi: '#161E30',
  line: '#232C42',
  text: '#F2F5FA',
  muted: '#8B96AC',
  mint: '#6FF2C1',
  mintDim: '#2C6B57',
  amber: '#FFC46B',
  blue: '#7AA8FF',
  pink: '#FF8FB1',
} as const;

/**
 * Scene lengths are cut to the music: 95.05 BPM, bar = 2.52499s.
 * Every cut lands within 17ms of a bar line of "Future Talk Knocks".
 * 303 + 454 + 454 + 304 + 285 = 1800 frames = 30.0s
 */
export const SCENES = {
  hook:    { from: 0,    duration: 303 },  // 0.000 - 5.050s  (bar 2)
  problem: { from: 303,  duration: 454 },  // 5.050 - 12.617s (bar 5)
  product: { from: 757,  duration: 454 },  // 12.617 - 20.183s (bar 8)
  payoff:  { from: 1211, duration: 304 },  // 20.183 - 25.250s (bar 10)
  logo:    { from: 1515, duration: 285 },  // 25.250 - 30.000s
} as const;

/** Global frames the sound design hits - kept in sync with tools/audio.py */
export const EVENTS = {
  cardLands: [2, 12, 22, 32, 42, 52, 62, 72, 82],
  counterUp: [40, 102],
  headline: [84, 90, 112, 119],
  clicks: [365, 420, 495],
  caption: [531, 543, 555],
  runClick: 923,
  agentLands: [985, 997, 1009, 1021],
  chips: [1057, 1069, 1081, 1093],
  checks: [1217, 1229, 1241, 1253],
  counterDown: [1255, 1317],
  payoffHead: 1307,
  logoHit: 1515,
  markBuild: 1549,
  tagline: 1611,
  cta: 1655,
} as const;

export const COPY = {
  product: 'Pacecraft',
  domain: 'pacecraft.io',
  problem: ['Copy.', 'Paste.', 'Repeat.'],
  productLine: 'Agents pick up the busywork.',
  payoff: 'Zero busywork.',
  tagline: 'AI agents for the work nobody wants to do.',
  cta: 'Live on Product Hunt',
  counterLabel: 'OPEN TASKS',
  promptText: 'Hand off today\u2019s busywork',
  agents: ['CRM Agent', 'Data Agent', 'Inbox Agent', 'Report Agent'],
  tasks: [
    'Update CRM',
    'Export leads',
    'Weekly report',
    'Sync invoices',
    'Chase approvals',
    'Tag 400 tickets',
    'Reconcile payouts',
    'Copy call notes',
    'Send reminders',
  ],
} as const;
