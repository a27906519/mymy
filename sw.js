const C='parking-v12',O='ocr-v1',F=['./','index.html','manifest.json','jszip.min.js','icon-180.png','icon-192.png','icon-512.png'],B=/\/(ocr-(lib|worker|core)\.js|eng\.traineddata)$/;
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('parking-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.searchParams.has('t'))return;
if(B.test(u.pathname))e.respondWith(caches.open(O).then(async c=>{const h=await c.match(u.pathname);if(h)return h;const r=await fetch(e.request);if(r.ok)await c.put(u.pathname,r.clone());return r}));
else e.respondWith(caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
