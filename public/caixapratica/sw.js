// Limpeza do Service Worker legado em /caixapratica/
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys.filter((k) => k === 'caixapratica-v1' || k === 'caixapratica-v2').map((k) => caches.delete(k))
      );
      await self.registration.unregister();
    })()
  );
});
