const C='ayyub-6',F='ayyub-polices',P='ayyub-pages2',S=['./','index.html','manifest.json','icon-180.png','icon-512.png','photo.jpg'];
addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(S)));skipWaiting()});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!==F&&x!==P).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
 if(/cdn\.jsdelivr\.net|unpkg\.com/.test(u.host)&&/woff2?$/.test(u.pathname)){e.respondWith(caches.open(F).then(async c=>{const h=await c.match(e.request.url);if(h)return h;const r=await fetch(e.request.url,{mode:'cors',credentials:'omit'});if(r.ok)await c.put(e.request.url,r.clone());return r}));return}
 if(u.origin!==location.origin)return;
 if(u.pathname.includes('/pg/')||u.pathname.endsWith('pgw.json')){e.respondWith(caches.open(P).then(async c=>{const m=await c.match(e.request);if(m)return m;const r=await fetch(e.request);if(r.ok)c.put(e.request,r.clone());return r}));return}
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))))});
