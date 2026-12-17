// MK Aplicativos — Service Worker v13
// Desenvolvido por Claudinho Maceió
var CACHE = "mk-links-v13";
var ARQUIVOS = ["./","./index.html","mk-face-auth.js","./manifest.json","./qrcode.min.js","./tutorial-mk-links.mp4","./icons/icon-192.png","./icons/icon-512.png","./icons/icon-maskable-512.png","./icons/icon-180.png"];
self.addEventListener("install", function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(ARQUIVOS); }).then(function(){ return self.skipWaiting(); }));
});
self.addEventListener("activate", function(e){
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.filter(function(k){ return k !== CACHE; }).map(function(k){ return caches.delete(k); }));
  }).then(function(){ return self.clients.claim(); }));
});
self.addEventListener("fetch", function(e){
  if (e.request.method !== "GET") return;
  var url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;
  e.respondWith(
    fetch(e.request).then(function(resp){
      if (resp && resp.ok) { var copia = resp.clone(); caches.open(CACHE).then(function(c){ c.put(e.request, copia); }); }
      return resp;
    }).catch(function(){
      return caches.match(e.request, { ignoreSearch: true }).then(function(r){ return r || caches.match("./index.html"); });
    })
  );
});
