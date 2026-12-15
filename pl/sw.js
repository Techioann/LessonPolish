/* Tryb offline: najpierw sieć (zawsze świeża wersja), a gdy brak internetu – kopia z pamięci. */
var NAZWA = 'polski-od-a-do-z-v1';
self.addEventListener('install', function (zd) {
  zd.waitUntil(
    fetch('./index.html', { cache: 'no-cache' }).then(function (odp) {
      var kopia = odp.clone();
      return odp.text().then(function (html) {
        var adresy = ['./', './index.html', './manifest.webmanifest', './ikona-180.png', './ikona-512.png'];
        html.replace(/(?:src|href)="((?:dane|skrypt)\/[^"]+|styl\.css[^"]*)"/g, function (c, a) { adresy.push(a); return c; });
        return caches.open(NAZWA).then(function (pamiec) {
          pamiec.put('./index.html', kopia);
          return Promise.all(adresy.map(function (a) { return pamiec.add(a).catch(function () {}); }));
        });
      });
    }).catch(function () {}).then(function () { return self.skipWaiting(); })
  );
});
self.addEventListener('activate', function (zd) {
  zd.waitUntil(caches.keys().then(function (klucze) {
    return Promise.all(klucze.filter(function (k) { return k !== NAZWA; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (zd) {
  var zapytanie = zd.request;
  if (zapytanie.method !== 'GET' || new URL(zapytanie.url).origin !== location.origin) return;
  zd.respondWith(
    fetch(zapytanie).then(function (odp) {
      if (odp && odp.ok) { var kopia = odp.clone(); caches.open(NAZWA).then(function (p) { p.put(zapytanie, kopia); }); }
      return odp;
    }).catch(function () {
      return caches.match(zapytanie, { ignoreSearch: true }).then(function (z) { return z || caches.match('./index.html'); });
    })
  );
});
