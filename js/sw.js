/* ==============================================
   Silver Star Ring Co. — Service Worker
   Cache-first strategy for offline support
   ============================================== */

const CACHE   = 'silver-star-v1';
const OFFLINE = '/index.html';

const PRECACHE = [
  '/',
  '/index.html',
  '/css/styles.css',
  '/js/app.js',
  '/manifest.json',
  '/icons/icon-192.svg',
  '/icons/icon-512.svg',
];

/* ─── Install ─────────────────────────────────── */
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(PRECACHE))
  );
  self.skipWaiting();
});

/* ─── Activate ────────────────────────────────── */
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(k => k !== CACHE).map(k => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

/* ─── Fetch ───────────────────────────────────── */
self.addEventListener('fetch', event => {
  // Only handle GET requests for same origin + Google Fonts
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  const isSameOrigin = url.origin === self.location.origin;
  const isFonts = url.hostname.includes('fonts.googleapis.com') ||
                  url.hostname.includes('fonts.gstatic.com');
  if (!isSameOrigin && !isFonts) return;

  event.respondWith(
    caches.match(request).then(cached => {
      if (cached) return cached;

      return fetch(request)
        .then(response => {
          if (!response || response.status !== 200) return response;
          // Cache successful responses
          const clone = response.clone();
          caches.open(CACHE).then(cache => cache.put(request, clone));
          return response;
        })
        .catch(() => {
          // Offline fallback for navigation
          if (request.destination === 'document') {
            return caches.match(OFFLINE);
          }
        });
    })
  );
});
