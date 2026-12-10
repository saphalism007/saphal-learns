import { useState } from 'react';
import type { IdeaScore } from '../types';
import { useStore, upsert, uid, removeItem, setState } from '../lib/store';
import { capacity, IDEA_CRITERIA, ideaScore, type CapacityClient } from '../lib/calc';
import { pct } from '../lib/format';
import { SOPS, CONTRACTS, DELIVERY, INCOME_SOURCES, PRODUCT_STEPS } from '../content/ops';
import { STAFF_CRITERIA, DELEGATION, WEBSITE_PAGES } from '../content/extras';
import { TEMPLATES } from '../content/templates';
import { Page, Header, Card, Icon, Sheet, Text, Num, Area, Empty, A, toast, Note, Score, SearchBox, CopyBtn, Progress, Stat } from '../ui/kit';

function Checklist({ storeKey, items, offset = 0 }: { storeKey: string; items: string[]; offset?: number }) {
  const done = useStore((s) => s.checks[storeKey] ?? []);
  return (
    <div>
      {items.map((it, j) => {
        const i = offset + j;
        return (
          <label key={it} className="flex items-start gap-3 py-1.5">
            <input type="checkbox" className="mt-1 h-[18px] w-[18px] accent-[rgb(var(--brand))]" checked={done.includes(i)} onChange={(e) => setState((st) => ({ checks: { ...st.checks, [storeKey]: e.target.checked ? [...(st.checks[storeKey] ?? []), i] : (st.checks[storeKey] ?? []).filter((x) => x !== i) } }))} />
            <span className={`text-[15px] ${done.includes(i) ? 'text-muted' : ''}`}>{it}</span>
          </label>
        );
      })}
    </div>
  );
}

/* ---------------- SOPs ---------------- */

function Sops() {
  const [q, setQ] = useState('');
  const list = SOPS.filter((s) => `${s.title} ${s.purpose} ${s.steps.join(' ')}`.toLowerCase().includes(q.toLowerCase()));
  return (
    <Page>
      <Header title="Standard operating procedures" sub="How the firm does each recurring job, so staff deliver the same quality every time. Copy into your own manual and adapt." />
      <SearchBox value={q} onChange={setQ} placeholder="Search SOPs" className="mb-4" />
      <div className="space-y-3">
        {list.map((s) => {
          const text = `${s.title}\n\nPurpose: ${s.purpose}\nOwner: ${s.owner}\n\nSteps:\n${s.steps.map((x, i) => `${i + 1}. ${x}`).join('\n')}\n\nControls:\n${s.controls.map((x) => `- ${x}`).join('\n')}`;
          return (
            <details key={s.id} className="card group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-4 sm:p-5">
                <div><div className="h3">{s.title}</div><div className="text-sm text-muted">{s.purpose}</div></div>
                <Icon name="ChevronDown" size={18} className="shrink-0 text-faint transition group-open:rotate-180" />
              </summary>
              <div className="border-t border-line p-4 sm:p-5">
                <div className="text-sm text-muted">Owner: {s.owner}</div>
                <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-[15px]">{s.steps.map((x) => <li key={x}>{x}</li>)}</ol>
                <div className="mt-3 text-sm font-medium">Controls</div>
                <ul className="mt-1 list-disc space-y-1 pl-5 text-[15px]">{s.controls.map((x) => <li key={x}>{x}</li>)}</ul>
                <div className="mt-3"><CopyBtn text={text} label="Copy SOP" /></div>
              </div>
            </details>
          );
        })}
      </div>
    </Page>
  );
}

/* ---------------- Contracts ---------------- */

function Contracts() {
  return (
    <Page>
      <Header title="Contract library" sub="The clauses each agreement should cover. Use these as a checklist when you prepare or review an agreement." />
      <Note tone="warn" className="mb-4">Not legal advice. For your first international agreements, have a lawyer review your standard terms once, then reuse them. Governing law and dispute terms matter most.</Note>
      <div className="space-y-3">
        {CONTRACTS.map((c) => (
          <Card key={c.id}>
            <div className="h3">{c.title}</div>
            <p className="mt-1 text-sm text-muted">{c.purpose}</p>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-[15px]">{c.clauses.map((x) => <li key={x}>{x}</li>)}</ul>
            <p className="mt-3 text-sm text-muted"><span className="font-medium text-ink">Jurisdiction:</span> {c.jurisdiction}</p>
            <div className="mt-3"><CopyBtn text={`${c.title}\n\n${c.clauses.map((x) => `- ${x}`).join('\n')}`} label="Copy clause list" /></div>
          </Card>
        ))}
      </div>
    </Page>
  );
}

/* ---------------- Delivery ---------------- */

function Delivery() {
  const [client, setClient] = useState('');
  const key = `delivery:${client.trim().toLowerCase() || 'general'}`;
  const done = useStore((s) => s.checks[key] ?? []);
  const leads = useStore((s) => s.leads.filter((l) => ['won', 'recurring'].includes(l.stage)));
  const total = DELIVERY.reduce((a, d) => a + d.checklist.length, 0);
  let off = 0;
  return (
    <Page>
      <Header title="Client delivery" sub="From acceptance to renewal: the stages of every engagement. Keep one checklist per client." />
      <Card className="mb-4">
        <Text label="Client" value={client} onChange={setClient} placeholder="Leave blank for a general checklist" />
        {leads.length > 0 && <div className="mt-2 flex flex-wrap gap-1.5">{leads.map((l) => <button key={l.id} type="button" className="chip" onClick={() => setClient(l.name)}>{l.name}</button>)}</div>}
        <div className="mt-3 flex justify-between text-sm"><span>{done.length} of {total} done</span></div>
        <Progress value={done.length / total} className="mt-1" />
      </Card>
      <div className="space-y-3">
        {DELIVERY.map((d, n) => {
          const o = off;
          off += d.checklist.length;
          const t = d.template ? TEMPLATES.find((x) => x.id === d.template) : undefined;
          return (
            <Card key={d.id}>
              <div className="flex items-center gap-3"><span className="flex h-7 w-7 items-center justify-center rounded-full bg-raised text-sm font-semibold">{n + 1}</span><div className="h3">{d.title}</div></div>
              <div className="mt-2"><Checklist storeKey={key} items={d.checklist} offset={o} /></div>
              {t && <A to={`/templates?id=${t.id}`} className="btn btn-sm mt-2"><Icon name="Mail" size={15} /> {t.title}</A>}
            </Card>
          );
        })}
      </div>
    </Page>
  );
}

/* ---------------- Capacity ---------------- */

function Capacity() {
  const [people, setPeople] = useState([{ name: 'Staff 1', hoursMonth: 120 }]);
  const [clients, setClients] = useState<CapacityClient[]>([{ name: 'Client A', hoursMonth: 20, reviewPct: 20 }]);
  const [owner, setOwner] = useState(30);
  const r = capacity(people, clients, owner);
  const tone = (u: number) => (u > 0.9 ? 'bad' : u > 0.75 ? 'warn' : 'good') as 'bad' | 'warn' | 'good';
  return (
    <Page>
      <Header title="Capacity planner" sub="Before taking a new client, check that staff hours and your review time can absorb it. Overloaded review is where quality fails." />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat label="Staff utilisation" value={Number.isFinite(r.staffUse) ? pct(r.staffUse) : 'No staff'} tone={tone(r.staffUse)} />
        <Stat label="Spare staff hours" value={Math.round(r.spareStaff)} />
        <Stat label="Your review load" value={Number.isFinite(r.ownerUse) ? pct(r.ownerUse) : 'n/a'} tone={tone(r.ownerUse)} />
        <Stat label="Spare review hours" value={Math.round(r.spareOwner)} />
      </div>
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <div className="mb-2 flex items-center justify-between"><div className="h3">Team (hours a month)</div><button type="button" className="text-sm text-brand" onClick={() => setPeople([...people, { name: `Staff ${people.length + 1}`, hoursMonth: 120 }])}>Add</button></div>
          {people.map((p, i) => (
            <div key={i} className="mb-2 grid grid-cols-[1fr_100px_auto] items-center gap-2">
              <input className="input" value={p.name} aria-label="Name" onChange={(e) => setPeople(people.map((x, j) => (j === i ? { ...x, name: e.target.value } : x)))} />
              <input className="input tabular-nums" type="number" value={p.hoursMonth} aria-label="Hours" onChange={(e) => setPeople(people.map((x, j) => (j === i ? { ...x, hoursMonth: Number(e.target.value) || 0 } : x)))} />
              <button type="button" aria-label="Remove" className="text-faint hover:text-bad" onClick={() => setPeople(people.filter((_, j) => j !== i))}><Icon name="X" size={16} /></button>
            </div>
          ))}
          <Num label="Your review hours available a month" value={owner} onChange={setOwner} className="mt-3" />
        </Card>
        <Card>
          <div className="mb-2 flex items-center justify-between"><div className="h3">Clients</div><button type="button" className="text-sm text-brand" onClick={() => setClients([...clients, { name: `Client ${String.fromCharCode(65 + clients.length)}`, hoursMonth: 10, reviewPct: 20 }])}>Add</button></div>
          <div className="mb-1 grid grid-cols-[1fr_80px_80px_auto] gap-2 text-xs text-muted"><span>Name</span><span>Hours</span><span>Review %</span><span /></div>
          {clients.map((c, i) => (
            <div key={i} className="mb-2 grid grid-cols-[1fr_80px_80px_auto] items-center gap-2">
              <input className="input" value={c.name} aria-label="Client" onChange={(e) => setClients(clients.map((x, j) => (j === i ? { ...x, name: e.target.value } : x)))} />
              <input className="input tabular-nums" type="number" value={c.hoursMonth} aria-label="Hours" onChange={(e) => setClients(clients.map((x, j) => (j === i ? { ...x, hoursMonth: Number(e.target.value) || 0 } : x)))} />
              <input className="input tabular-nums" type="number" value={c.reviewPct} aria-label="Review percent" onChange={(e) => setClients(clients.map((x, j) => (j === i ? { ...x, reviewPct: Number(e.target.value) || 0 } : x)))} />
              <button type="button" aria-label="Remove" className="text-faint hover:text-bad" onClick={() => setClients(clients.filter((_, j) => j !== i))}><Icon name="X" size={16} /></button>
            </div>
          ))}
        </Card>
      </div>
      <Note className="mt-4">Keep utilisation under about 80%. Month end, busy season and first months with a new client always take longer than planned.</Note>
    </Page>
  );
}

/* ---------------- Staff ---------------- */

function Staff() {
  const levels = ['Delegate', 'Delegate with review', 'Supervise closely', 'Keep'] as const;
  return (
    <Page>
      <Header title="Staff training and delegation" sub="Staff can deliver international work only after they meet the readiness criteria. Delegate by risk, not by convenience." />
      <Card className="mb-4">
        <div className="h3 mb-2">Readiness before a staff member touches client files</div>
        <Checklist storeKey="staff-ready" items={STAFF_CRITERIA} />
      </Card>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {levels.map((lv) => (
          <Card key={lv}>
            <div className="h3">{lv}</div>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-[15px]">{DELEGATION.filter((d) => d.level === lv).map((d) => <li key={d.task}>{d.task}</li>)}</ul>
          </Card>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <A to="/sops" className="btn btn-sm">SOPs</A>
        <A to="/lab" className="btn btn-sm">Practice lab for staff</A>
        <A to="/capacity" className="btn btn-sm">Capacity</A>
      </div>
    </Page>
  );
}

/* ---------------- Website ---------------- */

function Website() {
  const p = useStore((s) => s.profile);
  return (
    <Page>
      <Header title="Website planner" sub="A small, clear site that a foreign buyer trusts: who you serve, what you do, how you work, how to start. Five pages are enough." />
      {p.website && <Card className="mb-4"><div className="flex items-center justify-between"><span>Current site</span><a href={p.website} target="_blank" rel="noopener noreferrer" className="text-brand">{p.website.replace(/^https?:\/\//, '')}</a></div></Card>}
      <div className="mb-4"><Checklist storeKey="website" items={WEBSITE_PAGES.map((w) => `${w.page}: ${w.purpose}`)} /></div>
      <div className="space-y-3">
        {WEBSITE_PAGES.map((w) => (
          <Card key={w.page}>
            <div className="h3">{w.page}</div>
            <p className="mt-1 text-sm text-muted">{w.purpose}</p>
            <p className="mt-2 text-[15px]">{w.content}</p>
          </Card>
        ))}
      </div>
      <Note className="mt-4">Never add client logos, testimonials or figures you do not have permission and evidence for. Label demonstration work clearly. Add a privacy notice if you collect enquiries.</Note>
    </Page>
  );
}

/* ---------------- Ideas ---------------- */

function Ideas() {
  const ideas = useStore((s) => s.ideas);
  const [editing, setEditing] = useState<IdeaScore | null>(null);
  const blank = (): IdeaScore => ({ id: uid('id'), name: '', scores: {}, notes: '', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() });
  return (
    <Page>
      <Header title="Business idea evaluator" sub="Score any new idea (a service line, a product, a partnership) before you spend time or money on it." actions={<button type="button" className="btn btn-primary btn-sm" onClick={() => setEditing(blank())}><Icon name="Plus" size={15} /> New idea</button>} />
      {ideas.length === 0 ? <Empty icon="Lightbulb" title="No ideas scored yet" body="Write the idea in one sentence, then score it honestly. Most ideas should be parked." /> : (
        <div className="space-y-2">
          {[...ideas].sort((a, b) => ideaScore(b.scores).pct - ideaScore(a.scores).pct).map((i) => {
            const r = ideaScore(i.scores);
            return (
              <Card key={i.id}>
                <button type="button" className="flex w-full items-center justify-between gap-3 text-left" onClick={() => setEditing(i)}>
                  <div className="min-w-0"><div className="font-medium">{i.name}</div><div className="text-sm text-muted">{r.verdict}</div></div>
                  <div className="text-xl font-semibold tabular-nums">{Math.round(r.pct * 100)}%</div>
                </button>
              </Card>
            );
          })}
        </div>
      )}
      {editing && (
        <Sheet open onClose={() => setEditing(null)} title={editing.name || 'New idea'} footer={<>{ideas.some((x) => x.id === editing.id) && <button type="button" className="btn btn-sm btn-danger mr-auto" onClick={() => { removeItem('ideas', editing.id); setEditing(null); }}>Delete</button>}<button type="button" className="btn btn-primary btn-sm" disabled={!editing.name.trim()} onClick={() => { upsert('ideas', editing); setEditing(null); toast('Saved'); }}>Save</button></>}>
          <Text label="Idea" value={editing.name} onChange={(v) => setEditing({ ...editing, name: v })} />
          <div className="mt-3">{IDEA_CRITERIA.map((c) => <Score key={c.id} label={c.label} value={editing.scores[c.id] ?? 0} onChange={(v) => setEditing({ ...editing, scores: { ...editing.scores, [c.id]: v } })} />)}</div>
          <div className="mt-3 rounded-xl bg-raised p-3 text-sm"><span className="font-semibold">{Math.round(ideaScore(editing.scores).pct * 100)}%</span> · {ideaScore(editing.scores).verdict}</div>
          <Area label="Notes and the smallest test" value={editing.notes} onChange={(v) => setEditing({ ...editing, notes: v })} rows={3} className="mt-3" />
        </Sheet>
      )}
    </Page>
  );
}

/* ---------------- Income sources ---------------- */

function Income() {
  const [kind, setKind] = useState('');
  const [open, setOpen] = useState<string | null>(null);
  const list = INCOME_SOURCES.filter((i) => !kind || i.kind === kind);
  const o = INCOME_SOURCES.find((i) => i.id === open);
  return (
    <Page>
      <Header title="Active and passive income" sub="Ways a CA can earn beyond client hours, with honest notes on effort, payments from Nepal and risk. Client work comes first; add one source at a time." />
      <div className="mb-4 flex flex-wrap gap-1.5">
        {['', 'Active', 'Semi passive', 'Passive'].map((k) => <button key={k} type="button" onClick={() => setKind(k)} className={`rounded-full border px-3 py-1 text-xs ${kind === k ? 'border-transparent bg-brand text-brand-ink' : 'border-line text-muted'}`}>{k || 'All'}</button>)}
      </div>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {list.map((i) => (
          <button key={i.id} type="button" className="card card-pad text-left hover:bg-raised" onClick={() => setOpen(i.id)}>
            <div className="flex items-start justify-between gap-2"><div className="h3">{i.name}</div><span className="chip">{i.kind}</span></div>
            <p className="mt-1 line-clamp-2 text-sm text-muted">{i.model}</p>
            <div className="mt-2 text-xs text-faint">Start up: {i.startup} · Time: {i.time}</div>
          </button>
        ))}
      </div>
      {o && (
        <Sheet open onClose={() => setOpen(null)} title={o.name} wide>
          <dl className="space-y-3">
            {([['Model', o.model], ['Skills', o.skills], ['Start up cost', o.startup], ['Time', o.time], ['Platforms', o.platforms], ['From Nepal', o.nepal], ['Getting paid', o.payment], ['Marketing', o.marketing], ['Revenue', o.revenue], ['Maintenance', o.maintenance], ['Risks', o.risks]] as [string, string][]).map(([k, v]) => <div key={k}><dt className="text-sm text-muted">{k}</dt><dd className="text-[15px]">{v}</dd></div>)}
          </dl>
          <div className="mt-4 text-sm font-medium">First steps</div>
          <ol className="mt-1 list-decimal space-y-1 pl-5 text-[15px]">{o.steps.map((x) => <li key={x}>{x}</li>)}</ol>
        </Sheet>
      )}
    </Page>
  );
}

/* ---------------- Digital products ---------------- */

function Products() {
  return (
    <Page>
      <Header title="Digital product lab" sub="Turn repeated client work into templates, checklists or courses. Work through the steps in order; do not build before validating demand." />
      <Card>
        <Checklist storeKey="products" items={PRODUCT_STEPS.map((p) => p.title)} />
      </Card>
      <div className="mt-4 space-y-3">
        {PRODUCT_STEPS.map((p, i) => (
          <Card key={p.id}>
            <div className="flex gap-3"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-raised text-sm font-semibold">{i + 1}</span><div><div className="h3">{p.title}</div><p className="mt-1 text-[15px] text-muted">{p.detail}</p></div></div>
          </Card>
        ))}
      </div>
      <Note className="mt-4">Before choosing a platform, confirm it can pay out to a Nepal bank account lawfully. Many cannot. <A to="/intel?id=i-digital" className="underline">Why this matters</A></Note>
    </Page>
  );
}

export default function Ops({ parts }: { parts: string[]; query: URLSearchParams }) {
  const [a] = parts;
  if (a === 'contracts') return <Contracts />;
  if (a === 'delivery') return <Delivery />;
  if (a === 'capacity') return <Capacity />;
  if (a === 'staff') return <Staff />;
  if (a === 'website') return <Website />;
  if (a === 'ideas') return <Ideas />;
  if (a === 'income') return <Income />;
  if (a === 'products') return <Products />;
  return <Sops />;
}

