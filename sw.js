const C = 'gymlog-v2', F = ['./', 'index.html', 'manifest.json', 'icon.png', 'header.gif'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(F))));
// serve from the phone first, refresh the copy in the background
self.addEventListener('fetch', e => e.respondWith(caches.open(C).then(async c => {
    const hit = await c.match(e.request, { ignoreSearch: true });
    const net = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r });
    if (hit) { e.waitUntil(net.catch(() => { })); return hit } return net
})));
