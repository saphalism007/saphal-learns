import { useSyncExternalStore } from 'react';

/*
  Version reconciliation.

  Running version  the one compiled into this bundle, __APP_VERSION__.
  Published version  whatever version.json on the server says right now.

  If they agree, the app is current. If they do not, a newer build is sitting
  on the server and the page is holding an old one, almost always because a
  service worker served it from cache. Update now clears that: it tells the
  waiting worker to take over, then reloads.

  Everything here fails quietly. The app works offline, and a failed check
  must never be mistaken for being out of date.
*/

export type UpdateState = {
  running: string;
  builtAt: string;
  published: string | null;
  publishedAt: string | null;
  status: 'unknown' | 'checking' | 'current' | 'outdated' | 'offline';
  checkedAt: string | null;
  /** True once the service worker has a new build staged and waiting. */
  ready: boolean;
  installed: boolean;
};

let state: UpdateState = {
  running: __APP_VERSION__,
  builtAt: __BUILT_AT__,
  published: null,
  publishedAt: null,
  status: 'unknown',
  checkedAt: null,
  ready: false,
  installed: false,
};

const listeners = new Set<() => void>();

function set(patch: Partial<UpdateState>) {
  state = { ...state, ...patch };
  for (const l of listeners) l();
}

export function useUpdate(): UpdateState {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => state,
    () => state,
  );
}

function versionUrl(): string {
  // Relative to the document, so it works from disk, a LAN address or a project page.
  return new URL('version.json', document.baseURI).href;
}

export async function checkForUpdate(): Promise<UpdateState> {
  set({ status: 'checking' });
  try {
    const res = await fetch(`${versionUrl()}?t=${Date.now()}`, { cache: 'no-store' });
    if (!res.ok) throw new Error(String(res.status));
    const data = (await res.json()) as { version?: string; builtAt?: string };
    const published = data.version ?? null;
    set({
      published,
      publishedAt: data.builtAt ?? null,
      checkedAt: new Date().toISOString(),
      status: published && published !== state.running ? 'outdated' : 'current',
    });
    if (registration) void registration.update();
  } catch {
    set({ status: 'offline', checkedAt: new Date().toISOString() });
  }
  return state;
}

let registration: ServiceWorkerRegistration | null = null;

/** Applies a staged update, or failing that forces a clean reload. */
export async function updateNow() {
  try {
    if (registration?.waiting) {
      registration.waiting.postMessage({ type: 'SKIP_WAITING' });
      // The controllerchange handler reloads. This is the backstop.
      window.setTimeout(() => window.location.reload(), 1200);
      return;
    }
    if (registration) await registration.update();
    if ('caches' in window) {
      const names = await caches.keys();
      await Promise.all(names.filter((n) => n.startsWith("saphal-learns-")).map((n) => caches.delete(n)));
    }
  } catch {
    // Fall through to the reload, which is the thing that actually matters.
  }
  window.location.reload();
}

/*
  Registers the worker and watches for a new one.

  Skipped on localhost so a dev session never serves a cached bundle, which
  is the classic way to spend an hour debugging a change that did land.
*/
export function registerServiceWorker() {
  if (!('serviceWorker' in navigator)) return;
  const host = window.location.hostname;
  const isDev = host === 'localhost' || host === '127.0.0.1' || host === '[::1]' || import.meta.env.DEV;
  if (isDev) return;

  window.addEventListener('load', () => {
    const url = new URL('sw.js', document.baseURI).href;
    navigator.serviceWorker
      .register(url, { scope: new URL('./', document.baseURI).href })
      .then((reg) => {
        registration = reg;
        set({ installed: true, ready: Boolean(reg.waiting) });

        reg.addEventListener('updatefound', () => {
          const next = reg.installing;
          if (!next) return;
          next.addEventListener('statechange', () => {
            if (next.state === 'installed' && navigator.serviceWorker.controller) {
              set({ ready: true, status: 'outdated' });
            }
          });
        });

        // Cache every screen for offline use, not only the ones already opened.
        void navigator.serviceWorker.ready.then(async (r) => {
          try {
            const res = await fetch(new URL('assets.json', document.baseURI).href, { cache: 'no-store' });
            const list = (await res.json()) as string[];
            const urls = list.map((u) => new URL(u, document.baseURI).href);
            r.active?.postMessage({ type: 'PRECACHE', urls });
          } catch {
            // Offline or no list: screens are still cached as they are opened.
          }
        });

        // A quiet check on open, and again every half hour the app stays open.
        void checkForUpdate();
        window.setInterval(() => void checkForUpdate(), 30 * 60 * 1000);
      })
      .catch(() => {
        // No worker means no offline start. The app still works.
      });

    let reloading = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (reloading) return;
      reloading = true;
      window.location.reload();
    });
  });
}
