import { useState } from 'react';
import { useStore, setState } from '../lib/store';
import { RESOURCES, type Resource } from '../content/resources';
import { Page, Header, Card, Icon, SearchBox, Dots, Note } from '../ui/kit';

const CATS = [...new Set(RESOURCES.map((r) => r.category))] as Resource['category'][];

export default function Resources({ query }: { parts: string[]; query: URLSearchParams }) {
  const done = useStore((s) => s.resourceDone);
  const [q, setQ] = useState(query.get('q') ?? '');
  const [cat, setCat] = useState('');
  const [cost, setCost] = useState('');
  const list = RESOURCES.filter((r) => (!cat || r.category === cat) && (!cost || r.cost === cost) && `${r.title} ${r.description} ${r.country}`.toLowerCase().includes(q.toLowerCase())).sort((a, b) => b.relevance - a.relevance);
  const toggle = (id: string) => setState((s) => ({ resourceDone: s.resourceDone.includes(id) ? s.resourceDone.filter((x) => x !== id) : [...s.resourceDone, id] }));
  return (
    <Page wide>
      <Header title="Resource library" sub={`${RESOURCES.length} official and vendor sources, checked on 10 December 2026. Links open the organisation's own site; prices and rules can change.`} />
      <div className="mb-3 grid grid-cols-1 gap-2 sm:grid-cols-[1fr_auto_auto]">
        <SearchBox value={q} onChange={setQ} placeholder="Search resources" />
        <select className="input" value={cat} onChange={(e) => setCat(e.target.value)} aria-label="Category"><option value="">All categories</option>{CATS.map((c) => <option key={c}>{c}</option>)}</select>
        <select className="input" value={cost} onChange={(e) => setCost(e.target.value)} aria-label="Cost"><option value="">Any cost</option><option>Free</option><option>Freemium</option><option>Paid</option></select>
      </div>
      <div className="mb-4 text-sm text-muted">{list.length} shown · {done.length} marked used</div>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
        {list.map((r) => (
          <Card key={r.id}>
            <div className="flex items-start justify-between gap-2">
              <a href={r.url} target="_blank" rel="noopener noreferrer" className="h3 hover:text-brand">{r.title} <Icon name="ExternalLink" size={14} className="inline text-faint" /></a>
              <button type="button" aria-label={done.includes(r.id) ? 'Mark not used' : 'Mark used'} onClick={() => toggle(r.id)} className={done.includes(r.id) ? 'text-good' : 'text-faint hover:text-ink'}><Icon name={done.includes(r.id) ? 'CircleCheck' : 'Circle'} size={18} /></button>
            </div>
            <p className="mt-1 text-sm text-muted">{r.description}</p>
            <div className="mt-3 flex flex-wrap items-center gap-1.5 text-xs">
              <span className={`chip ${r.cost === 'Free' ? 'chip-brand' : r.cost === 'Paid' ? 'chip-amber' : ''}`}>{r.cost}{r.costNote ? `: ${r.costNote}` : ''}</span>
              <span className="chip">{r.category}</span>
              <span className="chip">{r.country}</span>
              <span className="chip">{r.authority}</span>
              <span className="ml-auto"><Dots n={r.relevance} label="Relevance" /></span>
            </div>
          </Card>
        ))}
      </div>
      <Note className="mt-6">Free first. Before paying for any course or tool, check whether a free option here covers it, and record paid items in the Dollar Card budget.</Note>
    </Page>
  );
}
