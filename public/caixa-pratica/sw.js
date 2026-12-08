// CaixaPrática — Service Worker (Offline-first multi-page PWA)
const CACHE_NAME = 'caixapratica-v13';

const APP_SHELL_URLS = [
  '/caixa-pratica/',
  '/caixa-pratica/index.html',
  '/en/caixa-pratica/',
  '/es/caixa-pratica/',
  '/caixa-pratica/styles.css',
  '/caixa-pratica/app.js',
  '/caixa-pratica/license-validator.js',
  '/caixa-pratica/icon.svg',
  '/caixa-pratica/icon-maskable.svg',
  '/caixa-pratica/manifest.webmanifest',
  '/assets/aistudio/Branca_92f6e2e5.png',
  '/caixa-pratica/rateio/',
  '/caixa-pratica/termometro-humor/',
  '/caixa-pratica/ultima-vez/',
  '/caixa-pratica/porcentagem/',
  '/caixa-pratica/juros/',
  '/caixa-pratica/idade/',
  '/caixa-pratica/gerador-times/',
  '/caixa-pratica/gerador-orcamento/',
  '/caixa-pratica/orcamento-eletricista/',
  '/caixa-pratica/orcamento-designer/',
  '/caixa-pratica/orcamento-social-media/',
  '/caixa-pratica/orcamento-prestador-servico/',
  '/caixa-pratica/calculadora-imc/',
  '/caixa-pratica/calcula-comissao/',
  '/en/caixa-pratica/calcula-comissao/',
  '/es/caixa-pratica/calcula-comissao/',
  '/caixa-pratica/link-whatsapp/',
  '/caixa-pratica/gerador-recibo/',
  '/caixa-pratica/margem-lucro/',
  '/caixa-pratica/gerador-assinatura/',
  '/caixa-pratica/guias/',
  '/caixa-pratica/guias/porcentagem/',
  '/caixa-pratica/guias/juros-compostos/',
  '/caixa-pratica/guias/idade-exata/',
  '/caixa-pratica/guias/como-fazer-orcamento/',
  '/caixa-pratica/guias/tabela-imc/',
  '/caixa-pratica/guias/como-sortear-times/',
  '/caixa-pratica/guias/como-dividir-conta/',
  '/caixa-pratica/guias/controle-tarefas-recorrentes/',
  '/caixa-pratica/guias/acompanhar-humor/',
  '/caixa-pratica/guias/ferramentas-privadas-offline/',
];

const CDN_PRECACHE_URLS = [
  'https://cdn.jsdelivr.net/npm/@electric-sql/pglite/dist/index.js',
  'https://cdn.jsdelivr.net/npm/@electric-sql/pglite/dist/pglite.wasm',
  'https://cdn.jsdelivr.net/npm/@electric-sql/pglite/dist/pglite.data',
  'https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js',
  'https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js',
  'https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.min.js',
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
        CDN_PRECACHE_URLS.map(async (url) => {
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
  const isAllowedJsDelivr =
    url.origin === 'https://cdn.jsdelivr.net' &&
    (url.pathname.includes('@electric-sql/pglite') ||
      url.pathname.includes('/npm/jspdf@') ||
      url.pathname.includes('/npm/html2canvas@') ||
      url.pathname.includes('/npm/qrcode-generator@'));

  if (!isSameOrigin && !isAllowedJsDelivr) return;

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
          const localeHubFallback = url.pathname.startsWith('/en/caixa-pratica')
            ? '/en/caixa-pratica/'
            : url.pathname.startsWith('/es/caixa-pratica')
              ? '/es/caixa-pratica/'
              : '/caixa-pratica/';
          const cached =
            (await cache.match(request)) ||
            (await cache.match(url.pathname.endsWith('/') ? url.pathname : `${url.pathname}/`)) ||
            (await cache.match(localeHubFallback)) ||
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
