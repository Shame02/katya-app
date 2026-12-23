// Работа без интернета: сначала свежая версия из сети, если сети нет — сохранённая.
const C = 'katya-1';
const FILES = ['./', 'app.css', 'personal.js', 'logic.js', 'app.js', 'manifest.webmanifest', 'icons/icon-180.png', 'icons/icon-192.png', 'fonts/unbounded-cyrillic.woff2', 'fonts/unbounded-latin.woff2', 'fonts/onest-cyrillic.woff2', 'fonts/onest-latin.woff2'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('katya-') && k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || !r.url.startsWith(self.registration.scope)) return;
  e.respondWith((async () => {
    const c = await caches.open(C);
    const saved = await c.match(r, { ignoreSearch: true });
    if (saved && /\.(woff2|png)$/.test(new URL(r.url).pathname)) return saved;
    const net = fetch(r.url, { cache: 'no-cache' }).then(async x => { if (x.ok) await c.put(r, x.clone()); return x; });
    e.waitUntil(net.catch(() => {}));
    if (!saved) return net;
    const late = new Promise(ok => setTimeout(ok, 2500, saved));
    return Promise.race([net.then(x => x.ok ? x : saved).catch(() => saved), late]);
  })());
});
