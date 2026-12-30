const CACHE='lpg-logistics-v02';
const CORE=['./','./index.html','./manifest.json','./src/style.css','./src/main.js'];
const THREE_URL='https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 await cache.addAll(CORE);
 try{const response=await fetch(THREE_URL,{mode:'cors'});if(response.ok)await cache.put(THREE_URL,response);}catch{}
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 const keys=await caches.keys();await Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)));await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return;
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  const cached=await cache.match(event.request);
  if(cached)return cached;
  try{const response=await fetch(event.request);if(response.ok&&(new URL(event.request.url).origin===self.location.origin))cache.put(event.request,response.clone());return response;}
  catch(error){if(event.request.mode==='navigate')return cache.match('./index.html');throw error;}
 })());
});