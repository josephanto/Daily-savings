const C = 'savings-v5';
const FILES = ['./', 'index.html', 'icon.png'];
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(C).then(c =>
    c.addAll(FILES.map(u => new Request(u, {cache: 'reload'})))));
});
self.addEventListener('activate', e => e.waitUntil(
  caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('savings-') && k !== C).map(k => caches.delete(k))))
    .then(() => self.clients.claim())));
self.addEventListener('fetch', e => e.respondWith(
  caches.open(C).then(c => c.match(e.request, {ignoreSearch: true})).then(r => r || fetch(e.request))));
