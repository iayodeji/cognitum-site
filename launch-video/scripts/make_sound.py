"""Synthesize the soundtrack for the 30s cut (no samples, no licenses needed).

Every cue is pinned to a composition frame (30 fps). Scene starts mirror SCENES in src/Launch30.tsx;
beat timings mirror the constants in src/scenes-a.tsx, scenes-b.tsx, scenes-c.tsx and scenes-turn.tsx.
Run:  python3 scripts/make_sound.py   ->  public/sfx/mix.wav
"""
import math
import wave
from pathlib import Path

import numpy as np

SR = 48000
FPS = 30
DUR = 30.0
N = int(SR * DUR)
rng = np.random.default_rng(7)
mix = np.zeros((N, 2), dtype=np.float64)

# Scene starts (frames)
A, B, Cb, D, E, Fb, G, H, I = 0, 45, 285, 390, 465, 540, 596, 664, 782


def t_of(frame: float) -> float:
    return frame / FPS


def add(sig: np.ndarray, frame: float, gain: float = 1.0, pan: float = 0.0):
    """Mix a mono signal in at a frame, with constant-power pan (-1..1)."""
    start = int(t_of(frame) * SR)
    if start >= N or start + len(sig) <= 0:
        return
    s = sig
    if start < 0:
        s = s[-start:]
        start = 0
    end = min(N, start + len(s))
    s = s[: end - start] * gain
    l = math.cos((pan + 1) * math.pi / 4)
    r = math.sin((pan + 1) * math.pi / 4)
    mix[start:end, 0] += s * l
    mix[start:end, 1] += s * r


def env(n: int, attack: float, decay: float) -> np.ndarray:
    t = np.arange(n) / SR
    a = np.clip(t / max(attack, 1e-4), 0, 1)
    return a * np.exp(-t / max(decay, 1e-4))


def lowpass(x: np.ndarray, k: int) -> np.ndarray:
    if k <= 1:
        return x
    kernel = np.hanning(k + 2)[1:-1]  # no zero end-taps, so k=2 still works
    kernel /= kernel.sum()
    return np.convolve(x, kernel, mode="same")


def highpass(x: np.ndarray, k: int) -> np.ndarray:
    return x - lowpass(x, k)


def sine(freq, dur, phase=0.0):
    t = np.arange(int(dur * SR)) / SR
    if callable(freq):
        f = freq(t)
        return np.sin(2 * np.pi * np.cumsum(f) / SR + phase)
    return np.sin(2 * np.pi * freq * t + phase)


# ---------- sound designs ----------

def key_click(heavy=False):
    n = int(0.05 * SR)
    noise = highpass(rng.standard_normal(n), 6) * env(n, 0.0005, 0.004)
    body = sine(1800 + rng.random() * 1600, 0.05) * env(n, 0.0003, 0.008) * 0.5
    thock = sine(140 + rng.random() * 60, 0.05) * env(n, 0.001, 0.012) * (0.9 if heavy else 0.45)
    return (noise * 0.6 + body + thock) * (0.6 + rng.random() * 0.4)


def typing(text_len, scene_start, start, per_frame, gain=0.18, heavy=False):
    for i in range(text_len):
        if rng.random() < 0.12 and not heavy:
            continue  # humans skip a beat
        f = scene_start + start + i / per_frame + (rng.random() - 0.5) * 0.3
        add(key_click(heavy), f, gain * (1.3 if heavy else 1.0), pan=(rng.random() - 0.5) * 0.4)


def mouse_click():
    n = int(0.06 * SR)
    a = highpass(rng.standard_normal(n), 4) * env(n, 0.0002, 0.002)
    b = np.zeros(n)
    k = int(0.035 * SR)
    b[k:] = highpass(rng.standard_normal(n - k), 4) * env(n - k, 0.0002, 0.002) * 0.6
    return a + b


def bell(freq, dur=1.4, bright=1.0):
    n = int(dur * SR)
    partials = [(1, 1.0, 1.0), (2.76, 0.32 * bright, 0.45), (5.4, 0.12 * bright, 0.25), (2.0, 0.18, 0.6)]
    out = np.zeros(n)
    for mult, amp, dmul in partials:
        out += sine(freq * mult, dur) * amp * env(n, 0.003, 0.55 * dmul * dur)
    return out


def new_chat_chime(dark=0.0):
    # The motif: a cheerful two-note "ding-dong" that becomes dread.
    shift = 2 ** (-dark / 12)
    out = np.zeros(int(1.6 * SR))
    a = bell(1046.5 * shift, 1.2, 1 - dark * 0.3)
    b = bell(784.0 * shift * (1 - 0.006 * dark), 1.3, 1 - dark * 0.3)
    out[: len(a)] += a
    o = int(0.13 * SR)
    out[o : o + len(b)] += b * 0.9
    return out


def good_chime():
    # The same bell, resolved upward (remembered).
    out = np.zeros(int(2.2 * SR))
    for k, f in enumerate([784.0, 1046.5, 1318.5]):
        s = bell(f, 1.6)
        o = int(k * 0.11 * SR)
        out[o : o + len(s)] += s * (0.85 if k < 2 else 1.0)
    return out


def bonk():
    n = int(0.45 * SR)
    f = lambda t: 240 * np.exp(-t * 2.2)
    return sine(f, 0.45) * env(n, 0.002, 0.12) + sine(f, 0.45) ** 3 * env(n, 0.002, 0.05) * 0.3


def pop():
    n = int(0.09 * SR)
    f = lambda t: 520 + 900 * (t / 0.09)
    return sine(f, 0.09) * env(n, 0.001, 0.025) + highpass(rng.standard_normal(n), 3) * env(n, 0.0002, 0.002) * 0.4


def crackle(dur, density=900, gain=1.0):
    n = int(dur * SR)
    out = np.zeros(n)
    count = int(density * dur)
    for _ in range(count):
        pos = int((rng.random() ** 1.6) * (n - 400))
        L = 120 + int(rng.random() * 200)
        out[pos : pos + L] += highpass(rng.standard_normal(L), 3) * np.exp(-np.arange(L) / 40) * (0.3 + rng.random())
    return out * gain


def noise_swell(dur, k_start=200, k_end=6, curve=2.0):
    """Filtered noise that opens up (lowpass kernel shrinking) and grows louder."""
    n = int(dur * SR)
    out = np.zeros(n)
    segs = 24
    for s in range(segs):
        a, b = s * n // segs, (s + 1) * n // segs
        p = s / (segs - 1)
        k = int(k_start + (k_end - k_start) * p)
        seg = lowpass(rng.standard_normal(b - a + 2 * k), max(k, 2))[k : k + (b - a)]
        out[a:b] = seg * (p**curve)
    # smooth segment seams
    return lowpass(out, 16)


def whoosh(dur=0.45):
    n = int(dur * SR)
    t = np.arange(n) / SR
    e = np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 2
    return noise_swell(dur, 90, 12, 0.5) * e * 2.2


def thump(freq=55, dur=1.2):
    n = int(dur * SR)
    f = lambda t: freq * (1 + 1.5 * np.exp(-t * 18))
    return sine(f, dur) * env(n, 0.002, 0.28)


def drone(dur, base=55.0):
    n = int(dur * SR)
    t = np.arange(n) / SR
    out = (
        np.sin(2 * np.pi * base * t) * 0.6
        + np.sin(2 * np.pi * base * 1.5 * t + 0.3) * 0.25
        + np.sin(2 * np.pi * base * 2.003 * t) * 0.2
    )
    out *= 0.75 + 0.25 * np.sin(2 * np.pi * 0.22 * t)
    out += lowpass(rng.standard_normal(n), 400) * 2.5
    return out


def pad(freqs, dur, bright=40):
    n = int(dur * SR)
    t = np.arange(n) / SR
    out = np.zeros(n)
    for f in freqs:
        for det in (-0.004, 0.0, 0.0045):
            ph = rng.random() * 2 * np.pi
            # soft saw from a few harmonics
            for h in range(1, 7):
                out += np.sin(2 * np.pi * f * (1 + det) * h * t + ph * h) / (h**1.3)
    out = lowpass(out, bright)
    return out / (len(freqs) * 3)


def boop():
    """8-bit hop for the mascot."""
    n = int(0.22 * SR)
    t = np.arange(n) / SR
    f = np.where(t < 0.07, 523.25, np.where(t < 0.14, 659.25, 1046.5))
    sq = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR))
    return lowpass(sq, 6) * env(n, 0.002, 0.09)


def sparkle(dur=0.6, count=14):
    n = int(dur * SR)
    out = np.zeros(n)
    for _ in range(count):
        pos = int(rng.random() * (n - 6000))
        s = sine(2000 + rng.random() * 3500, 0.12) * env(int(0.12 * SR), 0.001, 0.03)
        out[pos : pos + len(s)] += s * (0.3 + rng.random() * 0.5)
    return out


def riser(dur):
    n = int(dur * SR)
    t = np.arange(n) / SR
    p = t / dur
    f = lambda tt: 180 * (12 ** (tt / dur))
    tone = sine(f, dur) * (p**2.2) * 0.5
    return tone + noise_swell(dur, 160, 4, 2.4) * 2.4


def sand(dur=1.0, bright=1.0):
    """Grains pouring: a hiss bed plus fine crackle, quick in, long tail."""
    n = int(dur * SR)
    t = np.arange(n) / SR
    bed = lowpass(highpass(rng.standard_normal(n), 3), max(2, int(5 / bright))) * 0.35
    grains = highpass(crackle(dur, 2600, 1.0), 2) * 0.5
    e = np.clip(t / 0.06, 0, 1) * np.exp(-np.clip(t - 0.2, 0, None) / (dur * 0.3))
    return (bed + grains) * e


def crt_off():
    n = int(0.1 * SR)
    f = lambda t: 2600 * np.exp(-t * 45) + 280
    return sine(f, 0.1) * env(n, 0.0008, 0.03) * 0.5 + highpass(rng.standard_normal(n), 3) * env(n, 0.0003, 0.003) * 0.35


def clack(pitch=1.0):
    """A keycap landing on wood."""
    n = int(0.12 * SR)
    knock = sine(lambda t: 420 * pitch * np.exp(-t * 9), 0.12) * env(n, 0.0005, 0.02)
    tick = highpass(rng.standard_normal(n), 4) * env(n, 0.0002, 0.0025)
    return knock * 0.9 + tick * 0.6


# ---------- cue sheet ----------

# Bed: low drone under all the pain, swelling as the wall is revealed, cut dead at lights-out.
d = drone(t_of(Fb))
fade = np.clip(np.arange(len(d)) / (SR * 1.2), 0, 1)
storm_rise = 1 + 2.2 * np.clip((np.arange(len(d)) / SR - t_of(E + 44)) / t_of(31), 0, 1)
add(d * fade * storm_rise, A, 0.09)

# A · void: one soft air swell as the window arrives
add(whoosh(1.4) * 0.6, A + 4, 0.35)

# B · studying (beats from scenes-a.tsx)
typing(115, B, 4, 2.6)
add(pop(), B + 52, 0.22)
add(mouse_click(), B + 86, 0.35, -0.4)
add(new_chat_chime(0.0), B + 87, 0.14)
add(sand(1.2), B + 88, 0.5, 0.3)
typing(57, B, 102, 2.6)
add(pop(), B + 127, 0.2)
add(mouse_click(), B + 150, 0.35, -0.4)
add(new_chat_chime(1.0), B + 151, 0.14)
add(sand(1.2), B + 152, 0.5, 0.3)
typing(30, B, 164, 1.5)
add(pop(), B + 187, 0.2)
add(bonk(), B + 194, 0.32)
typing(73, B, 214, 2.8, gain=0.24, heavy=True)
add(noise_swell(t_of(Cb - B - 212), 120, 8, 1.5), B + 212, 0.8)
add(thump(48, 1.0), B + 214, 0.25)

# C · building (beats from scenes-b.tsx)
typing(31, Cb, 2, 2.6, gain=0.16)
add(pop(), Cb + 16, 0.18)
add(new_chat_chime(1.6), Cb + 31, 0.1)
add(sand(0.9), Cb + 32, 0.45, 0.4)
add(bonk(), Cb + 51, 0.22)
typing(11, Cb, 50, 1.6, gain=0.14)
add(whoosh(0.5), Cb + 50, 0.45)
add(pop() * 0.7, Cb + 60, 0.12)
KB = Cb + 66
add(lowpass(rng.standard_normal(int(1.3 * SR)), 300) * 3, KB, 0.05)  # room tone
add(whoosh(0.35), KB + 6, 0.8, 0.3)
add(thump(70, 0.8), KB + 7, 0.6)
add(crackle(0.3, 2400, 1.2), KB + 7, 0.5, 0.2)
for _ in range(30):  # keycaps raining down on the desk
    add(clack(0.8 + rng.random() * 0.8), KB + 12 + rng.random() ** 1.3 * 18, 0.12 + rng.random() * 0.1, (rng.random() - 0.5) * 1.4)
for k, f in enumerate((21, 24, 27)):  # n . p . m
    add(clack(1.25 - k * 0.12), KB + f, 0.42, (k - 1) * 0.35)

# D · everyday (beats from scenes-b.tsx)
add(pop(), D + 0, 0.2)
add(pop(), D + 6, 0.16)
typing(35, D, 18, 2.2, gain=0.15)
add(pop(), D + 36, 0.2)
add(whoosh(0.4), D + 39, 0.45, -0.6)
add(whoosh(0.4), D + 40, 0.45, 0.6)
add(sand(1.0), D + 52, 0.4, -0.6)
add(sand(1.0), D + 55, 0.4, 0.6)

# E · teams: a ping per message, then the roar of every chat at once
for k, f in enumerate([4, 8, 11, 14, 18, 21, 24, 27, 31]):
    add(bell(1568 + (k % 3) * 220, 0.35, 0.6), E + f, 0.10, ((k % 2) - 0.5) * 0.8)
add(sand(0.8), E + 8, 0.3, -0.2)
add(noise_swell(t_of(Fb - E - 44), 180, 3, 2.2), E + 44, 0.9)
for k in range(56):  # chaos accelerates as the wall opens up
    p = k / 55
    f = E + 44 + (p**0.6) * 30
    add(bell(1200 + rng.random() * 1400, 0.25, 0.5) if k % 3 == 0 else key_click(heavy=True), f, 0.08 + p * 0.1, (rng.random() - 0.5) * 1.6)
for k in range(4):
    add(new_chat_chime(rng.random() * 2), E + 46 + k * 6, 0.06 + k * 0.02, (rng.random() - 0.5))

# F · lights out: the roar stops dead; screens click off one by one
for k in range(70):
    f = Fb + 1 + rng.random() ** 1.5 * 24
    add(crt_off(), f, 0.05 + rng.random() * 0.05, (rng.random() - 0.5) * 1.8)
add(crt_off(), Fb + 24, 0.14)

# G · arrival
shimmer = pad([1046.5, 1568.0, 2637.0], 2.4, bright=12)
shimmer *= np.clip(np.arange(len(shimmer)) / (SR * 1.0), 0, 1)
add(shimmer, G, 0.18)
add(boop() * 0.6, G + 37, 0.12)  # blink
add(riser(t_of(14)), G + 46, 0.6)
add(thump(42, 1.6), G + 60, 0.9)
add(sparkle(0.8, 22), G + 60, 0.25)
add(noise_swell(0.5, 8, 60, 0.2)[::-1] * 0.5, G + 60, 0.4)

# H · payoff: warm pad; the mascot lands, the memory arrives, the chime resolves
warm = pad([146.83, 185.0, 220.0, 277.18, 369.99], t_of(900 - H) + 0.2, bright=60)
e_in = np.clip(np.arange(len(warm)) / (SR * 0.6), 0, 1)
e_out = np.clip((len(warm) - np.arange(len(warm))) / (SR * 0.6), 0, 1)
add(warm * e_in * e_out, H, 0.5)
add(boop(), H + 11, 0.2)
typing(14, H, 18, 1.0, gain=0.18)
add(pop(), H + 35, 0.2)
add(good_chime(), H + 38, 0.18)
add(boop(), H + 40, 0.16)
add(sand(0.9)[::-1] * 0.8, H + 34, 0.3)  # grains flowing back in
add(sparkle(0.5, 10), H + 50, 0.12)

# I · end: the forgotten pours in, the mascot takes it, the line is written
add(whoosh(1.0) * 0.7, I, 0.3)
add(sand(1.6), I + 9, 0.55, -0.3)
add(sand(1.6), I + 12, 0.55, 0.3)
add(riser(t_of(30)) * 0.6, I + 14, 0.35)
add(thump(50, 1.6), I + 44, 0.8)
add(bell(392.0, 2.2, 0.5), I + 44, 0.12)
add(sand(1.4, bright=2)[::-1], I + 46, 0.35)
add(sparkle(1.2, 30), I + 50, 0.18)
add(good_chime(), I + 84, 0.2)
add(boop(), I + 103, 0.16)

# ---------- master ----------
peak = np.max(np.abs(mix))
mix = np.tanh(mix / peak * 1.9) / np.tanh(1.9) * 0.89
out = (mix * 32767).astype(np.int16)
path = Path(__file__).resolve().parent.parent / "public" / "sfx" / "mix.wav"
with wave.open(str(path), "wb") as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes(out.tobytes())
print("wrote", path, f"{DUR}s")
