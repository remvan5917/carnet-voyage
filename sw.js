const CACHE='voyage-51eff74a35',FILES=['./','index.html','data.bin','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('voyage-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// La réserve d'abord : l'appli s'ouvre tout de suite, même sans réseau. Les mises à jour arrivent avec une nouvelle version de ce fichier.
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
e.respondWith(caches.open(CACHE).then(c=>c.match(e.request,{ignoreSearch:true}).then(h=>h||(e.request.mode==='navigate'?c.match('index.html'):null)||fetch(e.request))))});
