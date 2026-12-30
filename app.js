const parks = [
  ['Acadia','Maine'],['Arches','Utah'],['Badlands','South Dakota'],['Big Bend','Texas'],['Biscayne','Florida'],['Black Canyon of the Gunnison','Colorado'],['Bryce Canyon','Utah'],['Canyonlands','Utah'],['Capitol Reef','Utah'],['Carlsbad Caverns','New Mexico'],['Channel Islands','California'],['Chiricahua','Arizona'],['Congaree','South Carolina'],['Crater Lake','Oregon'],['Cuyahoga Valley','Ohio'],['Death Valley','California · Nevada'],['Denali','Alaska'],['Dry Tortugas','Florida'],['Everglades','Florida'],['Gates of the Arctic','Alaska'],['Gateway Arch','Missouri · Illinois'],['Glacier Bay','Alaska'],['Glacier','Montana'],['Grand Canyon','Arizona'],['Grand Teton','Wyoming'],['Great Basin','Nevada'],['Great Sand Dunes','Colorado'],['Great Smoky Mountains','North Carolina · Tennessee'],['Guadalupe Mountains','Texas'],['Haleakalā','Hawaii'],['Hawaiʻi Volcanoes','Hawaii'],['Hot Springs','Arkansas'],['Indiana Dunes','Indiana'],['Isle Royale','Michigan'],['Joshua Tree','California'],['Katmai','Alaska'],['Kenai Fjords','Alaska'],['Kings Canyon','California'],['Kobuk Valley','Alaska'],['Lake Clark','Alaska'],['Lassen Volcanic','California'],['Mammoth Cave','Kentucky'],['Mesa Verde','Colorado'],['Mount Rainier','Washington'],['National Park of American Samoa','American Samoa'],['New River Gorge','West Virginia'],['North Cascades','Washington'],['Olympic','Washington'],['Petrified Forest','Arizona'],['Pinnacles','California'],['Redwood','California'],['Rocky Mountain','Colorado'],['Saguaro','Arizona'],['Sequoia','California'],['Shenandoah','Virginia'],['Theodore Roosevelt','North Dakota'],['Virgin Islands','U.S. Virgin Islands'],['Voyageurs','Minnesota'],['White Sands','New Mexico'],['Wind Cave','South Dakota'],['Wrangell–St. Elias','Alaska'],['Yellowstone','Idaho · Montana · Wyoming'],['Yosemite','California'],['Zion','Utah']
].map(([name,state], index) => ({ number:index + 1, name, state, slug:name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,'') }));

const numberByName = { 'Yellowstone':1,'Sequoia':2,'Yosemite':3,'Mount Rainier':4,'Crater Lake':5,'Wind Cave':6,'Mesa Verde':7,'Glacier':8,'Rocky Mountain':9,'Hawaiʻi Volcanoes':10,'Lassen Volcanic':11,'Denali':12,'Acadia':13,'Grand Canyon':14,'Zion':15,'Hot Springs':16,'Bryce Canyon':17,'Grand Teton':18,'Carlsbad Caverns':19,'Great Smoky Mountains':20,'Shenandoah':21,'Olympic':22,'Kings Canyon':23,'Isle Royale':24,'Mammoth Cave':25,'Big Bend':26,'Everglades':27,'Virgin Islands':28,'Haleakalā':29,'Petrified Forest':30,'Canyonlands':31,'North Cascades':32,'Redwood':33,'Arches':34,'Capitol Reef':35,'Guadalupe Mountains':36,'Voyageurs':37,'Badlands':38,'Theodore Roosevelt':39,'Channel Islands':40,'Biscayne':41,'Gates of the Arctic':42,'Glacier Bay':43,'Katmai':44,'Kenai Fjords':45,'Kobuk Valley':46,'Lake Clark':47,'Wrangell–St. Elias':48,'Great Basin':49,'National Park of American Samoa':50,'Dry Tortugas':51,'Saguaro':52,'Death Valley':53,'Joshua Tree':54,'Black Canyon of the Gunnison':55,'Cuyahoga Valley':56,'Congaree':57,'Great Sand Dunes':58,'Pinnacles':59,'Gateway Arch':60,'Indiana Dunes':61,'White Sands':62,'New River Gorge':63,'Chiricahua':64 };
parks.forEach((park) => { park.number = numberByName[park.name] || park.number; });
const assetSlugs = { 'National Park of American Samoa':'american-samoa', 'Haleakalā':'haleakala', 'Hawaiʻi Volcanoes':'hawaii-volcanoes' };
const ceremonies = 'prototypes/animations/';
// still.webp is the approved still, saved at phone size. The full-size original stays in assets/parks/<park>/source/.
parks.forEach((park) => { park.slug = assetSlugs[park.name] || park.slug; park.image = `${ceremonies}${park.slug}/still.webp`; });
// Unlock messages, sounds and motion for all 64 parks, built from the storyboards.
const ceremonyData = fetch(`${ceremonies}parks.json`).then((r) => { if (!r.ok) throw new Error('Ceremony data not found'); return r.json(); });
ceremonyData.catch(() => {});
// Only earned parks ever have their picture requested or named in the page.
const defaultMessage = (park) => `The ${park.name} portrait found its hook. That one counts.`;

// The owner's own list of parks visited before NPHopper, from settings.js. Empty unless someone fills it in.
const { beenBefore:listed = [], revealBeenBefore:reveal = false } = window.NPHopperSettings || {};
const past = new Set(listed);
const saved = (key, empty) => { try { return JSON.parse(localStorage.getItem(key)) || empty; } catch { return empty; } };
const savedUnlocks = saved('nphopper-unlocks', {});
const state = {
  // Legacy preview-only entries are intentionally discarded unless they have a check-in record.
  earned: saved('nphopper-earned', []).filter((name) => Boolean(savedUnlocks[name])),
  unlocks: savedUnlocks, sort:'number', filter:'all'
};
const $ = (id) => document.getElementById(id);
const wall = $('wall');
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const states = (park) => park.state.replaceAll(' · ', '\u00a0· '); // a list never starts a line with its dot
const two = (n) => String(n).padStart(2, '0');
const catalogue = (n) => `<span class="unseen">Number ${n}</span><span aria-hidden="true">N<i class="no">o</i>${two(n)}</span>`;
const checkedIn = (park) => state.earned.includes(park.name);
const isEarned = (park) => checkedIn(park) || (reveal && past.has(park.name)); // hung on the wall
const beenBefore = (park) => past.has(park.name) && !checkedIn(park);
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
const shows = { all:() => true, earned:isEarned, visited:beenBefore };
function render() {
  const order = state.sort === 'name' ? (a, b) => a.name.localeCompare(b.name) : (a, b) => a.number - b.number;
  const rows = [...parks].sort(order).filter(shows[state.filter]), hung = parks.filter(isEarned).length, left = parks.length - hung;
  wall.innerHTML = rows.map(place).join('');
  $('bare').hidden = rows.length > 0;
  $('bare').textContent = state.filter === 'earned' ? 'Nothing hangs here yet. Reach a park, check in, and the first portrait will see itself up.' : 'Every place you had been before now has its portrait.';
  $('earnedCount').textContent = hung; $('hookCount').textContent = parks.length;
  $('tally').innerHTML = [...parks].sort((a, b) => a.number - b.number).map((park) => `<i${isEarned(park) ? ' class="hung"' : ''}></i>`).join('');
  $('remark').textContent = !hung ? 'All these hooks. Pick a direction.' : left ? `${left} ${left === 1 ? 'hook' : 'hooks'} still waiting.` : 'That’s all of them. For now.';
  document.querySelectorAll('#filters button').forEach((b) => { b.setAttribute('aria-pressed', b.dataset.filter === state.filter); b.querySelector('b').textContent = parks.filter(shows[b.dataset.filter]).length; });
  document.querySelector('[data-filter=visited]').hidden = !past.size;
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

/* ---- The visitors' register: the location gate. A badge unlocks only when the whole uncertainty circle fits inside an arrival zone. ---- */
const distanceMeters = (position, anchor) => { const earth = 6371000, rad = Math.PI / 180, dLat = (anchor[0] - position.latitude) * rad, dLon = (anchor[1] - position.longitude) * rad; const x = Math.sin(dLat / 2) ** 2 + Math.cos(position.latitude * rad) * Math.cos(anchor[0] * rad) * Math.sin(dLon / 2) ** 2; return 2 * earth * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x)); };
const anchorsByDistance = (position) => parks.flatMap((park) => (window.NPHopperParkLocations[park.name] || []).map(([lat, lon, radius]) => ({ park, radius, distance:distanceMeters(position.coords, [lat, lon]) }))).sort((a, b) => a.distance - b.distance);
const findArrival = (position) => anchorsByDistance(position).find(({ distance, radius }) => distance + position.coords.accuracy <= radius);
const far = (meters) => { const miles = meters / 1609.344; return miles < 10 ? `${Math.max(.1, miles).toFixed(1)} miles` : `${Math.round(miles).toLocaleString()} miles`; };
let checking = 0;
function entry(heading, copy, button = 'Try again') { $('registerHead').textContent = heading; $('registerCopy').textContent = copy; $('useLocationButton').textContent = button; $('useLocationButton').disabled = false; }
function parkLine(text, blank = true) { $('registerPark').textContent = text; $('registerPark').classList.toggle('blank', blank); }
function openRegister() {
  checking++;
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
  const [near] = anchorsByDistance(position), maybe = near.distance - accuracy <= near.radius;
  if (maybe) entry('Close, but your phone isn’t sure', `It can only place you to within ${far(accuracy)}. Find open sky, hold still for a minute and try again. The badge stays locked until your phone is certain.`);
  else entry('No park just here', `You’re not inside an arrival zone yet. The nearest is ${near.park.name}, about ${far(near.distance)} away. Visitor centers and main entrances are the best places to sign in.`);
}
function lost(error) {
  if (error.code === 1) entry('Your phone is keeping it to itself', 'NPHopper isn’t allowed to see your location, so the register can’t be signed. Turn on location for this page in your phone’s settings, then try again.');
  else entry('Can’t get a clear fix yet', 'Cliffs, canyons and thick trees can hide the satellites. Move somewhere more open, wait a minute and try again. The badge stays locked for now, and it isn’t going anywhere.');
}
$('checkInButton').onclick = openRegister;
$('useLocationButton').onclick = () => {
  if (!navigator.geolocation) { entry('This device can’t tell where it is', 'The register needs a location before it can be signed. Try again from a phone.'); return; }
  const turn = ++checking, mine = (act) => (result) => { if (turn === checking && $('register').open) act(result); };
  parkLine('looking…'); entry('Looking up at the satellites…', 'This can take a little while when there’s no signal. Hold still if you can.', 'Looking…'); $('useLocationButton').disabled = true;
  const settle = (act) => mine((result) => { parkLine('not signed yet'); act(result); });
  navigator.geolocation.getCurrentPosition(settle(arrived), settle(lost), { enableHighAccuracy:true, timeout:30000, maximumAge:0 });
};
$('register').addEventListener('close', () => { checking++; });

$('sortSelect').options[0].textContent = `1–${parks.length}`;
render();
// Keeps the wall, the register and every portrait already earned working with no connection. It never fetches a locked portrait.
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
