const C='oncall-v3';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html'].map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
const open=caches.open(C);
const fresh=fetch(e.request.url,{cache:'no-cache'}).then(async r=>{if(r.ok&&!r.redirected)await(await open).put(e.request,r.clone());return r});
e.waitUntil(fresh.catch(()=>{}));
e.respondWith(open.then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fresh));
});
