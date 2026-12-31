"""Record each park's animation state in review.json and write docs/animation-status.md. Reports only what exists."""
import json, os, glob
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
P = json.load(open(f'{ROOT}/prototypes/animations/parks.json')); rows, by = [], {}
PAINT = {  # where a script painted something an artist should look at
 'yellowstone': 'front-facing bison heads, the walk, filled-in areas', 'saguaro': 'cactus trunk behind the arms and the woodpecker', 'redwood': 'trees behind the elk, now rebuilt from the same trunks higher up', 'virgin-islands': 'water by the post, sky behind the rainbow',
 'shenandoah': 'stone wall behind the deer, now lined up', 'biscayne': 'water behind the manatee', 'great-smoky-mountains': 'ridges beside the tree trunk', 'bryce-canyon': 'bare rock under the sliding snow', 'grand-teton': 'pond behind the moose, lily pad',
 'arches': 'the cloud is drawn by code, now with print grain and carved marks', 'acadia': 'the wave is drawn by code, now with print grain and carved marks', 'big-bend': 'the dust is drawn by code, now with print grain and carved marks', 'isle-royale': 'the fog is drawn by code, now with print grain and carved marks', 'lassen-volcanic': 'the mud blob is drawn by code, now with print grain; cloud repainted by script',
 'dry-tortugas': 'traveller and suitcase are simple drawn shapes', 'gates-of-the-arctic': 'the map is a plain drawn shape', 'new-river-gorge': 'rapids behind the raft', 'glacier-bay': 'plain water where the ice floe rests'}
ASK = {  # facts noticed while animating
 'lake-clark': 'The tied rope meets the plane at the propeller in the still. (The loon now dives and bumps the float instead of climbing on.)', 'wrangell-st-elias': 'The mill is drawn much taller and more stepped than the real one.', 'gateway-arch': '', 'great-smoky-mountains': 'A cub touching a badge is pure cartoon. Check that a cub beside a sleeping adult is acceptable to show.'}
ASK = {k: v for k, v in ASK.items() if v}
for p in P:
    rp = f"{ROOT}/assets/parks/{p['slug']}/review.json"; r = json.load(open(rp))
    still = os.path.exists(f"{ROOT}/assets/parks/{p['slug']}/source/approved-still.png")
    s = 'motion-approved, rough art' if p['number'] == 1 else 'blocked: still not in repository' if not still else 'first pass, inspected in stills' if p['scene'] != 'still' else 'base motion only: silly moment not animated'
    cultural = r['culturalReviewStatus'] == 'needs-cultural-review'
    sp = f"{ROOT}/prototypes/animations/{p['slug']}/scene.json"; sc = json.load(open(sp)) if os.path.exists(sp) else {}
    if cultural: s += ', awaiting cultural review'
    r['animation'] = dict(status=s, buildStyle=p['rig'], seconds={'simple': 7.6, 'standard': 8.6, 'complex': 9.6}[p['tier']], awaitingCulturalReview=cultural, finished=False)
    r['animation'].update({k: v for k, v in dict(sillyMoment=sc.get('joke'), changedFromStoryboard=sc.get('changed'), artToRepaint=PAINT.get(p['slug']), factToCheck=ASK.get(p['slug'])).items() if v})
    json.dump(r, open(rp, 'w'), indent=2, ensure_ascii=False); by.setdefault(s, []).append(p['name'])
    rows.append(f"| {p['number']:02} | {p['name']} | {'yes' if still else '**no**'} | {s} | {p['rig']} | {r['animation']['seconds']} s | {'**needs review**' if cultural else ''} | {'open' if r['factReviewStatus'] == 'open-items' else ''} | {'; '.join(r.get('stillChecks', {}).get('needsCleanup', []) + ([PAINT[p['slug']]] if p['slug'] in PAINT else []))} |")
n = lambda k: [p['name'] for p in P if k(p, json.load(open(f"{ROOT}/assets/parks/{p['slug']}/review.json")))]
cult, fact = n(lambda p, r: r['animation']['awaitingCulturalReview']), n(lambda p, r: r['factReviewStatus'] == 'open-items')
chg = n(lambda p, r: 'changedFromStoryboard' in r['animation'])
app = open(f'{ROOT}/app.js').read(); wired = sum(os.path.exists(f"{ROOT}/prototypes/animations/{p['slug']}/still.webp") and f"'{p['name']}':{p['number']}" in app for p in P) if 'player/ceremony.js' in app else 0
stills = sum('**no**' not in r for r in rows)
open(f'{ROOT}/docs/animation-status.md', 'w').write(f"""# Animation status

Written by `tools/animations/status.py`. Do not edit by hand.

| Question | Answer |
|---|---|
| Stills in the repository | **{stills} of {len(P)}** |
| Parks with their own story animated | **{sum(p['scene'] != 'still' for p in P)} of {len(P)}** |
| Parks wired into the app | **{wired} of {len(P)}** |
| Awaiting cultural review | {len(cult)}: {', '.join(cult)} |
| Changed from the storyboard | {len(chg)}: {', '.join(chg)} |
| New facts to check | {', '.join(p['name'] for p in P if p['slug'] in ASK)} |
| Open factual questions | {len(fact)}: {', '.join(fact)} |

""" + '\n'.join(f'- **{k}:** {len(v)}' for k, v in by.items()) + """

## Known limits

- **Yellowstone** has approved motion, but its art is still rough: the front-facing bison heads, the walk, and the areas filled in by script need repainting. See [`yellowstone-codex-handoff.md`](yellowstone-codex-handoff.md). Sound is generated and not final.
- **The other 63 are first passes, not final.** Each was checked as still frames across its whole length, at phone size. None has been watched on a phone by a person, and none has been approved.
- **Areas hidden behind moving pieces were painted by a script.** The last column names the ones an artist should look at. The finished badge is always the untouched approved still.
- **All sound is generated** and has only been measured, not listened to.
- Playing on a real phone has not been tested. Checks ran in a desktop browser at phone sizes.

## Every park

| № | Park | Still | Animation | Build style | Length | Cultural | Facts | Art cleanup |
|---|---|---|---|---|---|---|---|---|
""" + '\n'.join(rows) + '\n'); print(stills, by.keys())
