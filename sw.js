const CACHE_NAME = 'cv-joyo-v1';

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(clients.claim());
});

self.addEventListener('fetch', (event) => {
  // Pass-through agar data iframe Google Sheets selalu live
  event.respondWith(fetch(event.request));
});
