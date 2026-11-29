const CACHE='barcelona-guide-v3';
const ASSETS=['./','./index.html','./css/style.css','./js/app.js','./data/guide.json','./assets/icon.svg','./assets/barcelona-illustration.svg','./assets/fonts/heebo-hebrew-400-normal.woff2','./assets/fonts/heebo-hebrew-700-normal.woff2','./vendor/leaflet.js','./vendor/leaflet.css'];
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',event=>{const req=event.request;if(req.method!=='GET'||new URL(req.url).origin!==location.origin)return;event.respondWith(caches.match(req).then(hit=>hit||fetch(req).then(response=>{if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(req,copy))}return response}))) });
