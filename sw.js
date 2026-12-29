// Keeps the whole game on the device, so that it starts without a connection. The build puts in the version,
// which changes with any of the files. A new version is fetched while the old one runs, and used from the next start.
const CACHE = 'exa-376ea43290599db3';
const FILES = ['./', 'game.js', 'vt323.ttf', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', event => event.waitUntil((async () => {
  const cache = await caches.open(CACHE);
  await cache.addAll(FILES.map(file => new Request(file, { cache: 'reload' })));
  await self.skipWaiting();
})()));

self.addEventListener('activate', event => event.waitUntil((async () => {
  for (const name of await caches.keys()) if (name.startsWith('exa-') && name !== CACHE) await caches.delete(name);
  await self.clients.claim();
})()));

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const kept = await cache.match(event.request.mode === 'navigate' ? './' : event.request, { ignoreSearch: true });
    return kept || fetch(event.request);
  })());
});
