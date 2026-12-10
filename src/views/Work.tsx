import { useMemo, useState } from 'react';
import type { Opportunity } from '../types';
import { useStore, upsert, uid, removeItem, setState, getState } from '../lib/store';
import { analyzeJob, evaluateOpportunity, OPP_FACTORS, pricing } from '../lib/calc';
import { routineInstanceId, markDone } from '../lib/planner';
import { todayISO, relDay, pct } from '../lib/format';
import { serviceById, SERVICES } from '../content/services';
import { lessonsForTrack } from '../content/lessons';
import { go } from '../lib/router';
import { Page, Header, Card, Icon, Sheet, Text, Num, Area, Select, DateIn, Empty, A, toast, Section, Note, Tabs, Tile, Score, SearchBox, VBadge } from '../ui/kit';

const PLATFORMS = [
  { id: 'upwork', name: 'Upwork', track: 'upwork', url: 'https://www.upwork.com/', search: (q: string) => `https://www.upwork.com/nx/search/jobs/?q=${encodeURIComponent(q)}`, note: 'Largest market for bookkeeping and accounting contracts. Variable 0 to 15% freelancer fee; Connects to apply.', fit: 'Best first marketplace' },
  { id: 'fiverr', name: 'Fiverr', track: 'fiverr', url: 'https://www.fiverr.com/', search: (q: string) => `https://www.fiverr.com/search/gigs?query=${encodeURIComponent(q)}`, note: 'Buyers order fixed packages (gigs). 20% fee. Search to study competing gigs and prices.', fit: 'Good for packaged services' },
  { id: 'linkedin', name: 'LinkedIn Jobs', track: 'linkedin', url: 'https://www.linkedin.com/jobs/', search: (q: string) => `https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(q)}&f_WT=2`, note: 'Remote roles and contract work. Check the location rules on each post.', fit: 'Roles and direct firms' },
  { id: 'freelancer', name: 'Freelancer', track: 'platforms', url: 'https://www.freelancer.com/', search: (q: string) => `https://www.freelancer.com/search/projects?q=${encodeURIComponent(q)}`, note: 'Many low budget posts. Filter hard on budget and client history.', fit: 'Secondary' },
  { id: 'pph', name: 'PeoplePerHour', track: 'platforms', url: 'https://www.peopleperhour.com/', search: (q: string) => `https://www.peopleperhour.com/freelance-jobs?q=${encodeURIComponent(q)}`, note: 'UK heavy buyer base. Useful if the UK is a target.', fit: 'UK focus' },
  { id: 'guru', name: 'Guru', track: 'platforms', url: 'https://www.guru.com/', search: (q: string) => `https://www.guru.com/d/jobs/q/${encodeURIComponent(q)}/`, note: 'Smaller volume, lower competition.', fit: 'Secondary' },
  { id: 'contra', name: 'Contra', track: 'platforms', url: 'https://contra.com/', search: () => 'https://contra.com/', note: 'Commission free profiles; more design and tech, some finance.', fit: 'Portfolio presence' },
  { id: 'toptal', name: 'Toptal', track: 'platforms', url: 'https://www.toptal.com/management-consultants/finance', search: () => 'https://www.toptal.com/management-consultants/finance', note: 'Screened finance experts network. Strict selection; apply once you have international experience.', fit: 'Later stage' },
];

function Hub() {
  const s = useStore((x) => x);
  const open = s.opportunities.filter((o) => ['saved', 'applied', 'interview'].includes(o.status)).length;
  return (
    <Page wide>
      <Header title="Find work" sub="Marketplaces bring the first clients and reviews. Use them with discipline: few, well chosen, specific proposals." />
      <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Tile to="/work/search" icon="Search" title="Search marketplaces" desc="Ready searches for your services." />
        <Tile to="/work/opportunities" icon="ClipboardList" title="Opportunity tracker" desc={`${open} open, ${s.opportunities.length} total`} />
        <Tile to="/work/analyzer" icon="ScanSearch" title="Job post analyzer" desc="Fit, red flags, questions, hooks." />
        <Tile to="/work/evaluator" icon="Scale" title="Opportunity evaluator" desc="Score before you spend Connects." />
      </div>
      <Note className="mb-6">Saphal Learns does not list job posts. Listings change by the minute and copying them would break platform rules. It opens the real marketplaces for you and helps you judge and track what you find. <VBadge status="verified" date="2026-12-10" /></Note>
      <Section title="Marketplace academies">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {PLATFORMS.map((p) => {
            const ls = lessonsForTrack(p.track);
            const done = ls.filter((l) => s.lessons[l.id]?.done).length;
            return (
              <Card key={p.id}>
                <div className="flex items-start justify-between gap-2">
                  <div className="h3">{p.name}</div>
                  <span className="chip">{p.fit}</span>
                </div>
                <p className="mt-1 text-sm text-muted">{p.note}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <A to={`/learn/${p.track}`} className="btn btn-sm"><Icon name="GraduationCap" size={15} /> Lessons {done}/{ls.length}</A>
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn btn-sm"><Icon name="ExternalLink" size={15} /> Open {p.name}</a>
                </div>
              </Card>
            );
          })}
        </div>
      </Section>
    </Page>
  );
}

function MarketSearch() {
  const services = useStore((s) => s.profile.services);
  const [q, setQ] = useState(serviceById[services[0]]?.name.toLowerCase() ?? 'bookkeeping');
  const suggestions = [...new Set([...services.map((id) => serviceById[id]?.name.toLowerCase()).filter(Boolean), 'quickbooks bookkeeping', 'xero bookkeeping', 'bank reconciliation', 'month end close', 'financial statements', 'accounts payable', 'audit support', 'financial model'])] as string[];
  const logScan = () => {
    markDone(routineInstanceId('rt-upwork-scan'), true, setState);
    toast('Daily scan marked done');
  };
  return (
    <Page>
      <Header backTo="/work" title="Search marketplaces" sub="Each button opens the official search in a new tab. Save promising posts to the tracker; analyse before applying." />
      <Card className="mb-4">
        <SearchBox value={q} onChange={setQ} placeholder="What service?" />
        <div className="mt-3 flex flex-wrap gap-1.5">
          {suggestions.map((x) => <button key={x} type="button" onClick={() => setQ(x)} className={`rounded-full border px-3 py-1 text-xs ${q === x ? 'border-transparent bg-brand text-brand-ink' : 'border-line text-muted hover:bg-raised'}`}>{x}</button>)}
        </div>
      </Card>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {PLATFORMS.map((p) => (
          <a key={p.id} href={p.search(q)} target="_blank" rel="noopener noreferrer" className="card card-pad flex items-center justify-between hover:bg-raised">
            <div><div className="font-medium">{p.name}</div><div className="text-sm text-muted">Search &quot;{q}&quot;</div></div>
            <Icon name="ExternalLink" size={16} className="text-faint" />
          </a>
        ))}
      </div>
      <Card className="mt-4">
        <div className="h3">How to scan in ten minutes</div>
        <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-[15px]">
          <li>Sort by newest. Posts under a few hours old get far fewer proposals.</li>
          <li>Open only posts with a verified payment method and a clear task.</li>
          <li>Paste promising posts into the analyzer. Skip anything with red flags.</li>
          <li>Save up to three to the tracker and apply to the best one today.</li>
        </ol>
        <div className="mt-3 flex gap-2">
          <button type="button" className="btn btn-sm" onClick={logScan}><Icon name="Check" size={15} /> I did today&apos;s scan</button>
          <A to="/work/opportunities?add=1" className="btn btn-sm btn-primary"><Icon name="Plus" size={15} /> Save an opportunity</A>
        </div>
      </Card>
    </Page>
  );
}

function blankOpp(patch: Partial<Opportunity> = {}): Opportunity {
  const now = new Date().toISOString();
  return { id: uid('o'), title: '', source: 'Upwork', url: '', country: '', service: '', budget: 0, contractType: 'Hourly', deadline: '', competition: '', status: 'saved', appliedAt: '', notes: '', createdAt: now, updatedAt: now, ...patch };
}

const STATUS: { value: Opportunity['status']; label: string }[] = [
  { value: 'saved', label: 'Saved' },
  { value: 'applied', label: 'Applied' },
  { value: 'interview', label: 'Interview' },
  { value: 'won', label: 'Won' },
  { value: 'lost', label: 'Not selected' },
  { value: 'skipped', label: 'Skipped' },
];

function OppSheet({ opp, onClose }: { opp: Opportunity | null; onClose: () => void }) {
  const [d, setD] = useState<Opportunity | null>(opp);
  if (opp && d?.id !== opp.id) setD(opp);
  if (!opp || !d) return null;
  const set = (p: Partial<Opportunity>) => setD({ ...d, ...p, ...(p.status === 'applied' && !d.appliedAt ? { appliedAt: todayISO() } : {}) });
  const exists = getState().opportunities.some((o) => o.id === d.id);
  return (
    <Sheet open onClose={onClose} title={d.title || 'New opportunity'} wide footer={<>{exists && <button type="button" className="btn btn-sm btn-danger mr-auto" onClick={() => { if (confirm('Delete?')) { removeItem('opportunities', d.id); onClose(); } }}>Delete</button>}<button type="button" className="btn btn-primary btn-sm" disabled={!d.title.trim()} onClick={() => { upsert('opportunities', d); toast('Saved'); onClose(); }}>Save</button></>}>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Text label="Job title" value={d.title} onChange={(v) => set({ title: v })} className="sm:col-span-2" />
        <Select label="Source" value={d.source} onChange={(v) => set({ source: v })} options={['Upwork', 'Fiverr', 'LinkedIn', 'Freelancer', 'PeoplePerHour', 'Guru', 'Contra', 'Toptal', 'Referral', 'Other'].map((x) => ({ value: x, label: x }))} />
        <Select label="Status" value={d.status} onChange={(v) => set({ status: v })} options={STATUS} />
        <Text label="Link to the post" value={d.url} onChange={(v) => set({ url: v })} className="sm:col-span-2" placeholder="https://" />
        <Text label="Client country" value={d.country} onChange={(v) => set({ country: v })} />
        <Select label="Service" value={d.service} onChange={(v) => set({ service: v })} options={[{ value: '', label: 'Choose' }, ...SERVICES.map((x) => ({ value: x.name, label: x.name }))]} />
        <Num label="Budget (USD)" value={d.budget} onChange={(v) => set({ budget: v })} />
        <Select label="Contract" value={d.contractType} onChange={(v) => set({ contractType: v })} options={['Hourly', 'Fixed price', 'Retainer', 'Full time role'].map((x) => ({ value: x, label: x }))} />
        <Text label="Competition" value={d.competition} onChange={(v) => set({ competition: v })} placeholder="e.g. 10 to 15 proposals" />
        <DateIn label="Applied on" value={d.appliedAt} onChange={(v) => set({ appliedAt: v })} />
        <Area label="Notes (what you proposed, Connects used, questions asked)" value={d.notes} onChange={(v) => set({ notes: v })} rows={3} className="sm:col-span-2" />
      </div>
    </Sheet>
  );
}

function Opportunities({ query }: { query: URLSearchParams }) {
  const list = useStore((s) => s.opportunities);
  const [tab, setTab] = useState<'open' | 'closed' | 'all'>('open');
  const [editing, setEditing] = useState<Opportunity | null>(query.get('add') ? blankOpp() : query.get('id') ? list.find((o) => o.id === query.get('id')) ?? null : null);
  const shown = list.filter((o) => tab === 'all' || (tab === 'open' ? ['saved', 'applied', 'interview'].includes(o.status) : ['won', 'lost', 'skipped'].includes(o.status))).sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : -1));
  const applied = list.filter((o) => ['applied', 'interview', 'won', 'lost'].includes(o.status)).length;
  const won = list.filter((o) => o.status === 'won').length;
  const interviews = list.filter((o) => ['interview', 'won'].includes(o.status)).length;
  return (
    <Page>
      <Header backTo="/work" title="Opportunity tracker" sub="Every post you considered: saved, applied, interviewed, won or skipped. Patterns show up after about twenty." actions={<button type="button" className="btn btn-primary btn-sm" onClick={() => setEditing(blankOpp())}><Icon name="Plus" size={15} /> Add</button>} />
      <div className="mb-4 grid grid-cols-3 gap-3">
        <Card><div className="text-xs text-muted">Applied</div><div className="text-xl font-semibold tabular-nums">{applied}</div></Card>
        <Card><div className="text-xs text-muted">Interview rate</div><div className="text-xl font-semibold tabular-nums">{applied ? pct(interviews / applied) : 'n/a'}</div></Card>
        <Card><div className="text-xs text-muted">Won</div><div className="text-xl font-semibold tabular-nums">{won}</div></Card>
      </div>
      <Tabs value={tab} onChange={setTab} tabs={[{ value: 'open', label: 'Open' }, { value: 'closed', label: 'Closed' }, { value: 'all', label: 'All', count: list.length }]} />
      {shown.length === 0 ? <Empty icon="ClipboardList" title="Nothing here yet" body="Save real posts you find on marketplaces. The app never invents opportunities." action={<A to="/work/search" className="btn btn-sm">Search marketplaces</A>} /> : (
        <Card pad={false}>
          <ul className="divide">
            {shown.map((o) => (
              <li key={o.id}>
                <button type="button" className="flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-raised sm:px-5" onClick={() => setEditing(o)}>
                  <div className="min-w-0 flex-1">
                    <div className="truncate font-medium">{o.title}</div>
                    <div className="text-sm text-muted">{[o.source, o.contractType, o.budget ? `USD ${o.budget}` : '', o.country].filter(Boolean).join(' · ')}</div>
                  </div>
                  <span className={`chip ${o.status === 'won' ? 'chip-brand' : o.status === 'interview' ? 'chip-amber' : ''}`}>{STATUS.find((x) => x.value === o.status)?.label}</span>
                  <span className="hidden text-xs text-faint sm:block">{relDay(o.updatedAt.slice(0, 10))}</span>
                </button>
              </li>
            ))}
          </ul>
        </Card>
      )}
      <OppSheet opp={editing} onClose={() => setEditing(null)} />
    </Page>
  );
}

function Analyzer() {
  const fx = useStore((s) => s.prefs.fxRate) || 148;
  const [text, setText] = useState('');
  const floor = pricing({ staffCostNprMonth: 45000, overheadNprMonth: 15000, productiveHoursMonth: 120, reviewSharePct: 20, ownerHourNpr: 2000, marginPct: 0, platformFeePct: 10, bankFeePct: 2, fxRate: fx, marketLowUsd: 0, marketHighUsd: 0 }).floorUsd;
  const r = useMemo(() => (text.trim().length > 20 ? analyzeJob(text, { floorUsd: floor }) : null), [text, floor]);
  const save = () => {
    const firstLine = text.trim().split('\n')[0].slice(0, 90);
    upsert('opportunities', blankOpp({ title: firstLine, notes: `Analyzer score ${r?.score}/100, ${r?.verdict}.\n${r?.flags.map((f) => `- ${f.text}`).join('\n')}`, service: r?.services[0] ?? '', budget: r?.budgets.length ? Math.max(...r.budgets) : 0, contractType: r?.hourly ? 'Hourly' : r?.fixed ? 'Fixed price' : 'Hourly' }));
    toast('Saved to tracker');
    go('/work/opportunities');
  };
  return (
    <Page>
      <Header backTo="/work" title="Job post analyzer" sub="Paste the full text of a job post. The analyzer reads it on your device with fixed rules: services, software, budget, red flags, and what to ask." />
      <Card>
        <Area value={text} onChange={setText} rows={8} placeholder="Paste the job title, description, budget and client details here" />
        <p className="mt-2 text-xs text-faint">Rule based. It cannot see the client&apos;s full history: check payment verification, spend and reviews on the post itself.</p>
      </Card>
      {r && (
        <div className="mt-4 space-y-4">
          <Card>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-sm text-muted">Fit score</div>
                <div className="text-3xl font-semibold tabular-nums">{r.score}<span className="text-base text-faint">/100</span></div>
              </div>
              <div className={`rounded-xl px-4 py-2 text-lg font-semibold ${r.verdict === 'apply' ? 'bg-brand-soft text-brand' : r.verdict === 'consider' ? 'bg-amber-soft text-amber' : 'bg-bad/10 text-bad'}`}>{r.verdict === 'apply' ? 'Apply' : r.verdict === 'consider' ? 'Consider carefully' : 'Skip'}</div>
            </div>
            <p className="mt-2 text-sm text-muted">{r.connectsAdvice}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {r.services.map((x) => <span key={x} className="chip chip-brand">{x}</span>)}
              {r.software.map((x) => <span key={x} className="chip">{x}</span>)}
              {r.budgets.length > 0 && <span className="chip">Budget mentioned: USD {r.budgets.join(', ')}{r.hourly ? ' per hour' : ''}</span>}
            </div>
          </Card>
          {r.flags.length > 0 && (
            <Card>
              <div className="h3 mb-2">Signals</div>
              <ul className="space-y-2">
                {r.flags.map((f, i) => (
                  <li key={i} className="flex gap-2.5 text-[15px]">
                    <Icon name={f.tone === 'good' ? 'CircleCheck' : f.tone === 'warn' ? 'TriangleAlert' : 'CircleAlert'} size={17} className={`mt-0.5 shrink-0 ${f.tone === 'good' ? 'text-good' : f.tone === 'warn' ? 'text-warn' : 'text-bad'}`} />
                    {f.text}
                  </li>
                ))}
              </ul>
            </Card>
          )}
          <Card>
            <div className="h3 mb-2">Questions to ask in your proposal</div>
            <ul className="list-disc space-y-1 pl-5 text-[15px]">{r.questions.map((q) => <li key={q}>{q}</li>)}</ul>
          </Card>
          <Card>
            <div className="h3 mb-2">How to open your proposal</div>
            <ul className="list-disc space-y-1 pl-5 text-[15px]">{r.hooks.map((q) => <li key={q}>{q}</li>)}</ul>
            <div className="mt-3 flex flex-wrap gap-2">
              <A to="/templates?id=t-upwork-proposal" className="btn btn-sm"><Icon name="Mail" size={15} /> Proposal template</A>
              <button type="button" className="btn btn-sm btn-primary" onClick={save}><Icon name="Plus" size={15} /> Save to tracker</button>
            </div>
          </Card>
        </div>
      )}
    </Page>
  );
}

function Evaluator() {
  const [scores, setScores] = useState<Record<string, number>>({});
  const r = evaluateOpportunity(scores);
  const complete = OPP_FACTORS.every((f) => scores[f.id]);
  return (
    <Page>
      <Header backTo="/work" title="Opportunity evaluator" sub="Score any opportunity (a job post, a referral, a firm partnership) from 1 to 5 on each factor. Weights reflect what matters most for a new practice." />
      <Card>
        {OPP_FACTORS.map((f) => <Score key={f.id} label={`${f.label}${f.weight === 3 ? ' (high weight)' : ''}`} value={scores[f.id] ?? 0} onChange={(v) => setScores({ ...scores, [f.id]: v })} />)}
      </Card>
      <Card className="mt-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm text-muted">Weighted score</div>
            <div className="text-3xl font-semibold tabular-nums">{Math.round(r.pct * 100)}%</div>
          </div>
          <div className={`rounded-xl px-4 py-2 text-lg font-semibold ${!complete ? 'bg-raised text-muted' : r.verdict === 'pursue' ? 'bg-brand-soft text-brand' : r.verdict === 'consider' ? 'bg-amber-soft text-amber' : 'bg-bad/10 text-bad'}`}>{!complete ? 'Score every factor' : r.verdict === 'pursue' ? 'Pursue' : r.verdict === 'consider' ? 'Consider' : 'Skip'}</div>
        </div>
        <p className="mt-3 text-sm text-muted">A risk score of 2 or less means skip, whatever the total. Lawful, within your licence and free of red flags comes first.</p>
      </Card>
    </Page>
  );
}

export default function Work({ parts, query }: { parts: string[]; query: URLSearchParams }) {
  const [a, b] = parts;
  if (a === 'opportunities') return <Opportunities query={query} />;
  if (b === 'search') return <MarketSearch />;
  if (b === 'opportunities') return <Opportunities query={query} />;
  if (b === 'analyzer') return <Analyzer />;
  if (b === 'evaluator') return <Evaluator />;
  return <Hub />;
}

