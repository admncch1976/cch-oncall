// Minimal service worker: lets Chrome install the app. Always uses the network (the app needs a live connection and GPS anyway).
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => { /* network only */ });
