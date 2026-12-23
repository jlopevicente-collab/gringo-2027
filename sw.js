const files=['./','index.html','manifest.json','icon-192.png','icon-512.png',...Array.from({length:12},(_,i)=>`img/${i+1}.webp`)];self.addEventListener('install',e=>e.waitUntil(caches.open('huellitas-v2').then(c=>c.addAll(files))));self.addEventListener('fetch',e=>{if(e.request.method==='GET')e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});

self.addEventListener('install',()=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil(caches.delete('huellitas-v1').then(()=>self.clients.claim())));
