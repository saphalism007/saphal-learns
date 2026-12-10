import MiniSearch from 'minisearch';
import type { State } from '../types';
import { LESSONS } from '../content/lessons';
import { TRACKS } from '../content/tracks';
import { GLOSSARY, OBJECTIONS, INTERVIEW_QS } from '../content/library';
import { TEMPLATES } from '../content/templates';
import { SERVICES } from '../content/services';
import { MARKETS } from '../content/markets';
import { RESOURCES } from '../content/resources';
import { SOPS, CONTRACTS, INCOME_SOURCES } from '../content/ops';
import { LABS, INTEL, JOURNEYS } from '../content/extras';
import { SOFTWARE_LIST, CERTS } from '../content/software';
import { PLAN } from '../content/roadmap';
import { PAGES } from './nav';
import { stripMarkdown } from './markdown';

export type Hit = { id: string; type: string; title: string; text: string; path: string; score?: number };

let index: MiniSearch<Hit> | null = null;
let docs: Hit[] = [];

function build() {
  docs = [
    ...PAGES.map((p) => ({ id: `page:${p.path}`, type: 'Screen', title: p.title, text: p.desc, path: p.path })),
    ...LESSONS.map((l) => ({ id: `lesson:${l.id}`, type: 'Lesson', title: l.title, text: `${l.summary} ${stripMarkdown(l.body)}`, path: `/lesson/${l.id}` })),
    ...TRACKS.map((t) => ({ id: `track:${t.id}`, type: 'Track', title: t.title, text: t.summary, path: `/learn/${t.id}` })),
    ...GLOSSARY.map((g) => ({ id: `term:${g.term}`, type: 'Term', title: g.term, text: `${g.def} ${g.np ?? ''}`, path: `/glossary?q=${encodeURIComponent(g.term)}` })),
    ...TEMPLATES.map((t) => ({ id: `tpl:${t.id}`, type: 'Template', title: t.title, text: `${t.use} ${t.body}`, path: `/templates?id=${t.id}` })),
    ...SERVICES.map((s) => ({ id: `svc:${s.id}`, type: 'Service', title: s.name, text: `${s.description} ${s.customers} ${s.software}`, path: `/services?id=${s.id}` })),
    ...MARKETS.map((m) => ({ id: `mkt:${m.id}`, type: 'Market', title: m.name, text: `${m.reasoning} ${m.industries} ${m.regulation}`, path: `/markets/${m.id}` })),
    ...RESOURCES.map((r) => ({ id: `res:${r.id}`, type: 'Resource', title: r.title, text: `${r.description} ${r.category}`, path: `/resources?q=${encodeURIComponent(r.title)}` })),
    ...SOPS.map((s) => ({ id: `sop:${s.id}`, type: 'SOP', title: s.title, text: `${s.purpose} ${s.steps.join(' ')}`, path: `/sops?id=${s.id}` })),
    ...CONTRACTS.map((c) => ({ id: `ctr:${c.id}`, type: 'Contract', title: c.title, text: `${c.purpose} ${c.clauses.join(' ')}`, path: `/contracts?id=${c.id}` })),
    ...OBJECTIONS.map((o) => ({ id: `obj:${o.id}`, type: 'Objection', title: o.objection, text: `${o.meaning} ${o.response}`, path: `/objections?id=${o.id}` })),
    ...INTERVIEW_QS.map((q) => ({ id: `iq:${q.id}`, type: 'Interview', title: q.q, text: `${q.context} ${q.good}`, path: `/interview?id=${q.id}` })),
    ...LABS.map((l) => ({ id: `lab:${l.id}`, type: 'Lab', title: l.title, text: l.scenario, path: `/lab/${l.id}` })),
    ...INTEL.map((i) => ({ id: `intel:${i.id}`, type: 'Intelligence', title: i.title, text: `${i.summary} ${i.why}`, path: `/intel?id=${i.id}` })),
    ...JOURNEYS.map((j) => ({ id: `jr:${j.id}`, type: 'Journey', title: j.title, text: j.summary, path: `/journeys/${j.id}` })),
    ...SOFTWARE_LIST.map((s) => ({ id: `sw:${s.id}`, type: 'Software', title: s.name, text: `${s.use} ${s.markets}`, path: `/software?id=${s.id}` })),
    ...CERTS.map((c) => ({ id: `cert:${c.id}`, type: 'Certification', title: c.name, text: `${c.body} ${c.nepal}`, path: `/certs?id=${c.id}` })),
    ...INCOME_SOURCES.map((i) => ({ id: `inc:${i.id}`, type: 'Income source', title: i.name, text: `${i.model} ${i.nepal}`, path: `/income?id=${i.id}` })),
    ...PLAN.map((t) => ({ id: `task:${t.id}`, type: 'Programme task', title: `Day ${t.day}: ${t.title}`, text: `${t.why} ${t.how.join(' ')}`, path: `/roadmap?task=${t.id}` })),
  ];
  index = new MiniSearch<Hit>({ fields: ['title', 'text'], storeFields: ['id', 'type', 'title', 'text', 'path'], searchOptions: { boost: { title: 3 }, prefix: true, fuzzy: 0.2 } });
  index.addAll(docs);
}

export const SEARCH_TYPES = ['Screen', 'Lesson', 'Track', 'Term', 'Template', 'Service', 'Market', 'Resource', 'SOP', 'Contract', 'Objection', 'Interview', 'Lab', 'Intelligence', 'Journey', 'Software', 'Certification', 'Income source', 'Programme task', 'Lead', 'Contact', 'Opportunity'];

export function search(q: string, s: State, type = ''): Hit[] {
  if (!index) build();
  const query = q.trim();
  if (!query) return [];
  const content = index!.search(query).map((r) => ({ id: r.id as string, type: r.type as string, title: r.title as string, text: String(r.text ?? '').slice(0, 220), path: r.path as string, score: r.score }));
  // The owner's own records, matched plainly so nothing is indexed or kept elsewhere.
  const ql = query.toLowerCase();
  const mine: Hit[] = [
    ...s.leads.filter((l) => `${l.name} ${l.country} ${l.notes} ${l.contactPerson} ${l.industry}`.toLowerCase().includes(ql)).map((l) => ({ id: `lead:${l.id}`, type: 'Lead', title: l.name, text: `${l.stage}, ${l.country}. ${l.notes}`.slice(0, 200), path: `/clients/${l.id}`, score: 100 })),
    ...s.contacts.filter((c) => `${c.name} ${c.organisation} ${c.notes}`.toLowerCase().includes(ql)).map((c) => ({ id: `contact:${c.id}`, type: 'Contact', title: c.name, text: `${c.organisation}, ${c.country}`, path: `/network?id=${c.id}`, score: 90 })),
    ...s.opportunities.filter((o) => `${o.title} ${o.notes} ${o.source}`.toLowerCase().includes(ql)).map((o) => ({ id: `opp:${o.id}`, type: 'Opportunity', title: o.title, text: `${o.status}, ${o.source}`, path: `/work/opportunities?id=${o.id}`, score: 90 })),
  ];
  const all = [...mine, ...content];
  return type ? all.filter((h) => h.type === type) : all;
}
