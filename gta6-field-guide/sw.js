// Retires the old GTA 6 guide service worker after the guide moved from /gta6-field-guide/ to /gta6/.
// Browsers that still run the old worker fetch this file on their next update check: it clears the old
// caches (gta6-guide-2.x only; the new app uses 3.x and up), unregisters itself and sends open windows on.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys()
    .then(function (keys) { return Promise.all(keys.filter(function (k) { return /^gta6-guide-[0-2]\./.test(k); }).map(function (k) { return caches.delete(k); })); })
    .then(function () { return self.registration.unregister(); })
    .then(function () { return self.clients.matchAll({ type: 'window' }); })
    .then(function (cs) { cs.forEach(function (c) { if (c.navigate) c.navigate('/gta6/'); }); }));
});
