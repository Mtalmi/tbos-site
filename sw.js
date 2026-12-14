/* tbos.pro used to host the TBOS app, which installed a service worker here.
   The homepage has no service worker: this one only removes the old one and its caches,
   then reloads open tabs so visitors get the live site. Keep this file. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) await caches.delete(k);
  await self.registration.unregister();
  for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate(c.url);
})()));
