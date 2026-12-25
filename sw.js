// Lets the Home Screen version start with no connection: whatever web/vault.js has saved
// on the phone is served from there, and only the rest is asked of the network.
const CACHE = 'hollowmere';

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (event) => {
	const { request } = event;
	// vault.js asks with no-store when it wants what is on the server now.
	if (request.method !== 'GET' || request.cache === 'no-store' || !request.url.startsWith(self.registration.scope)) return;
	event.respondWith((async () => {
		const cache = await caches.open(CACHE);
		const page = request.mode === 'navigate';
		return (await cache.match(page ? self.registration.scope : request.url)) ?? fetch(request);
	})());
});
