/* Whor'Rives service worker — offline shell (network-first, cache fallback) */
const VER = 'wr-v5-7';
const SHELL = ['./', './index.html', './styles.css', './app.js', './vendor/qrcode.js', './manifest.json', './icons/icon-192.png', './icons/icon-512.png', './api-docs.html', './admin.html'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VER).then(c => c.addAll(SHELL)).catch(() => {}).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VER && k.startsWith('wr-')).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const u = new URL(req.url);
  if (u.origin !== self.location.origin) return; // request luar lewat network aja
  if (u.pathname.startsWith('/api/')) {
    e.respondWith(fetch(req).catch(() => new Response(JSON.stringify({ error: 'offline' }), { status: 503, headers: { 'content-type': 'application/json' } })));
    return;
  }
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(r => {
      if (r && r.ok) { const cp = r.clone(); caches.open(VER).then(c => c.put(req, cp)).catch(() => {}); }
      return r;
    }).catch(() => caches.match('./index.html')));
    return;
  }
  // aset: network-first biar update langsung kepake, fallback cache buat offline
  e.respondWith(fetch(req).then(r => {
    if (r && r.ok) { const cp = r.clone(); caches.open(VER).then(c => c.put(req, cp)).catch(() => {}); }
    return r;
  }).catch(() => caches.match(req).then(hit => hit || caches.match('./index.html'))));
});
