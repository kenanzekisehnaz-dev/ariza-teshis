// Dosyaları telefona kaydeder. Açılışta önce kayıtlı kopya kullanılır, internet gerekmez.
const AD="ariza-aedd193d9d0c", DOSYA=["./","index.html","manifest.webmanifest","ikon-192.png","ikon-512.png","ikon-180.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(AD).then(c=>c.addAll(DOSYA.map(d=>new Request(d,{cache:"reload"}))))));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("ariza-")&&x!==AD).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("message",e=>{if(e.data==="gec")self.skipWaiting()});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(caches.open(AD).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
