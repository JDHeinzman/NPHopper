// Offline wall. Stores the app itself on the first visit, and a park's own pictures only once the app asks for them, which it does only after that park is earned.
// Locked portraits are never fetched here. Yellowstone's portrait doubles as shared/final.webp, so that file is deliberately left off the list.
// Raising CACHE refreshes everything. Portraits already on the phone move to SPARE first, and are used from there until a fresh copy arrives.
const CACHE = 'nphopper-11', SPARE = 'nphopper-spare-art', A = 'prototypes/animations/', S = A + 'shared/', P = A + 'player/';
const SHELL = ['./', 'index.html', 'app.css', 'app.js', 'settings.js', 'manifest.webmanifest', 'assets/ui/app-icon-48.png', 'assets/ui/app-icon-180.png', 'assets/ui/app-icon-192.png', 'prototypes/park-boundaries.js', A + 'parks.json', A + 'rest.json',
  ...['wallpaper', 'paper', 'moulding', 'nameplate', 'empty-hook', 'frame-mask'].map((n) => `assets/ui/${n}.webp`),
  ...['bevan', 'bevan-ext', 'bitter-500', 'bitter-700', 'bitter-700-ext'].map((n) => `${S}${n}.woff2`),
  ...['w_top', 'w_left', 'w_right', 'w_bottom', 'trim', 'plate', 'stud0', 'stud1', 'paper', 'final-shape'].map((n) => `${S}${n}.webp`), S + 'box.js',
  ...['ceremony', 'layers', 'particles', 'print', 'rest', 'rigs', 'sound', 'util', 'wall'].map((n) => `${P}${n}.js`)];
self.addEventListener('install', (event) => { event.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL.map((u) => new Request(u, { cache:'no-cache' })))).then(() => self.skipWaiting())); });
const ofOnePark = (url) => /\/prototypes\/animations\/((?!shared\/|player\/|review\/)[a-z-]+\/|shared\/final\.webp)/.test(new URL(url).pathname);
async function retire(name) { // an older version's store
  try {
    const old = await caches.open(name), spare = await caches.open(SPARE);
    await Promise.all((await old.keys()).filter((r) => ofOnePark(r.url)).map(async (r) => spare.put(r, await old.match(r))));
  } catch {} // no room to keep them: they come back with the next signal, as any new portrait does
  await caches.delete(name);
}
self.addEventListener('activate', (event) => { event.waitUntil(caches.keys().then((all) => Promise.all(all.filter((k) => k.startsWith('nphopper-') && k !== CACHE && k !== SPARE).map(retire))).then(() => self.clients.claim())); });
const fetchAndKeep = async (request) => { const r = await fetch(request, { cache:'no-cache' }); if (r.ok) { await (await caches.open(CACHE)).put(request, r.clone()); if (ofOnePark(request.url)) await (await caches.open(SPARE)).delete(request); } return r; };
self.addEventListener('fetch', (event) => {
  const { request } = event, url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== location.origin || !url.href.startsWith(self.registration.scope)) return;
  const picture = /\.(webp|woff2)$/.test(url.pathname);
  event.respondWith((async () => {
    const look = { ignoreSearch:request.mode === 'navigate' }, now = await (await caches.open(CACHE)).match(request, look);
    if (picture && now) return now;
    const kept = now || await (await caches.open(SPARE)).match(request);
    if (!kept) return fetchAndKeep(request);
    // Pages, code and spare portraits: the newest copy, unless the signal is too poor to wait for
    const fresh = fetchAndKeep(request); event.waitUntil(fresh.catch(() => {}));
    return Promise.race([fresh.catch(() => kept), new Promise((r) => setTimeout(r, 2500, kept))]);
  })());
});
