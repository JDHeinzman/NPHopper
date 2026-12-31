const parks = [
  ['Acadia','Maine'],['Arches','Utah'],['Badlands','South Dakota'],['Big Bend','Texas'],['Biscayne','Florida'],['Black Canyon of the Gunnison','Colorado'],['Bryce Canyon','Utah'],['Canyonlands','Utah'],['Capitol Reef','Utah'],['Carlsbad Caverns','New Mexico'],['Channel Islands','California'],['Chiricahua','Arizona'],['Congaree','South Carolina'],['Crater Lake','Oregon'],['Cuyahoga Valley','Ohio'],['Death Valley','California · Nevada'],['Denali','Alaska'],['Dry Tortugas','Florida'],['Everglades','Florida'],['Gates of the Arctic','Alaska'],['Gateway Arch','Missouri · Illinois'],['Glacier Bay','Alaska'],['Glacier','Montana'],['Grand Canyon','Arizona'],['Grand Teton','Wyoming'],['Great Basin','Nevada'],['Great Sand Dunes','Colorado'],['Great Smoky Mountains','North Carolina · Tennessee'],['Guadalupe Mountains','Texas'],['Haleakalā','Hawaii'],['Hawaiʻi Volcanoes','Hawaii'],['Hot Springs','Arkansas'],['Indiana Dunes','Indiana'],['Isle Royale','Michigan'],['Joshua Tree','California'],['Katmai','Alaska'],['Kenai Fjords','Alaska'],['Kings Canyon','California'],['Kobuk Valley','Alaska'],['Lake Clark','Alaska'],['Lassen Volcanic','California'],['Mammoth Cave','Kentucky'],['Mesa Verde','Colorado'],['Mount Rainier','Washington'],['National Park of American Samoa','American Samoa'],['New River Gorge','West Virginia'],['North Cascades','Washington'],['Ocmulgee Mounds','Georgia'],['Olympic','Washington'],['Petrified Forest','Arizona'],['Pinnacles','California'],['Redwood','California'],['Rocky Mountain','Colorado'],['Saguaro','Arizona'],['Sequoia','California'],['Shenandoah','Virginia'],['Theodore Roosevelt','North Dakota'],['Virgin Islands','U.S. Virgin Islands'],['Voyageurs','Minnesota'],['White Sands','New Mexico'],['Wind Cave','South Dakota'],['Wrangell–St. Elias','Alaska'],['Yellowstone','Idaho · Montana · Wyoming'],['Yosemite','California'],['Zion','Utah']
].map(([name,state], index) => ({ number:index + 1, name, state, slug:name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,'') }));

const numberByName = { 'Yellowstone':1,'Sequoia':2,'Yosemite':3,'Mount Rainier':4,'Crater Lake':5,'Wind Cave':6,'Mesa Verde':7,'Glacier':8,'Rocky Mountain':9,'Hawaiʻi Volcanoes':10,'Lassen Volcanic':11,'Denali':12,'Acadia':13,'Grand Canyon':14,'Zion':15,'Hot Springs':16,'Bryce Canyon':17,'Grand Teton':18,'Carlsbad Caverns':19,'Great Smoky Mountains':20,'Shenandoah':21,'Olympic':22,'Kings Canyon':23,'Isle Royale':24,'Mammoth Cave':25,'Big Bend':26,'Everglades':27,'Virgin Islands':28,'Haleakalā':29,'Petrified Forest':30,'Canyonlands':31,'North Cascades':32,'Redwood':33,'Arches':34,'Capitol Reef':35,'Guadalupe Mountains':36,'Voyageurs':37,'Badlands':38,'Theodore Roosevelt':39,'Channel Islands':40,'Biscayne':41,'Gates of the Arctic':42,'Glacier Bay':43,'Katmai':44,'Kenai Fjords':45,'Kobuk Valley':46,'Lake Clark':47,'Wrangell–St. Elias':48,'Great Basin':49,'National Park of American Samoa':50,'Dry Tortugas':51,'Saguaro':52,'Death Valley':53,'Joshua Tree':54,'Black Canyon of the Gunnison':55,'Cuyahoga Valley':56,'Congaree':57,'Great Sand Dunes':58,'Pinnacles':59,'Gateway Arch':60,'Indiana Dunes':61,'White Sands':62,'New River Gorge':63,'Chiricahua':64,'Ocmulgee Mounds':65 };
parks.forEach((park) => { park.number = numberByName[park.name] || park.number; });
const assetSlugs = { 'National Park of American Samoa':'american-samoa', 'Haleakalā':'haleakala', 'Hawaiʻi Volcanoes':'hawaii-volcanoes' };
const ceremonies = 'prototypes/animations/';
// still.webp is the approved still, saved at phone size. The full-size original stays in assets/parks/<park>/source/.
parks.forEach((park) => { park.slug = assetSlugs[park.name] || park.slug; park.image = `${ceremonies}${park.slug}/still.webp`; });
// Unlock messages, sounds and motion for every park, built from the storyboards.
const ceremonyData = fetch(`${ceremonies}parks.json`).then((r) => { if (!r.ok) throw new Error('Ceremony data not found'); return r.json(); });
ceremonyData.catch(() => {});
// Only earned parks ever have their picture requested or named in the page.
const defaultMessage = (park) => `The ${park.name} portrait found its hook. That one counts.`;

const saved = (key, empty) => { try { return JSON.parse(localStorage.getItem(key)) || empty; } catch { return empty; } };
const known = (names) => Array.isArray(names) ? parks.map((p) => p.name).filter((name) => names.includes(name)) : [];
// Parks visited before NPHopper. Everyone is asked once, at setup, and those portraits hang from then on. settings.js can answer for the owner of a copy instead.
const { beenBefore:ownerList = [], revealBeenBefore:reveal = false } = window.NPHopperSettings || {}, listed = new Set(known(ownerList));
const state = { sort:'number', filter:'all' };
// Park numbers only ever go up, so a wall remembers the highest one it has been asked about. Walls from before this was recorded were asked about the first 64.
const newest = Math.max(...parks.map((p) => p.number)), askedUpTo = (n) => Number.isInteger(n) ? Math.min(n, newest) : 64;
function readState() {
  const unlocks = saved('nphopper-unlocks', {}), past = saved('nphopper-past', null);
  state.unlocks = unlocks; state.settled = listed.size > 0 || Boolean(past); state.chosen = new Set(known(past?.parks)); state.asked = past ? askedUpTo(past.asked) : 0;
  state.earned = known(saved('nphopper-earned', [])).filter((name) => Boolean(unlocks[name])); // a name with no check-in record does not count
  state.fresh = listed.size || !past ? [] : parks.filter((p) => p.number > state.asked && !checkedIn(p) && !state.chosen.has(p.name)); // added since setup, and not asked about yet
}
const checkedIn = (park) => state.earned.includes(park.name);
readState();
const $ = (id) => document.getElementById(id);
const wall = $('wall');
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const states = (park) => park.state.replaceAll(' · ', '\u00a0· '); // a list never starts a line with its dot
const two = (n) => String(n).padStart(2, '0');
const catalogue = (n) => `<span class="unseen">Number ${n}</span><span aria-hidden="true">N<i class="no">o</i>${two(n)}</span>`;
const isEarned = (park) => checkedIn(park) || state.chosen.has(park.name) || (reveal && listed.has(park.name)); // hung on the wall
const beenBefore = (park) => (state.chosen.has(park.name) || listed.has(park.name)) && !checkedIn(park);
const unlockDate = (park) => { const at = state.unlocks[park.name]?.unlockedAt; return at ? new Intl.DateTimeFormat(undefined, { dateStyle:'long' }).format(new Date(at)) : ''; };

const dateLine = (park) => unlockDate(park) ? `Unlocked ${unlockDate(park)}` : checkedIn(park) ? 'Arrival recorded' : 'Visited before NPHopper';

/* ---- The wall ---- */
const hook = '<svg class="hook" aria-hidden="true"><use href="#hook"/></svg>';
const wire = '<svg class="wire" viewBox="0 0 60 26" preserveAspectRatio="none" aria-hidden="true"><path d="M30 1L2 26M30 1l28 25" fill="none" stroke="#1c120a" stroke-opacity=".55" stroke-width="3" transform="translate(1.5 2)"/><path d="M30 1L2 26M30 1l28 25" fill="none" stroke="#c39a52" stroke-width="1.700"/></svg>';
function place(park) {
  const earned = isEarned(park), before = beenBefore(park), lean = ((park.number * 37) % 11 - 5) * .16; // hung by hand, so never perfectly level
  const says = `${park.name}, ${park.state}, number ${park.number}. ${earned ? `Hung. ${dateLine(park)}` : before ? 'Been before NPHopper. Still locked' : 'Empty hook. Locked'}`;
  const spot = earned
    ? `<span class="swing" style="--lean:${lean.toFixed(2)}deg">${wire}<span class="badge"><span class="cut"><img src="${park.image}" alt="" width="1122" height="1402" loading="lazy" decoding="async"><canvas width="1" height="1"></canvas><span class="parcel"></span></span><b><span>N<i class="no">o</i>${two(park.number)}</span></b></span></span>${hook}`
    : `<i class="ghost"></i>${hook}${before ? '<span class="tag-wrap"><span class="tag">Been before</span></span>' : ''}<span class="ghost-number">N<i class="no">o</i>${two(park.number)}</span>`;
  return `<li class="place ${earned ? 'earned' : before ? 'before' : 'empty'}"><button data-park="${park.number}" aria-label="${says}"><span class="spot" aria-hidden="true">${spot}</span><span class="nameplate" aria-hidden="true"><strong>${park.name}</strong><small>${states(park)}</small></span></button></li>`;
}
const shows = { all:() => true, earned:isEarned };
function render() {
  const order = state.sort === 'name' ? (a, b) => a.name.localeCompare(b.name) : (a, b) => a.number - b.number;
  const rows = [...parks].sort(order).filter(shows[state.filter]), hung = parks.filter(isEarned).length, left = parks.length - hung;
  wall.innerHTML = rows.map(place).join('');
  $('bare').hidden = rows.length > 0;
  $('bare').textContent = 'Nothing hangs here yet. Reach a park, check in, and the first portrait will see itself up.';
  $('earnedCount').textContent = hung; $('hookCount').textContent = parks.length;
  $('tally').innerHTML = [...parks].sort((a, b) => a.number - b.number).map((park) => `<i${isEarned(park) ? ' class="hung"' : ''}></i>`).join('');
  $('remark').textContent = !hung ? 'All these hooks. Pick a direction.' : left ? `${left} ${left === 1 ? 'hook' : 'hooks'} still waiting.` : 'That’s all of them. For now.';
  document.querySelectorAll('#filters button').forEach((b) => { b.setAttribute('aria-pressed', b.dataset.filter === state.filter); b.querySelector('b').textContent = parks.filter(shows[b.dataset.filter]).length; });
  showSlip();
  watchSwing(); wakePortraits();
}
// A picture that cannot be fetched (unlocked somewhere with no signal) waits on its hook in brown paper until it arrives.
wall.addEventListener('error', (event) => { if (event.target.tagName === 'IMG') event.target.closest('.badge').classList.add('away'); }, true);
window.addEventListener('online', () => { if (wall.querySelector('.away')) render(); });
// Portraits give one small swing as they come into view and then hang still, so an idle wall costs no battery.
let swings = null;
function watchSwing() {
  swings?.disconnect(); if (calm.matches || !('IntersectionObserver' in window)) return;
  swings = new IntersectionObserver((seen) => seen.forEach(({ isIntersecting, target }) => target.classList.toggle('stir', isIntersecting)), { threshold:.35 });
  wall.querySelectorAll('.earned').forEach((tile) => swings.observe(tile));
}
// Hung portraits keep the same quiet movement on the wall that they have after a ceremony. The code for it is only fetched once something hangs.
let liveWall = null;
async function wakePortraits() {
  const hung = [...wall.querySelectorAll('.earned')]; if (!hung.length && !liveWall) return;
  try { liveWall ||= import(`./${ceremonies}player/wall.js`).then((m) => m.createLiveWall({ base:ceremonies, calm, busy:() => Boolean(document.querySelector('dialog[open]')) })); (await liveWall)?.hang(hung.filter((tile) => tile.isConnected).map((tile) => { const number = Number(tile.firstElementChild.dataset.park); return { canvas:tile.querySelector('canvas'), img:tile.querySelector('img'), number, slug:parks.find((p) => p.number === number).slug }; })); }
  catch { liveWall = null; } // no signal yet: the portraits hang still
}
document.querySelectorAll('dialog').forEach((sheet) => sheet.addEventListener('close', async () => (await liveWall?.catch(() => null))?.wake()));
wall.addEventListener('click', (event) => { const tile = event.target.closest('[data-park]'); if (tile) openCeremony(tile.dataset.park); });
$('filters').addEventListener('click', (event) => { const tab = event.target.closest('button'); if (tab) { state.filter = tab.dataset.filter; render(); } });
$('sortSelect').onchange = (event) => { state.sort = event.target.value; render(); };

/* ---- Sheets: native dialogs, so focus, Escape and the back of the page are handled by the browser ---- */
const show = (sheet) => { if (!sheet.open) sheet.showModal(); sheet.scrollTop = 0; };
document.querySelectorAll('dialog').forEach((sheet) => sheet.addEventListener('click', (event) => {
  if (event.target.closest('[data-close]') || (event.target === sheet && sheet.classList.contains('sheet'))) sheet.close();
}));

/* ---- A locked park ---- */
function showLockedPark(park) {
  const before = beenBefore(park);
  $('lockedNumber').innerHTML = catalogue(park.number); $('lockedName').textContent = park.name; $('lockedState').textContent = states(park);
  $('lockedCopy').textContent = 'This hook is empty. The portrait is waiting for you to check in from inside the park. Then it will come and hang itself.';
  $('lockedVisited').textContent = before ? 'You’ve marked this one as visited before NPHopper. We believe you, but it stays locked until NPHopper records a visit.' : '';
  $('lockedTag').hidden = !before;
  show($('lockedSheet'));
}
$('lockedCheckIn').onclick = () => { $('lockedSheet').close(); openRegister(); };

/* ---- The ceremony, and every replay ---- */
let ceremonyPark = null, player = null, opening = 0, soundOn = localStorage.getItem('nphopper-sound') !== 'off';
const showSound = () => { $('soundButton').textContent = soundOn ? 'Sound on' : 'Sound off'; $('soundButton').setAttribute('aria-pressed', soundOn); };
function ceremonyStage(stage) { // loading, playing, done, still (no animation: show the finished badge) or away (no picture on this phone yet)
  $('ceremony').dataset.stage = stage;
  $('replayButton').textContent = stage === 'playing' ? 'Skip' : stage === 'away' ? 'Look again' : 'Play it again';
  $('replayButton').hidden = stage === 'loading' || stage === 'still';
  $('soundButton').hidden = stage === 'still' || stage === 'away';
  $('ceremonyBadge').hidden = stage !== 'still';
  if (stage === 'done' || stage === 'still' || stage === 'away') $('ceremony').classList.add('landed');
}
const hasPicture = (park) => new Promise((yes) => { const img = $('ceremonyBadge'); img.onload = () => yes(true); img.onerror = () => yes(false); img.src = park.image; });
async function openCeremony(number, first = false) {
  const park = parks.find((p) => p.number === Number(number)); if (!park) return;
  if (!isEarned(park)) { showLockedPark(park); return; }
  const id = ++opening; player?.destroy(); player = null; ceremonyPark = park;
  $('ceremonyBadge').removeAttribute('src'); $('ceremonyBadge').alt = `${park.name} badge`;
  $('ceremonyNumber').innerHTML = catalogue(park.number); $('ceremonyName').textContent = park.name; $('ceremonyState').textContent = states(park);
  $('ceremonyDate').textContent = dateLine(park);
  $('ceremonyMessage').textContent = ''; $('ceremonySay').textContent = '';
  $('ceremony').classList.toggle('first', first); $('ceremony').classList.remove('landed');
  showSound(); ceremonyStage('loading'); show($('ceremony'));
  let message = defaultMessage(park);
  try {
    const own = (await ceremonyData).find((p) => p.slug === park.slug); message = own.message;
    const { createCeremony } = await import(`./${ceremonies}player/ceremony.js`);
    if (id !== opening) return;
    const made = await createCeremony($('ceremonyCanvas'), { park:own, base:ceremonies, sound:soundOn, prompt:'',
      onLanded:() => { if (id === opening) $('ceremony').classList.add('landed'); },
      onDone:() => { if (id !== opening) return; ceremonyStage('done'); $('ceremonySay').textContent = `${park.name}, number ${park.number}. ${message}`; } });
    if (id !== opening) { made.destroy(); return; }
    if (made.status === 'missing-art') { made.destroy(); throw new Error('Badge picture not found'); }
    player = made; ceremonyStage('playing'); player.play();
  } catch (error) {
    if (id !== opening) return;
    console.warn('Showing the finished badge instead of the ceremony:', error.message);
    const here = await hasPicture(park); if (id !== opening) return;
    $('ceremonyMessage').textContent = here ? message : 'Your visit is safely recorded. The portrait itself is still on its way and will arrive when your phone is back online.';
    ceremonyStage(here ? 'still' : 'away');
  }
}
$('ceremony').addEventListener('close', () => {
  if ($('ceremony').open) return; // already reopened for another park
  opening++; player?.destroy(); player = null; $('ceremonyBadge').removeAttribute('src');
  wall.querySelector(`[data-park="${ceremonyPark?.number}"]`)?.focus({ preventScroll:!$('ceremony').classList.contains('first') });
});
$('replayButton').onclick = () => {
  if ($('ceremony').dataset.stage === 'away') { openCeremony(ceremonyPark.number); render(); return; }
  if (!player) return;
  if (player.running) player.skip(); else { $('ceremonySay').textContent = ''; ceremonyStage('playing'); player.play(); }
};
$('soundButton').onclick = () => { soundOn = !soundOn; localStorage.setItem('nphopper-sound', soundOn ? 'on' : 'off'); player?.set({ sound:soundOn }); showSound(); };
window.addEventListener('resize', () => player?.resize());

/* ---- The visitors' register: the location gate. A badge unlocks only when the phone is sure it is in that park: the whole circle it might be standing in
   has to fit inside the park's own boundary, give or take the 250 metres that cover entrances and the simplified outline. ---- */
const EDGE = 250, NORTH = 110950, EAST = 111320, rad = Math.PI / 180;
const metersApart = (a, b) => { const x = Math.sin((b[0] - a[0]) * rad / 2) ** 2 + Math.cos(a[0] * rad) * Math.cos(b[0] * rad) * Math.sin((b[1] - a[1]) * rad / 2) ** 2; return 2 * 6371000 * Math.asin(Math.min(1, Math.sqrt(x))); };
let outlines = null; // unpacked the first time someone checks in: each corner is stored as the step from the one before
const unpack = (packed) => { let lat = 0, lon = 0; const steps = packed.split(/(?=[ -])/).map((n) => parseInt(n, 36)), ring = []; for (let i = 0; i < steps.length; i += 2) ring.push([(lat += steps[i]) / 1e4, (lon += steps[i + 1]) / 1e4]); return ring; };
// Metres from the park's boundary: negative inside it, positive outside.
function metersOutside({ latitude, longitude }, rings) {
  const east = EAST * Math.cos(latitude * rad), turn = 360 * Math.round((longitude - rings[0][0][1]) / 360), at = ([lat, lon]) => [(lon + turn - longitude) * east, (lat - latitude) * NORTH];
  let inside = false, near = Infinity, spot = null;
  for (const ring of rings) for (let i = 0, a = at(ring[ring.length - 1]); i < ring.length; i++) {
    const b = at(ring[i]), dx = b[0] - a[0], dy = b[1] - a[1];
    if ((a[1] > 0) !== (b[1] > 0) && a[0] - a[1] * dx / dy > 0) inside = !inside;
    const along = Math.max(0, Math.min(1, -(a[0] * dx + a[1] * dy) / (dx * dx + dy * dy || 1))), x = a[0] + along * dx, y = a[1] + along * dy, d = x * x + y * y;
    if (d < near) { near = d; spot = [y / NORTH + latitude, x / east + longitude]; }
    a = b;
  }
  return inside ? -Math.sqrt(near) : metersApart([latitude, longitude], spot);
}
function parksByDistance({ coords }) {
  outlines ||= new Map(parks.map((park) => [park, window.NPHopperParkBoundaries[park.name].map(unpack)]));
  return parks.map((park) => ({ park, out:metersOutside(coords, outlines.get(park)) })).sort((a, b) => a.out - b.out);
}
function findArrival(position) {
  const [best, next] = parksByDistance(position), { accuracy } = position.coords;
  const sure = best.out + accuracy <= EDGE, onlyOne = best.out + accuracy <= 0 || next.out - accuracy > 0; // Sequoia and Kings Canyon share a border
  return sure && onlyOne ? best : null;
}
const couldBeInside = (position) => parksByDistance(position)[0].out - position.coords.accuracy <= EDGE;
const far = (meters) => { const miles = meters / 1609.344; return miles < 10 ? `${Math.max(.1, miles).toFixed(1)} miles` : `${Math.round(miles).toLocaleString()} miles`; };
let stopLooking = () => {};
function entry(heading, copy, button = 'Try again') { $('registerHead').textContent = heading; $('registerCopy').textContent = copy; $('useLocationButton').textContent = button; $('useLocationButton').disabled = false; }
function parkLine(text, blank = true) { $('registerPark').textContent = text; $('registerPark').classList.toggle('blank', blank); }
function openRegister() {
  stopLooking();
  $('registerDate').textContent = new Intl.DateTimeFormat(undefined, { dateStyle:'long' }).format(new Date()); parkLine('not signed yet');
  entry('Are you standing in a park?', 'Step outside where you can see some sky, then let your phone work out where you are. If it’s sure, the portrait is yours.', 'Find where I am');
  show($('register'));
}
function unlockPark(arrival, position) {
  const park = arrival.park, again = checkedIn(park);
  if (!again) { // the first visit is the one on the label; signing twice never rewrites it
    const unlocks = { ...state.unlocks, [park.name]:{ unlockedAt:new Date().toISOString(), latitude:position.coords.latitude, longitude:position.coords.longitude, accuracy:Math.round(position.coords.accuracy), source:'gps-offline' } }, earned = [...state.earned, park.name];
    // Saved before anything is celebrated
    localStorage.setItem('nphopper-unlocks', JSON.stringify(unlocks)); localStorage.setItem('nphopper-earned', JSON.stringify(earned));
    state.unlocks = unlocks; state.earned = earned; render();
  }
  $('register').close(); openCeremony(park.number, !again);
}
function arrived(position) {
  const arrival = findArrival(position), { accuracy } = position.coords;
  if (arrival) {
    parkLine(arrival.park.name, false);
    try { unlockPark(arrival, position); } catch { entry('Found you, but the page won’t take ink', 'This phone wouldn’t save your visit, so nothing has been hung. Free up a little storage or leave private browsing, then try again.'); }
    return;
  }
  const [near] = parksByDistance(position);
  if (couldBeInside(position)) entry('Close, but your phone isn’t sure', `It can only place you to within ${far(accuracy)}. Find open sky, hold still for a minute and try again. The badge stays locked until your phone is certain.`);
  else entry('No park just here', `You’re not inside a national park yet. The nearest is ${near.park.name}, about ${far(near.out)} away.`);
}
function lost(error) {
  if (error.code === 1) entry('Your phone is keeping it to itself', 'NPHopper isn’t allowed to see your location, so the register can’t be signed. Turn on location for this page in your phone’s settings, then try again.');
  else entry('Can’t get a clear fix yet', 'Cliffs, canyons and thick trees can hide the satellites. Move somewhere more open, wait a minute and try again. The badge stays locked for now, and it isn’t going anywhere.');
}
$('checkInButton').onclick = openRegister;
$('useLocationButton').onclick = () => {
  if (!navigator.geolocation) { entry('This device can’t tell where it is', 'The register needs a location before it can be signed. Try again from a phone.'); return; }
  stopLooking();
  parkLine('looking…'); entry('Looking up at the satellites…', 'This can take a little while when there’s no signal. Hold still if you can.', 'Looking…'); $('useLocationButton').disabled = true;
  // A first fix is often rough, so keep looking for up to half a minute and stop as soon as the answer is certain either way.
  let best = null, watch, timer, looking = true;
  stopLooking = () => { looking = false; navigator.geolocation.clearWatch(watch); clearTimeout(timer); };
  const settle = (act, result) => { if (!looking || !$('register').open) return; stopLooking(); parkLine('not signed yet'); act(result); };
  const giveUp = () => (best ? settle(arrived, best) : settle(lost, { code:3 }));
  watch = navigator.geolocation.watchPosition((position) => {
    if (!best || position.coords.accuracy <= best.coords.accuracy) best = position;
    if (findArrival(position) || !couldBeInside(position)) settle(arrived, position);
  }, (error) => {
    if (error.code === 1) settle(lost, error); else if (error.code === 3) giveUp();
    else if (!best && looking) { clearTimeout(timer); timer = setTimeout(giveUp, 10000); } // no fix right now: it may still come
  }, { enableHighAccuracy:true, timeout:30000, maximumAge:0 });
  if (looking) timer = setTimeout(giveUp, 30000);
};
$('register').addEventListener('close', () => stopLooking());

/* ---- Setup, asked once: which parks were visited before NPHopper? After this only a check-in fills a hook, unless the whole wall is started over.
   When a national park is added later, the same page asks once more, about that park alone. ---- */
const count = (n, one, many = one + 's') => `${n} ${n === 1 ? one : many}`;
const lasting = () => { navigator.storage?.persist?.().catch(() => {}); }; // asks the browser not to clear the wall by itself
let ticked = new Set();
function setupStep(sure) { $('setupPick').hidden = sure; $('setupSure').hidden = !sure; $('setup').scrollTop = 0; if ($('setup').open) $(sure ? 'sureTitle' : 'setupTitle').focus({ preventScroll:true }); }
const showTicked = () => { $('setupNext').textContent = ticked.size ? `Hang ${count(ticked.size, 'portrait')}` : state.fresh.length === 1 ? 'Not yet' : 'None yet'; };
const answered = () => state.settled && !state.fresh.length;
function openSetup() {
  if (answered()) return;
  const added = state.settled && state.fresh, one = added.length === 1; ticked = new Set([...ticked].filter((name) => !added || added.some((p) => p.name === name)));
  $('setupTitle').textContent = !added ? 'Been to any already?' : one ? 'A new national park!' : `${added.length} new national parks!`;
  $('setupCopy').textContent = !added ? 'Tick the national parks you’ve been to before. Their portraits go up straight away. Every other hook waits until you check in from the park.'
    : one ? `${added[0].name} has joined the wall since you set it up. Been there already? Tick it, and its portrait goes up straight away. If not, its hook waits until you check in from the park.`
    : 'These have joined the wall since you set it up. Been to any already? Tick them, and their portraits go up straight away. The other hooks wait until you check in from the park.';
  $('setupUsed').hidden = Boolean(added);
  $('roll').innerHTML = [...(added || parks)].sort((a, b) => a.name.localeCompare(b.name)).map((park) => `<li><label><input type="checkbox" value="${park.number}"${checkedIn(park) ? ' checked disabled' : ticked.has(park.name) ? ' checked' : ''}><span><b>${park.name}</b><small>${checkedIn(park) ? 'Already checked in' : states(park)}</small></span></label></li>`).join('');
  $('setupSay').textContent = ''; showTicked(); setupStep(false); show($('setup'));
}
$('roll').onchange = ({ target }) => { const { name } = parks.find((p) => p.number === Number(target.value)); if (target.checked) ticked.add(name); else ticked.delete(name); showTicked(); };
$('setupNext').onclick = () => {
  const n = ticked.size; $('sureSay').textContent = '';
  const { settled, fresh } = state;
  $('sureTitle').textContent = n ? `Hang ${count(n, 'portrait')}?` : !settled ? 'Start with empty hooks?' : fresh.length === 1 ? 'Leave its hook empty?' : 'Leave all of them empty?';
  $('sureCopy').textContent = (settled ? 'NPHopper asks this once for each new park.' : 'NPHopper only asks this once.') + ' From here on, a portrait goes up only when you check in from inside its park. To change this list later, you’d have to start the whole wall over.';
  $('sureList').textContent = known([...ticked]).sort((a, b) => a.localeCompare(b)).join(', '); $('sureYes').textContent = n ? (settled && n === 1 ? 'Yes, hang it' : 'Yes, hang them') : settled ? `Yes, leave ${fresh.length === 1 ? 'it' : 'them'} empty` : 'Yes, start'; setupStep(true);
};
$('sureBack').onclick = () => setupStep(false);
$('sureYes').onclick = () => {
  if (answered()) { $('setup').close(); return; }
  const added = state.settled, hang = known([...ticked]);
  try { localStorage.setItem('nphopper-past', JSON.stringify({ settledAt:new Date().toISOString(), parks:known([...state.chosen, ...ticked]), asked:newest })); }
  catch { $('sureSay').textContent = 'This phone wouldn’t save your list, so nothing has been hung. Free up a little storage or leave private browsing, then try again.'; return; }
  ticked = new Set(); state.filter = 'all'; readState(); render(); $('setup').close(); lasting();
  if (!added) scrollTo(0, 0);
  else if (hang.length) { // go and see it
    tell(hang.length === 1 ? 'It’s on the wall!' : 'They’re on the wall!', `Tap ${hang.length === 1 ? hang[0] : 'one'} to see ${hang.length === 1 ? 'its' : 'the'} ceremony.`);
    wall.querySelector(`[data-park="${parks.find((p) => p.name === hang[0]).number}"]`).scrollIntoView({ block:'center', behavior:calm.matches ? 'auto' : 'smooth' });
  }
};

/* ---- A copy of the wall, to keep or to carry to another phone. It holds parks and dates, never coordinates. ---- */
// The mark catches a damaged file or a casual edit. It is not security, and does not need to be.
const mark = (text) => { let h = 2166136261; for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619); return (h >>> 0).toString(16); };
const inCopy = () => ({ beenBefore:state.settled ? parks.filter((p) => state.chosen.has(p.name) || (reveal && listed.has(p.name))).map((p) => p.name) : null, asked:state.asked || undefined, visits:Object.fromEntries(state.earned.map((name) => [name, state.unlocks[name].unlockedAt || null])) });
const makeCopy = () => { const wallCopy = inCopy(); return JSON.stringify({ app:'NPHopper', version:1, savedAt:new Date().toISOString(), wall:wallCopy, mark:mark(JSON.stringify(wallCopy)) }, null, 1); };
const noteKept = () => { try { localStorage.setItem('nphopper-kept', JSON.stringify({ at:new Date().toISOString(), visits:state.earned })); } catch {} showSlip(); };
async function saveCopy() {
  const today = new Date(), name = `nphopper-wall-${today.getFullYear()}-${two(today.getMonth() + 1)}-${two(today.getDate())}.json`, file = new File([makeCopy()], name, { type:'application/json' });
  lasting();
  if (matchMedia('(pointer:coarse)').matches && navigator.canShare?.({ files:[file] })) {
    try { await navigator.share({ files:[file] }); noteKept(); $('keepSay').textContent = 'Copy made. Keep it somewhere that isn’t only on this phone, such as your email or cloud files.'; return; }
    catch (error) { if (error.name === 'AbortError') { $('keepSay').textContent = 'No copy was saved.'; return; } }
  }
  const link = Object.assign(document.createElement('a'), { href:URL.createObjectURL(file), download:name }); document.body.append(link); link.click(); link.remove(); setTimeout(() => URL.revokeObjectURL(link.href), 60000);
  noteKept(); $('keepSay').textContent = `Look for ${name} in your downloads. Then keep it somewhere that isn’t only on this phone, such as your email or cloud files.`;
}
// Loading only ever adds. If both walls have a park, the earlier date stays.
function loadCopy(text) {
  let copy; try { copy = JSON.parse(text); } catch {}
  if (copy?.app !== 'NPHopper' || !copy.wall?.visits) throw new Error('That isn’t a saved NPHopper wall. Look for a file that starts with “nphopper-wall”.');
  if (copy.version > 1) throw new Error('That copy was made by a newer NPHopper. Open this page again with internet, then try once more.');
  if (copy.mark !== mark(JSON.stringify(copy.wall))) throw new Error('That copy is damaged or has been changed, so it wasn’t loaded. Try another one.');
  const { visits, beenBefore:before, asked } = copy.wall, unlocks = { ...state.unlocks }, earned = [...state.earned], had = parks.filter(isEarned).length, time = (at) => Date.parse(at) || Infinity;
  known(Object.keys(visits)).forEach((name) => {
    if (!earned.includes(name)) { earned.push(name); unlocks[name] = { unlockedAt:visits[name], source:'saved-copy' }; }
    else if (time(visits[name]) < time(unlocks[name].unlockedAt)) unlocks[name] = { unlockedAt:visits[name], source:'saved-copy' };
  });
  try {
    localStorage.setItem('nphopper-unlocks', JSON.stringify(unlocks)); localStorage.setItem('nphopper-earned', JSON.stringify(earned));
    if (Array.isArray(before)) localStorage.setItem('nphopper-past', JSON.stringify({ settledAt:new Date().toISOString(), parks:known([...state.chosen, ...before]), asked:Math.max(state.asked, askedUpTo(asked)) }));
  } catch { throw new Error('This phone wouldn’t save the wall. Free up a little storage or leave private browsing, then try again.'); }
  finally { readState(); render(); }
  // Those visits are in a saved copy already, so the wall need not ask for one
  try { const kept = saved('nphopper-kept', {}); localStorage.setItem('nphopper-kept', JSON.stringify({ at:kept.at || copy.savedAt, visits:known([...(kept.visits || []), ...Object.keys(visits)]) })); } catch {}
  lasting(); return parks.filter(isEarned).length - had;
}
// Good news, told on the wall itself. It leaves on its own, or at a tap.
let newsTimer = 0;
function tell(head, text) { clearTimeout(newsTimer); $('newsHead').textContent = head; $('newsText').textContent = text; $('news').hidden = false; newsTimer = setTimeout(() => { $('news').hidden = true; }, 9000); }
$('news').onclick = () => { clearTimeout(newsTimer); $('news').hidden = true; };
$('saveCopy').onclick = saveCopy;
$('loadCopy').onclick = $('setupLoad').onclick = () => { $('copyFile').value = ''; $('copyFile').click(); };
$('copyFile').onchange = async () => {
  const [file] = $('copyFile').files, setup = $('setup').open; if (!file) return;
  try {
    const added = loadCopy(file.size < 1e6 ? await file.text() : '');
    state.filter = 'all'; render(); $('setup').close(); $('keep').close(); scrollTo(0, 0); // home, to see it
    if (added) tell('Your wall is back!', `${count(added, 'portrait')} went back up.`); else tell('Nothing was missing', 'Everything in that copy is already on your wall.');
  } catch (error) { $(setup ? 'setupSay' : 'keepSay').textContent = error.message; }
};
function keepStep(sure) { $('keepMain').hidden = sure; $('keepSure').hidden = !sure; $('keep').scrollTop = 0; if ($('keep').open) $(sure ? 'overTitle' : 'keepTitle').focus({ preventScroll:true }); }
function openKeep() {
  const { at } = saved('nphopper-kept', {});
  $('keepSay').textContent = at ? `Last copy saved ${new Intl.DateTimeFormat(undefined, { dateStyle:'long' }).format(new Date(at))}.` : 'No copy saved yet.';
  $('keepHome').hidden = !/iPhone|iPad/.test(navigator.userAgent) || Boolean(navigator.standalone); keepStep(false); show($('keep'));
}
$('keepButton').onclick = openKeep;
const unsaved = () => { const { visits = [] } = saved('nphopper-kept', {}); return state.earned.filter((name) => !visits.includes(name)).length; };
function showSlip() { // one small paper note above the wall, only when there is something to do
  const n = unsaved(), ask = !answered(), [park, more] = state.fresh; $('slip').hidden = !ask && !n;
  $('slipText').textContent = ask ? !state.settled ? 'Been to some of these already?' : more ? `${state.fresh.length} new national parks. Been to any?` : `${park.name} is a new national park. Been there?` : `${count(n, 'visit')} not in a saved copy yet.`; $('slipButton').textContent = ask ? state.settled ? 'Answer' : 'Choose your parks' : 'Save a copy';
  $('slipButton').onclick = ask ? openSetup : openKeep;
}
$('startOver').onclick = () => {
  const n = unsaved(); $('overSay').textContent = '';
  $('overCopy').textContent = `This empties every hook and erases all your visits from this phone. It can’t be undone. ${!state.earned.length ? '' : n ? `${count(n, 'visit')} ${n === 1 ? 'isn’t' : 'aren’t'} in a saved copy and would be lost for good.` : 'You can bring your visits back by loading your saved copy.'}`; keepStep(true);
};
$('overNo').onclick = () => keepStep(false);
$('overYes').onclick = () => {
  try { ['nphopper-earned', 'nphopper-unlocks', 'nphopper-past', 'nphopper-kept'].forEach((key) => localStorage.removeItem(key)); } catch { $('overSay').textContent = 'This phone wouldn’t clear the wall. Nothing may have changed. Try again.'; readState(); render(); return; }
  ticked = new Set(); state.filter = 'all'; readState(); render(); $('keep').close(); scrollTo(0, 0); openSetup();
};
window.addEventListener('storage', ({ key }) => { if (!key || key.startsWith('nphopper-')) { readState(); render(); } }); // the same wall, open in another tab

$('sortSelect').options[0].textContent = `1–${parks.length}`;
$('tally').style.setProperty('--half', Math.ceil(parks.length / 2)); $('tally').style.setProperty('--every', parks.length); // two even rows on a phone, one on a wide screen
if (location.protocol === 'file:') { // opened as a file, browsers block the portraits: say so before anyone sets up a wall that cannot work
  document.querySelector('.drawer').hidden = document.querySelector('.count').hidden = $('checkInButton').hidden = $('keepButton').hidden = true;
  $('bare').hidden = false; $('bare').innerHTML = '<b>Almost there.</b> NPHopper can’t run when this page is opened directly.<br><br>Go back to its folder and open the start file for your computer:<br><br><b>Windows</b> start-windows.bat<br><b>Mac</b> start-mac.command<br><b>Linux</b> start-linux.sh';
} else { render(); openSetup(); }
// Keeps the wall, the register and every portrait already earned working with no connection. It never fetches a locked portrait.
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
