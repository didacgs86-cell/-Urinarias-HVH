const root=self.registration.scope,prefix='itu-'+root+'-',key=prefix+'v1';
const files=['index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png'].map(x=>new URL(x,root).href);
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const c=await caches.open(key);
 await c.addAll(files.map(x=>new Request(x,{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const x of await caches.keys())if(x.startsWith(prefix)&&x!==key)await caches.delete(x);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET'||!req.url.startsWith(root))return;
 const url=req.mode==='navigate'?files[0]:req.url;
 if(!files.includes(url))return;
 event.respondWith((async()=>{
 const c=await caches.open(key);
 try{
 const response=await fetch(req,{cache:'no-cache'});
 if(response.ok && !response.redirected){await c.put(url,response.clone());return response}
 return await c.match(url)||response
 }catch(e){return await c.match(url)||Response.error()}
 })());
});
