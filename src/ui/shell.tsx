import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { useStore, setState } from '../lib/store';
import { go } from '../lib/router';
import { Icon } from './kit';
import type { Hit } from '../lib/search';

/*
  Pieces of the app frame that every screen shares: the search bar with
  instant results, the scroll rail you can drag, the reading progress line
  and the back to top button.
*/

/* ---------- Scroll position, shared by the rail, the progress line and Top ---------- */

type ScrollInfo = { y: number; max: number; vh: number };

function readScroll(): ScrollInfo {
  const doc = document.documentElement;
  const vh = window.innerHeight;
  return { y: window.scrollY, max: Math.max(0, doc.scrollHeight - vh), vh };
}

export function useScrollInfo(): ScrollInfo {
  const [info, setInfo] = useState<ScrollInfo>(() => (typeof window === 'undefined' ? { y: 0, max: 0, vh: 0 } : readScroll()));
  useEffect(() => {
    let raf = 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const next = readScroll();
        setInfo((p) => (p.y === next.y && p.max === next.max && p.vh === next.vh ? p : next));
      });
    };
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    // Content grows as lazy screens and lists load.
    const ro = new ResizeObserver(update);
    ro.observe(document.body);
    update();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      ro.disconnect();
    };
  }, []);
  return info;
}

/** A thin line under the top bar showing how far down the screen you are. */
export function ProgressLine() {
  const { y, max } = useScrollInfo();
  if (max < 80) return null;
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px]" aria-hidden="true">
      <div className="h-full origin-left bg-amber" style={{ transform: `scaleX(${Math.min(1, y / max)})` }} />
    </div>
  );
}

/* ---------- The scroll rail ---------- */

function headingAt(y: number): string {
  const top = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--topbar-h')) || 0;
  let label = '';
  for (const h of document.querySelectorAll<HTMLElement>('main h1, main h2')) {
    if (h.getBoundingClientRect().top + window.scrollY <= y + top + 12) label = h.textContent?.trim() ?? '';
    else break;
  }
  return label;
}

/**
  A scroll bar on the right edge of every screen. Drag the handle to move
  through a long page quickly, or tap the track to jump; while dragging, a
  label shows the section you are in. On phones it appears while you scroll
  and fades when you stop; with a mouse it stays in view.
*/
export function ScrollRail() {
  const { y, max, vh } = useScrollInfo();
  const rail = useRef<HTMLDivElement>(null);
  const grab = useRef(0);
  const dragging = useRef(false);
  const [drag, setDrag] = useState(false);
  const [awake, setAwake] = useState(false);
  const [label, setLabel] = useState('');
  const [hover] = useState(() => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches);
  const [trackH, setTrackH] = useState(0);

  useEffect(() => {
    if (!rail.current) return;
    let raf = 0;
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setTrackH(rail.current?.clientHeight ?? 0));
    });
    ro.observe(rail.current);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  // Wake on scroll, sleep a moment after it stops.
  const lastY = useRef(y);
  useEffect(() => {
    if (Math.abs(y - lastY.current) < 2) return;
    lastY.current = y;
    setAwake(true);
    const t = window.setTimeout(() => setAwake(false), 1400);
    return () => window.clearTimeout(t);
  }, [y]);

  const scrollable = max > 120;
  const thumbH = Math.max(48, trackH * (vh / (max + vh || 1)));
  const room = Math.max(1, trackH - thumbH);
  const thumbTop = max ? (room * y) / max : 0;
  const shown = scrollable && (hover || awake || drag);

  const moveTo = (clientY: number) => {
    const { max, vh } = readScroll();
    const r = rail.current!.getBoundingClientRect();
    const thumbH = Math.max(48, r.height * (vh / (max + vh || 1)));
    const room = Math.max(1, r.height - thumbH);
    const top = Math.min(room, Math.max(0, clientY - r.top - grab.current));
    const target = (top / room) * max;
    window.scrollTo({ top: target, behavior: 'instant' as ScrollBehavior });
    setLabel(headingAt(target));
  };

  return (
    <div
      ref={rail}
      aria-hidden={!scrollable || undefined}
      className={`scroll-rail no-print fixed right-0 z-20 w-7 touch-none select-none transition-opacity duration-300 ${shown ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
      role="scrollbar"
      aria-controls="main"
      aria-orientation="vertical"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round((y / (max || 1)) * 100)}
      aria-label="Page position"
      onPointerDown={(e) => {
        const r = rail.current!.getBoundingClientRect();
        const now = readScroll();
        const h = Math.max(48, r.height * (now.vh / (now.max + now.vh || 1)));
        const top = now.max ? ((r.height - h) * now.y) / now.max : 0;
        const onThumb = e.clientY - r.top >= top && e.clientY - r.top <= top + h;
        grab.current = onThumb ? e.clientY - r.top - top : h / 2;
        try {
          (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
        } catch {
          /* capture is a convenience; dragging works without it */
        }
        dragging.current = true;
        setDrag(true);
        moveTo(e.clientY);
      }}
      onPointerMove={(e) => dragging.current && moveTo(e.clientY)}
      onPointerUp={() => { dragging.current = false; setDrag(false); }}
      onPointerCancel={() => { dragging.current = false; setDrag(false); }}
    >
      <div className="absolute inset-y-0 right-1 w-1.5 rounded-full bg-line/60" />
      <div
        className={`absolute right-0.5 rounded-full transition-[width,background-color] ${drag ? 'w-2.5 bg-brand' : 'w-2 bg-faint/70 hover:bg-muted'}`}
        style={{ top: thumbTop, height: thumbH }}
      />
      {drag && (
        <div className="pointer-events-none absolute right-6 max-w-[70vw] -translate-y-1/2 truncate rounded-lg bg-ink px-3 py-1.5 text-[13px] font-medium text-bg shadow-lg" style={{ top: thumbTop + thumbH / 2 }}>
          {label || 'Top'} <span className="ml-1 tabular-nums opacity-60">{Math.round((y / (max || 1)) * 100)}%</span>
        </div>
      )}
    </div>
  );
}

/**
  Scrolls the page to a point with a short eased glide. Done by hand rather
  than with the browser's smooth scroll, which Safari abandons when the page
  height changes on the way (the search row returning, for one).
*/
export function glideTo(top: number) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.scrollTo(0, top);
    return;
  }
  const from = window.scrollY;
  const start = performance.now();
  const ms = Math.min(600, 250 + Math.abs(from - top) / 20);
  const step = (now: number) => {
    const t = Math.min(1, (now - start) / ms);
    const eased = 1 - Math.pow(1 - t, 3);
    window.scrollTo(0, from + (top - from) * eased);
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/** Appears once you are well down a screen; takes you back to the top. */
export function BackToTop() {
  const { y, vh } = useScrollInfo();
  const show = y > vh * 1.2;
  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => glideTo(0)}
      className={`no-print fixed right-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface text-ink shadow-md transition-all duration-200 lg:right-8 ${show ? 'opacity-100' : 'pointer-events-none translate-y-2 opacity-0'}`}
      style={{ bottom: 'calc(var(--bottomnav-h, 0px) + 16px)' }}
    >
      <Icon name="ArrowUp" size={18} />
    </button>
  );
}

/* ---------- Search bar ---------- */

type SearchMod = typeof import('../lib/search');

function Mark({ text, q }: { text: string; q: string }): ReactNode {
  const words = q.trim().split(/\s+/).filter((w) => w.length >= 2).map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  if (!words.length) return text;
  const parts = text.split(new RegExp(`(${words.join('|')})`, 'gi'));
  return parts.map((p, i) => (i % 2 ? <mark key={i} className="rounded-sm bg-amber-soft text-ink">{p}</mark> : p));
}

export const FOCUS_SEARCH = 'saphal:focus-search';

/**
  The search bar in the top bar of every screen. Results appear as you type,
  across lessons, templates, services, markets, resources and your own leads,
  contacts and opportunities. Filter by kind, move with the arrow keys, Enter
  opens, Escape closes. Cmd K, Ctrl K or the slash key jump here.
*/
export function SearchBox({ className = '' }: { className?: string }) {
  const s = useStore((x) => x);
  const [mod, setMod] = useState<SearchMod | null>(null);
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(false);
  const [type, setType] = useState('');
  const [sel, setSel] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);

  const load = () => {
    if (!mod) void import('../lib/search').then(setMod);
  };

  useEffect(() => {
    const focus = () => {
      load();
      input.current?.focus();
      input.current?.select();
      setOpen(true);
    };
    window.addEventListener(FOCUS_SEARCH, focus);
    const away = (e: PointerEvent) => {
      if (box.current && !box.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', away);
    const nav = () => {
      setOpen(false);
      input.current?.blur();
    };
    window.addEventListener('hashchange', nav);
    return () => {
      window.removeEventListener(FOCUS_SEARCH, focus);
      document.removeEventListener('pointerdown', away);
      window.removeEventListener('hashchange', nav);
    };
  });

  const term = q.trim();
  const all = useMemo<Hit[]>(() => (mod && term.length >= 2 ? mod.search(term, s) : []), [mod, term, s]);
  const counts = useMemo(() => {
    const c: Record<string, number> = {};
    for (const h of all) c[h.type] = (c[h.type] ?? 0) + 1;
    return c;
  }, [all]);
  const hits = useMemo(() => (type ? all.filter((h) => h.type === type) : all).slice(0, 40), [all, type]);
  const types = Object.keys(counts).sort((a, b) => counts[b] - counts[a]);

  useEffect(() => {
    list.current?.querySelector<HTMLElement>(`[data-i="${sel}"]`)?.scrollIntoView({ block: 'nearest' });
  }, [sel]);

  const pick = (path: string) => {
    if (term) setState((st) => ({ recentSearches: [term, ...st.recentSearches.filter((x) => x !== term)].slice(0, 10) }));
    setOpen(false);
    setQ('');
    setType('');
    input.current?.blur();
    go(path);
  };
  const seeAll = () => {
    if (!term) return;
    pick(`/search?q=${encodeURIComponent(term)}`);
  };

  return (
    <div ref={box} className={`relative min-w-0 ${className}`}>
      <div className="relative">
        <Icon name="Search" size={17} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-faint" />
        <input
          ref={input}
          type="search"
          enterKeyHint="search"
          autoComplete="off"
          spellCheck={false}
          value={q}
          placeholder="Search lessons, clients, templates"
          aria-label="Search Saphal Learns"
          aria-expanded={open}
          aria-controls="search-results"
          className="h-10 w-full rounded-xl border border-line bg-raised pl-9 pr-16 text-[16px] text-ink placeholder:text-faint focus:border-brand focus:bg-surface focus:outline-none"
          onFocus={() => {
            load();
            setOpen(true);
          }}
          onChange={(e) => {
            setQ(e.target.value);
            setSel(0);
            setType('');
            setOpen(true);
          }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown') {
              e.preventDefault();
              setSel(Math.min(sel + 1, hits.length - 1));
            } else if (e.key === 'ArrowUp') {
              e.preventDefault();
              setSel(Math.max(sel - 1, 0));
            } else if (e.key === 'Enter') {
              e.preventDefault();
              if (hits[sel]) pick(hits[sel].path);
              else seeAll();
            } else if (e.key === 'Escape') {
              setOpen(false);
              input.current?.blur();
            }
          }}
        />
        <div className="absolute right-2 top-1/2 flex -translate-y-1/2 items-center gap-1">
          {q ? (
            <button type="button" aria-label="Clear search" className="flex h-7 w-7 items-center justify-center rounded-lg text-faint hover:text-ink" onClick={() => { setQ(''); input.current?.focus(); }}>
              <Icon name="X" size={15} />
            </button>
          ) : (
            <kbd className="hidden rounded border border-line px-1.5 text-[11px] text-faint lg:inline">⌘K</kbd>
          )}
        </div>
      </div>

      {open && (
        <div id="search-results" className="card absolute inset-x-0 top-full z-40 mt-2 overflow-hidden shadow-xl lg:left-auto lg:w-[min(640px,calc(100vw-320px))]">
          {term.length < 2 ? (
            <div className="p-4">
              {s.recentSearches.length > 0 && (
                <>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-[13px] font-medium text-muted">Recent</span>
                    <button type="button" className="text-[13px] text-faint hover:text-ink" onClick={() => setState(() => ({ recentSearches: [] }))}>Clear</button>
                  </div>
                  <div className="mb-3 flex flex-wrap gap-1.5">
                    {s.recentSearches.map((r) => (
                      <button key={r} type="button" className="chip" onClick={() => { setQ(r); input.current?.focus(); }}>{r}</button>
                    ))}
                  </div>
                </>
              )}
              <p className="text-[13px] text-muted">Type two letters or more. Searches every lesson, template, service, market and resource, plus your own leads, contacts and opportunities.</p>
            </div>
          ) : (
            <>
              {types.length > 1 && (
                <div className="no-scrollbar scroll-x flex gap-1.5 border-b border-line px-3 py-2.5">
                  <button type="button" onClick={() => { setType(''); setSel(0); }} className={`shrink-0 rounded-full border px-3 py-1 text-xs ${!type ? 'border-transparent bg-brand text-brand-ink' : 'border-line text-muted'}`}>All {all.length}</button>
                  {types.map((t) => (
                    <button key={t} type="button" onClick={() => { setType(t); setSel(0); }} className={`shrink-0 rounded-full border px-3 py-1 text-xs ${type === t ? 'border-transparent bg-brand text-brand-ink' : 'border-line text-muted'}`}>{t} {counts[t]}</button>
                  ))}
                </div>
              )}
              {!mod ? (
                <div className="p-4 text-sm text-muted">Loading search</div>
              ) : hits.length === 0 ? (
                <div className="p-4 text-sm text-muted">No matches for &quot;{term}&quot;. Try a shorter or different word.</div>
              ) : (
                <ul ref={list} className="divide max-h-[min(60vh,520px)] overflow-y-auto overscroll-contain" role="listbox">
                  {hits.map((h, i) => (
                    <li key={`${h.type}:${h.id}`} data-i={i} role="option" aria-selected={i === sel}>
                      <button type="button" onMouseEnter={() => setSel(i)} onClick={() => pick(h.path)} className={`flex w-full items-start gap-3 px-4 py-2.5 text-left ${i === sel ? 'bg-raised' : ''}`}>
                        <span className="chip mt-0.5 shrink-0">{h.type}</span>
                        <span className="min-w-0">
                          <span className="block break-words font-medium leading-snug"><Mark text={h.title} q={term} /></span>
                          <span className="line-clamp-1 text-[13px] text-muted"><Mark text={h.text} q={term} /></span>
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
              {all.length > 0 && (
                <button type="button" onClick={seeAll} className="flex w-full items-center justify-between border-t border-line px-4 py-2.5 text-[13px] font-medium text-brand hover:bg-raised">
                  See all {all.length} results <Icon name="ArrowRight" size={15} />
                </button>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}
