import { useRef, useSyncExternalStore } from 'react';
import { OWNER, OWNER_TEXT_FIELDS } from '../content/owner';
import type { CardCategory, State } from '../types';
import { todayISO } from './format';

/*
  The owner's data. One object, held in memory, written to IndexedDB on
  every change (debounced), with localStorage as a fallback for browsers that
  refuse IndexedDB, such as some private windows.

  Never change DB_NAME or KEY: the owner would lose everything recorded.
  Bump `schema` and write a migration in `migrate()` instead.
*/
const DB_NAME = 'saphal-learns';
const STORE = 'kv';
const KEY = 'state.v1';
const LS_KEY = 'saphal-learns.state.v1';

export const DEFAULT_CARD_CATEGORIES: CardCategory[] = [
  { id: 'marketplace', label: 'Freelance marketplace expenses', amount: 100 },
  { id: 'branding', label: 'Domain and professional branding', amount: 50 },
  { id: 'education', label: 'Professional education and certifications', amount: 100 },
  { id: 'experiments', label: 'Business development experiments', amount: 50 },
  { id: 'tools', label: 'Productivity and automation tools', amount: 50 },
  { id: 'reserve', label: 'Emergency and opportunity reserve', amount: 150 },
];

export function defaultState(): State {
  const now = new Date().toISOString();
  return {
    schema: 1,
    ownerSeed: 1,
    profile: {
      name: OWNER.name,
      title: OWNER.title,
      firm: OWNER.firm,
      city: OWNER.city,
      country: OWNER.country,
      email: OWNER.email,
      website: OWNER.website,
      linkedin: OWNER.linkedin,
      phone: OWNER.phone,
      languages: OWNER.languages,
      summary: OWNER.summary,
      qualifications: OWNER.qualifications,
      yearsExperience: OWNER.yearsExperience,
      staff: OWNER.staff,
      hoursPerDay: 1,
      english: 3,
      skills: { excel: 2, qbo: 0, xero: 0, ifrs: 2, audit: 3, tax: 2, reporting: 3, modelling: 1, powerbi: 0, freelancing: 0, networking: 1, marketing: 0 },
      targetCountries: ['us', 'uk', 'au'],
      services: ['bookkeeping', 'bank-reconciliation', 'financial-statements', 'audit-support'],
      incomeGoalMonthly: 1000,
      longTermGoal: 'Build a Nepal based international accounting outsourcing practice with recurring foreign clients and a trained team.',
      startDate: todayISO(),
      onboarded: true,
      milestoneLabel: 'Earn your first USD 100 through international professional services',
      milestoneTarget: 100,
    },
    prefs: {
      theme: 'system',
      currency: 'USD',
      fxRate: 0,
      fxDate: '',
      notifications: false,
      defaultMinutes: 60,
      nepali: true,
      aiKey: '',
      aiModel: 'claude-opus-5-5',
    },
    lessons: {},
    checks: {},
    lastLesson: '',
    bookmarks: [],
    notes: {},
    tasksDone: {},
    tasksSnoozed: {},
    customTasks: [],
    leads: [],
    contacts: [],
    opportunities: [],
    ledger: [],
    invoices: [],
    cardYear: String(new Date().getFullYear()),
    cardCategories: DEFAULT_CARD_CATEGORIES.map((c) => ({ ...c })),
    cardTxns: [],
    certs: {},
    reviews: [],
    docs: [],
    ideas: [],
    flash: {},
    chat: [],
    journal: [],
    resourceDone: [],
    recentSearches: [],
    deleted: {},
    lastBackupAt: '',
    updatedAt: now,
  };
}

/** Fills any field a newer version added, so old saved data keeps working. */
export function migrate(raw: unknown): State {
  const base = defaultState();
  if (!raw || typeof raw !== 'object') return base;
  const r = raw as Partial<State>;
  const profile = { ...base.profile, ...(r.profile ?? {}), skills: { ...base.profile.skills, ...(r.profile?.skills ?? {}) } };
  if (!r.ownerSeed) {
    // One time: fill the built-in owner details into fields left empty, and
    // replace the old placeholder numbers. Anything typed in stays as it is.
    for (const k of OWNER_TEXT_FIELDS) if (!String(profile[k] ?? '').trim()) profile[k] = OWNER[k];
    if (profile.yearsExperience === 5) profile.yearsExperience = OWNER.yearsExperience;
    if (profile.staff === 2) profile.staff = OWNER.staff;
  }
  // The app never asks setup questions. Marking the profile as set up also
  // stops an older copy of the app, still held by a phone, from asking.
  profile.onboarded = true;
  return {
    ...base,
    ...r,
    schema: 1,
    ownerSeed: 1,
    profile,
    prefs: { ...base.prefs, ...(r.prefs ?? {}) },
  };
}

let state: State = defaultState();
let loaded = false;
const listeners = new Set<() => void>();

function emit() {
  for (const l of listeners) l();
}

/* ---------- IndexedDB, kept tiny on purpose ---------- */

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') return reject(new Error('no idb'));
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(STORE);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function idbGet(): Promise<unknown> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, 'readonly').objectStore(STORE).get(KEY);
    tx.onsuccess = () => resolve(tx.result);
    tx.onerror = () => reject(tx.error);
  });
}

async function idbSet(value: State): Promise<void> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, 'readwrite');
    tx.objectStore(STORE).put(value, KEY);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export let storageMode: 'indexeddb' | 'localstorage' | 'memory' = 'memory';

export async function loadState(): Promise<State> {
  try {
    const v = await idbGet();
    storageMode = 'indexeddb';
    if (v) state = migrate(v);
    else {
      const ls = localStorage.getItem(LS_KEY);
      if (ls) state = migrate(JSON.parse(ls));
    }
  } catch {
    try {
      const ls = localStorage.getItem(LS_KEY);
      storageMode = 'localstorage';
      if (ls) state = migrate(JSON.parse(ls));
    } catch {
      storageMode = 'memory';
    }
  }
  loaded = true;
  // Write the migrated data straight back, so the saved copy is current even
  // if an older version of the app opens it later.
  void saveNow();
  // Ask the browser not to evict our data under storage pressure.
  try {
    void navigator.storage?.persist?.();
  } catch {
    /* not supported */
  }
  emit();
  return state;
}

let timer: number | undefined;
export let lastSaveError = '';

function persist() {
  if (!loaded) return;
  window.clearTimeout(timer);
  timer = window.setTimeout(async () => {
    try {
      if (storageMode === 'indexeddb') await idbSet(state);
      else if (storageMode === 'localstorage') localStorage.setItem(LS_KEY, JSON.stringify(state));
      lastSaveError = '';
    } catch (e) {
      lastSaveError = String(e);
      try {
        localStorage.setItem(LS_KEY, JSON.stringify(state));
      } catch {
        /* nowhere left to write */
      }
    }
  }, 250);
}

/** Writes the current state now and waits for it. Used before an update reloads the page. */
export async function saveNow(): Promise<void> {
  if (!loaded) return;
  window.clearTimeout(timer);
  try {
    if (storageMode === 'indexeddb') await idbSet(state);
    else if (storageMode === 'localstorage') localStorage.setItem(LS_KEY, JSON.stringify(state));
  } catch {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(state));
    } catch {
      /* nowhere left to write */
    }
  }
}

// Flush before the page goes away, so a quick close never loses the last edit.
if (typeof window !== 'undefined') {
  const flush = () => {
    if (!loaded) return;
    window.clearTimeout(timer);
    if (storageMode === 'indexeddb') void idbSet(state).catch(() => undefined);
    else if (storageMode === 'localstorage') {
      try {
        localStorage.setItem(LS_KEY, JSON.stringify(state));
      } catch {
        /* ignore */
      }
    }
  };
  window.addEventListener('pagehide', flush);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') flush();
  });
}

export function getState(): State {
  return state;
}

export function setState(fn: (s: State) => Partial<State>) {
  const patch = fn(state);
  state = { ...state, ...patch, updatedAt: new Date().toISOString() };
  emit();
  persist();
}

/** Replaces everything. Used by restore. */
export function replaceState(next: State) {
  state = migrate(next);
  state.updatedAt = new Date().toISOString();
  emit();
  persist();
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

function shallowEqual(a: unknown, b: unknown): boolean {
  if (Object.is(a, b)) return true;
  if (Array.isArray(a) && Array.isArray(b)) return a.length === b.length && a.every((x, i) => Object.is(x, b[i]));
  return false;
}

/**
 * Subscribes a component to part of the state. A selector that builds a new
 * array each time (a filter, or a `?? []` default) gets the previous array
 * back when its items are unchanged, so React sees a stable snapshot and the
 * component only re-renders when what it reads actually changed.
 */
export function useStore<T>(selector: (s: State) => T): T {
  const last = useRef<{ set: boolean; value: T }>({ set: false, value: undefined as T });
  const read = () => {
    const next = selector(state);
    const c = last.current;
    if (c.set && shallowEqual(c.value, next)) return c.value;
    last.current = { set: true, value: next };
    return next;
  };
  return useSyncExternalStore(subscribe, read, read);
}

export function isLoaded() {
  return loaded;
}

/* ---------- Collections ---------- */

type Coll = 'leads' | 'contacts' | 'opportunities' | 'ledger' | 'invoices' | 'cardTxns' | 'reviews' | 'docs' | 'ideas' | 'customTasks' | 'journal';

export function uid(prefix = ''): string {
  const r = Math.random().toString(36).slice(2, 8);
  return `${prefix}${Date.now().toString(36)}${r}`;
}

export function upsert<K extends Coll>(coll: K, item: State[K][number]) {
  setState((s) => {
    const list = s[coll] as Array<{ id: string; updatedAt: string }>;
    const now = new Date().toISOString();
    const withTime = { ...(item as object), updatedAt: now } as { id: string; updatedAt: string };
    const i = list.findIndex((x) => x.id === withTime.id);
    const next = i >= 0 ? list.map((x, j) => (j === i ? withTime : x)) : [withTime, ...list];
    return { [coll]: next } as Partial<State>;
  });
}

export function removeItem(coll: Coll, id: string) {
  setState((s) => ({
    [coll]: (s[coll] as Array<{ id: string }>).filter((x) => x.id !== id),
    deleted: { ...s.deleted, [id]: new Date().toISOString() },
  }) as Partial<State>);
}

/* ---------- Merge for cross device sync ---------- */

const COLLS: Coll[] = ['leads', 'contacts', 'opportunities', 'ledger', 'invoices', 'cardTxns', 'reviews', 'docs', 'ideas', 'customTasks', 'journal'];

/**
 * Merges two copies of the data record by record. For each record the newer
 * edit wins. Deletions win over older edits. Settings and profile come from
 * whichever copy changed last. Nothing is lost that was not deliberately
 * deleted.
 */
export function mergeStates(local: State, incoming: State): State {
  const a = migrate(local);
  const b = migrate(incoming);
  const newer = a.updatedAt >= b.updatedAt ? a : b;
  const older = newer === a ? b : a;
  const deleted: Record<string, string> = { ...a.deleted };
  for (const [k, v] of Object.entries(b.deleted)) if (!deleted[k] || deleted[k] < v) deleted[k] = v;

  const out: State = { ...newer, deleted };
  for (const c of COLLS) {
    const map = new Map<string, { id: string; updatedAt: string }>();
    for (const item of [...(older[c] as Array<{ id: string; updatedAt: string }>), ...(newer[c] as Array<{ id: string; updatedAt: string }>)]) {
      const cur = map.get(item.id);
      if (!cur || (item.updatedAt ?? '') >= (cur.updatedAt ?? '')) map.set(item.id, item);
    }
    const list = [...map.values()].filter((x) => !deleted[x.id] || deleted[x.id] < (x.updatedAt ?? ''));
    (out as unknown as Record<string, unknown>)[c] = list;
  }
  out.lessons = { ...older.lessons, ...newer.lessons };
  out.checks = { ...older.checks, ...newer.checks };
  out.notes = { ...older.notes, ...newer.notes };
  out.tasksDone = { ...older.tasksDone, ...newer.tasksDone };
  out.tasksSnoozed = { ...older.tasksSnoozed, ...newer.tasksSnoozed };
  out.certs = { ...older.certs, ...newer.certs };
  out.flash = { ...older.flash, ...newer.flash };
  out.bookmarks = [...new Set([...older.bookmarks, ...newer.bookmarks])];
  out.resourceDone = [...new Set([...older.resourceDone, ...newer.resourceDone])];
  out.chat = newer.chat.length >= older.chat.length ? newer.chat : older.chat;
  return out;
}
