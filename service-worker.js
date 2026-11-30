const CACHE='barcelona-guide-v7-walking-routes';
const CORE=['./','./index.html','./css/style.css','./js/app.js','./data/guide.json','./data/photos.json','./assets/icon.svg','./assets/icon-192.png','./assets/icon-512.png','./assets/fonts/heebo-hebrew-400-normal.woff2','./assets/fonts/heebo-hebrew-700-normal.woff2','./vendor/leaflet.js','./vendor/leaflet.css','./vendor/images/marker-icon.png','./vendor/images/marker-shadow.png'];
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);await cache.addAll(CORE);
 try{const catalog=await fetch('./data/photos.json').then(r=>r.json());const paths=[...new Set(Object.values(catalog.photos).flatMap(p=>['./'+p.file,'./'+p.thumbnail]))];await Promise.all(paths.map(path=>cache.add(path).catch(()=>{})))}catch{}
 await self.skipWaiting()
})()));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{const req=event.request;if(req.method!=='GET'||new URL(req.url).origin!==location.origin)return;event.respondWith(caches.match(req).then(hit=>hit||fetch(req).then(response=>{if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(req,copy))}return response}))) });
