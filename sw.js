// Prima la rete, cosi' gli aggiornamenti arrivano subito; senza rete usa la copia salvata.
const C = 'utility-raccolta';
const FILES = ['./', 'manifest.json', 'icona-192.png', 'icona-512.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(FILES))); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => {
    if (r.status === 200 && !r.redirected) { const k = r.clone(); e.waitUntil(caches.open(C).then(c => c.put(e.request, k))); }
    return r;
  }).catch(async () => (await (await caches.open(C)).match(e.request)) || Response.error()));
});
