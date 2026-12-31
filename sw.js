/* Offline režim: nejdřív síť (ať se změny projeví hned), bez signálu uložená kopie. */
const CACHE = 'zalito-2';
const FILES = ['./', 'recepty.js', 'manifest.webmanifest', 'figtree-latin.woff2', 'figtree-latin-ext.woff2', 'icon-192.png', 'icon-512.png', 'icon-180.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('zalito-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const key = e.request.mode === 'navigate' ? './' : e.request;
  e.respondWith((async () => {
    const c = await caches.open(CACHE), hit = await c.match(key);
    const net = fetch(e.request).then(r => { if (r.ok) c.put(key, r.clone()); return r; });
    if (!hit) return net;
    // slabý signál: po 2,5 s použij uloženou kopii
    return Promise.race([net.then(r => r.ok ? r : hit).catch(() => hit), new Promise(ok => setTimeout(ok, 2500, hit))]);
  })());
});
