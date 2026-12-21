const root=self.registration.scope, key='vh-v4-dic25-'+root, entry=new URL('index.html',root).href;
async function save(response){
 if(!response.ok||response.redirected)return;
 const html=await response.clone().text()
 if(html.includes('name="vh-edicion" content="4-dic25"') && html.includes('id="data" type="application/octet-stream"')){
   const cache=await caches.open(key)
   await cache.put(entry,response.clone())
 }
}
self.addEventListener('install',event=>event.waitUntil((async()=>{
 try{await save(await fetch(entry,{cache:'no-store'}))}catch{}
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const id of await caches.keys())if(id.startsWith('itu-'+root+'-'))await caches.delete(id)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url)
 if(req.method!=='GET'||req.mode!=='navigate'||![root,entry,new URL('index%209.html',root).href].includes(u.origin+u.pathname))return
 event.respondWith((async()=>{
   try{
    const r=await fetch(entry,{cache:'no-cache'})
    if(r.ok){try{await save(r)}catch{}}
    return r
   }catch{
    return await (await caches.open(key)).match(entry)||new Response('Conéctate para cargar la versión 4.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}})
   }
 })())
})
