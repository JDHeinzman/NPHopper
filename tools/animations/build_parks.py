"""Build prototypes/animations/parks.json for every park from the matrix, storyboards and review records.
Re-run after changing any of them, or after adding a still or a scene."""
import re, glob, json, os, sys
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', 'stills'))
from build_briefs import parks, field, ROOT
M = open(f'{ROOT}/docs/nphopper-park-matrix.md').read()
OUT = f'{ROOT}/prototypes/animations'
def block(no):
    a = M.index(f'### № {no} '); return M[a:min(i for i in (M.find('\n### ', a + 5), M.find('\n## ', a + 5), len(M)) if i > 0)]
# what flies: first match wins. (words, shape, colour or None for the park palette)
GOLD, SNOW = '#e2b655', '#f4eedd'
KIT = [('bat shape','bat','#8a6f8c'),('fish|salamander','fish',None),('feather','feather',None),('snow|cottonwood|cloud|mist|fog|steam|smoke','puff',SNOW),('dust|ash|sand,|sand$','puff',None),
 ('star','star',GOLD),('firefl|ember|spark|mote|gold drip|sea glitter|lake sparkle|sand sparkle','spark',GOLD),('glint|sliver|light|glitter','glint','#fff0c4'),
 ('ribbon|thread|streak|ripple|contour|water ring|rings','ribbon',None),('spray|drop|foam','drop','#7fb9cf'),('needle|sprig|tuft|fern|moss|tip|grass|spine|kelp','needle',None),
 ('petal|bloom|blossom|flower|paintbrush','petal',None),('leaves|leaf|lily pad','leaf',None),('cone','cone','#a86a3c'),('berr|cherr|nut|acorn|seed','berry',None),
 ('strip|map|paper|scrap|shingle|window square|brick|tile|cloth|stamp|box|plate|scale','strip',None),('pebble|stone|rivet|dot|shell|spiral|coral','stone',None),('','chip',None)]
COL = [('red|scarlet|salmon|poppy|cherr','#d4482f'),('gold|amber|yellow|copper','#e0a63a'),('blue|lupine','#5c86c4'),('green|jade|moss|fern|kelp|spruce|juniper|needle|grass|sprig|mangrove|seagrape','#5f8f5c'),('white|cream|pale|silver|steel|ice','#efe6cf'),('pink|lilac|lavender|violet','#cf8fb0'),('black|dark','#8d7a72'),('bark|cedar|mud|wood','#a9774a')]
# no: (natural bed, sound of the silly moment, sound of the final reveal). The silly sound is used only once a park has its own scene.
SND = {1:('none','sneeze','whoosh'),2:('wind','knock','flutter'),3:('rain','flutter','splash'),4:('wind','chirp','flutter'),5:('wind','plop','splash'),6:('wind','flutter','chime'),7:('wind','none','gust'),
 8:('wind','creak','plop'),9:('wind','step','gust'),10:('night','tick','gust'),11:('wind','plop','gust'),12:('wind','gust','whoosh'),13:('surf','splash','chirp'),14:('wind','knock','gust'),15:('water','step','splash'),16:('water','splash','chime'),
 17:('wind','plop','gust'),18:('wind','knock','gust'),19:('cave','flutter','chime'),20:('wind','creak','gust'),21:('wind','tick','flutter'),22:('rain','tick','gust'),23:('water','plop','gust'),24:('water','splash','gust'),25:('cave','tick','gust'),
 26:('wind','scrape','splash'),27:('night','plop','flutter'),28:('surf','splash','chime'),29:('wind','creak','gust'),30:('wind','scrape','chime'),31:('wind','step','splash'),32:('wind','step','gust'),33:('wind','step','gust'),
 34:('wind','puff','chime'),35:('wind','plop','flutter'),36:('wind','flutter','flutter'),37:('night','chirp','splash'),38:('wind','flutter','gust'),39:('wind','step','step'),40:('surf','flutter','flutter'),41:('water','knock','splash'),42:('night','paper','gust'),
 43:('water','knock','splash'),44:('water','splash','splash'),45:('surf','scrape','gust'),46:('wind','step','gust'),47:('water','flutter','splash'),48:('wind','creak','scrape'),49:('wind','step','gust'),50:('rain','flutter','splash'),51:('surf','step','splash'),
 52:('night','chirp','plop'),53:('wind','scrape','gust'),54:('wind','creak','flutter'),55:('wind','tick','chime'),56:('water','tick','splash'),57:('night','tick','chime'),58:('wind','step','gust'),59:('wind','flutter','whoosh'),60:('wind','tick','chime'),61:('surf','flutter','gust'),62:('wind','tick','gust'),63:('water','splash','gust'),64:('wind','tick','flutter'),65:('water','creak','chime')}
FRAME = [[.95,'paper',.5],[3.5,'knock',.5],[3.75,'knock',.4],[3.9,'knock',.4],[4.17,'knock',.75],[5.15,'creak',.3]]
RIG = dict(pour='splash',carve='tick',stack='knock',rise='scrape',unfold='paper',drift='gust',grow='flutter',freeze='tick',drip='plop',stitch='paper')
CONTACT = {'carve':6,'stack':7,'freeze':5,'drip':5,'unfold':4,'rise':3,'grow':3,'stitch':4,'pour':1,'drift':2}
def pick(words, pal, i):
    w = words.lower(); shape, col = next((s, c) for k, s, c in KIT if re.search(k, w))
    return dict(shape=shape, count=[14, 14, 10][i], color=col or next((c for k, c in COL if re.search(k, w)), [pal['pop'], pal['mid'], pal['light']][i]))
def main():
    out = []; rig = dict(re.findall(r'(?m)^\| (\d\d) \| [^|]+ \| `[^`]+` \| [^|]+ \| (\w+) \|', M))
    for no, name, slug, region, path, b in parks():
        B = block(no); n = int(no); f = lambda k: re.search(rf'(?m)^- \*\*{k}:\*\* (.*)$', B)[1].strip()
        pal = dict(zip(('sky', 'light', 'mid', 'deep', 'pop'), re.findall(r'#[0-9A-Fa-f]{6}', f('Palette'))))
        tier = {'1': 'simple', '2': 'standard', '3': 'complex'}[re.search(r'Tier (\d)', B)[1]]
        plate = re.search(r'`([^`]+)`', f('Plate'))[1].split(' / '); plate = [re.sub(r'–\s*$', '–', s.strip()) for s in plate]
        d = f'{OUT}/{slug}'; r = json.load(open(f'{ROOT}/assets/parks/{slug}/review.json'))
        scene = 'custom' if os.path.exists(d + '/scene.js') else 'layers' if os.path.exists(d + '/scene.json') else 'still'
        words = [w.strip() for w in f('Celebration kit').split(',')]; bed, gag, end = SND[n]; R = rig[no]
        kit = [pick(w, pal, i) for i, w in enumerate(words[:3])] + [dict(shape='star', count=6, color=GOLD)]
        c = CONTACT[R]; build = [[round(1.25 + 1.7 * i / c, 2), RIG[R], .22] for i in range(c)]
        own = json.load(open(d + '/scene.json'))['sounds'] if scene == 'layers' else []
        snd = FRAME + build + own + [[6.64, 'thunk', .6 if n == 7 else 1], [6.9, 'chime', .22], [7.1, end, .4]]
        p = dict(slug=slug, number=n, name=name, region=region, plate=plate, plateLine=f'NATIONAL PARK · № {no}', message=f('Unlock message').strip('"'), tier=tier, rig=R, quiet=n == 7, palette=pal, scene=scene, kit=kit, keepsake=0, bed=bed, sounds=sorted(snd))
        if no == '50': p.update(eyebrow='NATIONAL PARK OF')
        if no == '01':
            p.update(plateLine='NATIONAL PARK  ·  № 01', lines=['You’re right on time.', 'So was the geyser. Eventually.'], keepsake=3,
              kit=[dict(shape=s, count=c, color='#4b7c57') for s, c in (('steam', 12), ('bead', 18), ('ringRibbon', 12), ('sprig', 8), ('star', 6))],
              sounds=[[.95,'paper',.5],[2.08,'step',.3],[2.32,'step',.3],[2.56,'step',.3],[2.82,'step',.3],[3.5,'knock',.5],[3.75,'knock',.4],[3.9,'knock',.4],[4.17,'knock',.75],[4.9,'knock',.4],[4.98,'tick',.4],[5.08,'tick',.4],[5.15,'creak',.3],[5.34,'puff',.35],[6.22,'sneeze',.6],[6.64,'thunk',1],[6.9,'chime',.22],[7.1,'whoosh',.5]])
            p['bed'] = 'wind'
        if b: p['plan'] = dict(missing=re.search(r'\*\*Missing:\*\* (.*?)\. \*\*Hint', b)[1], sillyMoment=re.sub(r'\*\*', '', field(b, 'Silly moment')), sillySound=gag)
        p['review'] = dict(cultural=r['culturalReviewStatus'], fact=r['factReviewStatus'])
        out.append(p)
    out.sort(key=lambda p: p['number']); assert len(out) == len(SND)
    json.dump(out, open(OUT + '/parks.json', 'w'), indent=1, ensure_ascii=False); print('parks', len(out), {s: sum(p['scene'] == s for p in out) for s in ('custom', 'layers', 'still')})
if __name__ == '__main__': main()
