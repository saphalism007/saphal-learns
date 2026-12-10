import { useSyncExternalStore } from 'react';

/*
  Hash routing, so the built files work from GitHub Pages, from disk and
  from a LAN address with no server rewrite rules.

  The router also keeps a short trail of the screens visited in this tab, so
  Back returns to the screen you came from (at the place you left it), and a
  screen opened directly goes back to its parent instead of leaving the app.
*/
function current(): string {
  const h = window.location.hash.replace(/^#/, '');
  return h || '/';
}

const TRAIL_KEY = 'saphal-learns.trail';
const SCROLL_KEY = 'saphal-learns.scroll';

function read<T>(key: string, fallback: T): T {
  try {
    const v = sessionStorage.getItem(key);
    return v ? (JSON.parse(v) as T) : fallback;
  } catch {
    return fallback;
  }
}
function write(key: string, v: unknown) {
  try {
    sessionStorage.setItem(key, JSON.stringify(v));
  } catch {
    /* private mode: Back still works through the parent screen */
  }
}

/** True when the last move was a step back, so the screen restores its scroll position. */
export let wentBack = false;

/* Set while Back replaces the current screen with its parent. */
let replacing = false;

if (typeof window !== 'undefined') {
  // The app restores scroll positions itself; the browser's own restore
  // would fight it on Back.
  try {
    window.history.scrollRestoration = 'manual';
  } catch {
    /* older browsers */
  }
  const trail = read<string[]>(TRAIL_KEY, []);
  if (trail[trail.length - 1] !== current()) write(TRAIL_KEY, [...trail, current()].slice(-50));
  window.addEventListener('hashchange', (e) => {
    const from = new URL(e.oldURL).hash.replace(/^#/, '') || '/';
    const scroll = read<Record<string, number>>(SCROLL_KEY, {});
    scroll[from] = window.scrollY;
    write(SCROLL_KEY, scroll);
    const to = current();
    const t = read<string[]>(TRAIL_KEY, []);
    if (replacing) {
      // Going up to a parent: it takes the place of this screen in the trail.
      replacing = false;
      t[Math.max(0, t.length - 1)] = to;
      wentBack = true;
    } else if (t.length >= 2 && t[t.length - 2] === to) {
      t.pop();
      wentBack = true;
    } else {
      if (t[t.length - 1] !== to) t.push(to);
      wentBack = false;
    }
    write(TRAIL_KEY, t.slice(-50));
  });
}

/** Where you were on a screen when you left it, for restoring on Back. */
export function savedScroll(path: string): number {
  return read<Record<string, number>>(SCROLL_KEY, {})[path] ?? 0;
}

export function useRoute(): { path: string; parts: string[]; query: URLSearchParams } {
  const raw = useSyncExternalStore(
    (cb) => {
      window.addEventListener('hashchange', cb);
      return () => window.removeEventListener('hashchange', cb);
    },
    current,
    () => '/',
  );
  const [path, qs] = raw.split('?');
  return { path, parts: path.split('/').filter(Boolean), query: new URLSearchParams(qs ?? '') };
}

export function go(path: string) {
  if (current() === path) return;
  window.location.hash = path;
}

/* The parent a screen names (through its Header), used when there is no trail. */
let parentHint: { path: string; to: string } | null = null;
export function setParent(path: string, to: string | undefined) {
  parentHint = to === undefined ? null : { path, to };
}

/** The screen above this one: a detail goes to its list, a section to Home. */
export function parentOf(full: string): string {
  const path = full.split('?')[0];
  if (parentHint && parentHint.path === path) return parentHint.to;
  if (full.includes('?') && path !== '/') return path;
  const parts = path.split('/').filter(Boolean);
  if (parts.length === 0) return '/';
  if (parts[0] === 'lesson') return '/learn';
  if (parts.length > 1) return '/' + parts[0];
  return '/';
}

export function canGoBack(): boolean {
  return current() !== '/';
}

/** Back to the previous screen in this app; never out of the app. */
export function back(fallback?: string) {
  const t = read<string[]>(TRAIL_KEY, []);
  if (t.length >= 2 && t[t.length - 1] === current()) {
    window.history.back();
    return;
  }
  // Opened directly: go up to the parent, replacing this screen in history
  // so the next Back does not return here.
  const to = fallback ?? parentOf(current());
  if (to === current()) return;
  replacing = true;
  window.location.replace(`#${to}`);
}

/*
  The name a detail screen shows in the top bar (a track, a lesson's track,
  a country, a lead). Set by the screen's Header; sections listed in the
  navigation use their own name instead.
*/
let screenTitle: { path: string; title: string } | null = null;
const titleListeners = new Set<() => void>();
export function setScreenTitle(path: string, title: string | undefined) {
  const next = title ? { path, title } : screenTitle?.path === path ? null : screenTitle;
  if (next?.path === screenTitle?.path && next?.title === screenTitle?.title) return;
  screenTitle = next;
  titleListeners.forEach((f) => f());
}
export function useScreenTitle(path: string): string | undefined {
  const t = useSyncExternalStore(
    (cb) => {
      titleListeners.add(cb);
      return () => titleListeners.delete(cb);
    },
    () => screenTitle,
    () => null,
  );
  return t && t.path === path ? t.title : undefined;
}
