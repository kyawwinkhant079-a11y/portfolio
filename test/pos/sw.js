const CACHE_NAME = 'apex-pos-v1';
const assetsToCache = [
  '/',
  '/index.html',
  '/style.css',
  '/js/main.js',
  '/js/storage.js',
  '/js/pos.js',
  '/js/products.js',
  '/js/categories.js',
  '/js/sales.js',
  '/js/reports.js'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(assetsToCache))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => response || fetch(event.request))
  );
});