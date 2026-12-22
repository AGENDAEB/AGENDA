/* Service worker: la agenda abre sin conexión y se actualiza sola cuando hay internet */
const C='agenda2027-v1';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{const ks=await caches.keys();await Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)));await self.clients.claim()})())});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;
 const u=new URL(r.url);
 const ok=u.origin===location.origin||u.hostname==='www.gstatic.com';
 if(!ok)return;
 e.respondWith((async()=>{
  const c=await caches.open(C);
  try{const n=await fetch(r);if(n&&n.ok)c.put(r,n.clone());return n}
  catch(err){const m=await c.match(r)||(r.mode==='navigate'?await c.match('./index.html')||await c.match('./'):null);if(m)return m;throw err}
 })());
});
