const CACHE='alf-20261201053930';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET')return;
  if(new URL(r.url).origin!==location.origin)return;
  if(r.mode==='navigate'){
    e.respondWith(fetch(r).then(res=>{
      const cp=res.clone();
      caches.open(CACHE).then(c=>c.put(r,cp));
      return res;
    }).catch(()=>caches.match(r)));
    return;
  }
  e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{
    if(res.ok)caches.open(CACHE).then(c=>c.put(r,res.clone()));
    return res;
  }).catch(()=>hit)));
});
