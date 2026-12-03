const CACHE = 'life-planner-public-13';
const FILES = ['./','./index.html','./style.css','./app.mjs','./analytics.mjs','./ui.mjs','./refinement.mjs','./future.mjs','./core.mjs','./goals.mjs','./planning.mjs','./recurring.mjs','./security.mjs','./storage.mjs','./manifest.json','./icon.png','./icon512.png'];
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(FILES.map(path => new Request(new URL(path,self.registration.scope), {cache:'reload'})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    await Promise.all((await caches.keys()).filter(key => key.startsWith('life-planner-') && key !== CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || !url.href.startsWith(self.registration.scope)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    if (event.request.mode === 'navigate') {
      try { const response = await fetch(event.request, {cache:'no-cache'}); if(response.ok) return response; } catch (_) {}
      return (await cache.match(new URL('./index.html',self.registration.scope))) || Response.error();
    }
    return (await cache.match(event.request)) || fetch(event.request);
  })());
});
