// The Long Wall, end to end: the location gate, locked parks, the register, ceremonies and replays, offline, reduced motion and screen sizes.
// node tools/animations/check_app.js [folder for screenshots]
const { start } = require('./lib'), path = require('path'), fs = require('fs');
const out = process.argv[2] || path.join(require('os').tmpdir(), 'nphopper-app'); fs.mkdirSync(out, { recursive:true });
const parks = JSON.parse(fs.readFileSync(path.join(__dirname, '../../prototypes/animations/parks.json')));
const ART = /animations\/(?!shared|player)[a-z-]+\/|shared\/final\.webp/; // anything that belongs to one park, or shows one
const ZION = { latitude:37.2982, longitude:-113.0263, accuracy:20 };
let bad = 0; const ok = (name, pass, why = '') => { if (!pass) bad++; console.log(pass ? 'pass' : 'FAIL', name, pass ? '' : why); };

async function section(title, run) { // each section has its own server and browser, so their request logs never mix
  const s = await start();
  const open = async ({ earned = [], block = true, before, settings, wait = true, ...o } = {}) => {
    if (settings) s.net.files['/settings.js'] = `window.NPHopperSettings=${JSON.stringify(settings)}`; else delete s.net.files['/settings.js'];
    const c = await s.b.newContext({ viewport:{ width:390, height:844 }, serviceWorkers:block ? 'block' : 'allow', ...o }), g = await c.newPage(); g.errs = [];
    g.on('pageerror', (e) => g.errs.push(e.message)); if (before) await before(g);
    await g.addInitScript((names) => { if (localStorage.getItem('seeded')) return; localStorage.setItem('seeded', 1); if (!names.length) return;
      localStorage.setItem('nphopper-earned', JSON.stringify(names)); localStorage.setItem('nphopper-unlocks', JSON.stringify(Object.fromEntries(names.map((n) => [n, { unlockedAt:'2026-06-04T18:00:00Z', accuracy:12, source:'gps-offline' }])))); }, earned);
    await g.goto(s.url + 'index.html'); if (wait) await g.waitForSelector('.place'); return g; };
  try { await run({ ...s, open }); } catch (e) { ok(title, false, e.message.split('\n')[0]); }
  await s.close();
}
const stage = (g, v, ms = 15000) => g.waitForSelector(`#ceremony[data-stage=${v}]`, { timeout:ms });
const tile = (g, n) => g.locator(`[data-park="${n}"]`);
const shot = (g, n) => g.screenshot({ path:`${out}/${n}.png` });
const records = (g) => g.evaluate(() => ({ earned:JSON.parse(localStorage.getItem('nphopper-earned') || '[]'), unlocks:JSON.parse(localStorage.getItem('nphopper-unlocks') || '{}') }));
const names = async () => { const c = {}; new Function('window', fs.readFileSync(path.join(__dirname, '../../prototypes/park-locations.js'), 'utf8'))(c); return Object.keys(c.NPHopperParkLocations); };

const sections = [
 ['locked wall', async ({ open, log }) => {
  const PAST = ['Sequoia', 'Acadia', 'Denali'], g = await open({ block:false, settings:{ beenBefore:PAST } }); ok('64 hooks', await g.locator('.place').count() === 64);
  await g.waitForFunction(() => navigator.serviceWorker.controller, null, { timeout:15000 }); await g.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 700) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 20)); } scrollTo(0, 0); });
  await tile(g, 40).click(); const y = await g.evaluate(() => scrollY); await g.waitForTimeout(100); ok('a card deep in the wall opens on screen without losing your place', y > 3000 && await g.evaluate(() => { const b = document.querySelector('#lockedSheet .card').getBoundingClientRect(); return b.top >= 0 && b.top < innerHeight; })); await g.keyboard.press('Escape'); ok('and closing it leaves you there', Math.abs(await g.evaluate(() => scrollY) - y) < 2);
  await tile(g, 15).click(); ok('locked card names the park', (await g.textContent('#lockedName')) === 'Zion' && /check in from inside the park/.test(await g.textContent('#lockedCopy'))); ok('no visited note on a new park', !(await g.locator('#lockedVisited').isVisible()) && !(await g.locator('#lockedTag').isVisible())); await g.waitForTimeout(500); await shot(g, 'locked');
  await g.click('#lockedSheet .ink'); ok('focus returns to the hook', await g.evaluate(() => document.activeElement.dataset.park) === '15');
  await tile(g, 2).click(); ok('been before is explained and still locked', /visited before NPHopper.*stays locked/.test(await g.textContent('#lockedVisited')) && await g.locator('#lockedTag').isVisible()); await g.waitForTimeout(500); await shot(g, 'been-before');
  await g.keyboard.press('Escape'); ok('Escape closes the card', !(await g.locator('#lockedSheet').isVisible()));
  await g.evaluate(() => openCeremony(1)); ok('calling the ceremony directly does not get past the lock', await g.locator('#lockedSheet').isVisible() && !(await g.locator('#ceremony').isVisible())); await g.keyboard.press('Escape');
  await g.click('[data-filter=visited]'); ok('been-before drawer', await g.locator('.place').count() === 3 && await g.locator('.place .tag').count() === 3); await g.click('[data-filter=earned]'); ok('empty hung drawer explains itself', await g.locator('#bare').isVisible()); await g.click('[data-filter=all]');
  await g.evaluate(() => { localStorage.setItem('nphopper-earned', '["Zion"]'); }); await g.reload(); await g.waitForSelector('.place'); ok('a name without a check-in record stays locked', await g.locator('.earned').count() === 0);
  const html = await g.content(); ok('no locked artwork in the page', !/still\.webp|final\.webp/.test(html)); ok('no locked artwork requested, offline store included', !log.some((u) => ART.test(u)), log.filter((u) => ART.test(u)).join()); ok('no errors', !g.errs.length, g.errs.join()); }],

 ['settings', async ({ open, log }) => {
  const g = await open(); ok('as shipped, no park is marked or revealed', await g.locator('.earned,.before').count() === 0 && !(await g.locator('[data-filter=visited]').isVisible()));
  const f = await open({ settings:{ beenBefore:['Zion', 'Acadia'], revealBeenBefore:true }, permissions:['geolocation'], geolocation:ZION }); ok('chosen parks can hang from the start, and only those', await f.locator('.earned').count() === 2 && await f.textContent('#earnedCount') === '2'); ok('without inventing a check-in', !(await records(f)).earned.length);
  await tile(f, 15).click(); await stage(f, 'playing'); ok('their label says so', await f.textContent('#ceremonyDate') === 'Visited before NPHopper'); await f.click('#closeCeremony'); await tile(f, 1).click(); ok('other parks stay locked', await f.locator('#lockedSheet').isVisible()); await f.keyboard.press('Escape');
  await f.click('#checkInButton'); await f.click('#useLocationButton'); await stage(f, 'playing'); ok('a real visit there is still recorded and dated', (await records(f)).earned.join() === 'Zion' && /^Unlocked/.test(await f.textContent('#ceremonyDate')));
  const others = log.filter((u) => ART.test(u) && !/\/(zion|acadia)\//.test(u)); ok('no locked park was requested', !others.length, others.join()); ok('no errors', !g.errs.length && !f.errs.length, [...g.errs, ...f.errs].join()); }],

 ['the gate', async ({ open, log }) => {
  const g = await open({ permissions:['geolocation'], geolocation:{ latitude:39.7, longitude:-104.9, accuracy:15 } });
  const tries = async (where, text, label) => { await g.context().setGeolocation(where); await g.click('#useLocationButton'); await g.waitForFunction((t) => new RegExp(t).test(document.querySelector('.entry').textContent), text, { timeout:8000 }); const r = await records(g); ok(label, !r.earned.length && !Object.keys(r.unlocks).length && !(await g.locator('#ceremony').isVisible())); };
  await g.click('#checkInButton'); ok('the register says it works offline', /without a phone signal or internet/.test(await g.textContent('.fine'))); await shot(g, 'register');
  await tries({ latitude:39.7, longitude:-104.9, accuracy:15 }, 'No park just here', 'far away stays locked'); await shot(g, 'register-far');
  await tries({ ...ZION, accuracy:6000 }, 'isn.t sure', 'weak GPS inside a park stays locked'); await shot(g, 'register-weak');
  await tries({ ...ZION, latitude:ZION.latitude + .046 }, 'No park|isn.t sure', 'just outside the zone stays locked');
  await tries({ ...ZION, latitude:ZION.latitude + .0448, accuracy:40 }, 'isn.t sure', 'straddling the edge stays locked');
  ok('nothing requested while locked', !log.some((u) => ART.test(u)));
  await g.evaluate(() => { window.order = []; const set = Storage.prototype.setItem, show = HTMLDialogElement.prototype.showModal; Storage.prototype.setItem = function (k, v) { set.call(this, k, v); window.order.push(k); }; HTMLDialogElement.prototype.showModal = function () { window.order.push('open ' + this.id); show.call(this); }; });
  await g.context().setGeolocation(ZION); await g.click('#useLocationButton'); await stage(g, 'playing');
  ok('saved before the ceremony opens', (await g.evaluate(() => window.order.join())) === 'nphopper-unlocks,nphopper-earned,open ceremony', await g.evaluate(() => window.order.join()));
  ok('a first unlock keeps its label back until the landing', await g.evaluate(() => getComputedStyle(document.querySelector('#ceremonyCard')).opacity) === '0'); await stage(g, 'done'); await g.waitForTimeout(900); ok('then shows it', await g.evaluate(() => getComputedStyle(document.querySelector('#ceremonyCard')).opacity) === '1'); await shot(g, 'first-unlock');
  const first = await records(g); ok('one record, with time and source', first.earned.join() === 'Zion' && first.unlocks.Zion.source === 'gps-offline' && !!first.unlocks.Zion.unlockedAt); await g.click('#closeCeremony');
  ok('only Zion is hung', await g.locator('.earned').count() === 1 && await g.textContent('#earnedCount') === '1' && await g.evaluate(() => document.activeElement.dataset.park) === '15');
  await g.click('#checkInButton'); await g.click('#useLocationButton'); await stage(g, 'playing'); ok('signing again keeps the first date', (await records(g)).unlocks.Zion.unlockedAt === first.unlocks.Zion.unlockedAt); await g.click('#closeCeremony');
  const others = log.filter((u) => ART.test(u) && !u.includes('/zion/')); ok('no other park was requested', !others.length, others.join()); ok('no errors', !g.errs.length, g.errs.join()); }],

 ['permission', async ({ open }) => {
  const g = await open({ before:(g) => g.addInitScript(() => { navigator.geolocation.getCurrentPosition = (yes, no) => setTimeout(() => no({ code:window.code || 1 }), 30); }) });
  await g.click('#checkInButton'); await g.click('#useLocationButton'); await g.waitForFunction(() => /isn.t allowed to see your location/.test(document.querySelector('.entry').textContent)); await shot(g, 'register-denied'); ok('permission refused is explained', !(await records(g)).earned.length);
  for (const code of [2, 3]) { await g.evaluate((c) => { window.code = c; document.querySelector('#registerHead').textContent = ''; }, code); await g.click('#useLocationButton'); await g.waitForFunction(() => /clear fix/.test(document.querySelector('.entry').textContent)); } ok('no fix and a timeout stay locked, and can be tried again', !(await records(g)).earned.length && await g.locator('#useLocationButton').isEnabled());
  const f = await open({ permissions:['geolocation'], geolocation:ZION, before:(g) => g.addInitScript(() => { const set = Storage.prototype.setItem; Storage.prototype.setItem = function (k, v) { if (k.startsWith('nphopper-')) throw new Error('full'); set.call(this, k, v); }; }) });
  await f.click('#checkInButton'); await f.click('#useLocationButton'); await f.waitForFunction(() => /won.t take ink/.test(document.querySelector('.entry').textContent)); ok('if the visit cannot be saved, nothing is celebrated', !(await f.locator('#ceremony').isVisible()) && await f.locator('.earned').count() === 0); }],

 ['replay', async ({ open }) => {
  const g = await open({ earned:['Glacier', 'Hawaiʻi Volcanoes'] }); await shot(g, 'wall'); await tile(g, 8).click(); await stage(g, 'playing');
  ok('unlock date on the label during the replay', /Unlocked June 4, 2026/.test(await g.textContent('#ceremonyDate')) && await g.locator('#ceremonyDate').isVisible()); await shot(g, 'replay');
  await g.click('#replayButton'); await stage(g, 'done', 9000); ok('message is read out', (await g.textContent('#ceremonySay')).includes(parks.find((p) => p.number === 8).message)); await shot(g, 'rest-a');
  const pix = () => g.evaluate(() => document.querySelector('#ceremonyCanvas').toDataURL()); await g.waitForTimeout(1800); const a = await pix(); await g.waitForTimeout(700); ok('the portrait keeps its resting motion', a !== await pix());
  await g.click('#replayButton'); await stage(g, 'playing'); ok('plays again', true); await g.keyboard.press('Escape'); ok('Escape closes, focus back on the portrait', await g.evaluate(() => !document.querySelector('#ceremony').open && document.activeElement.dataset.park === '8'));
  await g.evaluate(() => { openCeremony(10); document.querySelector('#closeCeremony').click(); openCeremony(8); }); await stage(g, 'playing', 8000); ok('one ceremony can follow straight after another', await g.textContent('#ceremonyName') === 'Glacier'); await g.click('#closeCeremony');
  await tile(g, 8).click(); await stage(g, 'playing'); await g.click('#soundButton'); ok('sound choice is kept', await g.evaluate(() => localStorage.getItem('nphopper-sound')) === 'off'); await g.click('#closeCeremony'); await g.reload(); await g.waitForSelector('.place'); ok('still hung after a reload', await g.textContent('#earnedCount') === '2'); ok('no errors', !g.errs.length, g.errs.join()); }],

 ['living wall', async ({ open, log }) => {
  const count = (g) => g.addInitScript(() => { const d = WebGLRenderingContext.prototype.drawArrays; window.draws = 0; WebGLRenderingContext.prototype.drawArrays = function (...a) { window.draws++; return d.apply(this, a); }; });
  const g = await open({ earned:['Glacier', 'Zion'], before:count }), rate = async (ms = 700) => { await g.waitForTimeout(250); const a = await g.evaluate(() => window.draws); await g.waitForTimeout(ms); return (await g.evaluate(() => window.draws)) - a; };
  const look = (n) => g.evaluate((n) => document.querySelector(`[data-park="${n}"] canvas`).toDataURL(), n); ok('nothing drawn while no portrait is on screen', await rate() === 0);
  await tile(g, 8).scrollIntoViewIfNeeded(); await g.waitForFunction(() => document.querySelector('[data-park="8"] canvas').width > 1); await g.waitForTimeout(2000); const a = await look(8); await g.waitForTimeout(900); ok('a hung portrait moves in its frame', a !== await look(8));
  const spot = await g.evaluate(() => scrollY); await g.click('#checkInButton'); ok('opening a card keeps your place on the wall', spot > 300 && Math.abs(await g.evaluate(() => scrollY) - spot) < 2); ok('and rests while a card is open', await rate() === 0); await g.keyboard.press('Escape'); ok('then carries on', await rate() > 0); await g.evaluate(() => scrollTo(0, 99999)); await g.waitForTimeout(300); ok('and stops once scrolled away', await rate() === 0);
  const others = log.filter((u) => ART.test(u) && !/\/(zion|glacier)\//.test(u)); ok('no locked park was requested', !others.length, others.join());
  await tile(g, 8).scrollIntoViewIfNeeded(); ok('starts again on return', await rate() > 0); await g.emulateMedia({ reducedMotion:'reduce' }); ok('switching to reduced motion stills it', await rate() === 0); ok('no errors', !g.errs.length, g.errs.join()); }],

 ['offline', async ({ open, net, log }) => {
  const g = await open({ block:false, earned:['Glacier'], permissions:['geolocation'], geolocation:ZION }); await g.waitForFunction(() => navigator.serviceWorker.controller, null, { timeout:15000 }); await g.reload(); await g.waitForSelector('.place');
  await tile(g, 8).click(); await stage(g, 'playing'); await g.waitForTimeout(500); await g.click('#closeCeremony'); await g.waitForTimeout(500);
  net.down = true; await g.context().setOffline(true); await g.reload(); await g.waitForSelector('.place'); ok('the wall opens with no connection', await g.locator('.earned').count() === 1);
  await tile(g, 8).click(); await stage(g, 'playing'); ok('an earned portrait replays with no connection', true); await g.click('#closeCeremony');
  await g.click('#checkInButton'); await g.click('#useLocationButton'); await stage(g, 'away'); ok('a new park unlocks with no connection', (await records(g)).earned.includes('Zion')); ok('and says its portrait is on the way', /safely recorded/.test(await g.textContent('#ceremonyMessage'))); await g.waitForTimeout(700); await shot(g, 'offline-unlock');
  await g.click('#closeCeremony'); await tile(g, 15).scrollIntoViewIfNeeded(); await g.waitForSelector('.earned [src*=zion] >> xpath=ancestor::*[contains(@class,"away")]', { state:'attached' }); await g.waitForTimeout(300); await shot(g, 'offline-wall');
  net.down = false; await g.context().setOffline(false); await g.waitForFunction(() => { const i = document.querySelector('[data-park="15"] img'); return i.complete && i.naturalWidth && !document.querySelector('.away'); }, null, { timeout:8000 }); ok('the portrait arrives when the signal does', true); await tile(g, 15).click(); await stage(g, 'playing'); ok('and its ceremony plays', true);
  const others = log.filter((u) => ART.test(u) && !/\/(zion|glacier)\//.test(u)); ok('no other park was requested', !others.length, others.join()); }],

 ['reduced motion and fallback', async ({ open }) => {
  const g = await open({ earned:['Glacier'], reducedMotion:'reduce' }); await tile(g, 8).scrollIntoViewIfNeeded(); await g.waitForTimeout(300); ok('nothing swings or stirs in reduced motion', await g.evaluate(() => document.querySelector('.earned canvas').width) === 1 && await g.locator('.stir').count() === 0 && await g.evaluate(() => document.getAnimations().length) === 0);
  await tile(g, 8).click(); const t = Date.now(); await stage(g, 'done', 9000); ok('reduced motion is short', Date.now() - t < 5500); const pix = () => g.evaluate(() => document.querySelector('#ceremonyCanvas').toDataURL()); const a = await pix(); await g.waitForTimeout(900); ok('and then perfectly still', a === await pix());
  const f = await open({ earned:['Everglades'], before:(g) => g.route('**/player/ceremony.js', (r) => r.abort()) }); await tile(f, 27).click(); await stage(f, 'still'); ok('finished badge and date show if the animation cannot load', await f.locator('#ceremonyBadge').isVisible() && await f.locator('#ceremonyDate').isVisible()); await f.waitForTimeout(500); await shot(f, 'fallback');
  const m = await open({ earned:['Glacier'] }); await tile(m, 8).scrollIntoViewIfNeeded(); await m.waitForSelector('.stir'); await m.waitForTimeout(5000); ok('the wall is at rest after one swing', await m.evaluate(() => document.getAnimations().filter((x) => x.playState === 'running').length) === 0); }],

 ...[[320, 568], [360, 640], [390, 844], [844, 390], [820, 1180], [1280, 800], [1920, 1080]].map(([w, h]) => [`${w} x ${h}`, async ({ open }) => {
  const g = await open({ viewport:{ width:w, height:h }, earned:['Yellowstone', 'Great Smoky Mountains', 'National Park of American Samoa', 'Black Canyon of the Gunnison', 'Zion'] }), wrong = [];
  const inside = async (sel, scrolls) => { const r = await g.evaluate((q) => [...document.querySelectorAll(q)].filter((e) => e.offsetParent !== null || e.closest('dialog[open]')).map((e) => { const b = e.getBoundingClientRect(); return [e.id || e.textContent.trim().slice(0, 20), b.left, b.right, b.top, b.bottom, b.height]; }).filter((b) => b[5]), sel); for (const [n, l, rr, t, b, tall] of r) { if (l < -.5 || rr > w + .5) wrong.push(n + ' sideways'); if (!scrolls && (t < -.5 || b > h + .5)) wrong.push(n + ' off screen'); if (tall < 43.5) wrong.push(n + ' too small to tap'); } };
  const wide = () => g.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (await wide() > 0) wrong.push('page scrolls sideways');
  await g.waitForTimeout(400); await shot(g, `wall-${w}`); await inside('.plaque,.tabs button,.order select,#checkInButton,.nameplate', true);
  const cut = await g.evaluate(() => [...document.querySelectorAll('.nameplate,h1,.plaque p')].filter((e) => e.scrollWidth > e.clientWidth + 1).map((e) => e.textContent)); if (cut.length) wrong.push('text cut: ' + cut.join());
  await g.evaluate(() => openCeremony(2)); await inside('#lockedSheet button', true); await g.locator('#lockedSheet .ink').scrollIntoViewIfNeeded(); await g.keyboard.press('Escape');
  await g.click('#checkInButton'); await inside('#register button', true); await g.waitForTimeout(500); await shot(g, `register-${w}`); await g.keyboard.press('Escape');
  await g.evaluate(() => openCeremony(20)); await stage(g, 'playing'); await g.click('#replayButton'); await stage(g, 'done', 9000); await inside('#ceremony button,#ceremonyCard'); await shot(g, `ceremony-${w}`); ok(`${w} x ${h}: everything fits, reaches and reads`, !wrong.length && !g.errs.length, [...wrong, ...g.errs].join('; ')); }]),

 ...[0, 1, 2].map((k) => [`parks ${k + 1}/3`, async ({ open }) => {
  const every = await names(), g = await open({ earned:every }), wrong = []; if (await g.locator('.earned').count() !== 64) wrong.push('not all hung');
  for (const p of parks.filter((_, i) => i % 3 === k)) { await g.evaluate((n) => openCeremony(n), p.number); try { await stage(g, 'playing'); } catch { wrong.push(p.slug); } const name = await g.textContent('#ceremonyName'); if (!p.name.includes(name) && !name.includes(p.name)) wrong.push(p.slug + ' opened ' + name); }
  ok(`every park opens its own ceremony (${k + 1}/3)`, !wrong.length && !g.errs.length, [...wrong, ...g.errs].join('; ')); }]),
];
(async () => { const only = process.env.ONLY, todo = sections.filter(([t]) => !only || t.includes(only)); await Promise.all([0, 1, 2, 3].map(async () => { while (todo.length) await section(...todo.shift()); })); console.log(bad ? bad + ' problems' : 'all passed'); process.exit(bad ? 1 : 0); })();
