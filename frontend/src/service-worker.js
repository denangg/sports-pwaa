// Basic service worker for caching static assets & API fallback for offline
const CACHE_NAME = 'sports-pwa-v1';
const ASSETS = [
  '/',
  '/index.html',
  '/manifest.json'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', event => {
  const req = event.request;
  // try network first for API calls, fall back to cache
  if(req.url.includes('/api/')){
    event.respondWith(fetch(req).catch(()=> caches.match(req)));
    return;
  }
  event.respondWith(caches.match(req).then(r => r || fetch(req)));
});
