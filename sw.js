const CACHE='voyage-c26e2f362f',FILES=['./','index.html','data.bin','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
// Après une mise à jour, l'appli déjà ouverte se recharge seule sur la nouvelle version.
self.addEventListener('activate',e=>e.waitUntil((async()=>{const v=(await caches.keys()).filter(x=>x.startsWith('voyage-')&&x!==CACHE);await Promise.all(v.map(x=>caches.delete(x)));await self.clients.claim();
if(v.length)for(const c of await self.clients.matchAll({type:'window'}))c.navigate(c.url).catch(()=>{})})()));
// La réserve d'abord : l'appli s'ouvre tout de suite, même sans réseau. Les mises à jour arrivent avec une nouvelle version de ce fichier.
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
e.respondWith(caches.open(CACHE).then(c=>c.match(e.request,{ignoreSearch:true}).then(h=>h||(e.request.mode==='navigate'?c.match('index.html'):null)||fetch(e.request))))});
