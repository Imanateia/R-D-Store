var C = 'rdstore-3';
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (a) { return Promise.all(a.map(function (k) { return k === C ? 0 : caches.delete(k); })); }).then(function () { return self.clients.claim(); })); });
// الملفات بتتفتح من النسخة المحفوظة على طول، والتحديث بينزل في الخلفية وبيتحفظ للمرة الجاية
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (u.search) return;
  var net = fetch(e.request).then(function (r) {
    if (!r.ok) return r;
    var k = r.clone();
    return caches.open(C).then(function (c) { return c.put(u.pathname, k); }).then(function () { return r; }, function () { return r; });
  });
  net.catch(function () {});
  e.waitUntil(net.catch(function () {}));
  e.respondWith(caches.match(u.pathname).then(function (hit) { return hit || net; }));
});
