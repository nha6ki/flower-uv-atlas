const prefix='flower-uv:'+self.registration.scope+':',key=prefix+'atlas-0260-23'
const files=["camera.html","framing.svg","profiles.js","field.js","weights.js","CREDITS.txt","index.html","evidence.js","flowers.js","projection.js","vision.js","ui.js","catalog.js","../main.css","../mark.svg","manifest.webmanifest","icon-192.png","icon-512.png","../photos/D18-thumb.jpg","../photos/J018-thumb.jpg","../photos/sun-thumb.jpg","../photos/J035-thumb.jpg","../photos/J006-thumb.jpg","../photos/J015-thumb.jpg","../photos/J010-thumb.jpg","../photos/J042-thumb.jpg","../photos/K-thumb.jpg","../photos/J033-thumb.jpg","../photos/A32-thumb.jpg","../photos/A26-thumb.jpg"].map(path=>new URL(path,self.registration.scope).href)
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(key)
 await cache.addAll(files.map(url=>new Request(url,{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const name of await caches.keys())if(name.startsWith(prefix)&&name!==key)await caches.delete(name)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return
 const url=new URL(e.request.url);url.search='';url.hash=''
 const file=url.href===self.registration.scope?files[0]:url.href
 if(!files.includes(file))return
 e.respondWith(caches.open(key).then(cache=>cache.match(file)).then(hit=>hit||fetch(e.request)))
})

self.addEventListener('message',e=>{
 if(e.data?.type!=='verify83'||!e.ports[0])return
 e.waitUntil((async()=>{
  let ready=false
  try{
   const cache=await caches.open(key)
   ready=(await Promise.all(files.map(async url=>(await cache.match(url))?.ok))).every(Boolean)
  }finally{e.ports[0].postMessage({ready})}
 })())
})
