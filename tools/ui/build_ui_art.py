"""Makes the wall, paper, walnut and empty-hook pictures in assets/ui/ from the approved frame, so the interface and the badges share one room.
Nothing here contains park artwork.  Usage: python3 tools/ui/build_ui_art.py"""
import os, math
import numpy as np, cv2
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../..'); S = f'{R}/prototypes/animations/shared'; O = f'{R}/assets/ui'; os.makedirs(O, exist_ok=True)
rng = np.random.default_rng(64); read = lambda n: cv2.imread(f'{S}/{n}.webp', -1)
def save(n, im, q=82): cv2.imwrite(f'{O}/{n}.webp', np.clip(im, 0, 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, q]); print(n, im.shape[1::-1], os.path.getsize(f'{O}/{n}.webp') // 1024, 'KB')
def noise(h, w, s):  # soft noise that repeats
    n = rng.standard_normal((h, w)); f = np.fft.fft2(n); y = np.fft.fftfreq(h)[:, None]; x = np.fft.fftfreq(w)[None]; g = np.real(np.fft.ifft2(f * np.exp(-2 * (math.pi * s) ** 2 * (x * x + y * y)))); return g / g.std()
def seamless(im, m):  # cross-fade the far edges into the near ones
    im = im.astype(np.float32); h, w = im.shape[:2]; a = np.linspace(0, 1, m)[None, :, None]; im[:, :m] = im[:, :m] * a + im[:, w - m:] * (1 - a); im = im[:, :w - m]
    a = np.linspace(0, 1, m)[:, None, None]; im[:m] = im[:m] * a + im[h - m:] * (1 - a); return im[:h - m]

# Paper: real nameplate paper, quilted into a repeating sheet
src = read('plate')[34:143, 110:750, :3].astype(np.float32); src += np.array([170, 209, 238], np.float32) - cv2.GaussianBlur(src, (0, 0), 30)
B, V, N = 72, 24, 9; step = B - V; sheet = np.zeros((N * step + V + 40, N * step + V + 40, 3), np.float32); wt = np.zeros(sheet.shape[:2] + (1,), np.float32)
ramp = np.minimum(1, np.minimum(np.arange(B) + 1, B - np.arange(B)) / V); mask = (ramp[:, None] * ramp[None])[..., None] ** 2
for i in range(N + 1):
    for j in range(N + 1):
        y, x = i * step, j * step
        if y + B > sheet.shape[0] or x + B > sheet.shape[1]: continue
        a, b = rng.integers(0, src.shape[0] - B), rng.integers(0, src.shape[1] - B); p = src[a:a + B, b:b + B]
        if rng.random() < .5: p = p[:, ::-1]
        sheet[y:y + B, x:x + B] += p * mask; wt[y:y + B, x:x + B] += mask
paper = seamless((sheet / np.maximum(wt, 1e-3))[12:N * step, 12:N * step], 40); d = paper - cv2.GaussianBlur(paper, (0, 0), 6); paper = paper - d * .3; paper += noise(*paper.shape[:2], 40)[..., None] * 1.6
save('paper', paper, 72)

# Walnut: the frame's own side rail, laid on its side as a long moulding
rail = read('w_left')[150:830]; ok = np.where(rail[..., 3].min(0) > 200)[0]; strip = cv2.rotate(rail[:, ok[0]:ok[-1] + 1, :3], cv2.ROTATE_90_CLOCKWISE); save('moulding', np.hstack([strip, strip[:, ::-1]]), 84)

# Wallpaper: a sprig and seed-head block print, slightly worn and never quite lined up. Two blocks, half drop.
K = 3; TW, TH = 360, 520; can = np.zeros((TH * K, TW * K), np.float32); can2 = np.zeros_like(can)
def poly(c, pts, v=1.):
    for ox in (-TW, 0, TW):
        for oy in (-TH, 0, TH): cv2.fillPoly(c, [np.round((np.array(pts) + [ox, oy]) * K * 16).astype(np.int32)], v, cv2.LINE_AA, 4)
def leaf(c, x, y, a, l, w, v=1.):
    t = np.linspace(0, 1, 14); e = np.sin(t * math.pi) ** .75 * w * (1 - .25 * t); u = np.array([math.cos(a), math.sin(a)]); n = np.array([-u[1], u[0]]); mid = np.array([x, y]) + np.outer(t * l, u) + np.outer(np.sin(t * 2.2) * l * .07, n)
    poly(c, np.vstack([mid + n * e[:, None], (mid - n * e[:, None])[::-1]]), v)
def stem(c, pts, w):
    p = np.array(pts, float); g = np.gradient(p, axis=0); g /= np.linalg.norm(g, axis=1)[:, None]; n = np.stack([-g[:, 1], g[:, 0]], 1) * np.linspace(w, w * .5, len(p))[:, None]; poly(c, np.vstack([p + n, (p - n)[::-1]]))
def motif(cx, cy):
    for s in (-1, 1): # two fronds growing up and leaning apart
        t = np.linspace(0, 1, 40); p = np.stack([cx + s * (4 + 74 * np.sin(t * 1.75) ** 1.5), cy + 92 - 186 * t], 1); stem(can, p, 2.1)
        for i in range(5, 39, 3):
            a = math.atan2(*(p[min(i + 1, 39)] - p[i - 1])[::-1]); l = 31 * math.sin(.55 + 2.2 * i / 39) ** .7
            for q in (-1, 1): leaf(can, *p[i], a + q * .72, l, 4.6)
        leaf(can, *p[39], a, 20, 4)
        t = np.linspace(0, 1, 26); p = np.stack([cx + s * (5 + 30 * t + 34 * np.sin(t * 3)), cy + 96 + 62 * t - 26 * np.sin(t * 3)], 1); stem(can2, p, 1.6) # a runner below
        for i in range(5, 26, 4): a = math.atan2(*(p[min(i + 1, 25)] - p[i - 1])[::-1]); leaf(can2, *p[i], a - .8 * s, 15, 3.4); leaf(can2, *p[i], a + .8 * s, 12, 3)
    for r in range(8): # a cone on a short stalk between them
        n = [1, 2, 3, 4, 4, 3, 2, 1][r]
        for k in range(n): leaf(can, cx + (k - (n - 1) / 2) * 9, cy + 6 + r * 8, math.pi / 2 + (k - (n - 1) / 2) * .16, 13, 4.6)
    stem(can, [[cx, cy + 72], [cx + .5, cy + 84], [cx, cy + 98]], 2.6)
    for i in range(11): # a seed head on a tall stalk
        a = -math.pi / 2 + (i - 5) * .27; c, d = math.cos(a), math.sin(a); stem(can2, [[cx + c * 5, cy - 62 + d * 5], [cx + c * 23, cy - 62 + d * 23]], .9); leaf(can2, cx + c * 23, cy - 62 + d * 23, a, 9, 2.7)
    stem(can2, [[cx, cy + 2], [cx + 1.5, cy - 30], [cx, cy - 62]], 1.7)
motif(TW * .25, TH * .25); motif(TW * .75, TH * .75)
ink = cv2.resize(can, (TW * 2, TH * 2), interpolation=cv2.INTER_AREA); ink2 = np.roll(cv2.resize(can2, (TW * 2, TH * 2), interpolation=cv2.INTER_AREA), (2, -2), (0, 1)); h, w = ink.shape
worn = lambda m, s: np.clip((cv2.GaussianBlur(m, (0, 0), 1.1) + noise(h, w, 1.6) * .16 - .32) * 4, 0, 1) * np.clip(.86 + noise(h, w, 26) * .09 - np.clip(noise(h, w, 1.2) - 1.7, 0, 1) * s, 0, 1)
ground = np.zeros((h, w, 3), np.float32) + np.array([53, 66, 44], np.float32); ground *= (1 + noise(h, w, 60) * .028 + noise(h, w, .7) * .035)[..., None]
for m, col in ((worn(ink2, .6), [67, 84, 61]), (worn(ink, .7), [71, 90, 66])): ground = ground * (1 - m[..., None] * .8) + np.array(col, np.float32) * m[..., None] * .8
save('wallpaper', ground, 88)

# The badge outline, and the impression waiting where a badge will hang
f = cv2.copyMakeBorder(read('final'), 12, 12, 12, 12, cv2.BORDER_CONSTANT, value=(0, 0, 0, 0)); a = cv2.morphologyEx((f[..., 3] > 128).astype(np.uint8) * 255, cv2.MORPH_CLOSE, np.ones((9, 9))); a = cv2.erode(a, np.ones((7, 7))); a = (cv2.GaussianBlur(a, (0, 0), 7) > 127).astype(np.uint8) * 255; a = a[12:-12, 12:-12]; fh, fw = a.shape
m = cv2.resize(cv2.GaussianBlur(a, (0, 0), 1), (502, 690), interpolation=cv2.INTER_AREA); save('frame-mask', np.dstack([np.full((690, 502, 3), 255, np.uint8), m]), 80)
trim = read('trim')[..., 3]; plate = read('plate'); rub = cv2.resize(noise(690, 502, 2.2).astype(np.float32), (fw, fh)); drift = cv2.resize(noise(690, 502, 44).astype(np.float32), (fw, fh))
inside = cv2.GaussianBlur(a, (0, 0), 3).astype(np.float32) / 255; dist = cv2.distanceTransform(a, cv2.DIST_L2, 5); win = np.zeros((fh, fw), np.uint8); win[100:1064, 55:948] = trim; line = cv2.GaussianBlur(win, (0, 0), 2.2).astype(np.float32) / 255
col = np.zeros((fh, fw, 3), np.float32) + np.array([150, 184, 176], np.float32); al = inside * (.17 + .025 * drift + .02 * rub) # unfaded paper, where a picture kept the light off
rim = np.exp(-((dist - 5) / 7) ** 2) * (a > 0) * np.clip(.75 + .25 * rub, 0, 1); col = col * (1 - rim[..., None]) + np.array([24, 34, 20]) * rim[..., None]; al = np.maximum(al, rim * .5) # a line of dust round the edge
al = al + line * .1 * np.clip(.92 + .12 * rub, 0, 1); out = np.dstack([col, np.clip(al, 0, 1) * 255])
save('empty-hook', cv2.resize(out, (502, 690), interpolation=cv2.INTER_AREA), 78)

# The blank nameplate. Its marks where the studs sat are papered over, so it can stretch into any plaque.
p = plate.astype(np.float32)
for x0, x1, d in ((22, 62, 70), (797, 837, -70)): p[52:120, x0:x1, :3] = p[52:120, x0 + d:x1 + d, :3]
save('nameplate', p, 86)
