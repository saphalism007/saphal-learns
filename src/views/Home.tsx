import { useStore } from '../lib/store';
import { greeting, usd, npr, todayISO, addDays, relDay, fmtDate } from '../lib/format';
import { planToday, programmeProgress, stageFor, streak } from '../lib/planner';
import { lifetimeIncome, mrr, clientCount, activity, followUpsDue, receivables, cardSummary, monthlySeries } from '../lib/metrics';
import { recommendations, nextLesson } from '../lib/recommend';
import { lessonById, LESSONS } from '../content/lessons';
import { STAGES } from '../content/roadmap';
import { PILLARS } from '../content/tracks';
import { INTEL } from '../content/extras';
import { Page, Card, Icon, Progress, Stat, Section, A, Bars, VBadge, monthShort } from '../ui/kit';

const KIND_ICON: Record<string, string> = { learn: 'GraduationCap', do: 'Check', connect: 'Users', earn: 'Briefcase', review: 'NotebookPen', scale: 'TrendingUp' };

export default function Home() {
  const s = useStore((x) => x);
  const today = todayISO();
  const plan = planToday(s, s.prefs.defaultMinutes);
  const prog = programmeProgress(s);
  const stage = stageFor(prog.day);
  const income = lifetimeIncome(s);
  const m = mrr(s);
  const clients = clientCount(s);
  const month = activity(s, `${today.slice(0, 7)}-01`);
  const fu = followUpsDue(s, 3);
  const recs = recommendations(s).slice(0, 3);
  const nl = s.lastLesson && !s.lessons[s.lastLesson]?.done ? s.lastLesson : nextLesson(s);
  const lesson = lessonById[nl];
  const lessonsDone = Object.values(s.lessons).filter((l) => l.done).length;
  const target = s.profile.milestoneTarget || 100;
  const card = cardSummary(s);
  const series = monthlySeries(s, 6);
  const rec = receivables(s);
  const st = streak(s);
  const active = s.leads.filter((l) => !['won', 'recurring', 'lost', 'hold'].includes(l.stage)).length;
  const firstName = s.profile.name.split(' ')[0];

  return (
    <Page wide>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="eyebrow mb-1">
            {fmtDate(today, { weekday: 'long', day: 'numeric', month: 'long' })} · Day {prog.day} of 365
          </div>
          <h1 className="h1">
            {greeting()}, {firstName}
          </h1>
          <p className="sub mt-1">
            Stage {stage.id}: {stage.title}. {st > 1 ? `${st} day streak.` : ''}
          </p>
        </div>
        <div className="flex gap-2">
          <A to="/today" className="btn btn-primary">
            <Icon name="ListChecks" size={18} /> What should I do today?
          </A>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <div className="h2">Today&apos;s focus</div>
              <div className="text-sm text-muted">
                {plan.fit.length} tasks, about {plan.used} minutes of your {s.prefs.defaultMinutes}
                {plan.later.length ? `, ${plan.later.length} more waiting` : ''}
              </div>
            </div>
            <A to="/today" className="btn btn-sm">
              Open <Icon name="ChevronRight" size={15} />
            </A>
          </div>
          {plan.fit.length === 0 ? (
            <p className="py-6 text-center text-sm text-muted">Nothing due. Use the time for a lesson or a practice lab.</p>
          ) : (
            <ul className="divide">
              {plan.fit.slice(0, 5).map((t) => (
                <li key={t.id}>
                  <a href={`#/today?task=${encodeURIComponent(t.id)}`} className="flex items-center gap-3 py-2.5">
                    <span className={`rounded-lg p-1.5 ${t.source === 'followup' || t.source === 'invoice' || t.source === 'push' ? 'bg-amber-soft text-amber' : 'bg-brand-soft text-brand'}`}>
                      <Icon name={KIND_ICON[t.kind] ?? 'Circle'} size={16} />
                    </span>
                    <span className="min-w-0 flex-1 truncate text-[15px]">{t.title}</span>
                    <span className="shrink-0 text-xs text-faint tabular-nums">{t.minutes} min</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card>
          <div className="eyebrow mb-2">Current milestone</div>
          <div className="text-[15px] font-medium leading-snug">{s.profile.milestoneLabel}</div>
          <div className="mt-4 flex items-end justify-between">
            <div className="text-[26px] font-semibold tabular-nums">{usd(income)}</div>
            <div className="text-sm text-muted tabular-nums">of {usd(target)}</div>
          </div>
          <Progress value={income / target} tone="amber" className="mt-2" />
          <p className="mt-3 text-xs text-faint">From income you recorded in Earnings. Nothing is estimated.</p>
          <A to="/earnings" className="btn btn-sm mt-3 w-full">
            <Icon name="Plus" size={15} /> Record income
          </A>
        </Card>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat label="Monthly recurring" value={usd(m.mrr)} hint={m.mrr ? `${Object.keys(m.clients).length} clients, ${m.month}` : 'No recurring income yet'} />
        <Stat label="International clients" value={clients} hint={`${active} active leads in pipeline`} />
        <Stat label="Proposals this month" value={month.proposals} hint={`${month.contacted} contacted, ${month.meetings} meetings`} />
        <Stat label="Lessons completed" value={`${lessonsDone} / ${LESSONS.length}`} hint={`${prog.done} of ${prog.due} programme tasks due so far`} />
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card>
          <div className="mb-2 flex items-center justify-between">
            <div className="h3">Follow-ups</div>
            <A to="/clients" className="text-sm text-brand">
              Pipeline
            </A>
          </div>
          {fu.leads.length + fu.contacts.length === 0 ? (
            <p className="text-sm text-muted">None due in the next three days.</p>
          ) : (
            <ul className="space-y-1.5">
              {fu.leads.slice(0, 5).map((l) => (
                <li key={l.id}>
                  <A to={`/clients/${l.id}`} className="flex justify-between gap-2 text-sm">
                    <span className="truncate">{l.name}</span>
                    <span className={l.followUpAt < today ? 'text-bad' : 'text-muted'}>{relDay(l.followUpAt)}</span>
                  </A>
                </li>
              ))}
              {fu.contacts.slice(0, 3).map((c) => (
                <li key={c.id}>
                  <A to="/network" className="flex justify-between gap-2 text-sm">
                    <span className="truncate">{c.name}</span>
                    <span className="text-muted">{relDay(c.followUpAt)}</span>
                  </A>
                </li>
              ))}
            </ul>
          )}
          {rec > 0 && (
            <div className="mt-3 border-t border-line pt-3 text-sm">
              Receivables <span className="float-right font-medium tabular-nums">{usd(rec)}</span>
            </div>
          )}
        </Card>

        <Card>
          <div className="mb-2 h3">Continue learning</div>
          {lesson && (
            <A to={`/lesson/${lesson.id}`} className="block rounded-xl border border-line p-3 hover:bg-raised">
              <div className="text-xs text-faint">{lesson.minutes} min · {lesson.level}</div>
              <div className="mt-0.5 font-medium">{lesson.title}</div>
              <div className="mt-1 line-clamp-2 text-sm text-muted">{lesson.summary}</div>
            </A>
          )}
          <Progress value={lessonsDone / LESSONS.length} className="mt-3" />
          <div className="mt-1 text-xs text-faint">{Math.round((lessonsDone / LESSONS.length) * 100)}% of the academy</div>
        </Card>

        <Card>
          <div className="mb-2 flex items-center justify-between">
            <div className="h3">Income, last 6 months</div>
            <span className="text-xs text-faint">USD</span>
          </div>
          <Bars data={series.map((x) => ({ label: monthShort(x.month), value: x.gross, value2: x.recurring }))} format={(n) => usd(n)} height={96} />
          <div className="mt-2 flex gap-3 text-xs text-faint">
            <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-sm bg-brand/80" /> Gross</span>
            <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-sm bg-amber" /> Recurring</span>
          </div>
          {s.prefs.fxRate > 0 && income > 0 && <div className="mt-2 text-xs text-muted">Lifetime about {npr(income * s.prefs.fxRate)} at NRB {s.prefs.fxRate.toFixed(2)}</div>}
        </Card>
      </div>

      {recs.length > 0 && (
        <Section title="Saphal Mentor recommends" className="mt-8" actions={<A to="/mentor" className="text-sm text-brand">All recommendations</A>}>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            {recs.map((r) => (
              <Card key={r.id} className={r.tone === 'urgent' ? 'border-amber/50' : ''}>
                <div className="font-medium">{r.title}</div>
                <p className="mt-1 text-sm text-muted">{r.why}</p>
                <A to={r.path} className="btn btn-sm mt-3">
                  {r.cta} <Icon name="ArrowRight" size={15} />
                </A>
              </Card>
            ))}
          </div>
        </Section>
      )}

      <Section title="Your 365 day path">
        <Card>
          <div className="scroll-x">
            <div className="flex min-w-[640px] gap-1.5">
              {STAGES.map((stg) => {
                const cur = stg.id === stage.id;
                const past = prog.day > stg.to;
                return (
                  <A key={stg.id} to={`/roadmap?stage=${stg.id}`} className={`flex-1 rounded-xl border p-2.5 ${cur ? 'border-brand bg-brand-soft' : 'border-line'} ${past ? 'opacity-70' : ''}`}>
                    <div className="text-xs text-faint">Days {stg.from} to {stg.to}</div>
                    <div className={`mt-0.5 text-[13px] font-medium leading-tight ${cur ? 'text-brand' : ''}`}>{stg.title}</div>
                  </A>
                );
              })}
            </div>
          </div>
          <div className="mt-3 text-sm text-muted">
            Exit test for this stage: <span className="text-ink">{stage.exit}</span>
          </div>
        </Card>
      </Section>

      <Section title="Four pillars">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {(
            [
              ['learn', '/learn', 'GraduationCap'],
              ['connect', '/network', 'Users'],
              ['earn', '/work', 'Briefcase'],
              ['scale', '/business', 'TrendingUp'],
            ] as const
          ).map(([k, path, icon]) => (
            <A key={k} to={path} className="card card-pad hover:bg-raised">
              <Icon name={icon} size={20} className="text-brand" />
              <div className="mt-2 font-semibold">{PILLARS[k].label}</div>
              <div className="mt-0.5 text-sm text-muted">{PILLARS[k].line}</div>
            </A>
          ))}
        </div>
      </Section>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <div className="mb-2 flex items-center justify-between">
            <div className="h3">Dollar Card {s.cardYear}</div>
            <A to="/card" className="text-sm text-brand">Open</A>
          </div>
          <div className="flex justify-between text-sm">
            <span>{usd(card.spent)} spent</span>
            <span className="text-muted">{usd(card.remaining)} left of {usd(card.budget)}</span>
          </div>
          <Progress value={card.spent / (card.budget || 1)} tone={card.spent / (card.budget || 1) > 0.8 ? 'bad' : 'brand'} className="mt-2" />
          {card.renewals.length > 0 && <div className="mt-2 text-xs text-warn">{card.renewals.length} renewal(s) in the next 30 days</div>}
        </Card>
        <Card>
          <div className="mb-2 flex items-center justify-between">
            <div className="h3">Latest intelligence</div>
            <A to="/intel" className="text-sm text-brand">All</A>
          </div>
          <ul className="space-y-2">
            {INTEL.slice(0, 3).map((i) => (
              <li key={i.id}>
                <A to={`/intel?id=${i.id}`} className="block text-sm">
                  <span className="font-medium">{i.title}</span> <VBadge status={i.status} />
                </A>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-4">
        <A to="/earnings?add=income" className="btn"><Icon name="Plus" size={16} /> Log income</A>
        <A to="/clients?add=1" className="btn"><Icon name="Building2" size={16} /> Add lead</A>
        <A to="/work/analyzer" className="btn"><Icon name="ScanSearch" size={16} /> Analyse a job</A>
        <A to="/reviews" className="btn"><Icon name="NotebookPen" size={16} /> {new Date().getDay() === 5 ? 'Weekly review' : 'Daily review'}</A>
      </div>
      <p className="mt-6 text-center text-xs text-faint">
        All figures come from what you record. Next review on {fmtDate(addDays(today, (5 - new Date().getDay() + 7) % 7 || 7))}.
      </p>
    </Page>
  );
}
