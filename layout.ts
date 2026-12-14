/**
 * One set of numbers per aspect ratio. Every scene reads its geometry from here,
 * so 16:9, 9:16 and 1:1 are composed for the frame instead of letterboxed.
 */
export type Variant = 'wide' | 'tall' | 'square';

export const variantOf = (w: number, h: number): Variant =>
  Math.abs(w - h) < 40 ? 'square' : w > h ? 'wide' : 'tall';

export type Rect = { x: number; y: number; w: number; h: number };
export type Pt = { x: number; y: number };

/** Where a fixed-size block lands when it is fitted into a slot. */
export const fit = (base: { w: number; h: number }, slot: Rect) => {
  const k = Math.min(slot.w / base.w, slot.h / base.h);
  return {
    k,
    ox: slot.x + (slot.w - base.w * k) / 2,
    oy: slot.y + (slot.h - base.h * k) / 2,
    map: (lx: number, ly: number): Pt => ({
      x: slot.x + (slot.w - base.w * k) / 2 + lx * k,
      y: slot.y + (slot.h - base.h * k) / 2 + ly * k,
    }),
  };
};

const PILE_WIDE = [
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

const PILE_TALL = [
  { x: -30, y: -420, rot: -4 },
  { x: 40, y: -320, rot: 3 },
  { x: -55, y: -225, rot: -2 },
  { x: 30, y: -130, rot: 5 },
  { x: -60, y: -35, rot: -3 },
  { x: 45, y: 60, rot: 2 },
  { x: -40, y: 155, rot: 4 },
  { x: 55, y: 250, rot: -5 },
  { x: -20, y: 345, rot: 3 },
];

const PILE_SQUARE = PILE_WIDE.map((p) => ({ x: p.x * 0.62, y: p.y * 0.6, rot: p.rot }));

export const LAYOUT = {
  wide: {
    variant: 'wide' as Variant,
    hook: {
      center: { x: 960, y: 512 } as Pt,
      cardBase: { w: 320, h: 78 },
      cardScale: 1,
      offsets: PILE_WIDE,
      headline: { align: 'left' as const, x: 150, bottom: 108, font: 96, line: 1.02 },
      counter: { x: 150, top: 150, font: 104, align: 'right' as const, right: 150 },
    },
    problem: {
      slots: [
        { x: 140, y: 230, w: 500, h: 500 },
        { x: 710, y: 230, w: 500, h: 500 },
        { x: 1280, y: 230, w: 500, h: 500 },
      ],
      base: { w: 500, h: 500 },
      headline: { bottom: 150, font: 68 },
      zoom: [1, 1.22, 1.22, 1] as [number, number, number, number],
      pan: { from: 16, mid: -8, to: -16, scale: [1.03, 1.05] as [number, number] },
    },
    board: { x: 240, y: 100, w: 1440, h: 880 } as Rect,
    boardCols: 2,
    sidebar: true,
    payoff: { pull: [1.12, 0.88] as [number, number], yShift: -26, headline: { bottom: 74, font: 74 } },
    logo: { centerY: 540, scale: 1 },
  },
  tall: {
    variant: 'tall' as Variant,
    hook: {
      center: { x: 540, y: 900 } as Pt,
      cardBase: { w: 320, h: 78 },
      cardScale: 1.12,
      offsets: PILE_TALL,
      headline: { align: 'center' as const, x: 0, bottom: 210, font: 84, line: 1.06 },
      counter: { x: 0, top: 210, font: 104, align: 'center' as const, right: 0 },
    },
    problem: {
      slots: [
        { x: 40, y: 250, w: 1000, h: 420 },
        { x: 40, y: 710, w: 1000, h: 420 },
        { x: 40, y: 1170, w: 1000, h: 420 },
      ],
      base: { w: 800, h: 500 },
      headline: { bottom: 120, font: 62 },
      zoom: [1, 1.07, 1.07, 1] as [number, number, number, number],
      pan: { from: 0, mid: 0, to: 0, scale: [1, 1.02] as [number, number] },
    },
    board: { x: 30, y: 110, w: 1020, h: 1700 } as Rect,
    boardCols: 1,
    sidebar: false,
    payoff: { pull: [1.06, 0.9] as [number, number], yShift: -40, headline: { bottom: 150, font: 78 } },
    logo: { centerY: 900, scale: 1.05 },
  },
  square: {
    variant: 'square' as Variant,
    hook: {
      center: { x: 540, y: 500 } as Pt,
      cardBase: { w: 320, h: 78 },
      cardScale: 0.86,
      offsets: PILE_SQUARE,
      headline: { align: 'center' as const, x: 0, bottom: 96, font: 72, line: 1.05 },
      counter: { x: 0, top: 100, font: 82, align: 'center' as const, right: 0 },
    },
    problem: {
      slots: [
        { x: 40, y: 40, w: 1000, h: 300 },
        { x: 40, y: 360, w: 1000, h: 300 },
        { x: 40, y: 680, w: 1000, h: 300 },
      ],
      base: { w: 800, h: 500 },
      headline: { bottom: 26, font: 54 },
      zoom: [1, 1.07, 1.07, 1] as [number, number, number, number],
      pan: { from: 0, mid: 0, to: 0, scale: [1, 1.02] as [number, number] },
    },
    board: { x: 30, y: 70, w: 1020, h: 940 } as Rect,
    boardCols: 2,
    sidebar: false,
    payoff: { pull: [1.08, 0.9] as [number, number], yShift: -20, headline: { bottom: 84, font: 64 } },
    logo: { centerY: 520, scale: 0.92 },
  },
} as const;

export type Layout = (typeof LAYOUT)[keyof typeof LAYOUT];
