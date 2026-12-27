"""Bring finished stills into the ceremony player.
For each assets/parks/<slug>/source/approved-still.png: check it against the approved Yellowstone frame, write the results
to review.json under "stillChecks", and save a phone-sized copy as prototypes/animations/<slug>/still.webp.
Nothing is repainted. A still that fails a check is still brought in, but is listed as needing cleanup.
Usage: python3 intake.py [slug ...]      then run build_parks.py"""
import sys, os, json, glob
import numpy as np, cv2
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..')); W, H = 1122, 1402
SH = f'{ROOT}/prototypes/animations/shared'
ref = cv2.imread(f'{ROOT}/docs/reference/yellowstone-badge-approved.png')
trim = cv2.imread(f'{SH}/trim.webp', cv2.IMREAD_UNCHANGED)[..., 3] > 128
TRIM = np.zeros((H, W), bool); TRIM[109:109 + trim.shape[0], 113:113 + trim.shape[1]] = trim
FINAL = np.zeros((H, W), bool); _f = cv2.imread(f'{SH}/final.webp', cv2.IMREAD_UNCHANGED)[..., 3] > 128
_b = json.loads(open(f'{SH}/box.js').read().split('BOX=')[1].rstrip(';\n '))['final']; FINAL[_b[1]:_b[1] + _f.shape[0], _b[0]:_b[0] + _f.shape[1]] = _f
def check(im):
    out, bad = {}, []; h, w = im.shape[:2]; out['size'] = [w, h]
    if abs(w / h - W / H) > .01: bad.append('shape is not the approved 1122 x 1402 proportion, so it was stretched to fit')
    im = cv2.resize(im, (W, H), interpolation=cv2.INTER_AREA)
    # How far is the frame from the approved one? Compare edges in the wood and trim only, away from picture and carvings.
    g = lambda i: cv2.GaussianBlur(cv2.Canny(cv2.cvtColor(i, cv2.COLOR_BGR2GRAY), 60, 160), (0, 0), 3).astype(np.float32)
    m = cv2.dilate(TRIM.astype(np.uint8), np.ones((13, 13))) | (cv2.dilate(FINAL.astype(np.uint8), np.ones((9, 9))) & (1 - cv2.erode(FINAL.astype(np.uint8), np.ones((15, 15)))))
    a, b = g(ref) * m, g(im); best = (-9, 0, 0)
    for dy in range(-24, 25, 3):
        for dx in range(-24, 25, 3):
            t = b[30 + dy:H - 30 + dy, 30 + dx:W - 30 + dx][::2, ::2].ravel(); s = a[30:H - 30, 30:W - 30][::2, ::2].ravel(); k = m[30:H - 30, 30:W - 30][::2, ::2].ravel() > 0
            c = float(np.corrcoef(s[k], t[k])[0, 1]); best = max(best, (c, dx, dy))
    out['frameMatch'], out['frameOffset'] = round(best[0], 2), [best[1], best[2]]
    if best[0] < .45: bad.append('frame outline does not match the approved frame')
    elif max(abs(best[1]), abs(best[2])) > 4: bad.append(f'frame is shifted by about {best[1]}, {best[2]} pixels')
    p = cv2.cvtColor(im[1105:1235, 200:920], cv2.COLOR_BGR2GRAY); dark = float((p < np.median(p) - 55).mean()); out['nameplateMarks'] = round(dark * 100, 2)
    if dark > .004: bad.append('nameplate may not be blank')
    return im, out, bad
def main():
    want = sys.argv[1:]; n = 0
    for f in sorted(glob.glob(f'{ROOT}/assets/parks/*/source/approved-still.png')):
        slug = f.split('/')[-3]
        if want and slug not in want: continue
        im, out, bad = check(cv2.imread(f)); out['needsCleanup'] = bad; n += 1
        rp = f'{ROOT}/assets/parks/{slug}/review.json'; r = json.load(open(rp)); r['stillChecks'] = out; json.dump(r, open(rp, 'w'), indent=2, ensure_ascii=False)
        d = f'{ROOT}/prototypes/animations/{slug}'; os.makedirs(d, exist_ok=True)
        cv2.imwrite(d + '/still.webp', im, [cv2.IMWRITE_WEBP_QUALITY, 88]); print(slug, out)
    print(n, 'stills brought in')
if __name__ == '__main__': main()
