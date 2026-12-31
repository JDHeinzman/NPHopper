"""Cut finished stills into the pieces each ceremony needs. Never changes the still itself.
Plans live in tools/animations/scenes/*.py. Coordinates are pixels on the 1122 x 1402 badge; times are cue times.
Usage: python3 cut.py [slug ...]   writes before.webp, the pieces and scene.json into prototypes/animations/<slug>/"""
import sys, os, json, glob, importlib.util
from concurrent.futures import ProcessPoolExecutor
import numpy as np, cv2
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..')); OUT = f'{ROOT}/prototypes/animations'; W, H = 1122, 1402
pts = lambda p: np.array(p, np.int32).reshape(-1, 1, 2)
bgr = lambda h: np.array([int(h[i:i + 2], 16) for i in (5, 3, 1)], np.float32)
def shape(p):
    """A region: polygon points, ('box',x0,y0,x1,y1), ('oval',cx,cy,rx,ry), or a list of those under 'any'."""
    m = np.zeros((H, W), np.uint8)
    if p[0] == 'any':
        for q in p[1:]: m |= shape(q)
    elif p[0] == 'not':
        m = shape(p[1])
        for q in p[2:]: m &= ~shape(q)
    elif p[0] == 'box': m[p[2]:p[4], p[1]:p[3]] = 255
    elif p[0] == 'line': [cv2.polylines(m, [pts(q)], False, 255, p[1]) for q in p[2:]]
    elif p[0] == 'oval': cv2.ellipse(m, (p[1], p[2]), (p[3], p[4]), 0, 0, 360, 255, -1)
    else: cv2.fillPoly(m, [pts(p)], 255)
    return m
def pick(im, sel):
    """Pixels by colour. sel = (hue0,hue1,sat0,sat1,val0,val1) in OpenCV units; hue may wrap."""
    h, s, v = cv2.split(cv2.cvtColor(im, cv2.COLOR_BGR2HSV)); a, b, c, d, e, f = sel
    return (((h >= a) & (h <= b) if a <= b else (h >= a) | (h <= b)) & (s >= c) & (s <= d) & (v >= e) & (v <= f)).astype(np.uint8) * 255
def grain(shape_, seed=3):
    r = np.random.default_rng(seed); n = cv2.GaussianBlur(r.normal(0, 1, (H, W)).astype(np.float32), (0, 0), 1.1); return (n / n.std())[..., None] * 5
def fill(im, m, how='patch'):
    """Repaint what was hidden. patch = copy matching print texture from nearby; soft = smooth; #hex = flat ink with grain; (dx,dy) = clone from there."""
    m = cv2.dilate(m, np.ones((9, 9))) & WIN; a = cv2.GaussianBlur((m > 0).astype(np.float32), (0, 0), 1.2)[..., None]
    if how[0] == 'flat':  # the plain printed colour around a point: smoothest nearby patch, mirrored so no seam shows
        _, cx, cy = how; q = 56; g = cv2.cvtColor(im, cv2.COLOR_BGR2Lab).astype(np.float32); c = np.median(g[cy - 6:cy + 7, cx - 6:cx + 7].reshape(-1, 3), 0); best = None
        for py in range(max(130, cy - 160), min(1000, cy + 160), 8):
            for px in range(max(130, cx - 160), min(930, cx + 160), 8):
                if WIN[py, px] and WIN[py, px + q] and WIN[py + q, px]:
                    t = g[py:py + q, px:px + q]; e = np.percentile(np.abs(t - c).sum(2), 97)
                    if best is None or e < best[0]: best = (e, px, py)
        t = im[best[2]:best[2] + q, best[1]:best[1] + q]; t = np.vstack([np.hstack([t, t[:, ::-1]]), np.hstack([t[::-1], t[::-1, ::-1]])]); new = np.tile(t, (H // t.shape[0] + 1, W // t.shape[1] + 1, 1))[:H, :W].astype(np.float32)
    elif how[0] == 'plain':  # one printed colour with paper grain, for ground with no quiet patch to copy
        new = np.clip(np.median(im[how[2] - 7:how[2] + 8, how[1] - 7:how[1] + 8].reshape(-1, 3), 0) + grain(0) * 1.4, 0, 255)
    elif isinstance(how, tuple): new = cv2.warpAffine(im, np.float32([[1, 0, -how[0]], [0, 1, -how[1]]]), (W, H), borderMode=cv2.BORDER_REFLECT)
    elif how[0] == '#': new = np.clip(bgr(how) + grain(0), 0, 255)
    elif how == 'soft': new = cv2.inpaint(im, m, 9, cv2.INPAINT_TELEA)
    else:
        y, x = np.where(m); p = 170; y0, y1, x0, x1 = max(112, y.min() - p), min(1060, y.max() + p), max(130, x.min() - p), min(985, x.max() + p)
        c = im[y0:y1, x0:x1]; mm = m[y0:y1, x0:x1]; win = WIN[y0:y1, x0:x1]
        lab = cv2.cvtColor(c, cv2.COLOR_BGR2Lab); ok = ((mm == 0) & (win > 0)).astype(np.uint8) * 255; res = lab.copy()
        bad = (ok == 0); mk = np.where(bad, 0, 255).astype(np.uint8); cv2.xphoto.inpaint(lab, mk, res, cv2.xphoto.INPAINT_SHIFTMAP)
        hole = (res.sum(2) == 0).astype(np.uint8); rgb = cv2.cvtColor(res, cv2.COLOR_Lab2BGR)
        if hole.any(): rgb = cv2.inpaint(rgb, cv2.dilate(hole, np.ones((5, 5))), 7, cv2.INPAINT_TELEA)
        new = im.copy(); new[y0:y1, x0:x1] = rgb  # , cv2.COLOR_Lab2BGR)
    return np.clip(im * (1 - a) + new * a, 0, 255).astype(np.uint8)
def outline(im, c):
    """Exact edge of a piece inside a loose outline."""
    m = shape(c['p']) & WIN
    if c.get('raw'): return m
    if 'sel' in c: k = pick(im, c['sel']) & m; k = cv2.morphologyEx(k, cv2.MORPH_CLOSE, np.ones((c.get('close', 5),) * 2)); n, lab, st, _ = cv2.connectedComponentsWithStats(k); k = np.isin(lab, [i for i in range(1, n) if st[i, 4] >= max(st[1:, 4]) * c.get('keep', .02)]).astype(np.uint8) * 255; c.get('solid', 0) and cv2.drawContours(k, cv2.findContours(k, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)[0], -1, 255, -1); return k
    y, x = np.where(m); q = 22; y0, y1, x0, x1 = max(0, y.min() - q), y.max() + q, max(0, x.min() - q), x.max() + q
    g = np.full(m.shape, cv2.GC_BGD, np.uint8); g[m > 0] = cv2.GC_PR_FGD
    if 'fg' in c: g[(shape(c['fg']) & m) > 0] = cv2.GC_FGD
    else: g[cv2.erode(m, np.ones((3, 3)), iterations=max(2, int(min(np.ptp(y), np.ptp(x)) * .16))) > 0] = cv2.GC_FGD
    if 'bg' in c: g[shape(c['bg']) > 0] = cv2.GC_BGD
    s = g[y0:y1, x0:x1].copy(); cv2.grabCut(im[y0:y1, x0:x1].copy(), s, None, np.zeros((1, 65)), np.zeros((1, 65)), 5, cv2.GC_INIT_WITH_MASK)
    o = np.zeros_like(m); o[y0:y1, x0:x1] = np.where((s == 1) | (s == 3), 255, 0); n, lab, st, _ = cv2.connectedComponentsWithStats(o)
    keep = max(st[1:, 4]) * c.get('keep', .08); o = np.isin(lab, [i for i in range(1, n) if st[i, 4] >= keep]).astype(np.uint8) * 255
    k = cv2.findContours(o, cv2.RETR_EXTERNAL if c.get('solid', 1) else cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE)[0]
    if c.get('solid', 1): cv2.drawContours(o, k, -1, 255, -1)
    return cv2.dilate(o, np.ones((c.get('grow', 3),) * 2)) & WIN
def save(d, n, im, m):
    a = cv2.GaussianBlur(m, (0, 0), .8); y, x = np.where(a > 4); y0, y1, x0, x1 = y.min(), y.max() + 1, x.min(), x.max() + 1
    cv2.imwrite(f'{d}/{n}.webp', np.dstack([im, a])[y0:y1, x0:x1], [cv2.IMWRITE_WEBP_QUALITY, 92]); return [int(x0), int(y0)], [int((x0 + x1) // 2), int(y1)]
def run(job):
    slug, S = job; d = f'{OUT}/{slug}'; still = cv2.imread(f'{d}/still.webp'); b = still.copy(); info, masks = {}, {}
    for f in glob.glob(d + '/*.webp'):
        if not f.endswith(('still.webp', 'rest.webp')): os.remove(f)
    late = [c for c in S.get('cut', {}).items() if c[1].get('src') == 'before']
    def cut(n, c, src):
        m = outline(src, c) | (shape(c['also']) & WIN if 'also' in c else 0)
        if 'tint' in c: g = cv2.cvtColor(src, cv2.COLOR_BGR2GRAY).astype(np.float32)[..., None] / 255; src = np.clip(src * (1 - c['tint'][1]) + bgr(c['tint'][0]) * (.55 + .6 * g) * c['tint'][1], 0, 255).astype(np.uint8)
        parts = c.get('parts', {}); full = m.copy()
        for pn, p in parts.items():
            q = m & shape(p['p']); at, piv = save(d, pn, src, q); info[pn] = (at, p['piv']); m &= ~q | shape(('oval', *p['piv'], p.get('r', 26), p.get('r', 26))) if p.get('r', 26) else ~q
        info[n] = save(d, n, src, m); masks[n] = cv2.dilate(full if parts else m, np.ones((c.get('halo', 9),) * 2)) & WIN
        if 'safe' in c: masks[n] &= ~shape(c['safe'])
        if 'stay' in c: masks[n] &= ~shape(('oval', c['stay'][0], c['stay'][1], c['stay'][2], c['stay'][2]))
    for n, c in S.get('cut', {}).items():
        if c.get('src') != 'before': cut(n, c, still)
    for n, c in S.get('cut', {}).items():
        if c.get('src') != 'before' and c.get('fill', 'patch') is not None: b = fill(b, masks[n], c.get('fill', 'patch'))
    for op in S.get('before', []):
        k, reg = op[0], shape(op[1]) & WIN
        if k == 'gone': b = fill(b, reg, op[2] if len(op) > 2 else 'patch')
        elif k == 'gonesel': b = fill(b, cv2.dilate(pick(b, op[2]) & reg, np.ones((op[4] if len(op) > 4 else 3,) * 2)), op[3])
        elif k in ('ink', 'inksel'):  # recolour keeping the print's light and dark. opts: to, mix, light, feather
            o = op[-1]; m = reg if k == 'ink' else cv2.dilate(pick(b, op[2]) & reg, np.ones((3, 3))); a = cv2.GaussianBlur(m.astype(np.float32) / 255, (0, 0), o.get('feather', 1.2))[..., None] * o.get('mix', 1); a = a * (cv2.GaussianBlur(WIN, (0, 0), 1)[..., None] / 255)
            g = cv2.cvtColor(b, cv2.COLOR_BGR2GRAY).astype(np.float32)[..., None]; ref = max(40., float(np.median(g[m > 0]))); new = bgr(o['to']) * (1 - o.get('keep', .55) + o.get('keep', .55) * g / ref) * o.get('light', 1); b = np.clip(b * (1 - a) + new * a, 0, 255).astype(np.uint8)
        elif k == 'cloud':  # billows that hide something
            r = np.random.default_rng(5)
            for (x, y, q), col, off in [(c, k, o) for c in sorted(op[2], key=lambda c: c[1]) for k, o in ((op[4], 0), (op[3], 1))]:
                m = np.zeros((H, W), np.uint8)
                if 1:
                    t = np.linspace(0, 6.283, 40)[:-1]; rad = q * (.95 if off else 1) * (1 + r.uniform(-.05, .05, 39)); cv2.fillPoly(m, [pts(np.stack([x - off * q * .1 + np.cos(t) * rad, y - off * q * .12 + np.sin(t) * rad * .8], 1).astype(int))], 255)
                m &= reg; a = cv2.GaussianBlur(m, (0, 0), 1)[..., None] / 255.; b = np.clip(b * (1 - a) + (bgr(col) + grain(0)) * a, 0, 255).astype(np.uint8)
    for n, c in late:
        cut(n, c, b)
    for n, c in late:
        if c.get('fill', 'patch') is not None: b = fill(b, masks[n], c.get('fill', 'patch'))
    if 'make' in S:  # pieces a scene draws for itself, such as a bending leg, and its own opening picture
        own = S['make'](still, b); b = own.pop('before', b)
        for n, (rgb, m) in own.items(): info[n] = save(d, n, rgb, m)
    ok = cv2.erode(WIN, np.ones((9, 9))); deep = cv2.erode(WIN, np.ones((45, 45))); lab = cv2.distanceTransformWithLabels(255 - deep, cv2.DIST_L2, 5, labelType=cv2.DIST_LABEL_PIXEL)[1]  # carry the picture past the window edge, so folds never show an empty corner
    yy, xx = np.where(deep > 0); at = np.zeros((lab.max() + 1, 2), int); at[lab[yy, xx]] = np.stack([yy, xx], 1); q = at[lab]; b = np.where(ok[..., None] > 0, b, b[q[..., 0], q[..., 1]])
    cv2.imwrite(d + '/before.webp', b, [cv2.IMWRITE_WEBP_QUALITY, 86]); L = []
    for i, l in enumerate(S['layers']):
        l = dict(l); n = l.pop('n'); o = dict(id=l.pop('id', n if n in info else f'p{i}'))
        if n in info: o.update(img=n, at=info[n][0], pivot=l.pop('piv', info[n][1]))
        else: o.update(prop=n, at=l.pop('at'), size=l.pop('z'), color=l.pop('c')); o['pivot'] = l.pop('piv', o['at'])
        if 'i' in l: q = l.pop('i'); o['in'] = dict(style=q[0], t=[q[1], q[2]], **({'d': q[3]} if len(q) > 3 else {}))
        for a, z in (('k', 'keys'), ('tw', 'twos'), ('fr', 'from'), ('to', 'until'), ('l', 'light'), ('mk', 'marks')):
            if a in l: o[z] = l.pop(a)
        o.update(l); L.append(o)
    assert all(f[3] <= 1.3 for f in S.get('focus', [])[1:-1]), f'{slug}: lean in by 1.3 at most'
    json.dump(dict(joke=S['joke'], changed=S.get('changed', ''), built=S.get('built', 2.8), focus=[[S['focus'][0], 558.5, 698, 1], *S['focus'][1:-1], [S['focus'][-1], 558.5, 698, 1]] if S.get('focus') else [], layers=L, reveal=S.get('reveal', []), sounds=S.get('snd', [])), open(d + '/scene.json', 'w'), indent=0, ensure_ascii=False); return slug
WIN = np.zeros((H, W), np.uint8); _b = json.loads(open(f'{OUT}/shared/box.js').read().split('BOX=')[1].rstrip(';\n ')); cv2.fillPoly(WIN, [pts(_b['WIN'])], 255)
def plans():
    A = {}
    for f in sorted(glob.glob(os.path.dirname(os.path.abspath(__file__)) + '/scenes/*.py')):
        n = 'scene_' + os.path.basename(f)[:-3]; s = importlib.util.spec_from_file_location(n, f); m = sys.modules[n] = importlib.util.module_from_spec(s); s.loader.exec_module(m); A.update(m.S)
    return A
if __name__ == '__main__':
    A = plans(); want = sys.argv[1:] or list(A); cv2.setNumThreads(1)
    with ProcessPoolExecutor(4) as ex:
        for s in ex.map(run, [(s, A[s]) for s in want]): print(s, end=' ')
    print(len(want), 'cut')
