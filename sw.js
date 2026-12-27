// Rede primeiro, cache se estiver offline. Só arquivos do próprio app: chamadas ao Firebase nunca passam pelo cache.
const CACHE='nossaconta-v2',ARQ=['./','./index.html','./config.js','./firebase.js','./manifest.json','./icon-192.png','./apple-touch-icon.png','./casal.png','./rosto-a.png','./rosto-b.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ARQ)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('nossaconta-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(k=>k.put(e.request,c))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
