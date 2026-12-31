const C="bible-life-v2";
const CORE=["./", "index.html", "manifest.webmanifest", "icon.svg", "favicon-32.png", "favicon-16.png", "icon-180.png", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "versions/asv.txt", "versions/ylt.txt", "versions/bbe.txt", "versions/wbt.txt", "versions/nheb.txt", "versions/wenli.txt"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;
  e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(r=>{if(r.ok&&(r.type==="basic"||r.type==="cors")){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));}return r;}).catch(()=>hit)));});
