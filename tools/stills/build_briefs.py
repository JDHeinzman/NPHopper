"""Turn every storyboard into source/prompts.md and review.json.
Safe to re-run: parks that already have an image are left alone."""
import re, glob, json, os, datetime
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
REF = 'docs/reference/yellowstone-badge-approved.png'
TODAY = datetime.date.today().isoformat()

STYLE = ("One framed museum-relic badge, shown straight on, matching the attached reference image. Same carved walnut frame outline, "
 "same thin aged-brass inner trim, same empty cream nameplate with two brass studs below the picture, same dark warm backdrop and soft "
 "light from the upper left. Keep the whole frame in view with a little backdrop on every side.\n\n"
 "The picture inside is a flat vintage screen print with gouache texture: a few flat ink colours, large simple shapes, rough printed "
 "edges, slightly uneven ink, subtle paper grain. Crisp silhouettes that still read at the size of a passport stamp. No gradients, no "
 "photographic detail, no glossy 3D inside the picture.")
AVOID = ("The nameplate stays completely blank. No letters, numbers, words, signatures, logos, arrowhead emblems or badges of any agency "
 "anywhere. No cartoon faces, outlines or big eyes, no clothing or props on animals, no loose floating bubbles. Animals have correct "
 "real-life anatomy: right number of legs, natural proportions, natural colours. Any people are tiny, seen from behind or far off, "
 "without facial features, in a safe place and well away from animals. Do not copy the reference picture's geyser, pool or bison.")
FLAG_AVOID = ("Only landscape, geology, plants, weather and wildlife. No people, no buildings or structures, no patterns, no ceremonial "
 "or traditional objects, no carved or painted symbols, and no faces or figures suggested in rock, cloud, water or light.")

MOUND_AVOID = ("The mound is the only made thing in the picture. No people, no buildings, stairs, paths, boardwalks, fences or signs, no patterns, no ceremonial "
 "or traditional objects, no carved or painted symbols, no pointed or stepped pyramid shape, no pale upright shapes that could read as gravestones, and no faces or "
 "figures suggested in earth, cloud, water or light. Exactly one egret and exactly three turtles. The second attached image is a rough layout sketch: follow its arrangement, "
 "not its drawing style or its frame carving.")

# Neutral scenes for the eight parks awaiting cultural review. These replace the storyboard scene. note = what was left out.
FLAGGED = {
 '50': ("The waterline crosses just below the middle. Above it, sharp green rainforest ridges under a pale bright sky with warm sunlit rain. Below it, a glowing reef of coral pink, violet and gold with many small reef fish. A leafy branch comes in from the upper left with one Samoan flying fox hanging from it by its feet, wings folded around its body, warm brown fur, clear and natural.",
  "Plain walnut with no carving at all.", "Nothing removed from the scene; the frame is left uncarved until a Samoan artist is commissioned."),
 '10': ("Night. Ropes of cooled black lava rock fill the lower half, edges picked out in wine and grey. Far away, a wide crater glows deep orange from within, with pale steam rising against stars. At lower left one red ohia lehua blossom grows from a crack. At lower right, close and clear, a nene, the Hawaiian goose, stands calmly on the old cold rock, far from the glow.",
  "One ohia blossom with two leaf sprigs, carved simply.", "No lava flow near the bird and no lava entering the sea."),
 '29': ("Just at sunrise. An ocean of cloud lies in long flat waves across the middle. Rust-red and violet cinder cones stand up through it. The sun is a plain disc just clearing the cloud edge. In front at lower right, one large silversword plant, a globe of bright silver spikes.",
  "Silversword rosette with two small-leaved sprigs.", "The storyboard's row of visitors in blankets is left out, because the brief allows no people in flagged parks."),
 '06': ("A cutaway view. The top third is breezy sunlit prairie with tall grass bending in waves and three tiny bison far off on the skyline. A western meadowlark stands in the grass, large, right of centre, yellow breast with its black V. The lower two thirds is dark underground rock, its ceiling covered in thin crossing blades of stone that form a honeycomb of small boxes, lit warm amber.",
  "Western wheatgrass heads around a small lattice.", "The cave's natural entrance is not shown."),
 '07': ("Last light of day over a deep sandstone canyon seen from the opposite rim. Broad smooth cliffs with long natural curves and dark streaks, glowing warm from the left. A flat green mesa top of pinyon and juniper runs across the upper part, with one wild turkey walking along it, natural and clear. Blue shadow fills the canyon below.",
  "Pinyon cone with two pinyon sprigs.", "THE CLIFF DWELLINGS ARE LEFT OUT. The storyboard centres on them, but the brief allows only neutral landscape until Pueblo review. Without them this badge does not show what the park protects, so treat it as a placeholder."),
 '17': ("Winter sunrise. Close-packed ranks of orange rock spires fill the lower three quarters, small at the back and tall at the front, each with fresh snow on its cap, their sides glowing orange. A thin band of pink sky above. A dark ponderosa branch reaches in from the upper left. One tiny round pygmy nuthatch perches on the tallest spire, right of centre. The spires are plainly eroded rock.",
  "Ponderosa cone with two long-needled sprigs.", "Check closely for accidental faces or figures in the spires."),
 '43': ("Cold misty noon. The blue-white face of a tidewater glacier runs straight across the middle, cracked into tall blue columns, between dark fjord walls. Black water below mirrors the ice in broken strokes and carries scattered ice. A harbor seal rests on a floe at left, large and clear. Farther back at right, a humpback whale's tail rises from the water.",
  "Kelp blades and a small piece of ice.", "The storyboard's whale-fluke carving is replaced with kelp, so that it cannot be mistaken for Northwest Coast carving."),
 '64': ("After a summer storm. Slim columns of grey-gold rock stand in ranks up a wooded slope, many with a boulder balanced on top, spotted with green and gold lichen. Dark storm cloud with bright light coming in beneath it. An oak branch crosses the upper left with one elegant trogon on it, green back, red belly. A white-nosed coati with its long tail held up walks along a ledge at the lower right.",
  "Two Arizona oak sprigs with acorns.", "The storyboard's balanced-rock carving is replaced with oak. Check for accidental faces or figures in the columns."),
 '65': ("First gold of the morning, seen from the edge of a wetland. In the middle distance, from centre to right, stands the Great Temple Mound: one very broad, low, flat-topped earthwork covered in short green grass, with long straight sloping sides, about five times wider than it is tall, its flat top edge catching warm light. It is plain grass with nothing and nobody on it. A low line of rounded trees runs along the far bank in front of its base. Calm teal water fills the lower half, crossed by long flat strokes of gold light. At left, large and clear, one great egret stands in the shallows against dark trees, facing right: all white, slender S-curved neck, yellow-orange bill, long black legs, one foot lifted. Its bill points into open sky and does not touch or overlap the mound. From the lower right a fallen log slopes down into the water with three river cooter turtles on it in a row, largest at the top and smallest at the tip, all facing the egret. Each turtle has one back leg stretched straight out behind it, as basking turtles really do. A few green reeds at the lower left.",
  "Swamp tupelo leaves with two small round fruits.", "The mound is shown because it is the heart of the park. The Funeral Mound, the Earth Lodge, people and artifacts are left out. Muscogee (Creek) review is needed before the badge is final."),
}
def field(b, k): return re.search(rf'(?m)^- \*\*{k}:\*\* (.*)$', b)[1].strip()
def plain(s): return s.replace('**', '')

def parks():
    index = re.findall(r'(?m)^\| (\d\d) \| ([^|]+) \| `([^`]+)` \| ([^|]+) \|', open(f'{ROOT}/docs/nphopper-park-matrix.md').read())
    boards = {}
    for f in glob.glob(f'{ROOT}/docs/storyboards/*.md'):
        if f.endswith('README.md'): continue
        for b in re.split(r'(?m)^## № ', open(f).read())[1:]: boards[b[:2]] = (os.path.relpath(f, ROOT), b)
    return [(no, n.strip(), s, r.strip(), *boards.get(no, (None, None))) for no, n, s, r in index]

def prompt_for(no, name, b):
    pal = re.sub(r'[`]', '', field(b, 'Palette'))
    if no in FLAGGED: scene, carving, _ = FLAGGED[no]
    else:
        scene = plain(field(b, 'Badge composition')) + "\n\nShow the finished moment. Where it differs from the layout above, the finished moment wins: " + plain(field(b, 'Celebration variation').split(' Flying:')[0])
        carving = plain(field(b, 'Frame carving'))
    subject = f"Landscape: {plain(field(b,'Primary landscape motif'))} {plain(field(b,'Secondary detail'))}\n\n" if no not in FLAGGED else ''
    hop = plain(field(b, 'Hidden grasshopper'))
    if no == '64': hop = 'On an oak leaf.'
    if no == '65': hop = 'On a reed at the lower left.'
    if no == '07': hop = 'On a pinyon branch on the mesa top.'
    return "\n\n".join(x for x in [STYLE, f"Scene: {scene}", (subject + f"Wildlife and plants: {plain(field(b,'Wildlife or plant element'))}") if no not in FLAGGED else '',
        f"Colours, used flat: {pal}. Sky, Light, Mid, Deep and Pop are roles, and Pop is a small accent.",
        f"Frame carving, the only part of the frame that changes: {carving} Shallow relief in the same walnut, one small ornament at top centre with sprigs, and matching sprigs at the bottom.",
        f"Hidden detail: one very small, still, natural grasshopper. {hop}", AVOID, MOUND_AVOID if no == '65' else FLAG_AVOID if no in FLAGGED else ''] if x)

def main():
    n = 0
    for no, name, slug, region, path, b in parks():
        d = f'{ROOT}/assets/parks/{slug}'; os.makedirs(d + '/source', exist_ok=True)
        img = f'assets/parks/{slug}/source/approved-still.png'
        if os.path.exists(f'{ROOT}/{img}') and os.path.exists(d + '/review.json'): continue
        n += 1
        if no == '01':
            rv = dict(parkName=name, badgeNumber=1, region=region, status='approved', culturalReviewStatus='not-flagged', factReviewStatus='not-checked-in-this-phase', imagePath=img,
              notes=['Exact copy of the human-approved reference image.'])
            md = f"# {name}: still prompt record\n\n- **Full generation prompt:** not recorded. The image was supplied already finished by the project owner.\n- **Tool/model used:** not recorded.\n- **Date created:** not recorded. Copied here {TODAY}.\n- **Reference images used:** none known. This image is the reference for all other parks (`{REF}`).\n- **Manual edits:** none.\n- **Known limitations:** none noted.\n"
        else:
            flag = plain(field(b, 'Cultural or factual review flag')); fl = no in FLAGGED
            notes = [f'Storyboard: {path}', f'Storyboard flag: {flag}']
            if fl: notes.append('Changed from the storyboard for this pass: ' + FLAGGED[no][2])
            rv = dict(parkName=name, badgeNumber=int(no), region=region, status='awaiting-image', culturalReviewStatus='needs-cultural-review' if fl else 'follow-storyboard-flag',
              factReviewStatus='open-items' if re.search(r'\bcheck', flag, re.I) else 'not-yet-reviewed', imagePath=None, notes=notes)
            md = (f"# {name}: still prompt record\n\n" + ("> **needs-cultural-review.** Neutral landscape only. " + FLAGGED[no][2] + "\n\n" if fl else '') +
              f"- **Tool/model used:** none yet. No image has been generated.\n- **Date created:** prompt written {TODAY}; image pending.\n- **Reference images used:** `{REF}`\n- **Manual edits:** none.\n- **Known limitations:** prompt is untested.\n\n## Full generation prompt\n\n```text\n{prompt_for(no, name, b)}\n```\n")
        open(d + '/source/prompts.md', 'w').write(md); json.dump(rv, open(d + '/review.json', 'w'), indent=2, ensure_ascii=False)
    print('written', n)
if __name__ == '__main__': main()
