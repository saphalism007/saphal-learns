import { useMemo, useState } from 'react';
import type { Profile, SavedDoc } from '../types';
import { useStore, upsert, uid, removeItem, setState } from '../lib/store';
import { renderMarkdown } from '../lib/markdown';
import { downloadDoc, printHTML } from '../lib/export';
import { fmtDate, todayISO } from '../lib/format';
import { TEMPLATES, type Template } from '../content/templates';
import { OBJECTIONS, INTERVIEW_QS } from '../content/library';
import { SERVICES, serviceById } from '../content/services';
import { LABS } from '../content/extras';
import { Page, Header, Card, Icon, Sheet, Text, Num, Area, Select, Empty, A, toast, Section, Note, Tabs, SearchBox, CopyBtn, Markdown } from '../ui/kit';

/** Fills {{tokens}} from the profile. Anything in [square brackets] is left for you to write. */
export function fillTokens(body: string, p: Profile): string {
  const map: Record<string, string> = { name: p.name, title: p.title, firm: p.firm, city: p.city, country: p.country, qualifications: p.qualifications, website: p.website, email: p.email, linkedin: p.linkedin, phone: p.phone, languages: p.languages, summary: p.summary, years: String(p.yearsExperience) };
  return body.replace(/\{\{(\w+)\}\}/g, (m, k: string) => map[k] ?? m);
}

function exportBar(title: string, md: string) {
  const html = renderMarkdown(md);
  return (
    <div className="flex flex-wrap gap-2">
      <CopyBtn text={md} />
      <button type="button" className="btn btn-sm" onClick={() => downloadDoc(title.replace(/[^\w ]+/g, '').trim() || 'document', title, html)}><Icon name="FileText" size={15} /> Word</button>
      <button type="button" className="btn btn-sm" onClick={() => printHTML(title, html)}><Icon name="Printer" size={15} /> PDF</button>
    </div>
  );
}

/* ---------------- Proposal builder ---------------- */

type ProposalInput = {
  client: string;
  contact: string;
  country: string;
  service: string;
  problem: string;
  scope: string;
  exclusions: string;
  deliverables: string;
  timeline: string;
  feeType: 'Fixed fee' | 'Monthly retainer' | 'Hourly';
  fee: number;
  terms: string;
  pilot: boolean;
};

function proposalMarkdown(i: ProposalInput, p: Profile): string {
  const lines = (t: string) => t.split('\n').map((x) => x.trim()).filter(Boolean).map((x) => `- ${x.replace(/^[-*]\s*/, '')}`).join('\n');
  const fee = i.feeType === 'Hourly' ? `USD ${i.fee} per hour` : i.feeType === 'Monthly retainer' ? `USD ${i.fee.toLocaleString('en-US')} per month` : `USD ${i.fee.toLocaleString('en-US')} fixed`;
  return `# Proposal: ${i.service || 'Accounting support'} for ${i.client || '[Client]'}

Prepared by ${p.name}, ${p.title}, ${p.firm}
Date: ${fmtDate(todayISO())}
${i.contact ? `For the attention of: ${i.contact}\n` : ''}
## Your situation

${i.problem || '[Describe their situation in their words: what is behind, what is at risk, what they want.]'}

## What I will do

${lines(i.scope) || '- [Scope item]'}

## What you will receive

${lines(i.deliverables) || '- [Deliverable]'}

## Not included

${lines(i.exclusions) || '- Signing audit or review reports, filing tax returns or any work reserved to licensed professionals in your jurisdiction'}

## Timeline

${i.timeline || '[Start date, key dates and turnaround]'}

## Fee

${fee}${i.pilot ? '\n\nTo start, I suggest a paid pilot on a small part of the work, so you can judge quality before committing to the full scope.' : ''}

${i.terms ? `Payment terms: ${i.terms}` : 'Payment terms: [e.g. 50% on acceptance, 50% on delivery, or monthly in advance]'}

${p.summary ? `## About me\n\n${p.summary}\n\n` : ''}## How I work

- I work in your systems with access you grant and can remove at any time.
- Every file is reconciled to source documents and reviewed before delivery.
- Confidentiality: your data is used only for this engagement and not shared.
- ${p.qualifications ? `I am a Chartered Accountant (${p.qualifications}). ` : ''}I prepare work for review; I do not sign or file in jurisdictions where I am not licensed.

## Next step

Reply to confirm, and I will send a short engagement letter and a document request list.

${p.name}
${p.firm}${p.email ? `\n${p.email}` : ''}${p.phone ? `\n${p.phone}` : ''}${p.website ? `\n${p.website}` : ''}
`;
}

function Proposal({ query }: { query: URLSearchParams }) {
  const s = useStore((x) => x);
  const lead = s.leads.find((l) => l.id === query.get('lead'));
  const [i, setI] = useState<ProposalInput>({
    client: lead?.name ?? '',
    contact: lead?.contactPerson ?? '',
    country: lead?.country ?? '',
    service: lead?.services || (serviceById[s.profile.services[0]]?.name ?? 'Monthly bookkeeping'),
    problem: '',
    scope: '',
    exclusions: '',
    deliverables: '',
    timeline: '',
    feeType: 'Monthly retainer',
    fee: lead?.monthly || 300,
    terms: '',
    pilot: true,
  });
  const [tab, setTab] = useState<'build' | 'saved'>('build');
  const set = (p: Partial<ProposalInput>) => setI({ ...i, ...p });
  const fillFromService = () => {
    const svc = SERVICES.find((x) => x.name === i.service);
    if (!svc) return;
    set({ scope: svc.process?.split(/[.;]\s*/).filter(Boolean).join('\n') ?? '', deliverables: svc.deliverables?.split(/[,;]\s*/).filter(Boolean).join('\n') ?? '' });
  };
  const md = proposalMarkdown(i, s.profile);
  const title = `Proposal ${i.client || 'draft'}`;
  const save = () => {
    const now = new Date().toISOString();
    const doc: SavedDoc = { id: uid('d'), kind: 'proposal', title: `${title} (${fmtDate(todayISO())})`, body: md, createdAt: now, updatedAt: now };
    upsert('docs', doc);
    if (lead) upsert('leads', { ...lead, proposal: doc.title, stage: ['won', 'recurring', 'lost'].includes(lead.stage) ? lead.stage : 'proposal', updatedAt: now });
    toast(lead ? 'Saved and linked to the lead' : 'Saved');
  };
  const saved = s.docs.filter((d) => d.kind === 'proposal').sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : -1));
  return (
    <Page wide>
      <Header title="Proposal builder" sub="Build a clear, specific proposal from your details. Edit the wording, then export to Word or PDF and send it yourself." />
      <Tabs value={tab} onChange={setTab} tabs={[{ value: 'build', label: 'Build' }, { value: 'saved', label: 'Saved', count: saved.length }]} />
      {tab === 'saved' ? <SavedList docs={saved} /> : (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <Card>
            {lead && <Note className="mb-3">Linked to lead <A to={`/clients/${lead.id}`} className="underline">{lead.name}</A>. Saving moves it to the Proposal stage.</Note>}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Text label="Client" value={i.client} onChange={(v) => set({ client: v })} />
              <Text label="Contact person" value={i.contact} onChange={(v) => set({ contact: v })} />
              <Text label="Country" value={i.country} onChange={(v) => set({ country: v })} />
              <Select label="Service" value={i.service} onChange={(v) => set({ service: v })} options={[...new Set([i.service, ...SERVICES.map((x) => x.name)])].map((x) => ({ value: x, label: x }))} />
              <Area label="Their situation, in their words" value={i.problem} onChange={(v) => set({ problem: v })} rows={3} className="sm:col-span-2" />
              <div className="sm:col-span-2 flex justify-end"><button type="button" className="text-sm text-brand" onClick={fillFromService}>Suggest scope and deliverables from the service</button></div>
              <Area label="Scope (one item per line)" value={i.scope} onChange={(v) => set({ scope: v })} rows={4} />
              <Area label="Deliverables (one per line)" value={i.deliverables} onChange={(v) => set({ deliverables: v })} rows={4} />
              <Area label="Not included (one per line)" value={i.exclusions} onChange={(v) => set({ exclusions: v })} rows={3} />
              <Area label="Timeline" value={i.timeline} onChange={(v) => set({ timeline: v })} rows={3} />
              <Select label="Fee type" value={i.feeType} onChange={(v) => set({ feeType: v })} options={(['Fixed fee', 'Monthly retainer', 'Hourly'] as const).map((x) => ({ value: x, label: x }))} />
              <Num label="Fee (USD)" value={i.fee} onChange={(v) => set({ fee: v })} hint={<A to="/pricing" className="text-brand">Check against your floor</A>} />
              <Text label="Payment terms" value={i.terms} onChange={(v) => set({ terms: v })} className="sm:col-span-2" />
              <label className="flex items-center gap-2 text-sm sm:col-span-2"><input type="checkbox" className="h-[18px] w-[18px] accent-[rgb(var(--brand))]" checked={i.pilot} onChange={(e) => set({ pilot: e.target.checked })} /> Offer a paid pilot first</label>
            </div>
          </Card>
          <div className="space-y-3">
            <Card>
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="h3">Preview</div>
                <div className="flex flex-wrap gap-2">{exportBar(title, md)}<button type="button" className="btn btn-sm btn-primary" onClick={save}><Icon name="Save" size={15} /> Save</button></div>
              </div>
              <div className="max-h-[70vh] overflow-y-auto rounded-xl border border-line p-4"><Markdown src={md} /></div>
            </Card>
            <Note>Check before sending: their name and problem are specific, the fee is at or above your floor, exclusions protect your licence, and nothing claims experience or clients you do not have.</Note>
          </div>
        </div>
      )}
    </Page>
  );
}

function SavedList({ docs }: { docs: SavedDoc[] }) {
  const [open, setOpen] = useState<SavedDoc | null>(null);
  if (!docs.length) return <Empty icon="FileText" title="Nothing saved yet" />;
  return (
    <>
      <Card pad={false}>
        <ul className="divide">
          {docs.map((d) => (
            <li key={d.id} className="flex items-center gap-3 px-4 py-3 sm:px-5">
              <button type="button" className="min-w-0 flex-1 text-left" onClick={() => setOpen(d)}><div className="truncate font-medium">{d.title}</div><div className="text-sm text-muted">{fmtDate(d.updatedAt.slice(0, 10))}</div></button>
              <button type="button" aria-label="Delete" className="text-faint hover:text-bad" onClick={() => confirm('Delete this document?') && removeItem('docs', d.id)}><Icon name="Trash2" size={16} /></button>
            </li>
          ))}
        </ul>
      </Card>
      {open && (
        <Sheet open onClose={() => setOpen(null)} title={open.title} wide footer={exportBar(open.title, open.body)}>
          <Markdown src={open.body} />
        </Sheet>
      )}
    </>
  );
}

/* ---------------- Templates ---------------- */

function TemplateView({ t, onClose }: { t: Template; onClose: () => void }) {
  const p = useStore((s) => s.profile);
  const [body, setBody] = useState(() => fillTokens(t.body, p));
  const gaps = (body.match(/\[[^\]]+\]/g) ?? []).length;
  return (
    <Sheet open onClose={onClose} title={t.title} wide footer={<>
      <span className={`mr-auto text-sm ${gaps ? 'text-warn' : 'text-good'}`}>{gaps ? `${gaps} gap${gaps > 1 ? 's' : ''} in [brackets] to fill` : 'Ready to copy'}</span>
      <button type="button" className="btn btn-sm" onClick={() => { const now = new Date().toISOString(); upsert('docs', { id: uid('d'), kind: 'template', title: t.title, body, createdAt: now, updatedAt: now }); toast('Saved to Documents'); }}>Save copy</button>
      <CopyBtn text={body} className="btn-primary" />
    </>}>
      <p className="mb-3 text-sm text-muted">{t.use}</p>
      <Area value={body} onChange={setBody} rows={16} />
      <p className="mt-2 text-xs text-faint">Your details are filled in. Replace each [bracket] with something specific and true. Send it yourself from your own account.</p>
    </Sheet>
  );
}

function Templates({ query }: { query: URLSearchParams }) {
  const [q, setQ] = useState('');
  const [group, setGroup] = useState('');
  const [open, setOpen] = useState<Template | null>(TEMPLATES.find((t) => t.id === query.get('id')) ?? null);
  const groups = [...new Set(TEMPLATES.map((t) => t.group))];
  const list = TEMPLATES.filter((t) => (!group || t.group === group) && `${t.title} ${t.use} ${t.body}`.toLowerCase().includes(q.toLowerCase()));
  return (
    <Page>
      <Header title="Templates" sub={`${TEMPLATES.length} messages and documents for every stage, from first contact to fee review. Each is a starting point: personalise it every time.`} />
      <SearchBox value={q} onChange={setQ} placeholder="Search templates" className="mb-3" />
      <div className="mb-4 flex flex-wrap gap-1.5">
        <button type="button" onClick={() => setGroup('')} className={`rounded-full border px-3 py-1 text-xs ${!group ? 'border-transparent bg-brand text-brand-ink' : 'border-line text-muted'}`}>All</button>
        {groups.map((g) => <button key={g} type="button" onClick={() => setGroup(g)} className={`rounded-full border px-3 py-1 text-xs ${group === g ? 'border-transparent bg-brand text-brand-ink' : 'border-line text-muted'}`}>{g}</button>)}
      </div>
      <Card pad={false}>
        <ul className="divide">
          {list.map((t) => (
            <li key={t.id}>
              <button type="button" className="flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-raised sm:px-5" onClick={() => setOpen(t)}>
                <Icon name="Mail" size={17} className="shrink-0 text-faint" />
                <div className="min-w-0 flex-1"><div className="font-medium">{t.title}</div><div className="truncate text-sm text-muted">{t.use}</div></div>
                <span className="chip hidden sm:inline-flex">{t.group}</span>
              </button>
            </li>
          ))}
        </ul>
      </Card>
      {open && <TemplateView key={open.id} t={open} onClose={() => setOpen(null)} />}
    </Page>
  );
}

/* ---------------- Portfolio ---------------- */

function Portfolio() {
  const s = useStore((x) => x);
  const p = s.profile;
  const doneLabs = LABS.filter((l) => s.lessons[`lab:${l.id}`]?.done);
  const [study, setStudy] = useState({ title: '', context: '', task: '', approach: '', result: '', tools: '' });
  const md = `# ${study.title || '[Case study title]'}

*Demonstration project using fictional data. No real client information.*

## Context
${study.context || '[The fictional business and its situation]'}

## Task
${study.task || '[What needed to be done]'}

## Approach
${study.approach || '[Steps, checks and controls you applied]'}

## Result
${study.result || '[What the output shows: reconciled balances, errors found, reports produced]'}

## Tools
${study.tools || '[Software used]'}

${p.name}, ${p.firm}`;
  const save = () => {
    const now = new Date().toISOString();
    upsert('docs', { id: uid('d'), kind: 'portfolio', title: study.title || 'Case study', body: md, createdAt: now, updatedAt: now });
    toast('Saved');
  };
  const saved = s.docs.filter((d) => d.kind === 'portfolio');
  return (
    <Page>
      <Header title="Portfolio" sub="Proof of skill before you have international clients: demonstration projects on fictional data, clearly labelled. Never present them as client work." />
      <Section title="Projects from the practice lab">
        {doneLabs.length === 0 ? (
          <Empty icon="FlaskConical" title="No completed labs yet" body="Each lab produces a portfolio piece: a reconciliation, a cleanup log, a set of statements." action={<A to="/lab" className="btn btn-sm">Open the practice lab</A>} />
        ) : (
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">{doneLabs.map((l) => <Card key={l.id}><div className="font-medium">{l.title}</div><p className="mt-1 text-sm text-muted">{l.portfolio}</p></Card>)}</div>
        )}
      </Section>
      <Section title="Write a case study">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <Card>
            <div className="space-y-3">
              <Text label="Title" value={study.title} onChange={(v) => setStudy({ ...study, title: v })} placeholder="Six month cleanup for a fictional US cafe" />
              <Area label="Context" value={study.context} onChange={(v) => setStudy({ ...study, context: v })} rows={2} />
              <Area label="Task" value={study.task} onChange={(v) => setStudy({ ...study, task: v })} rows={2} />
              <Area label="Approach" value={study.approach} onChange={(v) => setStudy({ ...study, approach: v })} rows={3} />
              <Area label="Result" value={study.result} onChange={(v) => setStudy({ ...study, result: v })} rows={2} />
              <Text label="Tools" value={study.tools} onChange={(v) => setStudy({ ...study, tools: v })} />
            </div>
          </Card>
          <Card>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2"><div className="h3">Preview</div><div className="flex flex-wrap gap-2">{exportBar(study.title || 'Case study', md)}<button type="button" className="btn btn-sm btn-primary" onClick={save}>Save</button></div></div>
            <Markdown src={md} />
          </Card>
        </div>
      </Section>
      {saved.length > 0 && <Section title="Saved case studies"><SavedList docs={saved} /></Section>}
      <Note>Where to show it: Upwork portfolio, LinkedIn Featured, your website. Remove any detail that could look like real client data.</Note>
    </Page>
  );
}

/* ---------------- Objections ---------------- */

function Objections() {
  const [q, setQ] = useState('');
  const list = OBJECTIONS.filter((o) => `${o.objection} ${o.response}`.toLowerCase().includes(q.toLowerCase()));
  return (
    <Page>
      <Header title="Objection library" sub="What foreign clients say when they hesitate, what they usually mean, and a calm, honest answer." />
      <SearchBox value={q} onChange={setQ} placeholder="Search objections" className="mb-4" />
      <div className="space-y-3">
        {list.map((o) => (
          <Card key={o.id}>
            <div className="h3">&ldquo;{o.objection}&rdquo;</div>
            <p className="mt-1 text-sm text-muted">Usually means: {o.meaning}</p>
            <div className="mt-3 rounded-xl bg-raised p-3 text-[15px]">{o.response}</div>
            <div className="mt-2 flex justify-end"><CopyBtn text={o.response} /></div>
            <dl className="mt-2 grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
              <div><dt className="text-muted">Evidence that helps</dt><dd>{o.evidence}</dd></div>
              <div><dt className="text-muted">Avoid</dt><dd>{o.avoid}</dd></div>
            </dl>
          </Card>
        ))}
      </div>
    </Page>
  );
}

/* ---------------- Interview practice ---------------- */

function Interview() {
  const notes = useStore((s) => s.notes);
  const contexts = [...new Set(INTERVIEW_QS.map((q) => q.context))];
  const [ctx, setCtx] = useState('');
  const list = useMemo(() => INTERVIEW_QS.filter((q) => !ctx || q.context === ctx), [ctx]);
  const [idx, setIdx] = useState(0);
  const [reveal, setReveal] = useState(false);
  const q = list[idx % Math.max(list.length, 1)];
  const key = q ? `iv:${q.id}` : '';
  const [draft, setDraft] = useState('');
  const mine = draft || (key ? notes[key] ?? '' : '');
  const next = (n: number) => { setIdx((idx + n + list.length) % list.length); setReveal(false); setDraft(''); };
  const save = () => {
    setState((st) => ({ notes: { ...st.notes, [key]: draft } }));
    toast('Answer saved');
  };
  if (!q) return <Page><Empty title="No questions" /></Page>;
  return (
    <Page>
      <Header title="Interview practice" sub="Answer out loud first, then write your answer, then compare. Aim for under a minute, specific and honest." />
      <div className="mb-4 flex flex-wrap gap-1.5">
        <button type="button" onClick={() => { setCtx(''); setIdx(0); }} className={`rounded-full border px-3 py-1 text-xs ${!ctx ? 'border-transparent bg-brand text-brand-ink' : 'border-line text-muted'}`}>All</button>
        {contexts.map((c) => <button key={c} type="button" onClick={() => { setCtx(c); setIdx(0); setReveal(false); }} className={`rounded-full border px-3 py-1 text-xs ${ctx === c ? 'border-transparent bg-brand text-brand-ink' : 'border-line text-muted'}`}>{c}</button>)}
      </div>
      <Card>
        <div className="text-xs text-faint">{q.context} · {(idx % list.length) + 1} of {list.length}</div>
        <div className="mt-1 text-xl font-semibold">{q.q}</div>
        <Area label="Your answer" value={mine} onChange={setDraft} rows={5} className="mt-4" />
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" className="btn btn-sm" onClick={() => next(-1)}><Icon name="ChevronLeft" size={15} /> Previous</button>
          <button type="button" className="btn btn-sm" onClick={() => setReveal(!reveal)}>{reveal ? 'Hide' : 'Show'} a strong answer</button>
          {draft && <button type="button" className="btn btn-sm" onClick={save}>Save my answer</button>}
          <button type="button" className="btn btn-sm btn-primary ml-auto" onClick={() => next(1)}>Next <Icon name="ChevronRight" size={15} /></button>
        </div>
        {reveal && (
          <div className="mt-4 space-y-3 border-t border-line pt-4">
            <div className="rounded-xl bg-raised p-3 text-[15px]">{q.good}</div>
            <p className="text-sm text-muted"><span className="font-medium text-ink">Why it works:</span> {q.why}</p>
            <div className="text-sm"><div className="text-muted">Check your answer:</div><ul className="mt-1 list-disc pl-5">{q.criteria.map((c) => <li key={c}>{c}</li>)}</ul></div>
          </div>
        )}
      </Card>
      <Note className="mt-4">The model answers use the profile of a Nepal based CA early in international work. Replace any detail that is not true for you. Never claim clients, years abroad or licences you do not have.</Note>
    </Page>
  );
}

export default function Docs({ parts, query }: { parts: string[]; query: URLSearchParams }) {
  const [a] = parts;
  if (a === 'templates') return <Templates query={query} />;
  if (a === 'portfolio') return <Portfolio />;
  if (a === 'objections') return <Objections />;
  if (a === 'interview') return <Interview />;
  return <Proposal query={query} />;
}

