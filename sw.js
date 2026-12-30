var C = 'rdstore-2';
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (a) { return Promise.all(a.map(function (k) { return k === C ? 0 : caches.delete(k); })); }).then(function () { return self.clients.claim(); })); });
// الشبكة الأول، بس لو اتأخرت عن ثانية بنفتح بالنسخة المحفوظة، والجديدة بتتحفظ للمرة الجاية
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  var net = fetch(e.request).then(function (r) {
    if (!r.ok) return r;
    var k = r.clone();
    return caches.open(C).then(function (c) { return c.put(u.pathname, k); }).then(function () { return r; }, function () { return r; });
  });
  e.waitUntil(net.catch(function () {}));
  e.respondWith(caches.match(u.pathname).then(function (hit) {
    if (!hit) return net;
    return Promise.race([net.catch(function () { return hit; }), new Promise(function (ok) { setTimeout(function () { ok(hit); }, 1000); })]);
  }));
});
