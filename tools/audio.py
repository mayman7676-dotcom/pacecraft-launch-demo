"""
Builds the 30.0s audio bed: licensed music + synthesised sound design.
Music: "Future Talk Knocks" by Indytronics, CC BY 3.0 (see CREDITS.md).
SFX are synthesised here from noise and sine sweeps - original, no licence needed.
Event frames are copied from EVENTS in theme.ts.
"""
import numpy as np, subprocess, sys, wave

SR = 48000
DUR = 30.0
N = int(SR * DUR)
FPS = 60

# usage: python3 tools/audio.py out.wav music.mp3 [offset_seconds]
OUT = sys.argv[1] if len(sys.argv) > 1 else 'bed.wav'
MUSIC = sys.argv[2] if len(sys.argv) > 2 else 'music.mp3'
MUSIC_OFFSET = float(sys.argv[3]) if len(sys.argv) > 3 else 0.247   # first kick = bar 1 of the video

def frame(f):             # frame number -> sample index
    return int(round(f / FPS * SR))

def db(x):
    return 10 ** (x / 20.0)

# ---------- tiny DSP helpers ----------
def biquad_bp(x, f0, q=1.2, sr=SR):
    """Band-pass by RBJ cookbook, coefficients fixed for the block."""
    w0 = 2 * np.pi * f0 / sr
    alpha = np.sin(w0) / (2 * q)
    b0, b2 = alpha, -alpha
    a0, a1, a2 = 1 + alpha, -2 * np.cos(w0), 1 - alpha
    b0, b2, a1, a2 = b0 / a0, b2 / a0, a1 / a0, a2 / a0
    y = np.zeros_like(x)
    x1 = x2 = y1 = y2 = 0.0
    for i, xv in enumerate(x):
        yv = b0 * xv + b2 * x2 - a1 * y1 - a2 * y2
        x2, x1 = x1, xv
        y2, y1 = y1, yv
        y[i] = yv
    return y

def sweep_noise(dur, f0, f1, q=1.4, blocks=12):
    """Noise through a band-pass whose centre sweeps f0 -> f1."""
    n = int(dur * SR)
    rng = np.random.default_rng(7)
    noise = rng.standard_normal(n)
    out = np.zeros(n)
    step = max(1, n // blocks)
    for i in range(0, n, step):
        seg = noise[i:i + step]
        f = f0 * (f1 / f0) ** (i / max(1, n - 1))
        out[i:i + step] = biquad_bp(seg, f, q)
    return out

def env_adsr(n, a=0.01, d=0.1, s=0.6, r=0.3):
    a_n, d_n, r_n = int(a * SR), int(d * SR), int(r * SR)
    s_n = max(0, n - a_n - d_n - r_n)
    e = np.concatenate([
        np.linspace(0, 1, max(1, a_n)),
        np.linspace(1, s, max(1, d_n)),
        np.full(max(1, s_n), s),
        np.linspace(s, 0, max(1, r_n)),
    ])
    return e[:n] if len(e) >= n else np.pad(e, (0, n - len(e)))

def add(buf, sig, at, gain=1.0):
    i = max(0, at)
    j = min(N, i + len(sig))
    if j <= i:
        return
    buf[i:j] += sig[: j - i] * gain

# ---------- sound design ----------
def click():
    n = int(0.05 * SR)
    t = np.arange(n) / SR
    body = np.sin(2 * np.pi * 1800 * t) * np.exp(-t * 140)
    snap = np.random.default_rng(1).standard_normal(n) * np.exp(-t * 400)
    return (0.6 * body + 0.4 * snap)

def tick(freq=2600):
    n = int(0.035 * SR)
    t = np.arange(n) / SR
    return np.sin(2 * np.pi * freq * t) * np.exp(-t * 220)

def thud(freq=70):
    n = int(0.32 * SR)
    t = np.arange(n) / SR
    f = freq * np.exp(-t * 6) + 38
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9)
    click_n = np.random.default_rng(3).standard_normal(n) * np.exp(-t * 90) * 0.25
    return body + click_n

def whoosh(dur=0.42, f0=260, f1=2600):
    n = int(dur * SR)
    s = sweep_noise(dur, f0, f1)
    e = np.concatenate([np.linspace(0, 1, int(n * 0.55)), np.linspace(1, 0, n - int(n * 0.55))])
    return s * e

def riser(dur=0.9):
    n = int(dur * SR)
    s = sweep_noise(dur, 180, 3200, q=1.0)
    e = np.linspace(0.02, 1, n) ** 2.2
    return s * e

def hit(freq=52):
    n = int(1.1 * SR)
    t = np.arange(n) / SR
    f = freq * np.exp(-t * 3.2) + 30
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 3.4)
    boom = np.sin(2 * np.pi * 40 * t) * np.exp(-t * 6) * 0.5
    air = np.random.default_rng(9).standard_normal(n) * np.exp(-t * 26) * 0.35
    return body + boom + air

def shimmer(dur=1.0):
    n = int(dur * SR)
    t = np.arange(n) / SR
    out = np.zeros(n)
    for f, a in [(2093, 0.5), (2637, 0.35), (3136, 0.28), (4186, 0.2)]:
        out += np.sin(2 * np.pi * f * t) * np.exp(-t * 4.5) * a
    return out

def pop(freq=520):
    n = int(0.14 * SR)
    t = np.arange(n) / SR
    return np.sin(2 * np.pi * freq * t) * np.exp(-t * 42)

# ---------- music ----------
def load_music():
    raw = subprocess.run(
        ['ffmpeg', '-v', 'error', '-ss', str(MUSIC_OFFSET), '-t', str(DUR), '-i', MUSIC,
         '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout
    m = np.frombuffer(raw, dtype=np.float32).reshape(-1, 2).astype(np.float64)
    if len(m) < N:
        m = np.pad(m, ((0, N - len(m)), (0, 0)))
    m = m[:N]
    # short fade in, longer fade out under the logo hold
    fi = int(0.25 * SR); fo = int(1.1 * SR)
    m[:fi] *= np.linspace(0, 1, fi)[:, None]
    m[-fo:] *= np.linspace(1, 0, fo)[:, None]
    return m

music = load_music()
# level the bed to about -20 dBFS RMS so it sits under the sound design
music = music / (np.sqrt((music ** 2).mean()) + 1e-9) * 0.10

sfx = np.zeros((N, 2))

E = {
    'cardLands': [2, 12, 22, 32, 42, 52, 62, 72, 82],
    'counterUp': [40, 102],
    'headline': [84, 90, 112, 119],
    'clicks': [365, 420, 495],
    'caption': [531, 543, 555],
    'runClick': 923,
    'agentLands': [985, 997, 1009, 1021],
    'chips': [1057, 1069, 1081, 1093],
    'checks': [1217, 1229, 1241, 1253],
    'counterDown': [1255, 1317],
    'payoffHead': 1307,
    'logoHit': 1515,
    'markBuild': 1549,
    'tagline': 1611,
    'cta': 1655,
}
CUTS = [303, 757, 1211, 1515]

def st(sig):
    return np.stack([sig, sig], axis=1)

# risers into every cut + an impact on the cut
for c in CUTS:
    add(sfx, st(riser(0.9)), frame(c) - int(0.9 * SR), db(-14))
for c in CUTS[1:]:
    add(sfx, st(hit()), frame(c), db(-6))
add(sfx, st(hit(46)), frame(CUTS[0]), db(-9))

for f in E['cardLands']:
    add(sfx, st(tick(1500 + (f % 7) * 90)), frame(f), db(-19))
for f in E['headline']:
    add(sfx, st(pop(430 + (f % 5) * 40)), frame(f), db(-17))

# counter up: 12 ticks rising in pitch
for i, f in enumerate(np.linspace(40, 100, 12)):
    add(sfx, st(tick(1200 + i * 110)), frame(int(f)), db(-22))

for f in E['clicks']:
    add(sfx, st(click()), frame(f), db(-12))

for f in E['caption']:
    add(sfx, st(pop(380 + (f % 3) * 60)), frame(f), db(-18))

add(sfx, st(click()), frame(E['runClick']), db(-9))
add(sfx, st(whoosh(0.5, 300, 3000)), frame(E['runClick']) - int(0.34 * SR), db(-16))

for f in E['agentLands']:
    add(sfx, st(thud(78)), frame(f), db(-13))
for f in E['chips']:
    add(sfx, st(whoosh(0.34, 500, 3200)), frame(f) - int(0.22 * SR), db(-20))

for f in E['checks']:
    add(sfx, st(tick(2400)), frame(f), db(-16))
for i, f in enumerate(np.linspace(1255, 1313, 10)):
    add(sfx, st(tick(2200 - i * 90)), frame(int(f)), db(-23))
add(sfx, st(pop(520)), frame(E['payoffHead']), db(-16))

add(sfx, st(hit(44)), frame(E['logoHit']), db(-3))
add(sfx, st(shimmer()), frame(E['markBuild']), db(-16))
add(sfx, st(pop(600)), frame(E['tagline']), db(-18))
add(sfx, st(click()), frame(E['cta']), db(-14))
add(sfx, st(pop(700)), frame(E['cta']) + int(0.06 * SR), db(-20))

# peak-normalise the sound design, then sum with the bed and catch the peaks
sfx = sfx / (np.max(np.abs(sfx)) + 1e-9) * 0.72
mix = music + sfx
peak = np.max(np.abs(mix))
if peak > 0.95:
    mix = mix / peak * 0.95

out = (mix * 32767).astype(np.int16)
with wave.open(OUT, 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes(out.tobytes())
print('wrote bed', out.shape, 'peak', float(np.max(np.abs(mix))))
