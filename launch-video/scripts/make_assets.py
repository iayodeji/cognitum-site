"""Render the void's raster assets: a plum/lilac nebula and tiling film grain.

Domain-warped fbm + ridged filaments, two gradient maps blended by a third
noise field, a soft bloom pass and a vignette. Deterministic (seeded).
"""
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

OUT = Path(__file__).resolve().parent.parent / "public" / "img"
OUT.mkdir(parents=True, exist_ok=True)
rng = np.random.default_rng(7)

W, H = 2600, 1500


def grid_noise(w, h, gw, gh):
    g = rng.random((gh, gw)).astype(np.float32)
    im = Image.fromarray(g, mode="F").resize((w, h), Image.BICUBIC)
    return np.asarray(im, dtype=np.float32)


def fbm(w, h, octaves=7, base=3, persistence=0.52):
    acc = np.zeros((h, w), np.float32)
    amp, total = 1.0, 0.0
    for o in range(octaves):
        gw = base * 2**o + 2
        gh = max(3, int(gw * h / w) + 2)
        acc += grid_noise(w, h, gw, gh) * amp
        total += amp
        amp *= persistence
    acc /= total
    acc -= acc.min()
    acc /= acc.max()
    return acc


def sample(img, xs, ys):
    h, w = img.shape
    xs = np.clip(xs, 0, w - 1.001)
    ys = np.clip(ys, 0, h - 1.001)
    x0 = xs.astype(np.int32)
    y0 = ys.astype(np.int32)
    fx = xs - x0
    fy = ys - y0
    a = img[y0, x0]
    b = img[y0, x0 + 1]
    c = img[y0 + 1, x0]
    d = img[y0 + 1, x0 + 1]
    return (a * (1 - fx) + b * fx) * (1 - fy) + (c * (1 - fx) + d * fx) * fy


def gradient_map(v, stops):
    xs = np.array([s[0] for s in stops])
    out = np.zeros(v.shape + (3,), np.float32)
    for ch in range(3):
        out[..., ch] = np.interp(v, xs, np.array([s[1][ch] for s in stops], np.float32))
    return out


yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)

# domain warp
q1 = fbm(W, H, 5, 2)
q2 = fbm(W, H, 5, 2)
wx = xx + (q1 - 0.5) * 520
wy = yy + (q2 - 0.5) * 360
base = sample(fbm(W, H, 7, 3), wx, wy)
fil = sample(fbm(W, H, 7, 4), wx * 0.9 + 40, wy * 0.9 + 25)
ridges = (1 - np.abs(fil * 2 - 1)) ** 4  # thin bright filaments
hue = fbm(W, H, 4, 2)

# a diagonal band of cloud, densest a little right of and below center
cx, cy = W * 0.56, H * 0.6
u = ((xx - cx) * 0.86 + (yy - cy) * 0.5) / (W * 0.6)
v = (-(xx - cx) * 0.5 + (yy - cy) * 0.86) / (H * 0.36)
band = np.clip(1.0 - np.sqrt(u**2 + v**2), 0, 1) ** 1.3

density = np.clip((base - 0.32) * 1.7, 0, 1) ** 1.35 * band
density = np.clip(density + ridges * band * 0.55, 0, 1)

warm = gradient_map(
    density,
    [(0.0, (6, 4, 9)), (0.18, (20, 11, 24)), (0.38, (52, 24, 58)), (0.58, (104, 52, 112)), (0.78, (176, 118, 196)), (1.0, (240, 214, 250))],
)
cool = gradient_map(
    density,
    [(0.0, (5, 4, 10)), (0.18, (15, 12, 30)), (0.38, (38, 30, 74)), (0.58, (80, 70, 150)), (0.78, (160, 146, 232)), (1.0, (228, 222, 255))],
)
mixw = np.clip((hue - 0.3) * 2.2, 0, 1)[..., None]
img = warm * mixw + cool * (1 - mixw)

# dark dust lanes cutting through the bright parts
dust = sample(fbm(W, H, 6, 5), wx * 1.1, wy * 1.1)
lanes = np.clip((dust - 0.6) * 3.2, 0, 1) * band
img *= 1 - lanes[..., None] * 0.75

# bloom
glow = Image.fromarray(np.clip(img, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(60))
img = img + np.asarray(glow, np.float32) * 0.55

# vignette
r = np.sqrt(((xx - W / 2) / (W * 0.66)) ** 2 + ((yy - H / 2) / (H * 0.7)) ** 2)
img *= np.clip(1.22 - r, 0, 1)[..., None] ** 1.1

Image.fromarray(np.clip(img, 0, 255).astype(np.uint8)).save(OUT / "nebula.jpg", quality=93)

# film grain tiles (gray around 128, for overlay blending)
for i in range(6):
    g = rng.normal(128, 40, (512, 512)).astype(np.float32)
    Image.fromarray(np.clip(g, 0, 255).astype(np.uint8)).save(OUT / f"grain{i}.png")
print("assets ok", img.mean(), img.max())
