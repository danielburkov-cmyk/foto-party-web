/* Hält die Seite bereit, damit sie auch im Funkloch neu geladen werden kann. Netz geht immer vor. */
const NAME = 'foto-party-1', SHELL = ['./', 'qrcode.js'];
addEventListener('install', (e) => e.waitUntil(caches.open(NAME).then((c) => c.addAll(SHELL)).then(() => skipWaiting())));
addEventListener('activate', (e) => e.waitUntil(clients.claim()));
addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  const key = e.request.mode === 'navigate' ? './' : e.request;
  e.respondWith(fetch(e.request).then((r) => {
    if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(NAME).then((c) => c.put(key, copy))); }
    return r;
  }).catch(async () => (await caches.match(key)) || Response.error()));
});
