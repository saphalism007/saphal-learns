import { useState } from 'react';
import type { Contact } from '../types';
import { useStore, upsert, uid, removeItem, setState, getState } from '../lib/store';
import { routineInstanceId, markDone } from '../lib/planner';
import { todayISO, addDays, relDay, fmtDate } from '../lib/format';
import { RESOURCES } from '../content/resources';
import { CONTENT_TOPICS } from '../content/extras';
import { MARKETS } from '../content/markets';
import { serviceById } from '../content/services';
import { blankLead, findDuplicate } from './Clients';
import { Page, Header, Card, Icon, Sheet, Text, Area, Select, DateIn, Empty, A, toast, Note, Tabs, Ext, Score, SearchBox, CopyBtn, Dots } from '../ui/kit';

/* ---------------- Relationships ---------------- */

function blankContact(): Contact {
  const now = new Date().toISOString();
  return { id: uid('p'), name: '', organisation: '', country: '', position: '', relationship: 'LinkedIn connection', website: '', linkedin: '', connectedAt: todayISO(), lastContactAt: '', followUpAt: '', strength: 2, interests: '', opportunities: '', referrals: '', notes: '', createdAt: now, updatedAt: now };
}

const RELS = ['LinkedIn connection', 'Former colleague', 'ICAN or ICAI member abroad', 'Nepali professional abroad', 'Accounting firm owner', 'Business owner', 'Client', 'Referral partner', 'Mentor', 'Other'];

function Relationships({ query }: { query: URLSearchParams }) {
  const list = useStore((s) => s.contacts);
  const [q, setQ] = useState('');
  const [editing, setEditing] = useState<Contact | null>(query.get('id') ? list.find((c) => c.id === query.get('id')) ?? null : null);
  const today = todayISO();
  const shown = list.filter((c) => `${c.name} ${c.organisation} ${c.country} ${c.relationship} ${c.notes}`.toLowerCase().includes(q.toLowerCase())).sort((a, b) => (a.followUpAt || '9999') < (b.followUpAt || '9999') ? -1 : 1);
  const touch = (c: Contact, days: number) => {
    upsert('contacts', { ...c, lastContactAt: today, followUpAt: addDays(today, days) });
    toast(`Logged. Next touch ${fmtDate(addDays(today, days))}`);
  };
  return (
    <Page>
      <Header title="Relationships" sub="People who can hire you, refer you or advise you. Strength grows with useful, regular contact, not with volume." actions={<><A to="/outreach" className="btn btn-sm"><Icon name="Building2" size={15} /> Firm outreach</A><button type="button" className="btn btn-primary btn-sm" onClick={() => setEditing(blankContact())}><Icon name="Plus" size={15} /> Add contact</button></>} />
      <SearchBox value={q} onChange={setQ} placeholder="Search contacts" className="mb-4" />
      {list.length === 0 ? (
        <Empty icon="Users" title="No contacts yet" body="Start with people who already trust you: former colleagues abroad, ICAN and ICAI members overseas, Nepali professionals in your target countries." action={<button type="button" className="btn btn-primary btn-sm" onClick={() => setEditing(blankContact())}>Add first contact</button>} />
      ) : (
        <div className="space-y-2">
          {shown.map((c) => (
            <Card key={c.id}>
              <div className="flex items-start gap-3">
                <button type="button" className="min-w-0 flex-1 text-left" onClick={() => setEditing(c)}>
                  <div className="flex items-center gap-2 font-medium">{c.name} <Dots n={c.strength} label="Strength" /></div>
                  <div className="text-sm text-muted">{[c.position, c.organisation, c.country].filter(Boolean).join(' · ')}</div>
                  <div className="mt-1 text-xs text-faint">{c.relationship}{c.lastContactAt ? ` · last contact ${relDay(c.lastContactAt)}` : ''}{c.followUpAt ? ` · next ${relDay(c.followUpAt)}` : ''}</div>
                </button>
                <div className="flex shrink-0 flex-col gap-1.5">
                  <button type="button" className={`btn btn-sm ${c.followUpAt && c.followUpAt <= today ? 'btn-primary' : ''}`} onClick={() => touch(c, 30)}>Contacted</button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
      {editing && (
        <Sheet open onClose={() => setEditing(null)} title={editing.name || 'New contact'} wide footer={<>{list.some((x) => x.id === editing.id) && <button type="button" className="btn btn-sm btn-danger mr-auto" onClick={() => { if (confirm('Delete this contact?')) { removeItem('contacts', editing.id); setEditing(null); } }}>Delete</button>}<button type="button" className="btn btn-primary btn-sm" disabled={!editing.name.trim()} onClick={() => { upsert('contacts', editing); setEditing(null); toast('Saved'); }}>Save</button></>}>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Text label="Name" value={editing.name} onChange={(v) => setEditing({ ...editing, name: v })} />
            <Text label="Organisation" value={editing.organisation} onChange={(v) => setEditing({ ...editing, organisation: v })} />
            <Text label="Position" value={editing.position} onChange={(v) => setEditing({ ...editing, position: v })} />
            <Text label="Country" value={editing.country} onChange={(v) => setEditing({ ...editing, country: v })} />
            <Select label="Relationship" value={editing.relationship} onChange={(v) => setEditing({ ...editing, relationship: v })} options={RELS.map((r) => ({ value: r, label: r }))} />
            <div><Score label="Relationship strength" value={editing.strength} onChange={(v) => setEditing({ ...editing, strength: v as Contact['strength'] })} /></div>
            <Text label="LinkedIn" value={editing.linkedin} onChange={(v) => setEditing({ ...editing, linkedin: v })} />
            <Text label="Website" value={editing.website} onChange={(v) => setEditing({ ...editing, website: v })} />
            <DateIn label="Connected" value={editing.connectedAt} onChange={(v) => setEditing({ ...editing, connectedAt: v })} />
            <DateIn label="Last contact" value={editing.lastContactAt} onChange={(v) => setEditing({ ...editing, lastContactAt: v })} />
            <DateIn label="Next follow-up" value={editing.followUpAt} onChange={(v) => setEditing({ ...editing, followUpAt: v })} />
            <Text label="Interests" value={editing.interests} onChange={(v) => setEditing({ ...editing, interests: v })} />
            <Text label="Possible opportunities" value={editing.opportunities} onChange={(v) => setEditing({ ...editing, opportunities: v })} className="sm:col-span-2" />
            <Text label="Referrals given or received" value={editing.referrals} onChange={(v) => setEditing({ ...editing, referrals: v })} className="sm:col-span-2" />
            <Area label="Notes" value={editing.notes} onChange={(v) => setEditing({ ...editing, notes: v })} rows={3} className="sm:col-span-2" />
          </div>
        </Sheet>
      )}
    </Page>
  );
}

/* ---------------- Firm outreach ---------------- */

const RESEARCH = [
  { id: 'size', label: 'Small firm (about 2 to 30 people), so you can reach the owner' },
  { id: 'services', label: 'Their services match what you can prepare (bookkeeping, compilation, audit support)' },
  { id: 'cloud', label: 'Uses cloud software you know (QuickBooks, Xero)' },
  { id: 'growth', label: 'Growth signals (hiring, new offices, busy season posts)' },
  { id: 'open', label: 'Open to offshore support (mentions remote team, outsourcing, or no objection found)' },
  { id: 'person', label: 'You identified the decision maker and something specific about them' },
];

function Outreach() {
  const s = useStore((x) => x);
  const [f, setF] = useState({ name: '', website: '', country: MARKETS.find((m) => s.profile.targetCountries.includes(m.id))?.name ?? 'United States', person: '', position: '', source: 'Directory', hook: '', notes: '' });
  const [scores, setScores] = useState<Record<string, number>>({});
  const total = RESEARCH.reduce((a, r) => a + (scores[r.id] ?? 0), 0);
  const max = RESEARCH.length * 5;
  const dirs = RESOURCES.filter((r) => r.category === 'Directories' || /cpa|aicpa|icaew|acca|cpa australia|caanz/i.test(r.title));
  const researched = s.leads.filter((l) => /Research score/.test(l.notes)).sort((a, b) => a.priority - b.priority);
  const save = () => {
    const lead = blankLead({ name: f.name.trim(), website: f.website, country: f.country, contactPerson: f.person, position: f.position, industry: 'Accounting firm', source: f.source, stage: 'researched', priority: total / max >= 0.75 ? 1 : total / max >= 0.5 ? 2 : 3, notes: `Research score: ${total}/${max}\nOpening hook: ${f.hook}\n${f.notes}`.trim() });
    const dup = findDuplicate(lead, getState().leads);
    if (dup && !confirm(`${dup.name} is already in your pipeline. Save anyway?`)) return;
    upsert('leads', lead);
    setF({ ...f, name: '', website: '', person: '', position: '', hook: '', notes: '' });
    setScores({});
    markDone(routineInstanceId('rt-weekly-research'), researched.length + 1 >= 5, setState);
    toast('Saved to pipeline as Researched');
  };
  return (
    <Page wide>
      <Header title="Foreign firm outreach centre" sub="Partnerships with small accounting firms abroad are the strongest long term channel: recurring volume, professional buyers, and they value your qualification. Research first, then write one message at a time." />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <Card>
            <div className="h3 mb-3">Research a firm</div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Text label="Firm name" value={f.name} onChange={(v) => setF({ ...f, name: v })} />
              <Text label="Website" value={f.website} onChange={(v) => setF({ ...f, website: v })} />
              <Select label="Country" value={f.country} onChange={(v) => setF({ ...f, country: v })} options={MARKETS.map((m) => ({ value: m.name, label: m.name }))} />
              <Text label="Found via" value={f.source} onChange={(v) => setF({ ...f, source: v })} />
              <Text label="Decision maker" value={f.person} onChange={(v) => setF({ ...f, person: v })} />
              <Text label="Their position" value={f.position} onChange={(v) => setF({ ...f, position: v })} />
              <Text label="Specific opening hook (something true about them)" value={f.hook} onChange={(v) => setF({ ...f, hook: v })} className="sm:col-span-2" placeholder="e.g. their post about busy season staffing, a new Xero practice award" />
            </div>
            <div className="mt-4 divide border-t border-line pt-2">
              {RESEARCH.map((r) => <Score key={r.id} label={r.label} value={scores[r.id] ?? 0} onChange={(v) => setScores({ ...scores, [r.id]: v })} />)}
            </div>
            <Area label="Notes" value={f.notes} onChange={(v) => setF({ ...f, notes: v })} rows={2} className="mt-3" />
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div className="text-sm">Research score <span className="font-semibold tabular-nums">{total}/{max}</span> {total / max >= 0.75 ? <span className="chip chip-brand ml-1">High priority</span> : total / max >= 0.5 ? <span className="chip ml-1">Medium</span> : null}</div>
              <button type="button" className="btn btn-primary btn-sm" disabled={!f.name.trim()} onClick={save}><Icon name="Plus" size={15} /> Save to pipeline</button>
            </div>
          </Card>
          <Card>
            <div className="h3 mb-2">Researched firms ({researched.length})</div>
            {researched.length === 0 ? <p className="text-sm text-muted">Aim for five a week. Approach the highest scored first.</p> : (
              <ul className="divide">
                {researched.slice(0, 15).map((l) => (
                  <li key={l.id}><A to={`/clients/${l.id}`} className="flex items-center justify-between py-2 text-sm"><span>{l.name} <span className="text-faint">{l.country}</span></span><span className="text-muted">{l.notes.match(/Research score: (\d+\/\d+)/)?.[1]} · {l.stage}</span></A></li>
                ))}
              </ul>
            )}
          </Card>
        </div>
        <div className="space-y-4">
          <Card>
            <div className="h3 mb-2">The approach</div>
            <ol className="list-decimal space-y-1.5 pl-5 text-sm">
              <li>Connect on LinkedIn with a personal note. No pitch.</li>
              <li>Engage with one or two of their posts over a week or two.</li>
              <li>Send a short message offering specific help for their busy season.</li>
              <li>Offer a small paid pilot (one client file) with clear scope.</li>
              <li>Deliver early, ask for feedback, propose monthly volume.</li>
            </ol>
            <div className="mt-3 flex flex-wrap gap-2">
              <A to="/templates?id=t-li-connect" className="btn btn-sm">Connection note</A>
              <A to="/templates?id=t-cold-email" className="btn btn-sm">Firm email</A>
              <A to="/learn/outreach" className="btn btn-sm">Outreach lessons</A>
            </div>
          </Card>
          <Card>
            <div className="h3 mb-2">Where to find firms</div>
            <ul className="space-y-2 text-sm">
              {dirs.map((d) => <li key={d.id}><Ext href={d.url}>{d.title}</Ext><div className="text-xs text-faint">{d.description}</div></li>)}
            </ul>
          </Card>
          <Note>Write each message yourself and send it from your own account. No bulk messages, no scraped lists, no automation: they damage your reputation and break LinkedIn&apos;s terms.</Note>
        </div>
      </div>
    </Page>
  );
}

/* ---------------- LinkedIn builder ---------------- */

const PLAN_30 = [
  'Professional photo and a clean banner with your firm name and services',
  'Headline: role, services and who you serve',
  'About section from the builder below',
  'Experience entries rewritten as outcomes, not duties',
  'Featured: one demonstration case study (labelled as a demonstration)',
  'Skills: QuickBooks Online, Xero, IFRS, Financial reporting, Audit',
  'Open to work: freelance services, with your services listed',
  'Connect with 50 people in your target niche, each with a short personal note',
  'Comment usefully on 3 posts a day for two weeks',
  'Publish your first two posts from the content calendar',
];
const PLAN_90 = [
  'Weekly post for 12 weeks (content calendar)',
  '5 personalised connection requests a day to target firm owners',
  '20 firms researched and in the pipeline',
  '10 conversations started, 3 calls held',
  'One recommendation from a past colleague or client',
  'One collaborative article or comment thread with a foreign practitioner',
  'Review profile views and search appearances every month',
];

function LinkedIn() {
  const s = useStore((x) => x);
  const p = s.profile;
  const services = p.services.map((id) => serviceById[id]?.name).filter(Boolean) as string[];
  const countries = p.targetCountries.map((id) => MARKETS.find((m) => m.id === id)?.name).filter(Boolean) as string[];
  const [niche, setNiche] = useState('accounting firms and growing businesses');
  const headlines = [
    `Chartered Accountant | ${services.slice(0, 2).join(' and ')} for ${niche} in ${countries.slice(0, 2).join(' and ')}`,
    `Offshore accounting support for ${niche} | ${services[0] ?? 'Bookkeeping'} | QuickBooks and Xero | Chartered Accountant, Nepal`,
    `${p.firm.split(',')[0]} | Helping ${niche} close the books on time | CA`,
  ];
  const about = `I help ${niche} in ${countries.join(', ') || 'the US, UK and Australia'} get accurate, reviewed books and reports, delivered on a reliable monthly schedule.

I am a Chartered Accountant (${p.qualifications}) and run ${p.firm} in ${p.city}, ${p.country}, with ${p.yearsExperience} years of experience in audit, reporting and tax.

What I do:
${services.map((x) => `- ${x}`).join('\n') || '- Bookkeeping and reconciliations\n- Month end close\n- Financial statements'}

How I work: documented checklists, reconciliation to source, a reviewer on every file, and secure access through your own systems. I prepare work for your review; I do not sign or file in jurisdictions where I am not licensed.

If your team is stretched at month end or in busy season, send me a message. A small paid pilot is the easiest way to see if we fit.`;
  const checks30 = s.checks['li-30'] ?? [];
  const checks90 = s.checks['li-90'] ?? [];
  const toggle = (key: string, i: number, on: boolean) => setState((st) => ({ checks: { ...st.checks, [key]: on ? [...(st.checks[key] ?? []), i] : (st.checks[key] ?? []).filter((x) => x !== i) } }));
  return (
    <Page>
      <Header title="LinkedIn builder" sub="A profile written for a foreign buyer, built from your details. Edit the drafts in your own voice before using them." actions={p.linkedin ? <a href={p.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-sm"><Icon name="ExternalLink" size={15} /> Your profile</a> : undefined} />
      <Card className="mb-4">
        <Text label="Who you serve (niche)" value={niche} onChange={setNiche} />
        <div className="mt-4 h3">Headline options</div>
        <ul className="mt-2 space-y-2">
          {headlines.map((h) => <li key={h} className="flex items-start justify-between gap-3 rounded-xl bg-raised p-3 text-[15px]"><span>{h} <span className="text-xs text-faint">({h.length}/220)</span></span><CopyBtn text={h} /></li>)}
        </ul>
      </Card>
      <Card className="mb-4">
        <div className="flex items-center justify-between"><div className="h3">About section draft</div><CopyBtn text={about} /></div>
        <pre className="mt-3 whitespace-pre-wrap font-sans text-[15px] leading-relaxed">{about}</pre>
      </Card>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <div className="h3 mb-1">First 30 days</div>
          <div className="text-sm text-muted">{checks30.length} of {PLAN_30.length}</div>
          {PLAN_30.map((t, i) => <label key={t} className="flex items-start gap-3 py-1.5"><input type="checkbox" className="mt-1 h-[18px] w-[18px] accent-[rgb(var(--brand))]" checked={checks30.includes(i)} onChange={(e) => toggle('li-30', i, e.target.checked)} /><span className="text-[15px]">{t}</span></label>)}
        </Card>
        <Card>
          <div className="h3 mb-1">Days 31 to 90</div>
          <div className="text-sm text-muted">{checks90.length} of {PLAN_90.length}</div>
          {PLAN_90.map((t, i) => <label key={t} className="flex items-start gap-3 py-1.5"><input type="checkbox" className="mt-1 h-[18px] w-[18px] accent-[rgb(var(--brand))]" checked={checks90.includes(i)} onChange={(e) => toggle('li-90', i, e.target.checked)} /><span className="text-[15px]">{t}</span></label>)}
        </Card>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <A to="/learn/linkedin" className="btn btn-sm">LinkedIn lessons</A>
        <A to="/content" className="btn btn-sm">Content calendar</A>
        <button type="button" className="btn btn-sm" onClick={() => { markDone(routineInstanceId('rt-li-daily'), true, setState); toast('Daily LinkedIn routine done'); }}><Icon name="Check" size={15} /> Did today&apos;s 5 requests and 3 comments</button>
      </div>
    </Page>
  );
}

/* ---------------- Content calendar ---------------- */

function Content() {
  const s = useStore((x) => x);
  const done = s.checks['content'] ?? [];
  const toggle = (i: number, on: boolean) => {
    setState((st) => ({ checks: { ...st.checks, content: on ? [...(st.checks.content ?? []), i] : (st.checks.content ?? []).filter((x) => x !== i) } }));
    if (on) markDone(routineInstanceId('rt-weekly-post'), true, setState);
  };
  const [tab, setTab] = useState<'calendar' | 'rules'>('calendar');
  return (
    <Page>
      <Header title="Content calendar" sub="Two posts a week for 13 weeks, written for owners of small foreign firms. Teach, show your process, share lessons. Never invent clients or results." />
      <Tabs value={tab} onChange={setTab} tabs={[{ value: 'calendar', label: 'Calendar' }, { value: 'rules', label: 'How to write' }]} />
      {tab === 'calendar' ? (
        <Card pad={false}>
          <ul className="divide">
            {CONTENT_TOPICS.map((t, i) => (
              <li key={i}>
                {/* The whole row ticks the post as published. */}
                <label className="flex cursor-pointer items-start gap-3 px-4 py-3 sm:px-5">
                  <input type="checkbox" aria-label={`Published: ${t.topic}`} className="mt-1 h-[18px] w-[18px] shrink-0 accent-[rgb(var(--brand))]" checked={done.includes(i)} onChange={(e) => toggle(i, e.target.checked)} />
                  <span className="min-w-0 flex-1">
                    <span className={`block text-[15px] ${done.includes(i) ? 'text-muted line-through decoration-faint' : ''}`}>{t.topic}</span>
                    <span className="block text-xs text-faint">Week {t.week} · {t.format}</span>
                  </span>
                </label>
              </li>
            ))}
          </ul>
        </Card>
      ) : (
        <Card>
          <ul className="list-disc space-y-2 pl-5 text-[15px]">
            <li>First line states a problem your buyer has, in their words.</li>
            <li>Teach one thing. Use a short list or a before and after.</li>
            <li>Show how you work: checklists, review, reconciliation. That builds trust better than claims.</li>
            <li>Examples must be real and anonymised with permission, or clearly labelled as illustrations.</li>
            <li>End with a question that invites a comment, not a sales pitch.</li>
            <li>No engagement pods, bought followers or automated posting.</li>
          </ul>
          <A to="/lesson/li-content" className="btn btn-sm mt-3">Lesson: content that brings clients</A>
        </Card>
      )}
    </Page>
  );
}

export default function Network({ parts, query }: { parts: string[]; query: URLSearchParams }) {
  const [a] = parts;
  if (a === 'outreach') return <Outreach />;
  if (a === 'linkedin') return <LinkedIn />;
  if (a === 'content') return <Content />;
  return <Relationships query={query} />;
}
