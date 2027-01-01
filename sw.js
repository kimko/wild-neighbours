// Keeps the whole game on the device, so it opens without a connection.
// VERSION must change whenever a file changes. Then the next visit online fetches the new game.
const VERSION = '52e74faf4e', PREFIX = 'wild-neighbours-', CACHE = PREFIX + VERSION;
const FILES = ["./", "index.html", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png"];
addEventListener('install', e => e.waitUntil((async () => {
  const cache = await caches.open(CACHE);
  await cache.addAll(FILES.map(f => new Request(f, { cache: 'reload' })));
  await skipWaiting();
})()));
addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith(PREFIX) && k !== CACHE) await caches.delete(k);
  await clients.claim();
})()));
addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(registration.scope)) return;
  e.respondWith((async () => (await (await caches.open(CACHE)).match(e.request, { ignoreSearch: true })) || fetch(e.request))());
});
