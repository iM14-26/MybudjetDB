/* MyBudjet service worker: lets the app open instantly and install on Android.
   The page is fetched from the network first (so updates arrive), the cache is only the offline fallback.
   Calls to Apps Script are never cached or touched. */
const CACHE = 'mybudjet-v4';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png',
  './fonts/plex-latin-400.woff2', './fonts/plex-latin-500.woff2', './fonts/plex-latin-600.woff2', './fonts/plex-latin-700.woff2', './fonts/reem-latin.woff2'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.allSettled(SHELL.map(u => c.add(u)))).then(() => self.skipWaiting()));   // one missing file must not break the install
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;     // the backend goes straight to the network
  e.respondWith(
    fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req).then(r => r || caches.match('./index.html')))
  );
});
