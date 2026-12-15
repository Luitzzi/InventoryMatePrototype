/* InventoryMate Pilot: Service Worker für Offline-Betrieb.
   Die App-Dateien kommen sofort aus dem Cache und werden im Hintergrund aktualisiert.
   Deine Daten liegen nicht hier, sondern in IndexedDB und bleiben bei Updates erhalten.
   Bei einer neuen Version VERSION erhöhen. */
var VERSION = 'pilot-3';
var CACHE = 'inventorymate-' + VERSION;
var FILES = ['./', 'index.html', 'manifest.json', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf('inventorymate-') === 0 && k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  var req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return; /* z. B. Open Food Facts: direkt ins Netz */
  var isPage = req.mode === 'navigate';
  var key = isPage ? 'index.html' : req;
  e.respondWith(caches.open(CACHE).then(function (c) {
    return c.match(key, { ignoreSearch: true }).then(function (hit) {
      var net = fetch(isPage ? new Request('index.html', { cache: 'no-cache' }) : req).then(function (res) {
        if (res && res.ok) c.put(key, res.clone());
        return res;
      });
      if (hit) { e.waitUntil(net.catch(function () { /* offline */ })); return hit; }
      return net;
    });
  }));
});
