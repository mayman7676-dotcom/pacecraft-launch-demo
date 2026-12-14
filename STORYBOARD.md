# Pacecraft launch video — storyboard

30.0 s · 1920 × 1080 · 60 fps · 1800 frames

Scene lengths: 303 + 454 + 454 + 304 + 285 = **1800 frames = 30.0 s**.

The cuts are cut to the music: "Future Talk Knocks" by Indytronics runs at 95.05 BPM, so a bar is
2.525 s. Every cut lands within 17 ms of a bar line (frames 303, 757, 1211, 1515), and the sound
design puts a riser into each cut and an impact on it.

**Scene 1 · Pile-up (hook)** — 0:00–5.05, frames 0–303
- On screen: dark grid. Nine task cards ("Update CRM", "Export leads", "Weekly report"…) drop in and stack into a loose pile. Counter top-right: "OPEN TASKS 0 → 200". Kinetic headline bottom-left: "200 tasks. Before lunch."
- Motion: cards drop with overshoot, staggered 4 frames apart. Counter counts up over ~1 s. Headline springs in word by word from frame 84.
- Camera: slow push-in 100% → 106%, plus a slow drift.

**Scene 2 · Copy-paste grind (problem)** — 0:05.05–0:12.6, frames 303–757
- On screen: three app windows: CRM leads, Q3 pipeline.xlsx, inbox. A row is copied in the sheet (⌘C badge in the title bar), the cursor arcs over and pastes it into the CRM (⌘V badge), then moves on to the inbox and highlights three threads. Text: "Copy. Paste. Repeat."
- Motion: cursor on arcs with click presses; row highlights; headline words staggered from local frame 228.
- Camera: easy-ease pan left → right, 103% → 105%.

**Scene 3 · Agents kick in (product)** — 0:12.6–0:20.2, frames 757–1211
- On screen: the Pacecraft board, built as SVG/HTML. The cursor types "Hand off today's busywork" into the prompt bar and presses Run. Four agent cards come in: CRM, Data, Inbox, Report. Task chips fly from the queue in the sidebar into each card and the progress bars fill.
- Motion: typing over 90 frames, Run press 1 → 0.96 → 1 over 8 frames, cards staggered 12 frames, chips on arcs, bars ease-out.
- Camera: zoom to the prompt bar (122%) on the click, hold, then ease back to 100% while the cards land.

**Scene 4 · Payoff** — 0:20.2–0:25.25, frames 1211–1515
- On screen: the same board, finished. Checkmarks pop on the four cards, the board counter counts 200 → 0. Headline: "Zero busywork."
- Motion: checks staggered 12 frames, counter counts down over ~1 s, headline springs in at frame 96 and holds 3.5 s.
- Camera: pull back 112% → 88% to reveal the whole board, then a slow push to 90%.

**Scene 5 · Logo + CTA** — 0:25.25–0:30.0, frames 1515–1800
- On screen: the board is gone. The Pacecraft mark builds (three bars), the wordmark letters stagger in, tagline: "AI agents for the work nobody wants to do.", CTA: "Live on Product Hunt · pacecraft.io".
- Motion: mark bars slide in staggered, letters 2.6 frames apart, tagline and CTA with offset.
- Camera: gentle push-in 100% → 104%, glow breathing behind the mark.

## Formats

One set of scenes, three compositions, each composed for its frame (not letterboxed):
- `PacecraftLaunch` 1920 × 1080 (sidebar + 2×2 agent grid)
- `PacecraftVertical` 1080 × 1920 (no sidebar, single-column agent stack, stacked app windows)
- `PacecraftSquare` 1080 × 1080 (no sidebar, 2×2 grid, stacked app windows)

All three are 1800 frames at 60 fps and share the same audio bed and cut points.
