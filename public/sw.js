const CACHE_NAME = 'climatecraft-hvac-os-v3';
const APP_SHELL_URLS = [
  '/',
  '/platform',
  '/tech',
  '/downloads',
  '/manifest.json',
  '/images/photos/hero-lake-nona-home.jpg',
  '/images/photos/carrier-heat-pump.jpg',
  '/images/photos/smart-thermostat-live.jpg',
  '/images/photos/ductwork-precision.jpg',
  '/images/photos/hvac-field-service.jpg',
  '/images/photos/florida-storm-surge.jpg',
  '/images/photos/copper-refrigerant-piping.jpg',
  '/images/photos/refrigerant-gauge-check.jpg',
  '/images/photos/inverter-heat-pump-closeup.jpg',
  '/images/hero-orlando-hvac.svg',
  '/images/air-handler-closet.svg',
  '/images/smart-thermostat.svg',
  '/images/technician-diagnostics.svg',
  '/icons/icon-192.svg',
  '/icons/icon-512.svg',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL_URLS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.pathname.startsWith('/api/')) {
    event.respondWith(
      fetch(request).catch(
        () =>
          new Response(JSON.stringify({ ok: false, offline: true }), {
            status: 503,
            headers: { 'Content-Type': 'application/json' },
          })
      )
    );
    return;
  }

  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response.ok && url.origin === self.location.origin) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return response;
      })
      .catch(() => caches.match(request).then((cached) => cached || caches.match('/tech')))
  );
});
