import { useState } from 'react';
import type { Review, State } from '../types';
import { useStore, setState, upsert, uid, removeItem } from '../lib/store';
import { STAGES, PLAN, ROUTINES } from '../content/roadmap';
import { JOURNEYS, type Journey } from '../content/extras';
import { lessonById } from '../content/lessons';
import { TEMPLATES } from '../content/templates';
import { pageByPath } from '../lib/nav';
import { stageFor, programmeProgress, markDone, isDone, routineInstanceId } from '../lib/planner';
import { clientCount, lifetimeIncome, mrr, activity, WON } from '../lib/metrics';
import { todayISO, fmtDate, usd, isoWeek, addDays } from '../lib/format';
import { go } from '../lib/router';
import { Page, Header, Card, Icon, Progress, A, Tabs, Empty, Area, toast, Section, Note } from '../ui/kit';

/* ---------------- 365 day programme ---------------- */

function Roadmap({ query }: { query: URLSearchParams }) {
  const s = useStore((x) => x);
  const prog = programmeProgress(s);
  const current = stageFor(prog.day);
  const [stageId, setStageId] = useState(Number(query.get('stage')) || current.id);
  const focus = query.get('task');
  const stage = STAGES.find((x) => x.id === stageId) ?? current;
  const tasks = PLAN.filter((t) => t.day >= stage.from && t.day <= stage.to);
  const byDay = new Map<number, typeof tasks>();
  for (const t of tasks) byDay.set(t.day, [...(byDay.get(t.day) ?? []), t]);
  const doneInStage = tasks.filter((t) => isDone(s, t.id)).length;
  return (
    <Page>
      <Header title="365 day programme" sub={`Day ${prog.day}. ${prog.allDone} of ${prog.total} programme tasks complete. Tasks you miss roll forward into Today.`} actions={<A to="/today" className="btn btn-primary btn-sm">Plan today</A>} />
      <div className="scroll-x no-scrollbar -mx-1 mb-5">
        <div className="mx-1 inline-flex gap-2">
          {STAGES.map((st) => (
            <button key={st.id} type="button" onClick={() => setStageId(st.id)} className={`whitespace-nowrap rounded-xl border px-3 py-2 text-left text-sm ${st.id === stage.id ? 'border-brand bg-brand-soft text-brand' : 'border-line bg-surface hover:bg-raised'}`}>
              <div className="text-[11px] text-faint">Stage {st.id} · days {st.from} to {st.to}</div>
              <div className="font-medium">{st.title}</div>
            </button>
          ))}
        </div>
      </div>
      <Card className="mb-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="eyebrow">Stage {stage.id} goals</div>
            <ul className="mt-2 grid grid-cols-1 gap-x-6 gap-y-1 text-[15px] sm:grid-cols-2">
              {stage.goals.map((g) => (
                <li key={g} className="flex gap-2"><Icon name="Target" size={15} className="mt-1 shrink-0 text-brand" /> {g}</li>
              ))}
            </ul>
          </div>
          <div className="w-full sm:w-48">
            <div className="text-sm text-muted">{doneInStage} of {tasks.length} done</div>
            <Progress value={tasks.length ? doneInStage / tasks.length : 0} className="mt-1.5" />
          </div>
        </div>
        <div className="mt-4 rounded-xl bg-raised p-3 text-sm"><span className="font-medium">Exit test:</span> {stage.exit}</div>
      </Card>

      <div className="space-y-3">
        {[...byDay.entries()].map(([day, list]) => (
          <Card key={day} className={day === prog.day ? 'border-brand' : ''}>
            <div className="mb-1 flex items-center justify-between">
              <div className="eyebrow">Day {day} · {fmtDate(addDays(s.profile.startDate || todayISO(), day - 1), { day: 'numeric', month: 'short' })}</div>
              {day === prog.day && <span className="chip chip-brand">Today</span>}
              {day < prog.day && list.some((t) => !isDone(s, t.id)) && <span className="chip chip-amber">Waiting</span>}
            </div>
            <ul className="divide">
              {list.map((t) => {
                const d = isDone(s, t.id);
                return (
                  <li key={t.id} className={`flex items-start gap-3 py-2.5 ${focus === t.id ? 'rounded-lg bg-amber-soft px-2' : ''}`}>
                    <button type="button" aria-label={d ? 'Mark not done' : 'Mark done'} onClick={() => markDone(t.id, !d, setState)} className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 ${d ? 'border-brand bg-brand text-brand-ink' : 'border-line text-transparent hover:border-brand'}`}>
                      <Icon name="Check" size={13} strokeWidth={3} />
                    </button>
                    <div className="min-w-0 flex-1">
                      <div className={`text-[15px] font-medium ${d ? 'text-muted line-through decoration-faint' : ''}`}>{t.title}</div>
                      <div className="text-sm text-muted">{t.why}</div>
                      <div className="mt-1 flex flex-wrap gap-2 text-xs">
                        <span className="text-faint">{t.minutes} min</span>
                        {t.lesson && lessonById[t.lesson] && <A to={`/lesson/${t.lesson}`} className="text-brand">Lesson</A>}
                        {t.tool && <A to={t.tool} className="text-brand">{pageByPath[t.tool]?.title ?? 'Open tool'}</A>}
                        {day <= prog.day && !d && <A to={`/today?task=${t.id}`} className="text-brand">Steps</A>}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </Card>
        ))}
      </div>

      <Section title="Routines" sub="Habits that start on the day shown and then repeat. They appear in Today when due." className="mt-8">
        <Card pad={false}>
          <ul className="divide">
            {ROUTINES.map((r) => (
              <li key={r.id} className="flex items-center justify-between gap-3 px-4 py-3 sm:px-5">
                <div>
                  <div className="text-[15px] font-medium">{r.title}</div>
                  <div className="text-sm text-muted">{r.why}</div>
                </div>
                <div className="shrink-0 text-right text-xs text-faint">
                  {r.every === 'day' ? 'Daily' : r.every === 'week' ? `Weekly, ${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][r.weekday ?? 0]}` : 'Monthly'}
                  <br />from day {r.from}
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </Section>
    </Page>
  );
}

/* ---------------- Journeys ---------------- */

function milestoneValue(s: State, j: Journey): number {
  switch (j.milestone.kind) {
    case 'clients':
      return clientCount(s);
    case 'income':
      return lifetimeIncome(s);
    case 'mrr':
      return mrr(s).mrr;
    case 'proposals':
      return activity(s).proposals;
    case 'orders':
      return s.opportunities.filter((o) => o.status === 'won' && /fiverr/i.test(o.source)).length;
    case 'partners':
      return s.leads.filter((l) => WON.includes(l.stage) && /account|cpa|bookkeep|firm/i.test(`${l.industry} ${l.name}`)).length;
  }
}

function fmtMilestone(j: Journey, v: number) {
  return j.milestone.kind === 'income' || j.milestone.kind === 'mrr' ? usd(v) : String(v);
}

function Journeys() {
  const s = useStore((x) => x);
  return (
    <Page>
      <Header title="First client journeys" sub="Ten guided paths, each with lessons, tasks, templates and a milestone measured from your own records." />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {JOURNEYS.map((j) => {
          const v = milestoneValue(s, j);
          const pct = Math.min(1, v / j.milestone.value);
          const items = [...j.lessons.map((id) => !!s.lessons[id]?.done), ...j.tasks.map((id) => isDone(s, id))];
          const steps = items.length ? items.filter(Boolean).length / items.length : 0;
          return (
            <A key={j.id} to={`/journeys/${j.id}`} className="card card-pad block hover:bg-raised">
              <div className="flex items-start justify-between gap-2">
                <div className="h3">{j.title}</div>
                {pct >= 1 && <span className="chip chip-brand">Reached</span>}
              </div>
              <p className="mt-1 text-sm text-muted">{j.summary}</p>
              <div className="mt-3 text-xs text-faint">Preparation {Math.round(steps * 100)}%</div>
              <Progress value={steps} className="mt-1" />
              <div className="mt-2 text-xs text-faint">Milestone: {fmtMilestone(j, v)} of {fmtMilestone(j, j.milestone.value)}</div>
              <Progress value={pct} tone="amber" className="mt-1" />
            </A>
          );
        })}
      </div>
    </Page>
  );
}

function JourneyDetail({ id }: { id: string }) {
  const s = useStore((x) => x);
  const j = JOURNEYS.find((x) => x.id === id);
  if (!j) return <Page><Empty title="Journey not found" action={<A to="/journeys" className="btn btn-sm">All journeys</A>} /></Page>;
  const v = milestoneValue(s, j);
  return (
    <Page>
      <Header backTo="/journeys" eyebrow={`Target: ${j.target}`} title={j.title} sub={j.summary} />
      <Card className="mb-5">
        <div className="flex justify-between text-sm"><span>Milestone progress</span><span className="tabular-nums">{fmtMilestone(j, v)} of {fmtMilestone(j, j.milestone.value)}</span></div>
        <Progress value={v / j.milestone.value} tone="amber" className="mt-2" />
        <p className="mt-2 text-xs text-faint">Measured from your Earnings, Clients and Find Work records.</p>
      </Card>
      <Section title="1. Learn">
        <Card pad={false}>
          <ul className="divide">
            {j.lessons.map((lid) => lessonById[lid] && (
              <li key={lid}>
                <A to={`/lesson/${lid}`} className="flex items-center gap-3 px-4 py-3 sm:px-5 hover:bg-raised">
                  <Icon name={s.lessons[lid]?.done ? 'CircleCheck' : 'Circle'} size={18} className={s.lessons[lid]?.done ? 'text-good' : 'text-faint'} />
                  <span className="flex-1">{lessonById[lid].title}</span>
                  <span className="text-xs text-faint">{lessonById[lid].minutes} min</span>
                </A>
              </li>
            ))}
          </ul>
        </Card>
      </Section>
      {j.tasks.length > 0 && (
        <Section title="2. Do">
          <Card pad={false}>
            <ul className="divide">
              {j.tasks.map((tid) => {
                const t = PLAN.find((x) => x.id === tid);
                if (!t) return null;
                const d = isDone(s, tid);
                return (
                  <li key={tid} className="flex items-center gap-3 px-4 py-3 sm:px-5">
                    <button type="button" onClick={() => markDone(tid, !d, setState)} aria-label="Toggle done">
                      <Icon name={d ? 'CircleCheck' : 'Circle'} size={18} className={d ? 'text-good' : 'text-faint'} />
                    </button>
                    <span className="flex-1">{t.title}</span>
                    <A to={`/today?task=${tid}`} className="text-sm text-brand">Steps</A>
                  </li>
                );
              })}
            </ul>
          </Card>
        </Section>
      )}
      <Section title="3. Use">
        <div className="flex flex-wrap gap-2">
          {j.templates.map((tid) => {
            const t = TEMPLATES.find((x) => x.id === tid);
            return t ? <A key={tid} to={`/templates?id=${tid}`} className="btn btn-sm"><Icon name="Mail" size={15} /> {t.title}</A> : null;
          })}
          {j.tools.map((path) => {
            const p = pageByPath[path === '/opportunities' ? '/work/opportunities' : path];
            return p ? <A key={path} to={p.path} className="btn btn-sm"><Icon name={p.icon} size={15} /> {p.title}</A> : null;
          })}
        </div>
      </Section>
      <Section title="4. Reflect">
        <Card>
          <ul className="list-disc space-y-1 pl-5 text-[15px]">
            {j.review.map((q) => <li key={q}>{q}</li>)}
          </ul>
          <A to="/reviews" className="btn btn-sm mt-3">Write it in Reviews</A>
        </Card>
      </Section>
    </Page>
  );
}

/* ---------------- Reviews ---------------- */

const QUESTIONS: Record<Review['period'], string[]> = {
  daily: ['What did I complete today?', 'Did I contact or follow up with anyone?', 'What is the one most important task tomorrow?'],
  weekly: ['Proposals and outreach sent this week (number and to whom)', 'Replies, calls and meetings', 'What worked best?', 'What did not work and why?', 'What I learned', 'Top three priorities for next week'],
  monthly: ['Income received this month (check Earnings)', 'New clients and lost clients', 'Pipeline: which channel produced conversations?', 'Dollar Card spending: worth it?', 'Skills or certifications progressed', 'What to start, stop and continue', 'Goal for next month'],
  quarterly: ['Am I on track for the stage exit test?', 'Which market and service give the best return on time?', 'Should prices change?', 'Team and capacity: is help needed?', 'Biggest risk now and how to reduce it', 'Three goals for next quarter'],
};

function Reviews() {
  const s = useStore((x) => x);
  const [period, setPeriod] = useState<Review['period']>(new Date().getDay() === 5 ? 'weekly' : 'daily');
  const today = todayISO();
  const key = (p: Review['period']) => (p === 'daily' ? today : p === 'weekly' ? isoWeek(today) : p === 'monthly' ? today.slice(0, 7) : `${today.slice(0, 4)}-Q${Math.floor((Number(today.slice(5, 7)) - 1) / 3) + 1}`);
  const existing = s.reviews.find((r) => r.period === period && r.date === key(period));
  const [answers, setAnswers] = useState<Record<string, string>>(existing?.answers ?? {});
  const [editingId, setEditingId] = useState(existing?.id ?? '');
  const switchTo = (p: Review['period']) => {
    setPeriod(p);
    const ex = s.reviews.find((r) => r.period === p && r.date === key(p));
    setAnswers(ex?.answers ?? {});
    setEditingId(ex?.id ?? '');
  };
  const save = () => {
    const now = new Date().toISOString();
    const id = editingId || uid('rv');
    upsert('reviews', { id, period, date: key(period), answers, createdAt: existing?.createdAt ?? now, updatedAt: now });
    setEditingId(id);
    const rt = period === 'weekly' ? routineInstanceId('rt-weekly-review') : period === 'monthly' ? routineInstanceId('rt-monthly-review') : '';
    if (rt) markDone(rt, true, setState);
    toast('Review saved');
  };
  const a = activity(s, period === 'daily' ? today : period === 'weekly' ? addDays(today, -7) : period === 'monthly' ? `${today.slice(0, 7)}-01` : addDays(today, -90));
  const history = s.reviews.filter((r) => r.period === period).sort((x, y) => (x.date < y.date ? 1 : -1));
  return (
    <Page>
      <Header title="Reviews" sub="Short, honest reflection keeps the plan pointed at income. Facts from your records are shown alongside." />
      <Tabs value={period} onChange={switchTo} tabs={[{ value: 'daily', label: 'Daily' }, { value: 'weekly', label: 'Weekly' }, { value: 'monthly', label: 'Monthly' }, { value: 'quarterly', label: 'Quarterly' }]} />
      <Note className="mb-4">
        From your records this {period === 'daily' ? 'day' : period.replace('ly', '')}: {a.contacted} contacted, {a.proposals} proposals, {a.meetings} meetings, {a.won} won, {a.connections} new contacts.
      </Note>
      <Card>
        <div className="mb-3 text-sm text-muted">{period[0].toUpperCase() + period.slice(1)} review for {key(period)}</div>
        <div className="space-y-4">
          {QUESTIONS[period].map((q) => (
            <Area key={q} label={q} value={answers[q] ?? ''} onChange={(v) => setAnswers({ ...answers, [q]: v })} rows={2} />
          ))}
        </div>
        <button type="button" className="btn btn-primary mt-4" onClick={save}>
          {editingId ? 'Update review' : 'Save review'}
        </button>
      </Card>
      {history.length > 0 && (
        <Section title="Past reviews" className="mt-8">
          <div className="space-y-3">
            {history.map((r) => (
              <Card key={r.id}>
                <div className="mb-2 flex justify-between text-sm"><span className="font-medium">{r.date}</span><button type="button" className="text-bad" onClick={() => confirm('Delete this review?') && removeItem('reviews', r.id)}>Delete</button></div>
                {Object.entries(r.answers).filter(([, v]) => v.trim()).map(([q, v]) => (
                  <div key={q} className="mb-2 text-sm"><div className="text-muted">{q}</div><div className="whitespace-pre-wrap">{v}</div></div>
                ))}
              </Card>
            ))}
          </div>
        </Section>
      )}
    </Page>
  );
}

export default function Programme({ parts, query }: { parts: string[]; query: URLSearchParams }) {
  const [a, b] = parts;
  if (a === 'roadmap') return <Roadmap query={query} />;
  if (a === 'journeys' && b) return <JourneyDetail id={b} />;
  if (a === 'journeys') return <Journeys />;
  if (a === 'reviews') return <Reviews />;
  go('/roadmap');
  return null;
}

