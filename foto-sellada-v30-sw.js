const CACHE='foto-sellada-v30-offline-20261230-1';
const ASSETS=['./foto-sellada-v30.html','./foto-sellada-v30.webmanifest','./foto-sellada-v30-192.png','./foto-sellada-v30-512.png'].map(p=>new URL(p,self.location.href).href);
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('foto-sellada-v30-offline-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!ASSETS.includes(r.url))return;e.respondWith(fetch(r).then(resp=>{if(resp.ok){const copy=resp.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(r,copy)).catch(()=>{}))}return resp}).catch(()=>caches.match(r).then(hit=>hit||Response.error())))});
