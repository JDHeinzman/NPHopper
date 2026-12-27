const parks = [
  ['Acadia','Maine'],['Arches','Utah'],['Badlands','South Dakota'],['Big Bend','Texas'],['Biscayne','Florida'],['Black Canyon of the Gunnison','Colorado'],['Bryce Canyon','Utah'],['Canyonlands','Utah'],['Capitol Reef','Utah'],['Carlsbad Caverns','New Mexico'],['Channel Islands','California'],['Chiricahua','Arizona'],['Congaree','South Carolina'],['Crater Lake','Oregon'],['Cuyahoga Valley','Ohio'],['Death Valley','California · Nevada'],['Denali','Alaska'],['Dry Tortugas','Florida'],['Everglades','Florida'],['Gates of the Arctic','Alaska'],['Gateway Arch','Missouri · Illinois'],['Glacier Bay','Alaska'],['Glacier','Montana'],['Grand Canyon','Arizona'],['Grand Teton','Wyoming'],['Great Basin','Nevada'],['Great Sand Dunes','Colorado'],['Great Smoky Mountains','North Carolina · Tennessee'],['Guadalupe Mountains','Texas'],['Haleakalā','Hawaii'],['Hawaiʻi Volcanoes','Hawaii'],['Hot Springs','Arkansas'],['Indiana Dunes','Indiana'],['Isle Royale','Michigan'],['Joshua Tree','California'],['Katmai','Alaska'],['Kenai Fjords','Alaska'],['Kings Canyon','California'],['Kobuk Valley','Alaska'],['Lake Clark','Alaska'],['Lassen Volcanic','California'],['Mammoth Cave','Kentucky'],['Mesa Verde','Colorado'],['Mount Rainier','Washington'],['National Park of American Samoa','American Samoa'],['New River Gorge','West Virginia'],['North Cascades','Washington'],['Olympic','Washington'],['Petrified Forest','Arizona'],['Pinnacles','California'],['Redwood','California'],['Rocky Mountain','Colorado'],['Saguaro','Arizona'],['Sequoia','California'],['Shenandoah','Virginia'],['Theodore Roosevelt','North Dakota'],['Virgin Islands','U.S. Virgin Islands'],['Voyageurs','Minnesota'],['White Sands','New Mexico'],['Wind Cave','South Dakota'],['Wrangell–St. Elias','Alaska'],['Yellowstone','Idaho · Montana · Wyoming'],['Yosemite','California'],['Zion','Utah']
].map(([name,state], index) => ({ number:index + 1, name, state, slug:name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,'') }));

const numberByName = { 'Yellowstone':1,'Sequoia':2,'Yosemite':3,'Mount Rainier':4,'Crater Lake':5,'Wind Cave':6,'Mesa Verde':7,'Glacier':8,'Rocky Mountain':9,'Hawaiʻi Volcanoes':10,'Lassen Volcanic':11,'Denali':12,'Acadia':13,'Grand Canyon':14,'Zion':15,'Hot Springs':16,'Bryce Canyon':17,'Grand Teton':18,'Carlsbad Caverns':19,'Great Smoky Mountains':20,'Shenandoah':21,'Olympic':22,'Kings Canyon':23,'Isle Royale':24,'Mammoth Cave':25,'Big Bend':26,'Everglades':27,'Virgin Islands':28,'Haleakalā':29,'Petrified Forest':30,'Canyonlands':31,'North Cascades':32,'Redwood':33,'Arches':34,'Capitol Reef':35,'Guadalupe Mountains':36,'Voyageurs':37,'Badlands':38,'Theodore Roosevelt':39,'Channel Islands':40,'Biscayne':41,'Gates of the Arctic':42,'Glacier Bay':43,'Katmai':44,'Kenai Fjords':45,'Kobuk Valley':46,'Lake Clark':47,'Wrangell–St. Elias':48,'Great Basin':49,'National Park of American Samoa':50,'Dry Tortugas':51,'Saguaro':52,'Death Valley':53,'Joshua Tree':54,'Black Canyon of the Gunnison':55,'Cuyahoga Valley':56,'Congaree':57,'Great Sand Dunes':58,'Pinnacles':59,'Gateway Arch':60,'Indiana Dunes':61,'White Sands':62,'New River Gorge':63,'Chiricahua':64 };
parks.forEach((park) => { park.number = numberByName[park.name] || park.number; });
const assetSlug = (park) => park.name === 'National Park of American Samoa' ? 'american-samoa' : park.slug;
parks.forEach((park) => { park.image = `assets/parks/${assetSlug(park)}/source/approved-still.png`; });
const messageByName = {
  Yellowstone: 'You made it. The geyser was late, but the wall was ready.',
  Redwood: 'A very tall hello, now hanging where you can find it again.',
  Sequoia: 'A giant little portrait for a giant little memory.',
  Yosemite: 'The waterfall arrived right on cue.',
  Glacier: 'A mountain-sized welcome, tucked into the wall.',
  'Great Smoky Mountains': 'A little blue haze for a very big day out.',
  Biscayne: 'Saltwater, sunlight, and one more bright place to remember.'
};
const defaultMessage = (park) => `The ${park.name} portrait found its hook. That one counts.`;

const previouslyVisited = new Set(['Redwood','Sequoia','Yosemite','Rocky Mountain','Biscayne','Everglades','Hawaiʻi Volcanoes','Gateway Arch','Glacier','Great Smoky Mountains','Big Bend']);
const state = { earned: JSON.parse(localStorage.getItem('nphopper-earned') || '[]'), visited: JSON.parse(localStorage.getItem('nphopper-visited') || JSON.stringify([...previouslyVisited])), sort:'number', filter:'all' };
const $ = (id) => document.getElementById(id);
const wall = $('wall');

function render() {
  const rows = [...parks].sort((a,b) => state.sort === 'name' ? a.name.localeCompare(b.name) : a.number-b.number).filter((park) => state.filter === 'all' || (state.filter === 'earned' ? state.earned.includes(park.name) : state.visited.includes(park.name) && !state.earned.includes(park.name)));
  wall.innerHTML = rows.map((park) => {
    const action = `openCeremony(${park.number})`;
    return `<article class="tile"><button onclick="${action}" aria-label="${park.name}, badge ${park.number}, ${earned ? 'earned' : visited ? 'visited before NPHopper' : 'locked'}"><div class="tile-art ${cls}"><img src="${park.image}" alt="" loading="lazy"><span>${String(park.number).padStart(2,'0')}</span>${earned ? '<i class="mark">✦</i>' : visited ? '<i class="mark">✓</i>' : ''}</div><div class="tile-label"><div><strong>${park.name}</strong><small>${park.state}</small></div><b class="tile-number">№ ${String(park.number).padStart(2,'0')}</b></div></button></article>`;
  }).join('');
  const count = state.earned.length; $('earnedCount').textContent = count; $('progressFill').style.width = `${count / 64 * 100}%`; $('progressCopy').textContent = count ? `${64-count} hooks still waiting.` : 'Your first story is waiting.';
}

let ceremonyPark = parks.find((park) => park.name === 'Yellowstone');
function openCeremony(number = 1) {
  ceremonyPark = parks.find((park) => park.number === Number(number)) || parks[0];
  $('ceremonyBadge').src = ceremonyPark.image;
  $('ceremonyBadge').alt = `${ceremonyPark.name} badge`;
  $('ceremonyNumber').textContent = `Badge ${String(ceremonyPark.number).padStart(2,'0')} · Arrival recorded`;
  $('ceremonyName').textContent = ceremonyPark.name;
  $('ceremonyMessage').textContent = messageByName[ceremonyPark.name] || defaultMessage(ceremonyPark);
  $('claimBadge').textContent = state.earned.includes(ceremonyPark.name) ? 'Already on the wall ✓' : 'Hang it on the wall →';
  $('claimBadge').disabled = state.earned.includes(ceremonyPark.name);
  $('ceremony').classList.remove('replay'); void $('ceremony').offsetWidth; $('ceremony').classList.add('open','replay'); $('ceremony').setAttribute('aria-hidden','false');
}
function closeCeremony() { $('ceremony').classList.remove('open','replay'); $('ceremony').setAttribute('aria-hidden','true'); $('checkinSheet').classList.remove('open'); $('checkinSheet').setAttribute('aria-hidden','true'); }
function showComingSoon(name) { const park = parks.find((p) => p.name === name); if (park) openCeremony(park.number); }
window.openCeremony = openCeremony; window.showComingSoon = showComingSoon;

$('checkInButton').onclick = () => { $('checkinSheet').classList.add('open'); $('checkinSheet').setAttribute('aria-hidden','false'); };
$('yellowstoneChoice').onclick = () => openCeremony(1);
$('closeSheet').onclick = () => { $('checkinSheet').classList.remove('open'); $('checkinSheet').setAttribute('aria-hidden','true'); };
$('closeCeremony').onclick = closeCeremony;
$('claimBadge').onclick = () => { if (!ceremonyPark || state.earned.includes(ceremonyPark.name)) return; state.earned.push(ceremonyPark.name); localStorage.setItem('nphopper-earned', JSON.stringify(state.earned)); render(); $('claimBadge').textContent = 'On the wall ✓'; $('claimBadge').disabled = true; };
$('useLocationButton').onclick = () => { if (!navigator.geolocation) { $('locationNote').textContent = 'Location is unavailable here, so choose a park to test the reward.'; return; } $('locationNote').textContent = 'Checking your location…'; navigator.geolocation.getCurrentPosition(() => { $('locationNote').textContent = 'You are close enough for a preview check-in.'; openCeremony(); }, () => { $('locationNote').textContent = 'Location permission was not granted. You can still preview Yellowstone.'; }); };
$('sortSelect').onchange = (event) => { state.sort = event.target.value; render(); };
document.querySelectorAll('.region-tabs button').forEach((button) => button.addEventListener('click', () => { document.querySelectorAll('.region-tabs button').forEach((b) => b.classList.remove('selected')); button.classList.add('selected'); state.filter = button.textContent === 'Earned' ? 'earned' : button.textContent === 'Been before' ? 'visited' : 'all'; render(); }));
window.addEventListener('keydown', (event) => { if (event.key === 'Escape') { $('closeSheet').click(); $('closeCeremony').click(); } });
render();
