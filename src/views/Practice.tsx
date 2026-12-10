import { useState } from 'react';
import type { CertState } from '../types';
import { useStore, setState } from '../lib/store';
import { datasetFiles } from '../lib/datasets';
import { download } from '../lib/export';
import { todayISO, fmtDate, relDay } from '../lib/format';
import { LABS, type Lab } from '../content/extras';
import { SOFTWARE_LIST, CERTS, type Cert } from '../content/software';
import { Page, Header, Card, Icon, Sheet, Area, Select, DateIn, Empty, A, toast, Section, Note, Ext, Dots, Progress, Num } from '../ui/kit';

/* ---------------- Practice lab ---------------- */

function LabList() {
  const lessons = useStore((s) => s.lessons);
  const done = LABS.filter((l) => lessons[`lab:${l.id}`]?.done).length;
  return (
    <Page wide>
      <Header title="Practice lab" sub="Realistic exercises on fictional data, with planted errors to find. Each one becomes a portfolio piece and a staff training module." />
      <Card className="mb-4"><div className="flex justify-between text-sm"><span>{done} of {LABS.length} completed</span></div><Progress value={done / LABS.length} className="mt-1.5" /></Card>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
        {LABS.map((l) => (
          <A key={l.id} to={`/lab/${l.id}`} className="card card-pad block hover:bg-raised">
            <div className="flex items-start justify-between gap-2"><div className="h3">{l.title}</div>{lessons[`lab:${l.id}`]?.done && <Icon name="CircleCheck" size={18} className="shrink-0 text-good" />}</div>
            <div className="mt-0.5 text-xs text-faint">{l.level} · about {l.minutes} min</div>
            <p className="mt-1.5 line-clamp-3 text-sm text-muted">{l.scenario}</p>
          </A>
        ))}
      </div>
      <Note className="mt-6">All datasets are generated on your device with fictional names and numbers. They contain no real client information.</Note>
    </Page>
  );
}

function LabView({ lab }: { lab: Lab }) {
  const s = useStore((x) => x);
  const key = `lab:${lab.id}`;
  const isDone = s.lessons[key]?.done;
  const [showSol, setShowSol] = useState(false);
  const files = () => {
    const f = datasetFiles(lab.dataset);
    const names = Object.keys(f);
    names.forEach((name, i) => setTimeout(() => download(`${lab.id}-${name}`, f[name], name.endsWith('.csv') ? 'text/csv;charset=utf-8' : 'text/plain;charset=utf-8'), i * 250));
    toast(`Downloading ${names.length} file${names.length > 1 ? 's' : ''}`);
  };
  const note = s.notes[key] ?? '';
  return (
    <Page>
      <Header backTo="/lab" title={lab.title} sub={`${lab.level} · about ${lab.minutes} minutes`} />
      <Card className="mb-4">
        <div className="h3">Scenario</div>
        <p className="mt-1 text-[15px]">{lab.scenario}</p>
        <button type="button" className="btn btn-primary btn-sm mt-3" onClick={files}><Icon name="Download" size={15} /> Download dataset (CSV)</button>
      </Card>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Card><div className="h3 mb-2">Requirements</div><ul className="list-disc space-y-1 pl-5 text-[15px]">{lab.requirements.map((x) => <li key={x}>{x}</li>)}</ul></Card>
        <Card><div className="h3 mb-2">Expected output</div><ul className="list-disc space-y-1 pl-5 text-[15px]">{lab.expected.map((x) => <li key={x}>{x}</li>)}</ul></Card>
      </div>
      <Section title="Steps" className="mt-6"><Card><ol className="list-decimal space-y-1.5 pl-5 text-[15px]">{lab.steps.map((x) => <li key={x}>{x}</li>)}</ol></Card></Section>
      <Section title="Review checklist">
        <Card>
          {lab.checklist.map((x, i) => {
            const on = (s.checks[key] ?? []).includes(i);
            return <label key={x} className="flex items-start gap-3 py-1.5"><input type="checkbox" className="mt-1 h-[18px] w-[18px] accent-[rgb(var(--brand))]" checked={on} onChange={(e) => setState((st) => ({ checks: { ...st.checks, [key]: e.target.checked ? [...(st.checks[key] ?? []), i] : (st.checks[key] ?? []).filter((n) => n !== i) } }))} /><span className="text-[15px]">{x}</span></label>;
          })}
        </Card>
      </Section>
      <Section title="Your working notes">
        <Area value={note} onChange={(v) => setState((st) => ({ notes: { ...st.notes, [key]: v } }))} rows={4} placeholder="Errors found, adjustments, questions you would ask the client" />
      </Section>
      <Card>
        <button type="button" className="flex w-full items-center justify-between text-left" onClick={() => setShowSol(!showSol)}><span className="h3">Solution notes</span><Icon name={showSol ? 'ChevronUp' : 'ChevronDown'} size={18} /></button>
        {showSol ? <ul className="mt-3 list-disc space-y-1 pl-5 text-[15px]">{lab.solution.map((x) => <li key={x}>{x}</li>)}</ul> : <p className="mt-1 text-sm text-muted">Try the exercise first.</p>}
      </Card>
      <Card className="mt-4">
        <div className="text-sm text-muted">Portfolio piece</div>
        <p className="text-[15px]">{lab.portfolio}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" className={`btn btn-sm ${isDone ? '' : 'btn-primary'}`} onClick={() => setState((st) => ({ lessons: { ...st.lessons, [key]: { done: !isDone, at: new Date().toISOString() } } }))}>{isDone ? 'Mark not done' : 'Mark complete'}</button>
          <A to="/portfolio" className="btn btn-sm">Write the case study</A>
        </div>
      </Card>
    </Page>
  );
}

/* ---------------- Software ---------------- */

function Software() {
  const [open, setOpen] = useState<string | null>(null);
  const sw = SOFTWARE_LIST.find((x) => x.id === open);
  const checks = useStore((s) => s.checks);
  return (
    <Page wide>
      <Header title="Software academy" sub="The tools foreign clients use, in the order to learn them. Most have free training and free certification." />
      {([1, 2, 3] as const).map((p) => (
        <Section key={p} title={p === 1 ? 'Learn first' : p === 2 ? 'Learn next' : 'Learn when a client needs it'}>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
            {SOFTWARE_LIST.filter((x) => x.priority === p).map((x) => {
              const done = (checks[`sw:${x.id}`] ?? []).length;
              return (
                <button key={x.id} type="button" className="card card-pad text-left hover:bg-raised" onClick={() => setOpen(x.id)}>
                  <div className="h3">{x.name}</div>
                  <p className="mt-1 line-clamp-2 text-sm text-muted">{x.use}</p>
                  <div className="mt-2 text-xs text-faint">{x.markets}</div>
                  <Progress value={done / (x.sequence.length || 1)} className="mt-3" />
                </button>
              );
            })}
          </div>
        </Section>
      ))}
      {sw && (
        <Sheet open onClose={() => setOpen(null)} title={sw.name} wide>
          <p className="text-[15px]">{sw.use}</p>
          <dl className="mt-3 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
            <div><dt className="text-muted">Markets</dt><dd>{sw.markets}</dd></div>
            <div><dt className="text-muted">Free access</dt><dd>{sw.free}</dd></div>
            <div><dt className="text-muted">Paid</dt><dd>{sw.paid}</dd></div>
            <div><dt className="text-muted">Certification</dt><dd>{sw.cert} ({sw.certCost})</dd></div>
          </dl>
          <div className="mt-4 h3">Learning sequence</div>
          {sw.sequence.map((x, i) => {
            const key = `sw:${sw.id}`;
            const on = (checks[key] ?? []).includes(i);
            return <label key={x} className="flex items-start gap-3 py-1.5"><input type="checkbox" className="mt-1 h-[18px] w-[18px] accent-[rgb(var(--brand))]" checked={on} onChange={(e) => setState((st) => ({ checks: { ...st.checks, [key]: e.target.checked ? [...(st.checks[key] ?? []), i] : (st.checks[key] ?? []).filter((n) => n !== i) } }))} /><span className="text-[15px]">{x}</span></label>;
          })}
          <div className="mt-4 h3">Practice exercises</div>
          <ul className="mt-1 list-disc space-y-1 pl-5 text-[15px]">{sw.exercises.map((x) => <li key={x}>{x}</li>)}</ul>
          <div className="mt-4 space-y-1.5 text-sm">{sw.links.map((l) => <div key={l.url}><Ext href={l.url}>{l.label}</Ext></div>)}</div>
        </Sheet>
      )}
    </Page>
  );
}

/* ---------------- Certifications ---------------- */

const CERT_STATUS: { value: CertState['status']; label: string }[] = [
  { value: 'planned', label: 'Planned' },
  { value: 'registered', label: 'Registered' },
  { value: 'studying', label: 'Studying' },
  { value: 'booked', label: 'Exam booked' },
  { value: 'done', label: 'Completed' },
  { value: 'dropped', label: 'Dropped' },
];

function blankCert(): CertState {
  return { status: 'planned', examDate: '', completedAt: '', renewalAt: '', progress: 0, notes: '' };
}

function Certs({ query }: { query: URLSearchParams }) {
  const certs = useStore((s) => s.certs);
  const [open, setOpen] = useState<Cert | null>(CERTS.find((c) => c.id === query.get('id')) ?? null);
  const [d, setD] = useState<CertState>(() => (open && certs[open.id]) || blankCert());
  const openCert = (c: Cert) => { setOpen(c); setD(certs[c.id] ?? blankCert()); };
  const today = todayISO();
  const tracked = CERTS.filter((c) => certs[c.id] && certs[c.id].status !== 'dropped');
  const renewals = CERTS.filter((c) => certs[c.id]?.renewalAt && certs[c.id].renewalAt <= todayISO(new Date(Date.now() + 60 * 864e5)));
  const sorted = [...CERTS].sort((a, b) => a.priority - b.priority || b.usefulness - a.usefulness);
  return (
    <Page wide>
      <Header title="Certifications" sub="Certifications foreign buyers recognise, ranked for a Nepal based CA. Start with the free software certifications; they matter most on marketplaces." />
      {renewals.length > 0 && <Note tone="warn" className="mb-4">Renewal due soon: {renewals.map((c) => `${c.name} (${fmtDate(certs[c.id].renewalAt)})`).join(', ')}</Note>}
      {tracked.length > 0 && (
        <Section title="Your plan">
          <Card pad={false}>
            <ul className="divide">
              {tracked.map((c) => {
                const st = certs[c.id];
                return (
                  <li key={c.id}>
                    <button type="button" className="flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-raised sm:px-5" onClick={() => openCert(c)}>
                      <div className="min-w-0 flex-1"><div className="font-medium">{c.name}</div><div className="text-sm text-muted">{CERT_STATUS.find((x) => x.value === st.status)?.label}{st.examDate ? ` · exam ${relDay(st.examDate, today)}` : ''}{st.renewalAt ? ` · renews ${fmtDate(st.renewalAt)}` : ''}</div></div>
                      <div className="w-24"><Progress value={st.status === 'done' ? 1 : st.progress / 100} tone={st.status === 'done' ? 'good' : 'brand'} /></div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </Card>
        </Section>
      )}
      <Section title="All certifications">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {sorted.map((c) => (
            <button key={c.id} type="button" className="card card-pad text-left hover:bg-raised" onClick={() => openCert(c)}>
              <div className="flex items-start justify-between gap-2"><div className="h3">{c.name}</div>{c.priority === 1 && <span className="chip chip-brand">Priority</span>}</div>
              <div className="mt-0.5 text-xs text-faint">{c.body} · {c.cost}</div>
              <div className="mt-3 grid grid-cols-3 gap-2 text-xs text-muted">
                <div>Recognition<br /><Dots n={c.recognition} /></div>
                <div>Relevance<br /><Dots n={c.relevance} /></div>
                <div>Usefulness<br /><Dots n={c.usefulness} /></div>
              </div>
            </button>
          ))}
        </div>
      </Section>
      {open && (
        <Sheet open onClose={() => setOpen(null)} title={open.name} wide footer={<button type="button" className="btn btn-primary btn-sm" onClick={() => { setState((st) => ({ certs: { ...st.certs, [open.id]: d } })); toast('Saved'); setOpen(null); }}>Save plan</button>}>
          <dl className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
            <div><dt className="text-muted">Awarding body</dt><dd>{open.body}</dd></div>
            <div><dt className="text-muted">Cost</dt><dd>{open.cost}</dd></div>
            <div><dt className="text-muted">Study time</dt><dd>{open.hours}</dd></div>
            <div><dt className="text-muted">Renewal</dt><dd>{open.renewal}</dd></div>
            <div className="sm:col-span-2"><dt className="text-muted">From Nepal</dt><dd>{open.nepal}</dd></div>
          </dl>
          <div className="mt-2"><Ext href={open.url}>Official page</Ext></div>
          {open.costUSD > 0 && <Note className="mt-3">Paid certification: about USD {open.costUSD}. Check it against your Dollar Card education budget before registering.</Note>}
          <div className="mt-4 grid grid-cols-1 gap-3 border-t border-line pt-4 sm:grid-cols-2">
            <Select label="Status" value={d.status} onChange={(v) => setD({ ...d, status: v, completedAt: v === 'done' && !d.completedAt ? todayISO() : d.completedAt })} options={CERT_STATUS} />
            <Num label="Progress %" value={d.progress} onChange={(v) => setD({ ...d, progress: Math.max(0, Math.min(100, v)) })} />
            <DateIn label="Exam date" value={d.examDate} onChange={(v) => setD({ ...d, examDate: v })} />
            <DateIn label="Completed on" value={d.completedAt} onChange={(v) => setD({ ...d, completedAt: v })} />
            <DateIn label="Renewal due" value={d.renewalAt} onChange={(v) => setD({ ...d, renewalAt: v })} />
            <Area label="Notes" value={d.notes} onChange={(v) => setD({ ...d, notes: v })} rows={2} className="sm:col-span-2" />
          </div>
        </Sheet>
      )}
    </Page>
  );
}

export default function Practice({ parts, query }: { parts: string[]; query: URLSearchParams }) {
  const [a, b] = parts;
  if (a === 'software') return <Software />;
  if (a === 'certs') return <Certs query={query} />;
  if (b) {
    const lab = LABS.find((l) => l.id === b);
    return lab ? <LabView lab={lab} /> : <Page><Empty title="Lab not found" action={<A to="/lab" className="btn btn-sm">All labs</A>} /></Page>;
  }
  return <LabList />;
}
