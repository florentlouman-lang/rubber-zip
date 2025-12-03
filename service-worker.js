
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open('audio-player-v1').then((cache) =>
      cache.addAll([
        './',
        './index.html',
        './css/styles.css',
        './js/script.js',
        './manifest.json',
      ])
    )
  );
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((resp) => resp || fetch(e.request))
  );
});
