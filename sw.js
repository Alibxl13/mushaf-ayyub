const C='ayyub-3',F='ayyub-polices',S=['./','index.html','manifest.json','icon-180.png','icon-512.png','photo.jpg'];
addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(S)));skipWaiting()});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!==F).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
 if(/cdn\.jsdelivr\.net|unpkg\.com/.test(u.host)&&/woff2?$/.test(u.pathname))e.respondWith(caches.open(F).then(async c=>{const h=await c.match(e.request.url);if(h)return h;const r=await fetch(e.request.url,{mode:'cors',credentials:'omit'});if(r.ok)await c.put(e.request.url,r.clone());return r}));
 else if(u.origin===location.origin)e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))))});
