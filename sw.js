const C = 'savings-v3';
self.addEventListener('install', e => e.waitUntil(
  caches.open(C).then(c => c.addAll(['./', 'index.html', 'icon.png'].map(u => new Request(u, {cache: 'reload'}))))));
self.addEventListener('fetch', e => e.respondWith(
  caches.match(e.request, {ignoreSearch: true}).then(r => r || fetch(e.request))));
