const root=self.registration.scope;
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const id of await caches.keys())if(id.startsWith('itu-'+root+'-')||id==='vh-v4-dic25-'+root)await caches.delete(id);
 await self.clients.claim()
})()));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url)
 if(e.request.mode==='navigate'&&u.href.startsWith(root))e.respondWith(fetch(e.request,{cache:'no-store'}))
});
