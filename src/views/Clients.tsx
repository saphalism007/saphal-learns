import { useMemo, useRef, useState } from 'react';
import type { Lead, LeadStage } from '../types';
import { useStore, upsert, uid, removeItem, getState } from '../lib/store';
import { activity, revenueBy, WON } from '../lib/metrics';
import { todayISO, addDays, fmtDate, relDay, usd, pct } from '../lib/format';
import { MARKETS } from '../content/markets';
import { download, parseCSV, readFile, tables, csvFor } from '../lib/export';
import { go } from '../lib/router';
import { Page, Header, Card, Icon, Sheet, Text, Num, Area, Select, DateIn, SearchBox, Empty, A, toast, Stat, Section, HBars, Note, Tabs } from '../ui/kit';

export const STAGES: { id: LeadStage; label: string }[] = [
  { id: 'identified', label: 'Identified' },
  { id: 'research', label: 'Research needed' },
  { id: 'researched', label: 'Researched' },
  { id: 'contacted', label: 'Contacted' },
  { id: 'responded', label: 'Responded' },
  { id: 'meeting', label: 'Meeting scheduled' },
  { id: 'proposal', label: 'Proposal sent' },
  { id: 'negotiation', label: 'Negotiation' },
  { id: 'trial', label: 'Trial project' },
  { id: 'won', label: 'Won' },
  { id: 'recurring', label: 'Recurring client' },
  { id: 'hold', label: 'On hold' },
  { id: 'lost', label: 'Lost' },
];
export const stageLabel = (s: LeadStage) => STAGES.find((x) => x.id === s)?.label ?? s;

export function blankLead(patch: Partial<Lead> = {}): Lead {
  const now = new Date().toISOString();
  return {
    id: uid('l'),
    name: '',
    country: 'United States',
    industry: '',
    website: '',
    contactInfo: '',
    contactPerson: '',
    position: '',
    services: '',
    source: '',
    value: 0,
    monthly: 0,
    identifiedAt: todayISO(),
    contactedAt: '',
    lastContactAt: '',
    followUpAt: '',
    stage: 'identified',
    proposal: '',
    notes: '',
    actualRevenue: 0,
    lostReason: '',
    priority: 2,
    activity: [],
    createdAt: now,
    updatedAt: now,
    ...patch,
  };
}

const norm = (x: string) => x.toLowerCase().replace(/^https?:\/\/(www\.)?/, '').replace(/[^a-z0-9]/g, '');

export function findDuplicate(lead: Lead, all: Lead[]): Lead | undefined {
  const n = norm(lead.name);
  const w = norm(lead.website);
  return all.find((l) => l.id !== lead.id && ((n && norm(l.name) === n) || (w && w.length > 4 && norm(l.website) === w)));
}

const COUNTRIES = [...MARKETS.map((m) => m.name), 'India', 'Other'];

export function LeadForm({ lead, set }: { lead: Lead; set: (patch: Partial<Lead>) => void }) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      <Text label="Business or firm name" value={lead.name} onChange={(v) => set({ name: v })} className="sm:col-span-2" />
      <Select label="Country" value={COUNTRIES.includes(lead.country) ? lead.country : 'Other'} onChange={(v) => set({ country: v })} options={COUNTRIES.map((c) => ({ value: c, label: c }))} />
      <Text label="Industry" value={lead.industry} onChange={(v) => set({ industry: v })} placeholder="CPA firm, e-commerce, dental" />
      <Text label="Website" value={lead.website} onChange={(v) => set({ website: v })} placeholder="https://" />
      <Text label="Source" value={lead.source} onChange={(v) => set({ source: v })} placeholder="LinkedIn, referral, directory, Upwork" />
      <Text label="Contact person" value={lead.contactPerson} onChange={(v) => set({ contactPerson: v })} />
      <Text label="Position" value={lead.position} onChange={(v) => set({ position: v })} />
      <Text label="Contact details (public business contact only)" value={lead.contactInfo} onChange={(v) => set({ contactInfo: v })} className="sm:col-span-2" />
      <Text label="Services of interest" value={lead.services} onChange={(v) => set({ services: v })} className="sm:col-span-2" />
      <Select label="Stage" value={lead.stage} onChange={(v) => set({ stage: v })} options={STAGES.map((s) => ({ value: s.id, label: s.label }))} />
      <Select label="Priority" value={lead.priority} onChange={(v) => set({ priority: v })} options={[{ value: 1, label: 'High' }, { value: 2, label: 'Medium' }, { value: 3, label: 'Low' }]} />
      <Num label="Estimated project value (USD)" value={lead.value} onChange={(v) => set({ value: v })} />
      <Num label="Estimated monthly value (USD)" value={lead.monthly} onChange={(v) => set({ monthly: v })} />
      <DateIn label="Identified" value={lead.identifiedAt} onChange={(v) => set({ identifiedAt: v })} />
      <DateIn label="First contacted" value={lead.contactedAt} onChange={(v) => set({ contactedAt: v })} />
      <DateIn label="Last contact" value={lead.lastContactAt} onChange={(v) => set({ lastContactAt: v })} />
      <DateIn label="Next follow-up" value={lead.followUpAt} onChange={(v) => set({ followUpAt: v })} />
      <Text label="Proposal or quotation" value={lead.proposal} onChange={(v) => set({ proposal: v })} className="sm:col-span-2" placeholder="Amount, date sent, link to saved proposal" />
      {(lead.stage === 'won' || lead.stage === 'recurring') && <Num label="Actual revenue to date (USD)" value={lead.actualRevenue} onChange={(v) => set({ actualRevenue: v })} />}
      {lead.stage === 'lost' && <Text label="Why it was lost" value={lead.lostReason} onChange={(v) => set({ lostReason: v })} />}
      <Area label="Notes" value={lead.notes} onChange={(v) => set({ notes: v })} rows={4} className="sm:col-span-2" />
    </div>
  );
}

function EditSheet({ lead, onClose }: { lead: Lead | null; onClose: () => void }) {
  const [draft, setDraft] = useState<Lead | null>(lead);
  if (lead && draft?.id !== lead.id) setDraft(lead);
  if (!lead || !draft) return null;
  const dup = findDuplicate(draft, getState().leads);
  const save = () => {
    if (!draft.name.trim()) return;
    const prev = getState().leads.find((l) => l.id === draft.id);
    const next = { ...draft };
    if (prev && prev.stage !== draft.stage) next.activity = [{ id: uid('a'), at: new Date().toISOString(), type: 'stage', note: `${stageLabel(prev.stage)} to ${stageLabel(draft.stage)}` }, ...draft.activity];
    if (draft.stage === 'contacted' && !draft.contactedAt) next.contactedAt = todayISO();
    upsert('leads', next);
    toast(prev ? 'Saved' : 'Lead added');
    onClose();
  };
  return (
    <Sheet open onClose={onClose} title={draft.name || 'New lead'} wide footer={<><button type="button" className="btn btn-sm" onClick={onClose}>Cancel</button><button type="button" className="btn btn-primary btn-sm" onClick={save} disabled={!draft.name.trim()}>Save</button></>}>
      {dup && <Note tone="warn" className="mb-4">Possible duplicate of <b>{dup.name}</b> ({stageLabel(dup.stage)}). Check before saving.</Note>}
      <LeadForm lead={draft} set={(p) => setDraft({ ...draft, ...p })} />
    </Sheet>
  );
}

type Sort = 'follow' | 'updated' | 'name' | 'value' | 'priority';

function Pipeline({ query }: { query: URLSearchParams }) {
  const leads = useStore((s) => s.leads);
  const [view, setView] = useState<'board' | 'list'>(window.innerWidth < 768 ? 'list' : 'board');
  const [q, setQ] = useState('');
  const [country, setCountry] = useState('');
  const [stageF, setStageF] = useState<'' | 'active' | LeadStage>('active');
  const [sort, setSort] = useState<Sort>('follow');
  const [editing, setEditing] = useState<Lead | null>(query.get('add') ? blankLead() : null);
  const [dragId, setDragId] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);
  const today = todayISO();

  const filtered = useMemo(() => {
    let list = leads.filter((l) => `${l.name} ${l.contactPerson} ${l.industry} ${l.notes} ${l.services}`.toLowerCase().includes(q.toLowerCase()));
    if (country) list = list.filter((l) => l.country === country);
    if (stageF === 'active') list = list.filter((l) => !['lost', 'hold'].includes(l.stage));
    else if (stageF) list = list.filter((l) => l.stage === stageF);
    const by: Record<Sort, (a: Lead, b: Lead) => number> = {
      follow: (a, b) => (a.followUpAt || '9999') < (b.followUpAt || '9999') ? -1 : 1,
      updated: (a, b) => (a.updatedAt < b.updatedAt ? 1 : -1),
      name: (a, b) => a.name.localeCompare(b.name),
      value: (a, b) => b.monthly * 12 + b.value - (a.monthly * 12 + a.value),
      priority: (a, b) => a.priority - b.priority,
    };
    return [...list].sort(by[sort]);
  }, [leads, q, country, stageF, sort]);

  const moveTo = (id: string, stage: LeadStage) => {
    const l = getState().leads.find((x) => x.id === id);
    if (!l || l.stage === stage) return;
    upsert('leads', { ...l, stage, contactedAt: stage === 'contacted' && !l.contactedAt ? today : l.contactedAt, activity: [{ id: uid('a'), at: new Date().toISOString(), type: 'stage', note: `${stageLabel(l.stage)} to ${stageLabel(stage)}` }, ...l.activity] });
    toast(`Moved to ${stageLabel(stage)}`);
  };

  const importCSV = async (file?: File) => {
    if (!file) return;
    const rows = parseCSV(await readFile(file));
    const [head, ...body] = rows;
    if (!head) return;
    const idx = (n: string) => head.findIndex((h) => h.trim().toLowerCase() === n.toLowerCase());
    const col = (r: string[], n: string) => (idx(n) >= 0 ? (r[idx(n)] ?? '').trim() : '');
    let added = 0;
    let skipped = 0;
    for (const r of body) {
      const lead = blankLead({ name: col(r, 'Name'), country: col(r, 'Country') || 'United States', industry: col(r, 'Industry'), website: col(r, 'Website'), contactPerson: col(r, 'Contact person'), position: col(r, 'Position'), contactInfo: col(r, 'Contact info'), services: col(r, 'Services'), source: col(r, 'Source') || 'Import', notes: col(r, 'Notes'), stage: (STAGES.find((s) => s.id === col(r, 'Stage'))?.id ?? 'identified') as LeadStage });
      if (!lead.name || findDuplicate(lead, getState().leads)) {
        skipped++;
        continue;
      }
      upsert('leads', lead);
      added++;
    }
    toast(`Imported ${added}, skipped ${skipped} duplicates or blanks`);
  };

  const card = (l: Lead) => (
    <div key={l.id} draggable onDragStart={() => setDragId(l.id)} onDragEnd={() => setDragId('')} className={`cursor-grab rounded-xl border border-line bg-surface p-3 shadow-sm active:cursor-grabbing ${dragId === l.id ? 'opacity-50' : ''}`}>
      <A to={`/clients/${l.id}`} className="block">
        <div className="flex items-start justify-between gap-2">
          <div className="text-sm font-medium leading-snug">{l.name}</div>
          {l.priority === 1 && <Icon name="Star" size={14} className="shrink-0 text-amber" />}
        </div>
        <div className="mt-0.5 text-xs text-muted">{[l.country, l.industry].filter(Boolean).join(' · ')}</div>
        {l.followUpAt && <div className={`mt-1.5 text-xs ${l.followUpAt <= today ? 'font-medium text-bad' : 'text-faint'}`}>Follow up {relDay(l.followUpAt)}</div>}
        {(l.monthly > 0 || l.value > 0) && <div className="mt-1 text-xs text-faint">{l.monthly ? `${usd(l.monthly)}/mo` : usd(l.value)}</div>}
      </A>
    </div>
  );

  const boardStages = stageF && stageF !== 'active' ? STAGES.filter((s) => s.id === stageF) : STAGES.filter((s) => stageF !== 'active' || !['lost', 'hold'].includes(s.id));

  return (
    <Page wide>
      <Header
        title="Client pipeline"
        sub="Every prospect, from first research to recurring client. Drag cards between stages on a computer or iPad, or change the stage inside a lead."
        actions={
          <>
            <button type="button" className="btn btn-sm" onClick={() => fileRef.current?.click()}><Icon name="Upload" size={15} /> Import CSV</button>
            <button type="button" className="btn btn-sm" onClick={() => download(`leads-${today}.csv`, csvFor(tables(getState())[0]), 'text/csv')}><Icon name="Download" size={15} /> Export</button>
            <button type="button" className="btn btn-primary btn-sm" onClick={() => setEditing(blankLead())}><Icon name="Plus" size={15} /> Add lead</button>
            <input ref={fileRef} type="file" accept=".csv,text/csv" className="hidden" onChange={(e) => { void importCSV(e.target.files?.[0]); e.target.value = ''; }} />
          </>
        }
      />
      <div className="mb-4 grid grid-cols-1 gap-2 sm:grid-cols-[1fr_auto_auto_auto_auto]">
        <SearchBox value={q} onChange={setQ} placeholder="Search leads" />
        <select className="input" value={stageF} onChange={(e) => setStageF(e.target.value as typeof stageF)} aria-label="Stage filter">
          <option value="active">Active stages</option>
          <option value="">All stages</option>
          {STAGES.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
        </select>
        <select className="input" value={country} onChange={(e) => setCountry(e.target.value)} aria-label="Country filter">
          <option value="">All countries</option>
          {[...new Set(leads.map((l) => l.country))].map((c) => <option key={c}>{c}</option>)}
        </select>
        <select className="input" value={sort} onChange={(e) => setSort(e.target.value as Sort)} aria-label="Sort">
          <option value="follow">Follow-up date</option>
          <option value="updated">Recently updated</option>
          <option value="priority">Priority</option>
          <option value="value">Value</option>
          <option value="name">Name</option>
        </select>
        <div className="inline-flex rounded-xl border border-line bg-raised p-1">
          <button type="button" onClick={() => setView('board')} className={`rounded-lg px-3 text-sm ${view === 'board' ? 'bg-surface shadow-sm' : 'text-muted'}`}>Board</button>
          <button type="button" onClick={() => setView('list')} className={`rounded-lg px-3 text-sm ${view === 'list' ? 'bg-surface shadow-sm' : 'text-muted'}`}>List</button>
        </div>
      </div>

      {leads.length === 0 ? (
        <Empty icon="Building2" title="No leads yet" body="Start with research: add five small accounting firms in your target country from a professional directory. Do not message anyone until you have researched them." action={<div className="flex flex-wrap justify-center gap-2"><button type="button" className="btn btn-primary btn-sm" onClick={() => setEditing(blankLead())}>Add first lead</button><A to="/outreach" className="btn btn-sm">Outreach centre</A></div>} />
      ) : view === 'board' ? (
        <div className="scroll-x -mx-4 px-4 pb-3 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
          <div className="flex gap-3">
            {boardStages.map((st) => {
              const list = filtered.filter((l) => l.stage === st.id);
              return (
                <div key={st.id} onDragOver={(e) => e.preventDefault()} onDrop={() => dragId && moveTo(dragId, st.id)} className="flex w-[240px] shrink-0 flex-col rounded-2xl border border-line bg-raised p-2">
                  <div className="flex items-center justify-between px-1.5 pb-2 pt-1">
                    <span className="text-[13px] font-semibold">{st.label}</span>
                    <span className="text-xs text-faint tabular-nums">{list.length}</span>
                  </div>
                  <div className="flex min-h-[80px] flex-col gap-2">{list.map(card)}</div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <Card pad={false}>
          <ul className="divide">
            {filtered.map((l) => (
              <li key={l.id}>
                <A to={`/clients/${l.id}`} className="flex items-center gap-3 px-4 py-3 hover:bg-raised sm:px-5">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 font-medium">{l.name} {l.priority === 1 && <Icon name="Star" size={13} className="text-amber" />}</div>
                    <div className="text-sm text-muted">{[stageLabel(l.stage), l.country, l.industry].filter(Boolean).join(' · ')}</div>
                  </div>
                  {l.followUpAt && <span className={`shrink-0 text-sm ${l.followUpAt <= today ? 'text-bad' : 'text-faint'}`}>{relDay(l.followUpAt)}</span>}
                  <Icon name="ChevronRight" size={16} className="text-faint" />
                </A>
              </li>
            ))}
          </ul>
          {filtered.length === 0 && <p className="p-5 text-sm text-muted">No leads match these filters.</p>}
        </Card>
      )}
      <p className="mt-4 text-xs text-faint">Record only public business contact details. Never import personal data you have no lawful reason to hold.</p>
      <EditSheet lead={editing} onClose={() => setEditing(null)} />
    </Page>
  );
}

const ACTIVITY_TYPES = ['note', 'email', 'linkedin', 'call', 'meeting', 'proposal', 'follow-up'];

function LeadDetail({ id }: { id: string }) {
  const lead = useStore((s) => s.leads.find((l) => l.id === id));
  const [editing, setEditing] = useState(false);
  const [type, setType] = useState('note');
  const [note, setNote] = useState('');
  if (!lead) return <Page><Empty title="Lead not found" action={<A to="/clients" className="btn btn-sm">Pipeline</A>} /></Page>;
  const log = (next?: number) => {
    if (!note.trim() && !next) return;
    const today = todayISO();
    const isContact = ['email', 'linkedin', 'call', 'meeting', 'follow-up', 'proposal'].includes(type);
    upsert('leads', {
      ...lead,
      activity: note.trim() ? [{ id: uid('a'), at: new Date().toISOString(), type, note: note.trim() }, ...lead.activity] : lead.activity,
      lastContactAt: isContact && note.trim() ? today : lead.lastContactAt,
      contactedAt: isContact && note.trim() && !lead.contactedAt ? today : lead.contactedAt,
      followUpAt: next ? addDays(today, next) : lead.followUpAt,
    });
    setNote('');
    toast(next ? `Follow-up set for ${fmtDate(addDays(today, next))}` : 'Logged');
  };
  return (
    <Page>
      <Header backTo="/clients" eyebrow={stageLabel(lead.stage)} title={lead.name} sub={[lead.country, lead.industry, lead.source && `via ${lead.source}`].filter(Boolean).join(' · ')} actions={<><button type="button" className="btn btn-sm" onClick={() => setEditing(true)}><Icon name="Pencil" size={15} /> Edit</button><button type="button" className="btn btn-sm btn-danger" onClick={() => { if (confirm(`Delete ${lead.name}? This cannot be undone.`)) { removeItem('leads', lead.id); go('/clients'); } }}><Icon name="Trash2" size={15} /></button></>} />
      <div className="mb-5 scroll-x no-scrollbar">
        <div className="flex gap-1.5">
          {STAGES.map((s) => (
            <button key={s.id} type="button" onClick={() => upsert('leads', { ...lead, stage: s.id, contactedAt: s.id === 'contacted' && !lead.contactedAt ? todayISO() : lead.contactedAt, activity: [{ id: uid('a'), at: new Date().toISOString(), type: 'stage', note: `${stageLabel(lead.stage)} to ${s.label}` }, ...lead.activity] })} className={`whitespace-nowrap rounded-full border px-3 py-1 text-xs ${lead.stage === s.id ? 'border-transparent bg-brand text-brand-ink' : 'border-line text-muted hover:bg-raised'}`}>
              {s.label}
            </button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <Card>
            <div className="h3 mb-3">Log activity</div>
            <div className="mb-2 flex flex-wrap gap-1.5">
              {ACTIVITY_TYPES.map((t) => (
                <button key={t} type="button" onClick={() => setType(t)} className={`rounded-full px-3 py-1 text-xs capitalize ${type === t ? 'bg-brand text-brand-ink' : 'bg-raised text-muted'}`}>{t}</button>
              ))}
            </div>
            <Area value={note} onChange={setNote} rows={3} placeholder="What happened? What did they say? What did you send?" />
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <button type="button" className="btn btn-primary btn-sm" onClick={() => log()} disabled={!note.trim()}>Log</button>
              <span className="text-sm text-muted">and follow up in</span>
              {[2, 4, 7, 14, 30].map((d) => (
                <button key={d} type="button" className="btn btn-sm" onClick={() => log(d)}>{d}d</button>
              ))}
            </div>
            <p className="mt-2 text-xs text-faint">Saphal Learns never sends messages. Send from your own email or LinkedIn, then log it here.</p>
          </Card>
          <Card>
            <div className="h3 mb-2">History</div>
            {lead.activity.length === 0 ? <p className="text-sm text-muted">Nothing logged yet.</p> : (
              <ol className="space-y-3">
                {lead.activity.map((a) => (
                  <li key={a.id} className="flex gap-3 text-sm">
                    <span className="w-20 shrink-0 text-faint">{fmtDate(a.at.slice(0, 10), { day: 'numeric', month: 'short' })}</span>
                    <span><span className="chip mr-1.5 capitalize">{a.type}</span>{a.note}</span>
                  </li>
                ))}
              </ol>
            )}
          </Card>
        </div>
        <div className="space-y-4">
          <Card>
            <dl className="space-y-2.5 text-sm">
              {([
                ['Follow up', lead.followUpAt ? `${fmtDate(lead.followUpAt)} (${relDay(lead.followUpAt)})` : 'Not set'],
                ['Contact', [lead.contactPerson, lead.position].filter(Boolean).join(', ')],
                ['Details', lead.contactInfo],
                ['Services', lead.services],
                ['Value', lead.monthly ? `${usd(lead.monthly)} a month` : lead.value ? usd(lead.value) : ''],
                ['Proposal', lead.proposal],
                ['Identified', fmtDate(lead.identifiedAt)],
                ['Contacted', fmtDate(lead.contactedAt)],
                ['Last contact', fmtDate(lead.lastContactAt)],
                ['Revenue', lead.actualRevenue ? usd(lead.actualRevenue) : ''],
                ['Lost reason', lead.lostReason],
              ] as [string, string][]).filter(([, v]) => v).map(([k, v]) => (
                <div key={k}><dt className="text-faint">{k}</dt><dd>{v}</dd></div>
              ))}
            </dl>
            {lead.website && <a href={/^https?:/.test(lead.website) ? lead.website : `https://${lead.website}`} target="_blank" rel="noopener noreferrer" className="btn btn-sm mt-3 w-full"><Icon name="ExternalLink" size={15} /> Website</a>}
          </Card>
          {lead.notes && <Card><div className="h3 mb-1">Notes</div><p className="whitespace-pre-wrap text-sm">{lead.notes}</p></Card>}
          <Card>
            <div className="h3 mb-2">Next step ideas</div>
            <div className="flex flex-col gap-2">
              <A to="/templates" className="btn btn-sm justify-start"><Icon name="Mail" size={15} /> Templates</A>
              <A to={`/proposal?lead=${lead.id}`} className="btn btn-sm justify-start"><Icon name="FileSignature" size={15} /> Build a proposal</A>
              <A to="/objections" className="btn btn-sm justify-start"><Icon name="MessageSquareWarning" size={15} /> Objection answers</A>
            </div>
          </Card>
        </div>
      </div>
      {editing && <EditSheet lead={lead} onClose={() => setEditing(false)} />}
    </Page>
  );
}

function Analytics() {
  const s = useStore((x) => x);
  const [range, setRange] = useState<'30' | '90' | 'all'>('90');
  const since = range === 'all' ? undefined : addDays(todayISO(), -Number(range));
  const a = activity(s, since);
  const rate = (x: number, y: number) => (y ? pct(x / y) : 'n/a');
  const bySource: Record<string, { total: number; won: number }> = {};
  for (const l of s.leads) {
    const k = l.source || 'Not recorded';
    bySource[k] = bySource[k] ?? { total: 0, won: 0 };
    bySource[k].total++;
    if (WON.includes(l.stage)) bySource[k].won++;
  }
  const lost: Record<string, number> = {};
  for (const l of s.leads.filter((x) => x.stage === 'lost')) lost[l.lostReason || 'Not recorded'] = (lost[l.lostReason || 'Not recorded'] ?? 0) + 1;
  return (
    <Page>
      <Header title="Acquisition analytics" sub="Conversion at each step, from your own records. Small numbers move a lot: read them as signals, not proof." />
      <Tabs value={range} onChange={setRange} tabs={[{ value: '30', label: 'Last 30 days' }, { value: '90', label: 'Last 90 days' }, { value: 'all', label: 'All time' }]} />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat label="Contacted" value={a.contacted} hint={`${a.researched} researched`} />
        <Stat label="Response rate" value={rate(a.responded, a.contacted)} hint={`${a.responded} replies`} />
        <Stat label="Meetings" value={a.meetings} hint={`${rate(a.meetings, a.responded)} of replies`} />
        <Stat label="Win rate" value={rate(a.won, a.proposals)} hint={`${a.won} won of ${a.proposals} proposals`} />
        <Stat label="Marketplace applications" value={a.oppApplied} hint={`${a.oppSaved} saved`} />
        <Stat label="Interview rate" value={rate(a.oppInterview, a.oppApplied)} />
        <Stat label="Follow-ups logged" value={a.followUpsDone} />
        <Stat label="New contacts" value={a.connections} />
      </div>
      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <div className="h3 mb-3">Leads and wins by source</div>
          {Object.keys(bySource).length === 0 ? <p className="text-sm text-muted">No leads yet.</p> : (
            <table className="w-full text-sm">
              <thead><tr className="text-left text-faint"><th className="pb-2 font-medium">Source</th><th className="pb-2 font-medium">Leads</th><th className="pb-2 font-medium">Won</th><th className="pb-2 font-medium">Rate</th></tr></thead>
              <tbody>{Object.entries(bySource).sort((x, y) => y[1].total - x[1].total).map(([k, v]) => <tr key={k} className="border-t border-line"><td className="py-1.5">{k}</td><td className="tabular-nums">{v.total}</td><td className="tabular-nums">{v.won}</td><td className="tabular-nums">{rate(v.won, v.total)}</td></tr>)}</tbody>
            </table>
          )}
        </Card>
        <Card>
          <div className="h3 mb-3">Revenue by source (USD)</div>
          {revenueBy(s, 'source').length === 0 ? <p className="text-sm text-muted">No income recorded yet.</p> : <HBars data={revenueBy(s, 'source')} format={(n) => usd(n)} />}
        </Card>
        <Card>
          <div className="h3 mb-3">Revenue by country (USD)</div>
          {revenueBy(s, 'country').length === 0 ? <p className="text-sm text-muted">No income recorded yet.</p> : <HBars data={revenueBy(s, 'country')} format={(n) => usd(n)} />}
        </Card>
        <Card>
          <div className="h3 mb-3">Why leads were lost</div>
          {Object.keys(lost).length === 0 ? <p className="text-sm text-muted">None lost yet.</p> : <HBars data={Object.entries(lost).map(([label, value]) => ({ label, value }))} />}
        </Card>
      </div>
      <Section title="What to look at" className="mt-8">
        <Card>
          <ul className="list-disc space-y-1.5 pl-5 text-[15px]">
            <li>Response rate under 10%: messages are too generic or the target list is wrong. Rewrite the first line and research more.</li>
            <li>Replies but no meetings: ask a clear, small next step (a 15 minute call, a sample).</li>
            <li>Meetings but no wins: improve scoping, proof (portfolio samples) and offer a paid pilot.</li>
            <li>Wins but no recurring: propose a monthly package at handover of the first job.</li>
          </ul>
        </Card>
      </Section>
    </Page>
  );
}

export default function Clients({ parts, query }: { parts: string[]; query: URLSearchParams }) {
  const [a, b] = parts;
  if (a === 'analytics') return <Analytics />;
  if (a === 'clients' && b) return <LeadDetail id={b} />;
  return <Pipeline query={query} />;
}
