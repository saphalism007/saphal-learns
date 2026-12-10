import { useMemo, useState } from 'react';
import { useStore, setState } from '../lib/store';
import { PAGES } from '../lib/nav';
import { SERVICES, serviceById, RATE_NOTE, RATE_SOURCE, type Service } from '../content/services';
import { MARKETS, FACTOR_LABELS, NICHES, marketById, type MarketFactors } from '../content/markets';
import { INTEL, INTEL_CATEGORIES, INTEL_VERIFIED } from '../content/extras';
import { lessonsForTrack } from '../content/lessons';
import { go } from '../lib/router';
import { Page, Header, Card, Icon, Sheet, Empty, A, toast, Section, Note, Ext, Tile, SearchBox, Dots, VBadge } from '../ui/kit';

function Hub() {
  const groups: [string, string[]][] = [
    ['Strategy and positioning', ['/strategy', '/services', '/markets', '/niche', '/intel']],
    ['Win clients', ['/proposal', '/templates', '/portfolio', '/objections', '/interview', '/website']],
    ['Deliver and comply', ['/delivery', '/sops', '/contracts', '/compliance']],
    ['Grow the firm', ['/capacity', '/staff', '/ideas', '/income', '/products']],
  ];
  return (
    <Page wide>
      <Header title="Business toolkit" sub="Everything for running the international side of the firm, from choosing what to sell to training the team that delivers it." />
      {groups.map(([title, paths]) => (
        <Section key={title} title={title}>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {paths.map((p) => {
              const pg = PAGES.find((x) => x.path === p)!;
              return <Tile key={p} to={p} icon={pg.icon} title={pg.title} desc={pg.desc} />;
            })}
          </div>
        </Section>
      ))}
    </Page>
  );
}

const CHANNELS = [
  { n: 1, title: 'Partnerships with small foreign accounting firms', why: 'Professional buyers who value a CA, send repeat volume, and need help in busy season. Slower to start, best long term.', start: 'Research five firms a week; connect and engage before pitching; offer a paid pilot.', path: '/outreach' },
  { n: 2, title: 'Upwork', why: 'The fastest route to a first international client and public reviews that build trust everywhere else.', start: 'Complete profile, apply to three well matched jobs a day in the first months.', path: '/learn/upwork' },
  { n: 3, title: 'LinkedIn and direct relationships', why: 'Owners and firm partners are reachable directly. Content and conversations compound.', start: 'Rebuild the profile, 5 requests and 3 comments a day, one post a week.', path: '/linkedin' },
  { n: 4, title: 'Your existing network abroad', why: 'ICAN and ICAI members overseas, former colleagues and Nepali professionals already trust you. Referrals convert best.', start: 'List 30 people; send ten personal updates; ask for advice, not work.', path: '/network' },
  { n: 5, title: 'Fiverr', why: 'Works for clearly packaged services (financial model, cleanup review). Lower price point; use selectively.', start: 'Validate demand by studying top gigs before publishing one or two.', path: '/learn/fiverr' },
  { n: 6, title: 'Other marketplaces and remote roles', why: 'Useful additions once the core channels run. Toptal later, when you have international experience.', start: 'One profile at a time; drop what produces nothing in 60 days.', path: '/learn/platforms' },
];

function Strategy() {
  const p = useStore((s) => s.profile);
  return (
    <Page>
      <Header title="Strategy" sub="The recommended order of channels for a Nepal based CA with limited time. Start the first three together; add the rest only when they run smoothly." />
      <div className="space-y-3">
        {CHANNELS.map((c) => (
          <Card key={c.n}>
            <div className="flex gap-4">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-semibold text-brand-ink">{c.n}</div>
              <div className="min-w-0">
                <div className="h3">{c.title}</div>
                <p className="mt-1 text-[15px] text-muted">{c.why}</p>
                <p className="mt-2 text-[15px]"><span className="font-medium">Start:</span> {c.start}</p>
                <A to={c.path} className="btn btn-sm mt-3">Open <Icon name="ArrowRight" size={15} /></A>
              </div>
            </div>
          </Card>
        ))}
      </div>
      <Section title="Your focus" className="mt-8">
        <Card>
          <div className="grid grid-cols-1 gap-3 text-[15px] sm:grid-cols-3">
            <div><div className="text-sm text-muted">Markets</div>{p.targetCountries.map((id) => marketById[id]?.name).filter(Boolean).join(', ') || 'Not chosen'}</div>
            <div><div className="text-sm text-muted">Services</div>{p.services.map((id) => serviceById[id]?.name).filter(Boolean).join(', ') || 'Not chosen'}</div>
            <div><div className="text-sm text-muted">Time</div>{p.hoursPerDay} hours a day</div>
          </div>
          <A to="/settings?tab=profile" className="btn btn-sm mt-3">Change focus</A>
        </Card>
      </Section>
      <Note>Principles: specialise early, price on value not on Nepal costs, never claim a foreign licence, deliver early and document everything, and convert every good project into a recurring arrangement.</Note>
    </Page>
  );
}

function ServiceDetail({ s, onClose }: { s: Service | null; onClose: () => void }) {
  const mine = useStore((x) => x.profile.services);
  if (!s) return null;
  const on = mine.includes(s.id);
  const rows: [string, string][] = [['Customers', s.customers], ['Knowledge needed', s.knowledge], ['Software', s.software], ['Pricing model', s.pricing], ['Indicative rate', s.rate], ['Deliverables', s.deliverables], ['Example', s.example], ['Process', s.process], ['Quality control', s.quality], ['Portfolio idea', s.portfolio], ['Risks', s.risks]];
  return (
    <Sheet open onClose={onClose} title={s.name} wide footer={<button type="button" className={`btn btn-sm ${on ? '' : 'btn-primary'}`} onClick={() => { setState((st) => ({ profile: { ...st.profile, services: on ? st.profile.services.filter((x) => x !== s.id) : [...st.profile.services, s.id] } })); toast(on ? 'Removed from your services' : 'Added to your services'); }}>{on ? 'Remove from my services' : 'Add to my services'}</button>}>
      <p className="text-[15px]">{s.description}</p>
      {s.restriction === 'supervised' && <Note tone="warn" className="mt-3">Provide only as support to a locally licensed professional who reviews, signs or files. Do not hold yourself out as licensed in the client&apos;s country.</Note>}
      <div className="mt-4 grid grid-cols-2 gap-2 text-sm sm:grid-cols-5">
        {([['Demand', s.demand], ['Difficulty', s.difficulty], ['Competition', s.competition], ['Recurring', s.recurring], ['Delegation', s.delegation]] as [string, number][]).map(([k, v]) => <div key={k} className="rounded-xl bg-raised p-2"><div className="text-xs text-muted">{k}</div><Dots n={v} label={k} /></div>)}
      </div>
      <dl className="mt-4 space-y-3">
        {rows.filter(([, v]) => v).map(([k, v]) => <div key={k}><dt className="text-sm text-muted">{k}</dt><dd className="text-[15px]">{v}</dd></div>)}
      </dl>
      <p className="mt-4 text-xs text-faint">{RATE_NOTE} <Ext href={RATE_SOURCE.url}>{RATE_SOURCE.label}</Ext></p>
    </Sheet>
  );
}

function Services({ query }: { query: URLSearchParams }) {
  const mine = useStore((x) => x.profile.services);
  const [q, setQ] = useState('');
  const [group, setGroup] = useState('');
  const [sort, setSort] = useState<'fit' | 'demand' | 'recurring' | 'name'>('fit');
  const [open, setOpen] = useState<Service | null>(query.get('id') ? serviceById[query.get('id')!] ?? null : null);
  const groups = [...new Set(SERVICES.map((s) => s.group))];
  const fit = (s: Service) => s.demand * 2 + s.recurring * 2 + s.delegation + (6 - s.difficulty) + (6 - s.competition);
  const list = SERVICES.filter((s) => (!group || s.group === group) && `${s.name} ${s.description} ${s.software}`.toLowerCase().includes(q.toLowerCase())).sort((a, b) => (sort === 'name' ? a.name.localeCompare(b.name) : sort === 'fit' ? fit(b) - fit(a) : b[sort] - a[sort]));
  return (
    <Page wide>
      <Header title="Service catalogue" sub={`${SERVICES.length} services a Nepal based CA can offer internationally, scored for a firm starting out. Scores are editorial judgements, not market data.`} />
      <div className="mb-4 grid grid-cols-1 gap-2 sm:grid-cols-[1fr_auto_auto]">
        <SearchBox value={q} onChange={setQ} placeholder="Search services" />
        <select className="input" value={group} onChange={(e) => setGroup(e.target.value)} aria-label="Group"><option value="">All groups</option>{groups.map((g) => <option key={g}>{g}</option>)}</select>
        <select className="input" value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} aria-label="Sort"><option value="fit">Best starting fit</option><option value="demand">Demand</option><option value="recurring">Recurring potential</option><option value="name">Name</option></select>
      </div>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
        {list.map((s) => (
          <button key={s.id} type="button" onClick={() => setOpen(s)} className="card card-pad text-left hover:bg-raised">
            <div className="flex items-start justify-between gap-2">
              <div className="h3">{s.name}</div>
              {mine.includes(s.id) && <span className="chip chip-brand">Mine</span>}
            </div>
            <div className="mt-0.5 text-xs text-faint">{s.group}{s.restriction === 'supervised' ? ' · support to licensed professional only' : ''}</div>
            <p className="mt-1.5 line-clamp-2 text-sm text-muted">{s.description}</p>
            <div className="mt-3 grid grid-cols-3 gap-2 text-xs text-muted">
              <div>Demand<br /><Dots n={s.demand} /></div>
              <div>Recurring<br /><Dots n={s.recurring} /></div>
              <div>Difficulty<br /><Dots n={s.difficulty} /></div>
            </div>
          </button>
        ))}
      </div>
      <ServiceDetail s={open} onClose={() => setOpen(null)} />
    </Page>
  );
}

const DEFAULT_WEIGHTS: Record<keyof MarketFactors, number> = { demand: 3, compatibility: 2, competition: 2, entry: 2, profit: 3, regulation: 2, communication: 2, timezone: 1, payment: 2, growth: 2 };

function scoreMarket(f: MarketFactors, w: Record<keyof MarketFactors, number>) {
  let t = 0;
  let m = 0;
  for (const k of Object.keys(w) as (keyof MarketFactors)[]) {
    t += f[k] * w[k];
    m += 5 * w[k];
  }
  return m ? Math.round((t / m) * 100) : 0;
}

function Markets() {
  const targets = useStore((s) => s.profile.targetCountries);
  const [w, setW] = useState(DEFAULT_WEIGHTS);
  const [showW, setShowW] = useState(false);
  const ranked = useMemo(() => MARKETS.map((m) => ({ m, score: scoreMarket(m.factors, w) })).sort((a, b) => b.score - a.score), [w]);
  return (
    <Page wide>
      <Header title="Global market explorer" sub="Countries scored on ten factors for a Nepal based CA. Change the weights to match what matters to you." actions={<button type="button" className="btn btn-sm" onClick={() => setShowW(!showW)}><Icon name="Filter" size={15} /> Weights</button>} />
      {showW && (
        <Card className="mb-4">
          <div className="grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
            {(Object.keys(FACTOR_LABELS) as (keyof MarketFactors)[]).map((k) => (
              <label key={k} className="flex items-center justify-between gap-3 text-sm">
                <span>{FACTOR_LABELS[k]}</span>
                <input type="range" min={0} max={3} value={w[k]} onChange={(e) => setW({ ...w, [k]: Number(e.target.value) })} className="w-32 accent-[rgb(var(--brand))]" aria-label={FACTOR_LABELS[k]} />
              </label>
            ))}
          </div>
          <button type="button" className="btn btn-sm mt-3" onClick={() => setW(DEFAULT_WEIGHTS)}>Reset</button>
        </Card>
      )}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
        {ranked.map(({ m, score }, i) => (
          <A key={m.id} to={`/markets/${m.id}`} className="card card-pad block hover:bg-raised">
            <div className="flex items-start justify-between">
              <div><div className="text-xs text-faint">#{i + 1}</div><div className="h3">{m.name}</div></div>
              <div className="text-right"><div className="text-2xl font-semibold tabular-nums">{score}</div><div className="text-xs text-faint">attractiveness</div></div>
            </div>
            <p className="mt-2 line-clamp-3 text-sm text-muted">{m.reasoning}</p>
            {targets.includes(m.id) && <span className="chip chip-brand mt-3">Your target</span>}
          </A>
        ))}
      </div>
      <p className="mt-4 text-xs text-faint">Scores are editorial judgements from public information as of December 2026. <VBadge status="estimate" /></p>
    </Page>
  );
}

function MarketDetail({ id }: { id: string }) {
  const m = marketById[id];
  const targets = useStore((s) => s.profile.targetCountries);
  if (!m) return <Page><Empty title="Market not found" action={<A to="/markets" className="btn btn-sm">All markets</A>} /></Page>;
  const on = targets.includes(id);
  const rows: [string, string][] = [['Demand', (m as unknown as { demandNote?: string }).demandNote ?? ''], ['Industries', m.industries], ['Software', m.software], ['Frameworks', m.frameworks], ['Regulation and your limits', m.regulation], ['Business culture', m.culture], ['Client expectations', m.expectations], ['Pricing', m.pricing], ['Working hours', m.hours], ['Language', m.language], ['Getting paid', m.payment], ['Best channels', m.channels], ['Barriers', m.barriers], ['Recurring potential', m.recurring]];
  return (
    <Page>
      <Header backTo="/markets" title={m.name} sub={m.reasoning} actions={<button type="button" className={`btn btn-sm ${on ? '' : 'btn-primary'}`} onClick={() => setState((st) => ({ profile: { ...st.profile, targetCountries: on ? st.profile.targetCountries.filter((x) => x !== id) : [...st.profile.targetCountries, id] } }))}>{on ? 'Remove target' : 'Make a target'}</button>} />
      <Card className="mb-4">
        <div className="grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
          {(Object.keys(FACTOR_LABELS) as (keyof MarketFactors)[]).map((k) => <div key={k} className="flex items-center justify-between gap-3 text-sm"><span className="text-muted">{FACTOR_LABELS[k]}</span><Dots n={m.factors[k]} /></div>)}
        </div>
      </Card>
      <Card>
        <dl className="space-y-4">{rows.filter(([, v]) => v).map(([k, v]) => <div key={k}><dt className="text-sm text-muted">{k}</dt><dd className="text-[15px]">{v}</dd></div>)}</dl>
      </Card>
      {m.services.length > 0 && (
        <Section title="Services in demand here" className="mt-6">
          <div className="flex flex-wrap gap-2">{m.services.map((sid) => serviceById[sid] && <A key={sid} to={`/services?id=${sid}`} className="chip chip-brand min-h-[32px] px-3 text-sm">{serviceById[sid].name}</A>)}</div>
        </Section>
      )}
      {m.bodies.length > 0 && (
        <Section title="Professional bodies and regulators">
          <Card><ul className="space-y-2">{m.bodies.map((b) => <li key={b.url}><Ext href={b.url}>{b.label}</Ext></li>)}</ul></Card>
        </Section>
      )}
    </Page>
  );
}

function Niche() {
  const chosen = useStore((s) => s.notes['pref:niche'] ?? '');
  const [w, setW] = useState({ complexity: 1, demand: 3, acquisition: 2, profit: 2, recurring: 3, fit: 3 });
  const score = (n: (typeof NICHES)[number]) => {
    const keys = Object.keys(w) as (keyof typeof w)[];
    const t = keys.reduce((a, k) => a + (k === 'complexity' ? 6 - n[k] : n[k]) * w[k], 0);
    const m = keys.reduce((a, k) => a + 5 * w[k], 0);
    return Math.round((t / m) * 100);
  };
  const ranked = [...NICHES].sort((a, b) => score(b) - score(a));
  const labels: Record<keyof typeof w, string> = { complexity: 'Simplicity', demand: 'Demand', acquisition: 'Ease of reaching them', profit: 'Profit', recurring: 'Recurring', fit: 'Fit with your skills' };
  return (
    <Page>
      <Header title="Niche selector" sub="A niche makes you easier to find and trust: 'bookkeeping for US dental practices' beats 'accounting services'. Pick one to lead with; you can serve others too." />
      <Card className="mb-4">
        <div className="mb-2 text-sm font-medium">What matters to you</div>
        <div className="grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
          {(Object.keys(w) as (keyof typeof w)[]).map((k) => <label key={k} className="flex items-center justify-between gap-3 text-sm"><span>{labels[k]}</span><input type="range" min={0} max={3} value={w[k]} onChange={(e) => setW({ ...w, [k]: Number(e.target.value) })} className="w-32 accent-[rgb(var(--brand))]" aria-label={labels[k]} /></label>)}
        </div>
      </Card>
      <div className="space-y-2">
        {ranked.map((n, i) => (
          <Card key={n.id} className={chosen === n.id ? 'border-brand' : ''}>
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="text-xs text-faint">#{i + 1}</div>
                <div className="font-medium">{n.name}</div>
                <p className="mt-0.5 text-sm text-muted">{n.note}</p>
              </div>
              <div className="shrink-0 text-right">
                <div className="text-xl font-semibold tabular-nums">{score(n)}</div>
                <button type="button" className={`btn btn-sm mt-1 ${chosen === n.id ? 'btn-primary' : ''}`} onClick={() => { setState((st) => ({ notes: { ...st.notes, 'pref:niche': n.id } })); toast(`Lead niche: ${n.name}`); }}>{chosen === n.id ? 'Chosen' : 'Choose'}</button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </Page>
  );
}

const COMPLIANCE = [
  { title: 'Receive foreign income only through banks', items: ['Income must reach Nepal through a licensed bank or approved payment service, in convertible foreign currency.', 'Keep the bank credit advice or foreign inward remittance certificate for every receipt.', 'Do not keep earnings abroad or receive through friends, hundi or informal channels.'], lesson: 'pay-channels', status: 'verify' as const },
  { title: 'Dollar card and service exporter limits', items: ['General dollar card: up to USD 500 a year for online payments.', 'Reported 2026 changes: service exporters may get a card limit linked to foreign income earned, up to USD 10,000, and IT purchase prepaid cards up to USD 3,000.', 'Confirm the current circular and your eligibility with your bank before relying on higher limits.'], lesson: 'pay-card-vs-income', status: 'reported' as const },
  { title: 'Income tax', items: ['Foreign professional income is taxable in Nepal.', 'Concessional treatment for individuals exporting IT or digital services has been reported at 5% final tax; whether accounting services qualify, and how, must be confirmed with IRD or your tax adviser.', 'If you earn through the firm, the firm\'s tax treatment applies.'], lesson: 'pay-tax', status: 'verify' as const },
  { title: 'VAT', items: ['Export of services is generally zero rated when payment is received in convertible foreign currency through banks, with documents kept.', 'If registered, report the export in your VAT return even when zero rated.'], lesson: 'pay-vat', status: 'verify' as const },
  { title: 'ICAN ethics and professional limits', items: ['Follow the ICAN Code of Ethics for all work, including foreign clients.', 'Do not sign audit reports, tax returns or opinions in countries where you are not licensed. Prepare for a licensed reviewer.', 'Never describe yourself as a CPA, chartered accountant of another country or licensed preparer unless you hold that licence.', 'Confidentiality agreements and data protection apply: GDPR for EU and UK clients, privacy laws in Australia and the US.'], lesson: 'f-legal-limits', status: 'general' as const },
  { title: 'Records to keep', items: ['Engagement letter or contract for every client.', 'Invoices, bank receipts, platform statements and fee deductions.', 'A ledger of income, fees and expenses (Earnings in this app).', 'Annual summary for your tax return.'], lesson: 'pay-records', status: 'general' as const },
];

function Compliance() {
  const checks = useStore((s) => s.checks['compliance'] ?? []);
  let idx = -1;
  return (
    <Page>
      <Header title="Compliance centre" sub="Nepal foreign exchange, tax, VAT and professional ethics for international work. Rules change: items marked Verify must be confirmed with the official source each time." />
      <Note tone="warn" className="mb-5">This is general guidance from public sources reviewed on {INTEL_VERIFIED}. It is not legal or tax advice. Confirm with Nepal Rastra Bank, the Inland Revenue Department, your bank and ICAN before acting.</Note>
      <div className="space-y-4">
        {COMPLIANCE.map((c) => (
          <Card key={c.title}>
            <div className="flex flex-wrap items-center justify-between gap-2"><div className="h3">{c.title}</div><VBadge status={c.status} date={INTEL_VERIFIED} /></div>
            <div className="mt-2">
              {c.items.map((it) => {
                idx++;
                const i = idx;
                return (
                  <label key={it} className="flex items-start gap-3 py-1.5">
                    <input type="checkbox" className="mt-1 h-[18px] w-[18px] accent-[rgb(var(--brand))]" checked={checks.includes(i)} onChange={(e) => setState((st) => ({ checks: { ...st.checks, compliance: e.target.checked ? [...(st.checks.compliance ?? []), i] : (st.checks.compliance ?? []).filter((x) => x !== i) } }))} />
                    <span className="text-[15px]">{it}</span>
                  </label>
                );
              })}
            </div>
            <A to={`/lesson/${c.lesson}`} className="btn btn-sm mt-2">Full lesson</A>
          </Card>
        ))}
      </div>
      <Section title="Official sources" className="mt-8">
        <Card>
          <ul className="space-y-2">
            <li><Ext href="https://www.nrb.org.np/">Nepal Rastra Bank</Ext> (foreign exchange circulars)</li>
            <li><Ext href="https://ird.gov.np/">Inland Revenue Department</Ext> (income tax and VAT)</li>
            <li><Ext href="https://www.ican.org.np/">ICAN</Ext> (Code of Ethics and directives)</li>
          </ul>
        </Card>
      </Section>
      <p className="mt-4 text-sm text-muted">Related lessons: {lessonsForTrack('payments').map((l, i) => <span key={l.id}>{i ? ', ' : ''}<A to={`/lesson/${l.id}`} className="text-brand">{l.title}</A></span>)}</p>
    </Page>
  );
}

function Intel({ query }: { query: URLSearchParams }) {
  const [cat, setCat] = useState('');
  const focus = query.get('id');
  const list = INTEL.filter((i) => !cat || i.category === cat);
  return (
    <Page>
      <Header title="Business intelligence" sub={`Developments that affect your plan, each with its source and how sure we are. Reviewed ${INTEL_VERIFIED}. The app does not fetch news automatically; check sources before acting.`} />
      <div className="mb-4 flex flex-wrap gap-1.5">
        <button type="button" onClick={() => setCat('')} className={`rounded-full border px-3 py-1 text-xs ${!cat ? 'border-transparent bg-brand text-brand-ink' : 'border-line text-muted'}`}>All</button>
        {INTEL_CATEGORIES.filter((c) => INTEL.some((i) => i.category === c)).map((c) => <button key={c} type="button" onClick={() => setCat(c)} className={`rounded-full border px-3 py-1 text-xs ${cat === c ? 'border-transparent bg-brand text-brand-ink' : 'border-line text-muted'}`}>{c}</button>)}
      </div>
      <div className="space-y-3">
        {list.map((i) => (
          <Card key={i.id} className={focus === i.id ? 'border-brand' : ''}>
            <div className="text-xs text-faint">{i.category} · {i.date}</div>
            <div className="mt-0.5 flex flex-wrap items-center gap-2"><span className="h3">{i.title}</span><VBadge status={i.status} date={INTEL_VERIFIED} /></div>
            <p className="mt-1.5 text-[15px]">{i.summary}</p>
            <p className="mt-1.5 text-sm text-muted"><span className="font-medium text-ink">Why it matters:</span> {i.why}</p>
            <div className="mt-2 text-sm"><Ext href={i.source.url}>{i.source.label}</Ext></div>
          </Card>
        ))}
      </div>
    </Page>
  );
}

export default function Business({ parts, query }: { parts: string[]; query: URLSearchParams }) {
  const [a, b] = parts;
  if (a === 'strategy') return <Strategy />;
  if (a === 'services') return <Services query={query} />;
  if (a === 'markets' && b) return <MarketDetail id={b} />;
  if (a === 'markets') return <Markets />;
  if (a === 'niche') return <Niche />;
  if (a === 'compliance') return <Compliance />;
  if (a === 'intel') return <Intel query={query} />;
  if (a === 'business') return <Hub />;
  go('/business');
  return null;
}

