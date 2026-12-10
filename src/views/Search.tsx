import { useEffect, useMemo, useRef, useState } from 'react';
import { useStore, setState } from '../lib/store';
import { search, SEARCH_TYPES } from '../lib/search';
import { go } from '../lib/router';
import { Page, Header, Card, Icon, Empty } from '../ui/kit';

export default function Search({ query }: { parts: string[]; query: URLSearchParams }) {
  const s = useStore((x) => x);
  const [q, setQ] = useState(query.get('q') ?? '');
  const [type, setType] = useState('');
  const [sel, setSel] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    input.current?.focus();
  }, []);
  const hits = useMemo(() => (q.trim().length >= 2 ? search(q, s, type).slice(0, 60) : []), [q, s, type]);
  const counts = useMemo(() => {
    const c: Record<string, number> = {};
    if (q.trim().length >= 2) for (const h of search(q, s)) c[h.type] = (c[h.type] ?? 0) + 1;
    return c;
  }, [q, s]);
  const open = (path: string) => {
    const term = q.trim();
    if (term) setState((st) => ({ recentSearches: [term, ...st.recentSearches.filter((x) => x !== term)].slice(0, 10) }));
    go(path);
  };
  return (
    <Page>
      <Header title="Search" sub="Everything in the app: lessons, templates, services, markets, resources, and your own leads and contacts." />
      <div className="relative mb-3">
        <Icon name="Search" size={18} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-faint" />
        <input
          ref={input}
          className="input h-12 pl-10 text-base"
          value={q}
          placeholder="Search Saphal Learns"
          aria-label="Search"
          onChange={(e) => { setQ(e.target.value); setSel(0); }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown') { e.preventDefault(); setSel(Math.min(sel + 1, hits.length - 1)); }
            if (e.key === 'ArrowUp') { e.preventDefault(); setSel(Math.max(sel - 1, 0)); }
            if (e.key === 'Enter' && hits[sel]) open(hits[sel].path);
          }}
        />
      </div>
      {q.trim().length >= 2 && (
        <div className="no-scrollbar scroll-x mb-4 flex gap-1.5">
          <button type="button" onClick={() => setType('')} className={`shrink-0 rounded-full border px-3 py-1 text-xs ${!type ? 'border-transparent bg-brand text-brand-ink' : 'border-line text-muted'}`}>All</button>
          {[...SEARCH_TYPES, 'Lead', 'Contact', 'Opportunity'].filter((t) => counts[t]).map((t) => <button key={t} type="button" onClick={() => setType(t)} className={`shrink-0 rounded-full border px-3 py-1 text-xs ${type === t ? 'border-transparent bg-brand text-brand-ink' : 'border-line text-muted'}`}>{t} {counts[t]}</button>)}
        </div>
      )}
      {q.trim().length < 2 ? (
        s.recentSearches.length > 0 ? (
          <Card>
            <div className="mb-2 flex items-center justify-between"><div className="text-sm text-muted">Recent</div><button type="button" className="text-sm text-faint hover:text-ink" onClick={() => setState(() => ({ recentSearches: [] }))}>Clear</button></div>
            <div className="flex flex-wrap gap-1.5">{s.recentSearches.map((r) => <button key={r} type="button" className="chip" onClick={() => setQ(r)}>{r}</button>)}</div>
          </Card>
        ) : <p className="text-sm text-muted">Try &quot;bank reconciliation&quot;, &quot;Upwork proposal&quot;, &quot;Australia&quot; or &quot;dollar card&quot;. Press Cmd K or Ctrl K anywhere to come here.</p>
      ) : hits.length === 0 ? (
        <Empty icon="SearchX" title="No matches" body="Try a shorter or different word." />
      ) : (
        <Card pad={false}>
          <ul className="divide">
            {hits.map((h, i) => (
              <li key={`${h.type}:${h.id}`}>
                <button type="button" onMouseEnter={() => setSel(i)} onClick={() => open(h.path)} className={`flex w-full items-start gap-3 px-4 py-3 text-left sm:px-5 ${i === sel ? 'bg-raised' : ''}`}>
                  <span className="chip mt-0.5 shrink-0">{h.type}</span>
                  <div className="min-w-0"><div className="font-medium">{h.title}</div><div className="line-clamp-1 text-sm text-muted">{h.text}</div></div>
                </button>
              </li>
            ))}
          </ul>
        </Card>
      )}
    </Page>
  );
}
