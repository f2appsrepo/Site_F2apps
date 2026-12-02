// CaixaPrática — Service Worker (Offline-first multi-page PWA)
const CACHE_NAME = 'caixapratica-v3';

const APP_SHELL_URLS = [
  '/caixa-pratica/',
  '/caixa-pratica/index.html',
  '/caixa-pratica/styles.css',
  '/caixa-pratica/app.js',
  '/caixa-pratica/icon.svg',
  '/caixa-pratica/icon-maskable.svg',
  '/caixa-pratica/manifest.webmanifest',
  '/caixa-pratica/rateio/',
  '/caixa-pratica/termometro-humor/',
  '/caixa-pratica/ultima-vez/',
  '/caixa-pratica/porcentagem/',
  '/caixa-pratica/juros/',
  '/caixa-pratica/idade/',
  '/caixa-pratica/guias/porcentagem/',
  '/caixa-pratica/guias/juros-compostos/',
  '/caixa-pratica/guias/idade-exata/',
];

const PGLITE_CDN_URLS = [
  'https://cdn.jsdelivr.net/npm/@electric-sql/pglite/dist/index.js',
  'https://cdn.jsdelivr.net/npm/@electric-sql/pglite/dist/pglite.wasm',
  'https://cdn.jsdelivr.net/npm/@electric-sql/pglite/dist/pglite.data',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      await Promise.allSettled(
        APP_SHELL_URLS.map(async (url) => {
          const response = await fetch(url);
          if (response.ok) {
            await cache.put(url, response);
          }
        })
      );

      await Promise.allSettled(
        PGLITE_CDN_URLS.map(async (url) => {
          const response = await fetch(url, { mode: 'cors' });
          if (response.ok) {
            await cache.put(url, response);
          }
        })
      );

      await self.skipWaiting();
    })()
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      );
      await self.clients.claim();
    })()
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  const isSameOrigin = url.origin === self.location.origin;
  const isJsDelivrPglite =
    url.origin === 'https://cdn.jsdelivr.net' &&
    url.pathname.includes('@electric-sql/pglite');

  if (!isSameOrigin && !isJsDelivrPglite) return;

  if (request.mode === 'navigate' || url.pathname.endsWith('.html')) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE_NAME);
        try {
          const networkResponse = await fetch(request);
          if (networkResponse && networkResponse.ok) {
            await cache.put(request, networkResponse.clone());
          }
          return networkResponse;
        } catch (err) {
          const cached =
            (await cache.match(request)) ||
            (await cache.match(url.pathname.endsWith('/') ? url.pathname : `${url.pathname}/`)) ||
            (await cache.match('/caixa-pratica/'));
          if (cached) return cached;
          throw err;
        }
      })()
    );
    return;
  }

  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      const cachedResponse = await cache.match(request, { ignoreSearch: false });
      if (cachedResponse) {
        return cachedResponse;
      }

      const networkResponse = await fetch(request);
      if (networkResponse && networkResponse.ok) {
        await cache.put(request, networkResponse.clone());
      }
      return networkResponse;
    })()
  );
});
