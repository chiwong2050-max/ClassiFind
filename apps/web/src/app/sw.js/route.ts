// @ts-nocheck
export async function GET() {
  const swCode = `
const CACHE_NAME = 'classifind-v2';
const OFFLINE_URL = '/offline.html';
// Only the offline page and static icons are pre-cached. HTML pages are NOT
// pre-cached: they are fetched network-first at runtime so a new deployment is
// picked up as soon as the visitor is online.
const urlsToCache = [
  OFFLINE_URL,
  '/favicon.png'
];

// Install event - cache the offline page and static icons
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        // Add each URL separately so a missing file cannot fail the install.
        return Promise.all(
          urlsToCache.map((url) => cache.add(url).catch(() => {}))
        );
      })
      .then(() => {
        self.skipWaiting();
      })
  );
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => {
      self.clients.claim();
    })
  );
});

// Fetch event - serve from cache, fallback to network
self.addEventListener('fetch', (event) => {
  // Skip cross-origin requests
  if (!event.request.url.startsWith(self.location.origin)) {
    return;
  }

  // Handle API requests differently
  if (event.request.url.includes('/api/')) {
    event.respondWith(
      fetch(event.request)
        .catch(() => {
          return new Response(JSON.stringify({ error: 'Network unavailable' }), {
            status: 503,
            headers: { 'Content-Type': 'application/json' }
          });
        })
    );
    return;
  }

  const acceptHeader = event.request.headers.get('accept') || '';
  const isNavigation =
    event.request.mode === 'navigate' || acceptHeader.includes('text/html');

  // Page navigations use a network-first strategy: try the network first so a
  // new deployment is picked up, and only fall back to the cached copy (then
  // the offline page) when the network fails.
  if (isNavigation) {
    event.respondWith(
      fetch(event.request)
        .then((fetchResponse) => {
          // Keep a copy of successful page loads for the offline fallback.
          if (fetchResponse && fetchResponse.status === 200 && fetchResponse.type === 'basic') {
            const responseToCache = fetchResponse.clone();

            caches.open(CACHE_NAME)
              .then((cache) => {
                cache.put(event.request, responseToCache);
              });
          }

          return fetchResponse;
        })
        .catch(() => {
          return caches.match(event.request)
            .then((cachedResponse) => {
              if (cachedResponse) {
                return cachedResponse;
              }
              return caches.match(OFFLINE_URL)
                .then((offlineResponse) => {
                  return offlineResponse || new Response('You are offline.', {
                    status: 503,
                    headers: { 'Content-Type': 'text/plain' }
                  });
                });
            });
        })
    );
    return;
  }

  // Static assets (/_next/static/..., images, icons, fonts) stay cache-first.
  event.respondWith(
    caches.match(event.request)
      .then((cachedResponse) => {
        return cachedResponse || fetch(event.request)
          .then((fetchResponse) => {
            // Don't cache non-successful responses
            if (!fetchResponse || fetchResponse.status !== 200 || fetchResponse.type !== 'basic') {
              return fetchResponse;
            }

            // Clone the response
            const responseToCache = fetchResponse.clone();

            // Add to cache
            caches.open(CACHE_NAME)
              .then((cache) => {
                cache.put(event.request, responseToCache);
              });

            return fetchResponse;
          });
      })
  );
});

// Background sync for posting listings when back online
self.addEventListener('sync', (event) => {
  if (event.tag === 'background-sync') {
    event.waitUntil(doBackgroundSync());
  }
});

// Push notification handler
self.addEventListener('push', (event) => {
  const options = {
    body: event.data ? event.data.text() : 'New message on ClassiFind',
    icon: '/icons/icon-192x192.png',
    badge: '/icons/icon-72x72.png',
    vibrate: [100, 50, 100],
    data: {
      dateOfArrival: Date.now(),
      primaryKey: '1'
    },
    actions: [
      {
        action: 'explore', 
        title: 'View',
        icon: '/icons/icon-192x192.png'
      },
      {
        action: 'close', 
        title: 'Close',
        icon: '/icons/icon-192x192.png'
      }
    ]
  };

  event.waitUntil(
    self.registration.showNotification('ClassiFind Australia', options)
  );
});

// Notification click handler
self.addEventListener('notificationclick', (event) => {
  event.notification.close();

  if (event.action === 'explore') {
    // Open the app
    event.waitUntil(
      clients.openWindow('/australia')
    );
  }
});

function doBackgroundSync() {
  // Handle background sync for offline actions
  return new Promise((resolve) => {
    // Implement background sync logic here
    resolve();
  });
}
`;

  return new Response(swCode, {
    headers: {
      "Content-Type": "application/javascript",
    },
  });
}
