"""Contact sheets and first automatic checks for whatever stills exist.
Usage: python3 sheets.py [assets folder] [output folder]. A person still has to look at every badge."""
import sys, os, json, glob, itertools
import numpy as np
from PIL import Image, ImageDraw, ImageFont
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
SRC = sys.argv[1] if len(sys.argv) > 1 else f'{ROOT}/assets/parks'
OUT = sys.argv[2] if len(sys.argv) > 2 else f'{ROOT}/assets/contact-sheets'
WIN = (0.12, 0.10, 0.88, 0.745)  # picture area of the approved frame
def font(s):
    for p in glob.glob('/usr/share/fonts/**/DejaVuSans.ttf', recursive=True) + glob.glob('/usr/share/fonts/**/LiberationSans-Regular.ttf', recursive=True): return ImageFont.truetype(p, s)
    return ImageFont.load_default()
def sheet(items, cols, w, path, label=True):
    h = round(w * 1402 / 1122); pad = max(8, w // 14); lab = max(26, w // 9) if label else 0; f = font(max(11, w // 19))
    rows = -(-len(items) // cols); im = Image.new('RGB', (cols * (w + pad) + pad, rows * (h + pad + lab) + pad), '#1d1512'); d = ImageDraw.Draw(im)
    for i, (r, p) in enumerate(items):
        x = pad + i % cols * (w + pad); y = pad + i // cols * (h + pad + lab)
        im.paste(Image.open(p).convert('RGB').resize((w, h), Image.LANCZOS), (x, y))
        if label: d.text((x, y + h + 4), f"{r['badgeNumber']:02} {r['parkName']}" + ('\nneeds cultural review' if r['culturalReviewStatus'] == 'needs-cultural-review' else ''), fill='#f3e3bf', font=f, spacing=1)
    im.save(path); print(path, im.size)
def window(p, s):
    im = Image.open(p).convert('RGB'); W, H = im.size
    return im.crop((int(WIN[0]*W), int(WIN[1]*H), int(WIN[2]*W), int(WIN[3]*H))).resize((s, s), Image.LANCZOS)
def main():
    os.makedirs(OUT, exist_ok=True); items = []; missing = []
    for j in glob.glob(f'{SRC}/*/review.json'):
        with open(j, encoding='utf-8') as fh:
            r = json.load(fh)
        p = os.path.join(os.path.dirname(j), 'source/approved-still.png')
        (items if os.path.exists(p) else missing).append((r, p))
    items.sort(key=lambda t: t[0]['badgeNumber']); print(len(items), 'stills,', len(missing), 'missing')
    if not items: return
    sheet(items, 8, 280, f'{OUT}/all-parks.png'); sheet(items, 8, 96, f'{OUT}/passport-size.png', label=False)
    for g in sorted({r['region'] for r, _ in items}):
        sheet([t for t in items if t[0]['region'] == g], 4, 420, f"{OUT}/region-{g.lower().replace(' & ', '-').replace(' ', '-')}.png")
    feats = {}; weak = []
    for r, p in items:
        lab = np.asarray(window(p, 16).convert('LAB'), float); g = np.asarray(window(p, 72).convert('L'), float)
        t = lab[..., 0]; feats[r['parkName']] = (lab, (t - t.mean()) / (t.std() + 1e-6))
        if g.std() < 28: weak.append((r['parkName'], round(float(g.std()), 1)))
    pairs = []
    for (a, x), (b, y) in itertools.combinations(feats.items(), 2):
        pairs.append(dict(a=a, b=b, colourDistance=round(float(np.sqrt(((x[0] - y[0]) ** 2).sum(-1)).mean()), 1), shapeMatch=round(float((x[1] * y[1]).mean()), 2)))
    pairs.sort(key=lambda q: q['colourDistance'] - 40 * q['shapeMatch'])
    with open(f'{OUT}/auto-checks.json', 'w', encoding='utf-8') as fh:
        json.dump(dict(stills=len(items), missing=sorted(r['parkName'] for r, _ in missing), closestPairs=pairs[:20], lowContrastAtSmallSize=weak), fh, indent=2, ensure_ascii=False)
if __name__ == '__main__': main()
