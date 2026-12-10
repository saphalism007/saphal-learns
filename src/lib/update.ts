import { useSyncExternalStore } from 'react';
import { saveNow } from './store';

/*
  Version reconciliation.

  Running   the version and build code compiled into this bundle.
  Published what version.json on the server says right now.

  The build code is the git commit the build came from, so the app, the
  server and the repository can be matched against each other exactly.

  When they differ, the app updates itself straight away: it saves your data,
  lets the new service worker take over and reloads. It waits only while you
  are typing or have a sheet open, and goes ahead as soon as you finish. The
  Update now button does the same at once.

  Checks run on open, every minute while the app is on screen, and whenever
  you come back to it or the connection returns. Everything fails quietly:
  the app works offline, and a failed check is never treated as out of date.
*/

export type UpdateState = {
  running: string;
  runningBuild: string;
  builtAt: string;
  published: string | null;
  publishedBuild: string | null;
  publishedAt: string | null;
  status: 'unknown' | 'checking' | 'current' | 'outdated' | 'offline';
  checkedAt: string | null;
  /** True once the service worker has a new build staged and waiting. */
  ready: boolean;
  installed: boolean;
  /** True while the update is being applied. */
  applying: boolean;
  /** True when an update is waiting for you to finish typing. */
  waitingForIdle: boolean;
};

let state: UpdateState = {
  running: __APP_VERSION__,
  runningBuild: __BUILD_ID__,
  builtAt: __BUILT_AT__,
  published: null,
  publishedBuild: null,
  publishedAt: null,
  status: 'unknown',
  checkedAt: null,
  ready: false,
  installed: false,
  applying: false,
  waitingForIdle: false,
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

/** "1.2.0 (abc1234)", the form used in the app and in chat. */
export function versionLabel(version: string | null, build: string | null): string {
  if (!version) return 'unknown';
  return build ? `${version} (${build})` : version;
}

function versionUrl(): string {
  // Relative to the document, so it works from disk, a LAN address or a project page.
  return new URL('version.json', document.baseURI).href;
}

/** Same version and same build. An older server without a build code compares by version. */
export function sameBuild(running: { version: string; build: string }, published: { version: string | null; build: string | null }): boolean {
  if (!published.version) return true;
  if (published.version !== running.version) return false;
  return !published.build || published.build === running.build;
}

let checking: Promise<UpdateState> | null = null;

export function checkForUpdate(): Promise<UpdateState> {
  if (checking) return checking;
  checking = (async () => {
    set({ status: 'checking' });
    try {
      // The time stamp keeps the browser and GitHub's servers from answering with an old copy.
      const res = await fetch(`${versionUrl()}?t=${Date.now()}`, { cache: 'no-store' });
      if (!res.ok) throw new Error(String(res.status));
      const data = (await res.json()) as { version?: string; build?: string; builtAt?: string };
      const published = data.version ?? null;
      const publishedBuild = data.build ?? null;
      const current = sameBuild({ version: state.running, build: state.runningBuild }, { version: published, build: publishedBuild });
      set({ published, publishedBuild, publishedAt: data.builtAt ?? null, checkedAt: new Date().toISOString(), status: current ? 'current' : 'outdated' });
      if (registration) void registration.update().catch(() => undefined);
      if (!current) scheduleAutoUpdate();
    } catch {
      set({ status: 'offline', checkedAt: new Date().toISOString() });
    }
    return state;
  })().finally(() => {
    checking = null;
  });
  return checking;
}

let registration: ServiceWorkerRegistration | null = null;

/** True while you are typing in a field or have a sheet or dialog open. */
function isBusy(): boolean {
  const el = document.activeElement as HTMLElement | null;
  if (el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT' || el.isContentEditable)) return true;
  return Boolean(document.querySelector('[aria-modal="true"]'));
}

const TRIED_KEY = 'saphal-learns.autoUpdateTried';
let idleTimer: number | undefined;

/*
  Applies a new build as soon as it is safe. One automatic attempt per
  published build: if the page still holds the old build after that reload
  (for example a server copy that has not refreshed yet), it does not loop,
  and the Update now bar stays for you to press.
*/
function scheduleAutoUpdate() {
  if (state.applying) return;
  const target = `${state.published}|${state.publishedBuild}`;
  if (sessionStorage.getItem(TRIED_KEY) === target) return;
  window.clearTimeout(idleTimer);
  const attempt = () => {
    if (state.applying || (state.status !== 'outdated' && !state.ready)) return;
    if (document.visibilityState === 'visible' && isBusy()) {
      set({ waitingForIdle: true });
      idleTimer = window.setTimeout(attempt, 2000);
      return;
    }
    set({ waitingForIdle: false });
    sessionStorage.setItem(TRIED_KEY, target);
    void updateNow();
  };
  idleTimer = window.setTimeout(attempt, 800);
}

/** Saves your data, applies a staged update, or failing that reloads past the cached page. */
export async function updateNow() {
  if (state.applying) return;
  set({ applying: true });
  await saveNow();
  try {
    if (registration) await registration.update().catch(() => undefined);
    const waiting = registration?.waiting;
    if (waiting) {
      waiting.postMessage({ type: 'SKIP_WAITING' });
      // The controllerchange handler reloads. This is the backstop.
      window.setTimeout(() => window.location.reload(), 1500);
      return;
    }
    // No new worker: the app files changed but the worker did not. Drop only
    // the cached page so the reload fetches the new one; hashed files stay.
    if ('caches' in window) {
      const names = await caches.keys();
      await Promise.all(names.filter((n) => n.startsWith('saphal-learns-') && n.endsWith('-shell')).map((n) => caches.delete(n)));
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
  const host = window.location.hostname;
  const isDev = host === 'localhost' || host === '127.0.0.1' || host === '[::1]' || import.meta.env.DEV;

  // Checks: on open, every minute while on screen, on return and on reconnect.
  const startChecks = () => {
    void checkForUpdate();
    window.setInterval(() => {
      if (document.visibilityState === 'visible') void checkForUpdate();
    }, 60 * 1000);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') void checkForUpdate();
    });
    window.addEventListener('focus', () => void checkForUpdate());
    window.addEventListener('online', () => void checkForUpdate());
  };

  if (!('serviceWorker' in navigator) || isDev) {
    // No worker here, but a built copy (npm run preview) still checks, so the
    // update flow can be tested on this Mac. The dev server has no version.json.
    if (!import.meta.env.DEV) window.addEventListener('load', startChecks);
    return;
  }

  window.addEventListener('load', () => {
    const url = new URL('sw.js', document.baseURI).href;
    navigator.serviceWorker
      .register(url, { scope: new URL('./', document.baseURI).href, updateViaCache: 'none' })
      .then((reg) => {
        registration = reg;
        set({ installed: true, ready: Boolean(reg.waiting && navigator.serviceWorker.controller) });
        if (reg.waiting && navigator.serviceWorker.controller) scheduleAutoUpdate();

        reg.addEventListener('updatefound', () => {
          const next = reg.installing;
          if (!next) return;
          next.addEventListener('statechange', () => {
            if (next.state === 'installed' && navigator.serviceWorker.controller) {
              set({ ready: true });
              scheduleAutoUpdate();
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
      })
      .catch(() => {
        // No worker means no offline start. The app still works.
      })
      .finally(startChecks);

    // Reload only when a new build replaces an old one, never on a first visit.
    const hadController = Boolean(navigator.serviceWorker.controller);
    let reloading = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (reloading || !hadController) return;
      reloading = true;
      // A new worker took over. Reload into the new version, but not in the
      // middle of typing: wait until the field or sheet is closed.
      const go = () => {
        if (isBusy()) {
          set({ waitingForIdle: true });
          window.setTimeout(go, 2000);
          return;
        }
        set({ applying: true, waitingForIdle: false });
        void saveNow().finally(() => window.location.reload());
      };
      go();
    });
  });
}
