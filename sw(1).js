/* ESS: notifikasi pemilik page (OneSignal) */
try { importScripts("https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js"); } catch (e) {}
/* ESS app: sentiasa ambil versi terbaru bila ada internet (semak dengan GitHub setiap kali), salinan hanya untuk offline */
var C = "ess-app-v3";
self.addEventListener("install", function (e) { self.skipWaiting(); });
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k.indexOf("ess-app-") === 0 && k !== C; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }).then(function () {
    /* versi baru dipasang: muat semula page yang sedang dibuka supaya terus guna fail terbaru */
    return self.clients.matchAll({ type: "window" }).then(function (cs) {
      cs.forEach(function (c) { try { if (c.url.indexOf("/ejen/") > -1) c.navigate(c.url); } catch (x) {} });
    });
  }));
});
self.addEventListener("fetch", function (e) {
  var r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return;
  e.respondWith(fetch(r.url, { cache: "no-cache", credentials: "same-origin" }).then(function (res) {
    if (res && res.ok) { var copy = res.clone(); caches.open(C).then(function (c) { c.put(r, copy); }); }
    return res;
  }).catch(function () { return caches.match(r, { ignoreSearch: true }); }));
});
