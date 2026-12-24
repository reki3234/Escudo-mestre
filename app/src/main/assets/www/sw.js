/* Service worker simples: deixa o app funcionar offline quando usado como PWA */
const V = 'escudo-v10';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'css/style.css', 'icons/icon-192.png', 'img/attributes.png', 'icons/icon-512.png',
  'js/core.js', 'js/ficha.js', 'js/nex.js', 'js/condicoes.js', 'js/sigil.js', 'js/share.js', 'js/live.js', 'js/players.js', 'js/tabletop.js', 'js/data-livro.js', 'js/data-weapons.js', 'js/data-npc.js', 'js/bestiary.js', 'js/rituals.js', 'js/weapons.js', 'js/sounds.js', 'js/npcs.js', 'js/app.js'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(V).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== V).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request)));
});
