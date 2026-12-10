/*
  Saphal Learns service worker.

  Loads the newest page when online and the cached one when offline, so the
  app always opens. The update check compares the running version and build
  with version.json and applies a new build at once; SKIP_WAITING tells this
  worker to step aside for the new one.
  Built files have hashed names, so old and new builds never overwrite each
  other in the cache, and a half finished deploy cannot mix versions.
*/
const VERSION = 'saphal-learns-v1';
const SHELL = VERSION + '-shell';
const ASSETS = VERSION + '-assets';
const KEEP = [SHELL, ASSETS];
const PRECACHE = ['./', './index.html', './manifest.webmanifest', './icon.svg', './icon-192.png', './apple-touch-icon.png'];

self.addEventListener('install', (event) => {
  // Store the shell and every built file before this worker takes over, so
  // screens never opened before still work offline after the first visit.
  event.waitUntil(
    (async () => {
      // cache: 'reload' skips the browser's copy, so a new worker never stores an old page.
      await (await caches.open(SHELL)).addAll(PRECACHE.map((u) => new Request(u, { cache: 'reload' }))).catch(() => undefined);
      try {
        const list = await (await fetch('./assets.json', { cache: 'no-store' })).json();
        const assets = await caches.open(ASSETS);
        await Promise.all(list.map((u) => assets.add(new Request(u, { cache: 'reload' })).catch(() => undefined)));
      } catch {
        // Offline during install: files are cached as they are used instead.
      }
      // Take over at once instead of waiting until every tab is closed. An
      // open page of an older version sees the new worker take control and
      // reloads itself into the new version.
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const names = await caches.keys();
      // Only this app's caches: other apps on the same origin keep theirs.
      await Promise.all(names.filter((n) => n.startsWith('saphal-learns-') && !KEEP.includes(n)).map((n) => caches.delete(n)));
      await self.clients.claim();
    })(),
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
  if (event.data && event.data.type === 'PRECACHE' && Array.isArray(event.data.urls)) {
    event.waitUntil(caches.open(ASSETS).then((c) => Promise.all(event.data.urls.map((u) => c.add(u).catch(() => undefined)))));
  }
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (!url.pathname.startsWith(new URL(self.registration.scope).pathname)) return;

  if (url.pathname.endsWith('/version.json') || url.pathname.endsWith('/assets.json')) {
    event.respondWith(fetch(req, { cache: 'no-store' }).catch(() => new Response(url.pathname.endsWith('/assets.json') ? '[]' : '{}', { headers: { 'content-type': 'application/json' } })));
    return;
  }

  if (req.mode === 'navigate') {
    // Network first, so opening the app always gets the newest page when
    // online. The cached page answers when offline or after 4 seconds.
    event.respondWith(
      (async () => {
        const cache = await caches.open(SHELL);
        const network = fetch(req.url, { cache: 'no-cache', credentials: 'same-origin' })
          .then((res) => {
            if (res.ok) void cache.put('./index.html', res.clone());
            return res.ok ? res : undefined;
          })
          .catch(() => undefined);
        const timeout = new Promise((resolve) => setTimeout(() => resolve(undefined), 4000));
        const fresh = await Promise.race([network, timeout]);
        if (fresh) return fresh;
        const cached = await cache.match('./index.html', { ignoreVary: true });
        return cached || (await network) || new Response('Offline', { status: 503 });
      })(),
    );
    return;
  }

  event.respondWith(
    (async () => {
      const cache = await caches.open(ASSETS);
      // Hashed files never change, so match on the URL alone. Pages sends
      // Vary: Accept-Encoding, and module script requests would otherwise
      // miss entries cached by an ordinary fetch.
      const cached = (await cache.match(req, { ignoreVary: true })) || (await cache.match(req.url, { ignoreVary: true }));
      const network = fetch(req)
        .then((res) => {
          if (res.ok && res.type === 'basic') cache.put(req, res.clone());
          return res;
        })
        .catch(() => undefined);
      // Hashed assets never change, so the cached copy is always right.
      return cached || (await network) || new Response('', { status: 504 });
    })(),
  );
});
