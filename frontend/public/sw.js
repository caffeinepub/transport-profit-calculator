// FleetProfit Service Worker - Cache-First Strategy
const CACHE_VERSION = 'v1';
const CACHE_NAME = `fleetprofit-${CACHE_VERSION}`;

// Assets to pre-cache on install (app shell)
const PRECACHE_ASSETS = [
  '/',
  '/manifest.json',
  '/favicon.svg',
  '/assets/generated/icon-48x48.png',
  '/assets/generated/icon-72x72.png',
  '/assets/generated/icon-96x96.png',
  '/assets/generated/icon-128x128.dim_128x128.png',
  '/assets/generated/icon-144x144.dim_144x144.png',
  '/assets/generated/icon-152x152.dim_152x152.png',
  '/assets/generated/icon-192x192.dim_192x192.png',
  '/assets/generated/icon-256x256.dim_256x256.png',
  '/assets/generated/icon-384x384.dim_384x384.png',
  '/assets/generated/icon-512x512.dim_512x512.png',
  '/assets/generated/icon-maskable-512x512.dim_512x512.png',
  '/assets/generated/apple-touch-icon.dim_180x180.png',
];

// File extensions to cache dynamically
const CACHEABLE_EXTENSIONS = [
  '.html', '.css', '.js', '.mjs',
  '.png', '.jpg', '.jpeg', '.gif', '.svg', '.webp', '.ico',
  '.woff', '.woff2', '.ttf', '.eot',
  '.json',
];

function isCacheable(url) {
  try {
    const parsed = new URL(url);
    // Only cache same-origin requests
    if (parsed.origin !== self.location.origin) return false;
    // Skip ICP canister API calls
    if (parsed.pathname.startsWith('/api/')) return false;
    const lastDot = parsed.pathname.lastIndexOf('.');
    const ext = lastDot !== -1 ? parsed.pathname.substring(lastDot) : '';
    return CACHEABLE_EXTENSIONS.includes(ext) || parsed.pathname === '/' || ext === '';
  } catch {
    return false;
  }
}

function isStaticAsset(url) {
  try {
    const parsed = new URL(url);
    const lastDot = parsed.pathname.lastIndexOf('.');
    const ext = lastDot !== -1 ? parsed.pathname.substring(lastDot) : '';
    return ['.png', '.jpg', '.jpeg', '.gif', '.svg', '.webp', '.ico', '.woff', '.woff2', '.ttf', '.eot'].includes(ext);
  } catch {
    return false;
  }
}

// Install: pre-cache app shell
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return Promise.allSettled(
        PRECACHE_ASSETS.map((asset) =>
          cache.add(asset).catch((err) => {
            console.warn(`Failed to pre-cache ${asset}:`, err);
          })
        )
      );
    }).then(() => self.skipWaiting())
  );
});

// Activate: clean up old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => name.startsWith('fleetprofit-') && name !== CACHE_NAME)
          .map((name) => {
            console.log('Deleting old cache:', name);
            return caches.delete(name);
          })
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch: cache-first for static assets, stale-while-revalidate for app shell
self.addEventListener('fetch', (event) => {
  // Only handle GET requests
  if (event.request.method !== 'GET') return;

  const url = event.request.url;

  if (!isCacheable(url)) return;

  if (isStaticAsset(url)) {
    // Cache-first for images, fonts, icons
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        const cachedResponse = await cache.match(event.request);
        if (cachedResponse) return cachedResponse;

        try {
          const networkResponse = await fetch(event.request);
          if (networkResponse && networkResponse.status === 200) {
            cache.put(event.request, networkResponse.clone());
          }
          return networkResponse;
        } catch (err) {
          throw err;
        }
      })
    );
  } else {
    // Stale-while-revalidate for JS/CSS/HTML
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        const cachedResponse = await cache.match(event.request);

        const networkFetch = fetch(event.request).then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            cache.put(event.request, networkResponse.clone());
          }
          return networkResponse;
        }).catch(() => null);

        if (cachedResponse) {
          // Refresh in background
          networkFetch.catch(() => {});
          return cachedResponse;
        }

        // No cache — wait for network
        try {
          const networkResponse = await networkFetch;
          if (networkResponse) return networkResponse;
        } catch {}

        // Navigation fallback to app shell
        if (event.request.mode === 'navigate') {
          const fallback = await cache.match('/');
          if (fallback) return fallback;
        }

        return new Response('Offline', { status: 503, statusText: 'Service Unavailable' });
      })
    );
  }
});
