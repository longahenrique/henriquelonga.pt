// Política Pixel · service worker: rede primeiro, cópia guardada só sem internet.
// pp-v4: os resultados autárquicos (/pp-aut.json) ficam guardados quando são usados pela primeira vez, como os outros ficheiros.
// pp-v3: pedidos com query string (verificações de versão) nunca vão para a cache, e a página fica sempre na mesma chave.
const CACHE='pp-v4';
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['/politica-pixel','/pp-manifest.webmanifest','/pp-icon-192.png','/pp-icon-512.png'])).catch(()=>{}))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('pp-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;if(u.search||e.request.cache==='no-store')return;
 const chave=e.request.mode==='navigate'?'/politica-pixel':e.request;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(x=>x.put(chave,c)).catch(()=>{})}return r}).catch(()=>caches.match(chave).then(r=>r||caches.match('/politica-pixel'))))});
