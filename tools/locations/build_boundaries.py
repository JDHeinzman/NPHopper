"""Builds prototypes/park-boundaries.js, the park outlines the check-in rule uses, from boundaries published by the National Park Service.

  pip install shapely
  python3 tools/locations/build_boundaries.py [folder to keep the downloads in]

Source: github.com/nationalparkservice/data, base_data/boundaries/parks (public domain). The files date from about 2008 to 2013.
Where a park has grown a lot since, a newer outline is kept in this folder as <code>.geojson and used instead. So far that is Ocmulgee Mounds.
Each outline is simplified to within about 45 metres. app.js allows 250 metres around it, which more than covers that.
"""
import concurrent.futures as cf, json, math, os, sys, tempfile, urllib.request
from shapely import make_valid
from shapely.geometry import Point, Polygon
from shapely.ops import unary_union

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../..')
SOURCE = 'https://raw.githubusercontent.com/nationalparkservice/data/gh-pages/base_data/boundaries/parks/%s.geojson'
TOLERANCE, SMALLEST_PART, SMALLEST_GAP = 45, .01, .5  # metres, km2, km2: tinier islets are dropped, and tinier private plots inside a park count as the park
CODES = {
    'Acadia': 'acad', 'Arches': 'arch', 'Badlands': 'badl', 'Big Bend': 'bibe', 'Biscayne': 'bisc', 'Black Canyon of the Gunnison': 'blca', 'Bryce Canyon': 'brca', 'Canyonlands': 'cany',
    'Capitol Reef': 'care', 'Carlsbad Caverns': 'cave', 'Channel Islands': 'chis', 'Chiricahua': 'chir', 'Congaree': 'cong', 'Crater Lake': 'crla', 'Cuyahoga Valley': 'cuva', 'Death Valley': 'deva',
    'Denali': 'dena', 'Dry Tortugas': 'drto', 'Everglades': 'ever', 'Gates of the Arctic': 'gaar', 'Gateway Arch': 'jeff', 'Glacier Bay': 'glba', 'Glacier': 'glac', 'Grand Canyon': 'grca',
    'Grand Teton': 'grte', 'Great Basin': 'grba', 'Great Sand Dunes': 'grsa', 'Great Smoky Mountains': 'grsm', 'Guadalupe Mountains': 'gumo', 'Haleakalā': 'hale', 'Hawaiʻi Volcanoes': 'havo',
    'Hot Springs': 'hosp', 'Indiana Dunes': 'indu', 'Isle Royale': 'isro', 'Joshua Tree': 'jotr', 'Katmai': 'katm', 'Kenai Fjords': 'kefj', 'Kings Canyon': 'kica', 'Kobuk Valley': 'kova',
    'Lake Clark': 'lacl', 'Lassen Volcanic': 'lavo', 'Mammoth Cave': 'maca', 'Mesa Verde': 'meve', 'Mount Rainier': 'mora', 'National Park of American Samoa': 'npsa', 'New River Gorge': 'neri',
    'North Cascades': 'noca', 'Ocmulgee Mounds': 'ocmu', 'Olympic': 'olym', 'Petrified Forest': 'pefo', 'Pinnacles': 'pinn', 'Redwood': 'redw', 'Rocky Mountain': 'romo', 'Saguaro': 'sagu', 'Sequoia': 'sequ', 'Shenandoah': 'shen',
    'Theodore Roosevelt': 'thro', 'Virgin Islands': 'viis', 'Voyageurs': 'voya', 'White Sands': 'whsa', 'Wind Cave': 'wica', 'Wrangell–St. Elias': 'wrst', 'Yellowstone': 'yell', 'Yosemite': 'yose', 'Zion': 'zion',
}
# Offices the park owns well away from the park itself. Being there is not being in the park.
OFFICES = {'drto': (24.5666, -81.7559, 'Key West'), 'chis': (34.2486, -119.2666, 'Ventura harbor'), 'mora': (46.7544, -122.1189, 'Tahoma Woods'), 'lavo': (40.3463, -121.6101, 'Mineral')}

# The park's own visitor areas that sit just outside its boundary, added as small circles. Positions are the Park Service's own.
WELCOME = {
    'indu': [(41.633349, -87.053762, 'Indiana Dunes Visitor Center')], 'wrst': [(62.019581, -145.372055, 'Copper Center Visitor Center')],
    'ever': [(25.846953, -81.385236, 'Marjory Stoneman Douglas Visitor Center')], 'noca': [(48.666083, -121.264282, 'North Cascades Visitor Center')],
    'olym': [(47.916170, -124.639160, 'Rialto Beach')],
}


def fetch(code, folder):
    newer = os.path.join(os.path.dirname(os.path.abspath(__file__)), code + '.geojson'); path = newer if os.path.exists(newer) else os.path.join(folder, code + '.geojson')
    if not os.path.exists(path):
        with urllib.request.urlopen(SOURCE % code, timeout=60) as r: data = r.read()
        with open(path, 'wb') as f: f.write(data)
    with open(path) as f: d = json.load(f)
    return d.get('features', [d])


def parts(shape): return [p for p in getattr(shape, 'geoms', [shape]) if p.geom_type == 'Polygon']


def outline(features, code):
    """Rings in metres from a middle point. Overlapping rings cancel, so gaps and separate parts both come out right."""
    polys = [p for f in features for p in ([f['geometry']['coordinates']] if f['geometry']['type'] == 'Polygon' else f['geometry']['coordinates'])]
    ys = [c[1] for p in polys for r in p for c in r]; xs = [c[0] for p in polys for r in p for c in r]
    lat, lon = (min(ys) + max(ys)) / 2, (min(xs) + max(xs)) / 2; kx, ky = 111320 * math.cos(math.radians(lat)), 110950
    flat = lambda c: ((c[0] - lon) * kx, (c[1] - lat) * ky)
    whole = []
    for p in polys:
        shape = None
        for r in p:
            ring = make_valid(Polygon([flat(c) for c in r])); shape = ring if shape is None else shape.symmetric_difference(ring)
        whole.append(shape)
    every = parts(unary_union(whole))
    kept = [Polygon(p.exterior, [h for h in p.interiors if Polygon(h).area > SMALLEST_GAP * 1e6]) for p in every if p.area > SMALLEST_PART * 1e6]
    if code in OFFICES:
        x, y = flat((OFFICES[code][1], OFFICES[code][0])); kept = [p for p in kept if math.hypot(p.centroid.x - x, p.centroid.y - y) > 1000]
    kept += [Point(flat((lon_, lat_))).buffer(150, 3) for lat_, lon_, _ in WELCOME.get(code, [])]
    rings = [r for p in parts(unary_union([p.simplify(TOLERANCE if p.area > 1e5 else 5) for p in kept])) for r in [p.exterior, *p.interiors]]
    return [[(round((y / ky + lat) * 1e4), round((x / kx + lon) * 1e4)) for x, y in r.coords[:-1]] for r in rings]


def pack(ring):
    """Each corner as the step from the one before, in ten-thousandths of a degree, base 36."""
    digits = '0123456789abcdefghijklmnopqrstuvwxyz'
    def b36(n):
        s = ''; m = abs(n)
        while True:
            s = digits[m % 36] + s; m //= 36
            if not m: return ('-' if n < 0 else ' ') + s
    out, la, lo = '', 0, 0
    for a, b in ring: out += b36(a - la) + b36(b - lo); la, lo = a, b
    return out.strip()


def main():
    folder = sys.argv[1] if len(sys.argv) > 1 else tempfile.mkdtemp()
    with cf.ThreadPoolExecutor(8) as pool: got = dict(zip(CODES, pool.map(lambda c: fetch(c, folder), CODES.values())))
    lines, corners = [], 0
    for name, code in CODES.items():
        rings = [r for r in outline(got[name], code) if len(set(r)) > 2]; corners += sum(map(len, rings))
        lines.append(f' {json.dumps(name, ensure_ascii=False)}:{json.dumps([pack(r) for r in rings])}')
    with open(os.path.join(ROOT, 'prototypes/park-boundaries.js'), 'w') as f:
        f.write('// Park outlines for check-in, simplified from boundaries published by the National Park Service (public domain, about 2008 to 2013; Ocmulgee Mounds from the U.S. Geological Survey, 2026).\n'
                '// Built by tools/locations/build_boundaries.py, so do not edit by hand. Not for legal or navigation use.\n'
                'window.NPHopperParkBoundaries = {\n' + ',\n'.join(lines) + '\n};\n')
    print(len(lines), 'parks,', corners, 'corners')


main()
