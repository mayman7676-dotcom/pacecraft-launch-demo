// Single source of truth for numbers, colours, fonts and copy.
export const VIDEO = {
  width: 1920,
  height: 1080,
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

// Scene frame ranges - must sum to 1800.
export const SCENES = {
  hook:    { from: 0,    duration: 270 },  // 0.0 - 4.5s
  problem: { from: 270,  duration: 420 },  // 4.5 - 11.5s
  product: { from: 690,  duration: 480 },  // 11.5 - 19.5s
  payoff:  { from: 1170, duration: 330 },  // 19.5 - 25.0s
  logo:    { from: 1500, duration: 300 },  // 25.0 - 30.0s
} as const;

export const COPY = {
  product: 'Pacecraft',
  domain: 'pacecraft.io',
  hook: ['200 tasks.', 'Before lunch.'],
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

import { loadFont } from '@remotion/google-fonts/Inter';

const inter = loadFont('normal', { weights: ['400', '500', '600', '700', '800'], subsets: ['latin'] });

/** Loaded before frame 0 renders - a fallback font would be a bug. */
export const FONT = `${inter.fontFamily}, system-ui, sans-serif`;
