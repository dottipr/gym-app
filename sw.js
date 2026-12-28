const C = 'gymlog-v3', F = ['./', 'index.html', 'manifest.json', 'icon.png', 'header.gif'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(F))) });
self.addEventListener('activate', e => e.waitUntil(clients.claim()));
// serve app files from the phone first, refresh the copy in the background
self.addEventListener('fetch', e => {
    // never cache GitHub API calls
    if (e.request.method != 'GET' || new URL(e.request.url).origin != location.origin) return;
    e.respondWith(caches.open(C).then(async c => {
        const hit = await c.match(e.request, { ignoreSearch: true });
        const net = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r });
        if (hit) { e.waitUntil(net.catch(() => { })); return hit } return net
    }))
});