const prefix='zaduvka:'+self.registration.scope+':',version=prefix+'4.1'
const root=new URL('./',self.location).href
const files=['index.html','journal-pdf.js','app.webmanifest','fiber.svg'].map(f=>root+f)
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(version)
 await cache.addAll(files.map(url=>new Request(url,{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(let k of await caches.keys())if(k.startsWith(prefix)&&k!==version)await caches.delete(k)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url);url.search='';url.hash=''
 const key=url.href===root?files[0]:url.href
 if(event.request.method!=='GET'||!files.includes(key))return
 event.respondWith((async()=>{const c=await caches.open(version);return await c.match(key)||fetch(event.request)})())
})
