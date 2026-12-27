const F=['./','index.html','manifest.json','icono192.png','icono512.png'];
oninstall=e=>{skipWaiting();e.waitUntil(caches.open('v6').then(c=>c.addAll(F)))};
onactivate=e=>e.waitUntil(caches.delete('v5'));
onfetch=e=>e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const x=r.clone();caches.open('v6').then(c=>c.put(e.request,x))}return r}).catch(()=>caches.match(e.request)));
