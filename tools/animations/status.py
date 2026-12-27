"""Record each park's animation state in review.json and write docs/animation-status.md. Reports only what exists."""
import json, os, glob
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
P = json.load(open(f'{ROOT}/prototypes/animations/parks.json')); rows, by = [], {}
for p in P:
    rp = f"{ROOT}/assets/parks/{p['slug']}/review.json"; r = json.load(open(rp))
    still = os.path.exists(f"{ROOT}/assets/parks/{p['slug']}/source/approved-still.png")
    s = 'motion-approved, rough art' if p['number'] == 1 else 'blocked: still not in repository' if not still else 'first-pass, own scene' if p['scene'] != 'still' else 'base motion only: silly moment not animated'
    cultural = r['culturalReviewStatus'] == 'needs-cultural-review'
    r['animation'] = dict(status=s, buildStyle=p['rig'], seconds={'simple': 7.6, 'standard': 8.6, 'complex': 9.6}[p['tier']], awaitingCulturalReview=cultural)
    json.dump(r, open(rp, 'w'), indent=2, ensure_ascii=False); by.setdefault(s, []).append(p['name'])
    rows.append(f"| {p['number']:02} | {p['name']} | {'yes' if still else '**no**'} | {s} | {p['rig']} | {r['animation']['seconds']} s | {'**needs review**' if cultural else ''} | {'open' if r['factReviewStatus'] == 'open-items' else ''} | {'; '.join(r.get('stillChecks', {}).get('needsCleanup', []))} |")
n = lambda k: [p['name'] for p in P if k(p, json.load(open(f"{ROOT}/assets/parks/{p['slug']}/review.json")))]
cult, fact = n(lambda p, r: r['animation']['awaitingCulturalReview']), n(lambda p, r: r['factReviewStatus'] == 'open-items')
app = open(f'{ROOT}/app.js').read(); wired = sum(os.path.exists(f"{ROOT}/prototypes/animations/{p['slug']}/still.webp") for p in P) if 'player/ceremony.js' in app else 0
stills = sum('**no**' not in r for r in rows)
open(f'{ROOT}/docs/animation-status.md', 'w').write(f"""# Animation status

Written by `tools/animations/status.py`. Do not edit by hand.

| Question | Answer |
|---|---|
| Stills in the repository | **{stills} of 64** |
| Parks with their own story animated | **{sum(p['scene'] != 'still' for p in P)} of 64** |
| Parks wired into the app | **{wired} of 64** |
| Awaiting cultural review | {len(cult)}: {', '.join(cult)} |
| Open factual questions | {len(fact)}: {', '.join(fact)} |

""" + '\n'.join(f'- **{k}:** {len(v)}' for k, v in by.items()) + """

## Known limits

- **Yellowstone** has approved motion, but its art is still rough: the front-facing bison heads, the walk, and the areas filled in by script need repainting. See [`yellowstone-codex-handoff.md`](yellowstone-codex-handoff.md). Sound is generated and not final.
- **A still alone gives base motion, not the finished ceremony.** The picture builds itself in the park's own style, the frame assembles, the badge lands and celebrates. The silly moment and the held-back feature need pieces cut from the real art.
- Playing on a real phone has not been tested. Checks ran in a desktop browser at phone sizes.

## Every park

| № | Park | Still | Animation | Build style | Length | Cultural | Facts | Art cleanup |
|---|---|---|---|---|---|---|---|---|
""" + '\n'.join(rows) + '\n'); print(stills, by.keys())
