const CACHE_NAME = 'lunar-clock-2026-12-26-v15-title';
const animals = ['rat', 'ox', 'tiger', 'rabbit', 'dragon', 'snake',
                 'horse', 'goat', 'monkey', 'rooster', 'dog', 'pig'];
const artwork = ['spring', 'summer', 'autumn', 'winter',
    ...animals.flatMap(name => [name + '-ink', name + '-festive'])];
const ASSETS = [
  './js/backgrounds.js',
  ...artwork.map(name => './assets/backgrounds/' + name + '.webp'),
  './', './index.html', 'https://cdn.jsdelivr.net/npm/lunar-javascript/lunar.min.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((key) => key.startsWith('lunar-clock-') && key !== CACHE_NAME).map((key) => caches.delete(key))
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(caches.match(event.request, { cacheName: CACHE_NAME }).then((response) => response || fetch(event.request)));
});
