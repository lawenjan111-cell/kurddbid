const CACHE_NAME = 'kurd-bid-v75';
const CORE_ASSETS = [
  './',
  './index.html',
  './offline.html',
  './privacy.html',
  './delete-account.html',
  './favicon.ico',
  './manifest.json',
  './assets/config.js',
  './assets/styles.css',
  './assets/supabase.js',
  './assets/i18n.js',
  './assets/app.js',
  './assets/fonts/Vazirmatn-Variable.woff2',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/apple-touch-icon.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  const auctionId = event.notification?.data?.auctionId || '';
  const targetUrl = auctionId ? `./?item=${encodeURIComponent(auctionId)}` : './';
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(clientList => {
      for (const client of clientList) {
        if ('focus' in client) {
          return client.focus();
        }
      }
      if (self.clients.openWindow) {
        return self.clients.openWindow(targetUrl);
      }
    })
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const reqUrl = new URL(event.request.url);

  // Never intercept or cache external APIs (Supabase Realtime/REST, Google Auth/Script, EmailJS)
  if (reqUrl.origin !== self.location.origin && !/unpkg\.com|cdn\.tailwindcss\.com|cdnjs\.cloudflare\.com/i.test(reqUrl.hostname)) {
    return;
  }

  const isNavDoc = reqUrl.origin === self.location.origin && (
    event.request.mode === 'navigate'
    || event.request.destination === 'document'
  );

  const isAppCode = reqUrl.origin === self.location.origin && (
    isNavDoc
    || /\.(html|js|css|json)(\?|$)/i.test(reqUrl.pathname)
  );

  if (isAppCode) {
    event.respondWith(
      fetch(event.request)
        .then(res => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then(c => c.put(event.request, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() =>
          caches.match(event.request)
            .then(r => r || caches.match(event.request, { ignoreSearch: true }))
            .then(r => r || (isNavDoc ? caches.match('./index.html') : Response.error()))
        )
    );
    return;
  }

  // Cache-first strictly for static fonts, icons, and CDN icon stylesheets
  event.respondWith(
    caches.match(event.request).then(cached => {
      if (cached) return cached;
      return fetch(event.request).then(res => {
        if (res && res.status === 200 && (res.type === 'basic' || res.type === 'cors')) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then(c => c.put(event.request, copy)).catch(() => {});
        }
        return res;
      });
    })
  );
});
