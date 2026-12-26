var C = 'rdstore-1';
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
// الصفحة من الشبكة الأول، والنسخة المحفوظة لو مفيش إنترنت
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(function (r) {
    if (r.ok) { var k = r.clone(); caches.open(C).then(function (c) { c.put(u.pathname, k); }); }
    return r;
  }, function () { return caches.match(u.pathname); }));
});
