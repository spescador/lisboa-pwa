// Basic offline-first service worker (static cache)
const CACHE_NAME = 'lisboa-pwa-v1';
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './manifest.webmanifest',
  './icons/icon-180.png',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))
    )).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  // Network falling back to cache for non-GET
  if (req.method !== 'GET') return;
  event.respondWith(
    caches.match(req).then(cacheRes => cacheRes || fetch(req).then(networkRes => {
      // Cache new GET requests
      const copy = networkRes.clone();
      caches.open(CACHE_NAME).then(cache => cache.put(req, copy));
      return networkRes;
    }).catch(() => caches.match('./index.html')))
  );
});