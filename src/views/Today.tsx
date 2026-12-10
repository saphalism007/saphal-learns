import { useMemo, useState } from 'react';
import { useStore, setState, upsert, uid, getState } from '../lib/store';
import { planToday, markDone, snooze, type TodayItem } from '../lib/planner';
import { todayISO, fmtDate } from '../lib/format';
import { lessonById } from '../content/lessons';
import { PLAN } from '../content/roadmap';
import { go } from '../lib/router';
import { Page, Header, Card, Icon, Sheet, Num, Text, Area, DateIn, Ext, A, Note, toast, Progress } from '../ui/kit';

const TIMES = [15, 30, 60, 120, 180];
const KIND_LABEL: Record<string, string> = { learn: 'Learn', do: 'Do', connect: 'Connect', earn: 'Earn', review: 'Review', scale: 'Scale' };
const SOURCE_LABEL: Record<TodayItem['source'], string> = { followup: 'Follow-up', invoice: 'Invoice', custom: 'Your task', routine: 'Routine', plan: 'Programme', push: 'Priority' };

function TaskDetail({ item, onClose }: { item: TodayItem | null; onClose: () => void }) {
  if (!item) return null;
  const lesson = item.lesson ? lessonById[item.lesson] : undefined;
  const done = () => {
    markDone(item.id, true, setState);
    toast('Marked done');
    onClose();
  };
  return (
    <Sheet
      open={!!item}
      onClose={onClose}
      title={item.title}
      wide
      footer={
        <>
          <button type="button" className="btn btn-sm" onClick={() => { snooze(item.id, 1, setState); toast('Moved to tomorrow'); onClose(); }}>
            Tomorrow
          </button>
          <button type="button" className="btn btn-sm" onClick={() => { snooze(item.id, 7, setState); toast('Snoozed for a week'); onClose(); }}>
            Next week
          </button>
          <button type="button" className="btn btn-primary btn-sm" onClick={done}>
            <Icon name="Check" size={16} /> Done
          </button>
        </>
      }
    >
      <div className="mb-4 flex flex-wrap gap-2">
        <span className="chip chip-brand">{KIND_LABEL[item.kind]}</span>
        <span className="chip">{SOURCE_LABEL[item.source]}</span>
        <span className="chip">
          <Icon name="Clock" size={12} /> {item.minutes} min
        </span>
        {item.day && <span className="chip">Day {item.day}</span>}
        {!!item.overdueDays && item.overdueDays > 0 && <span className="chip chip-amber">Carried over {item.overdueDays} day{item.overdueDays > 1 ? 's' : ''}</span>}
      </div>
      <div className="space-y-4 text-[15px]">
        <div>
          <div className="eyebrow mb-1">Why it matters</div>
          <p>{item.why}</p>
        </div>
        {item.prepare && (
          <div>
            <div className="eyebrow mb-1">Prepare</div>
            <p>{item.prepare}</p>
          </div>
        )}
        <div>
          <div className="eyebrow mb-1">Steps</div>
          <ol className="list-decimal space-y-1.5 pl-5">
            {item.how.map((h, i) => (
              <li key={i}>{h}</li>
            ))}
          </ol>
        </div>
        {item.write && (
          <div>
            <div className="eyebrow mb-1">What to write</div>
            <p className="rounded-xl bg-raised p-3">{item.write}</p>
          </div>
        )}
        {item.where && (
          <div>
            <div className="eyebrow mb-1">Where</div>
            <Ext href={item.where.url}>{item.where.label}</Ext>
          </div>
        )}
        {item.cost && (
          <div>
            <div className="eyebrow mb-1">Cost</div>
            <p>{item.cost}</p>
          </div>
        )}
        {item.mistakes && item.mistakes.length > 0 && (
          <div>
            <div className="eyebrow mb-1">Avoid</div>
            <ul className="list-disc space-y-1 pl-5 text-muted">
              {item.mistakes.map((m, i) => (
                <li key={i}>{m}</li>
              ))}
            </ul>
          </div>
        )}
        {item.outcome && (
          <div>
            <div className="eyebrow mb-1">Done when</div>
            <p>{item.outcome}</p>
          </div>
        )}
        {item.next && <p className="text-sm text-muted">Next: {item.next}</p>}
        <div className="flex flex-wrap gap-2 pt-1">
          {lesson && (
            <button type="button" className="btn btn-sm" onClick={() => { onClose(); go(`/lesson/${lesson.id}`); }}>
              <Icon name="GraduationCap" size={15} /> Open lesson: {lesson.title}
            </button>
          )}
          {item.tool && (
            <button type="button" className="btn btn-sm" onClick={() => { onClose(); go(item.tool!); }}>
              <Icon name="ArrowRight" size={15} /> Open tool
            </button>
          )}
        </div>
      </div>
    </Sheet>
  );
}

function AddTask({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [title, setTitle] = useState('');
  const [minutes, setMinutes] = useState(15);
  const [due, setDue] = useState(todayISO());
  const [notes, setNotes] = useState('');
  const save = () => {
    if (!title.trim()) return;
    const now = new Date().toISOString();
    upsert('customTasks', { id: uid('t'), title: title.trim(), minutes, due, notes, done: false, createdAt: now, updatedAt: now });
    setTitle('');
    setNotes('');
    toast('Task added');
    onClose();
  };
  return (
    <Sheet open={open} onClose={onClose} title="Add your own task" footer={<button type="button" className="btn btn-primary btn-sm" onClick={save} disabled={!title.trim()}>Add task</button>}>
      <div className="space-y-3">
        <Text label="Task" value={title} onChange={setTitle} placeholder="For example: Call Ramesh about the audit referral" />
        <div className="grid grid-cols-2 gap-3">
          <Num label="Minutes" value={minutes} onChange={setMinutes} />
          <DateIn label="Due" value={due} onChange={setDue} />
        </div>
        <Area label="Notes or steps" value={notes} onChange={setNotes} rows={3} />
      </div>
    </Sheet>
  );
}

export default function Today({ query }: { query: URLSearchParams }) {
  const s = useStore((x) => x);
  const minutes = s.prefs.defaultMinutes;
  const [custom, setCustom] = useState(!TIMES.includes(minutes));
  const [adding, setAdding] = useState(false);
  const plan = useMemo(() => planToday(s, minutes), [s, minutes]);
  const openId = query.get('task');
  const all = [...plan.fit, ...plan.later];
  const open = openId ? all.find((t) => t.id === openId) ?? null : null;
  const setOpen = (id: string | null) => go(id ? `/today?task=${encodeURIComponent(id)}` : '/today');
  const today = todayISO();
  const doneToday = Object.entries(s.tasksDone).filter(([, at]) => todayISO(new Date(at)) === today);
  const setMinutes = (n: number) => setState((st) => ({ prefs: { ...st.prefs, defaultMinutes: Math.max(5, Math.min(600, n)) } }));
  const doneMinutes = doneToday.length;

  const row = (t: TodayItem, dim = false) => (
    <li key={t.id} className={`flex items-start gap-3 py-3 ${dim ? 'opacity-70' : ''}`}>
      <button type="button" aria-label={`Mark ${t.title} done`} className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-line text-transparent hover:border-brand hover:text-brand" onClick={() => { markDone(t.id, true, setState); toast('Done'); }}>
        <Icon name="Check" size={14} strokeWidth={3} />
      </button>
      <button type="button" className="min-w-0 flex-1 text-left" onClick={() => setOpen(t.id)}>
        <div className="text-[15px] font-medium leading-snug">{t.title}</div>
        <div className="mt-0.5 line-clamp-2 text-sm text-muted">{t.why}</div>
        <div className="mt-1.5 flex flex-wrap gap-1.5">
          <span className={`chip ${t.source === 'followup' || t.source === 'invoice' || t.source === 'push' ? 'chip-amber' : ''}`}>{SOURCE_LABEL[t.source]}</span>
          <span className="chip">{KIND_LABEL[t.kind]}</span>
          {!!t.overdueDays && t.overdueDays > 0 && <span className="chip">from day {t.day ?? ''}</span>}
          {t.ahead && <span className="chip chip-brand">Ahead: day {t.day}</span>}
        </div>
      </button>
      <span className="shrink-0 pt-0.5 text-sm text-faint tabular-nums">{t.minutes}m</span>
    </li>
  );

  return (
    <Page>
      <Header eyebrow={`${fmtDate(today, { weekday: 'long', day: 'numeric', month: 'long' })} · Day ${plan.day}`} title="What should I do today?" sub="Choose how much time you have. The plan puts people first, then routines, then the next programme tasks. Missed tasks roll forward." />

      <Card className="mb-5">
        <div className="mb-2 text-sm font-medium">Time available today</div>
        <div className="flex flex-wrap gap-2">
          {TIMES.map((t) => (
            <button key={t} type="button" onClick={() => { setCustom(false); setMinutes(t); }} className={`btn btn-sm ${!custom && minutes === t ? 'btn-primary' : ''}`}>
              {t < 60 ? `${t} min` : `${t / 60} hr${t > 60 ? 's' : ''}`}
            </button>
          ))}
          <button type="button" onClick={() => setCustom(true)} className={`btn btn-sm ${custom ? 'btn-primary' : ''}`}>
            Custom
          </button>
          {custom && (
            <div className="w-28">
              <Num value={minutes} onChange={setMinutes} min={5} />
            </div>
          )}
        </div>
        <div className="mt-4">
          <div className="flex justify-between text-sm text-muted">
            <span>{plan.used} of {minutes} minutes planned</span>
            <span>{doneMinutes} done today</span>
          </div>
          <Progress value={plan.used / Math.max(1, minutes)} className="mt-1.5" />
        </div>
      </Card>

      {plan.fit.some((t) => t.source === 'push') && (
        <Note tone="warn" className="mb-4">
          You have been learning without sending proposals or outreach. The first task today is an action task.
        </Note>
      )}

      <Card className="mb-5">
        <div className="mb-1 flex items-center justify-between">
          <div className="h2">Your plan</div>
          <button type="button" className="btn btn-sm" onClick={() => setAdding(true)}>
            <Icon name="Plus" size={15} /> Add task
          </button>
        </div>
        {plan.fit.length === 0 ? (
          <div className="py-8 text-center">
            <div className="font-medium">All clear for today</div>
            <p className="mt-1 text-sm text-muted">Use spare time for a practice lab, flashcards or a lesson ahead of schedule.</p>
            <div className="mt-4 flex justify-center gap-2">
              <A to="/lab" className="btn btn-sm">Practice lab</A>
              <A to="/flashcards" className="btn btn-sm">Flashcards</A>
            </div>
          </div>
        ) : (
          <ul className="divide">{plan.fit.map((t) => row(t))}</ul>
        )}
      </Card>

      {plan.later.length > 0 && (
        <Card className="mb-5">
          <div className="h3 mb-1">If you have more time</div>
          <p className="text-sm text-muted">These are waiting. They will appear first when you choose a longer session.</p>
          <ul className="divide mt-2">{plan.later.slice(0, 12).map((t) => row(t, true))}</ul>
          {plan.later.length > 12 && <p className="pt-2 text-sm text-faint">And {plan.later.length - 12} more.</p>}
        </Card>
      )}

      {doneToday.length > 0 && (
        <Card>
          <div className="h3 mb-2">Done today</div>
          <ul className="space-y-1.5">
            {doneToday.map(([id]) => {
              const p = PLAN.find((x) => x.id === id);
              const c = getState().customTasks.find((x) => x.id === id);
              const label = p?.title ?? c?.title ?? (id.startsWith('fu') ? 'Follow-up' : id.startsWith('inv') ? 'Invoice check' : id.split(':')[0].replace(/^rt-/, 'Routine: ').replace(/-/g, ' '));
              return (
                <li key={id} className="flex items-center justify-between gap-2 text-sm">
                  <span className="flex items-center gap-2 text-muted">
                    <Icon name="CircleCheck" size={16} className="text-good" /> {label}
                  </span>
                  <button type="button" className="text-xs text-brand" onClick={() => markDone(id, false, setState)}>
                    Undo
                  </button>
                </li>
              );
            })}
          </ul>
        </Card>
      )}

      <TaskDetail item={open} onClose={() => setOpen(null)} />
      <AddTask open={adding} onClose={() => setAdding(false)} />
    </Page>
  );
}
