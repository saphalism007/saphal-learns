import type { Link, PlanTask, State, TaskKind } from '../types';
import { PLAN, ROUTINES, STAGES, type Routine } from '../content/roadmap';
import { addDays, daysBetween, todayISO, fmtDate } from './format';
import { followUpsDue, invoicesDue, activity } from './metrics';

/*
  The daily planner. It answers "What should I do today?" from four sources,
  in this order of priority:
    1. Commitments to people: follow-ups due and invoices overdue
    2. Your own tasks due today or earlier
    3. Routines that fall on today (daily, weekly, monthly habits)
    4. The 365 day programme, oldest unfinished task first, so a missed day
       rolls forward instead of being lost
  Then it fits them into the time you chose. Nothing is invented: every item
  comes from the programme content or from what you recorded.
*/

export type TodayItem = {
  id: string;
  source: 'followup' | 'invoice' | 'custom' | 'routine' | 'plan' | 'push';
  title: string;
  kind: TaskKind;
  minutes: number;
  why: string;
  how: string[];
  where?: Link;
  write?: string;
  prepare?: string;
  cost?: string;
  mistakes?: string[];
  outcome?: string;
  next?: string;
  lesson?: string;
  tool?: string;
  day?: number;
  overdueDays?: number;
  ahead?: boolean;
  ref?: string;
};

/** Programme day, counted from the start date. Day 1 is the start date. */
export function dayNumber(s: State, today = todayISO()): number {
  const start = s.profile.startDate || today;
  return Math.max(1, daysBetween(start, today) + 1);
}

export function stageFor(day: number) {
  return STAGES.find((st) => day >= st.from && day <= st.to) ?? STAGES[STAGES.length - 1];
}

function weekday(iso: string): number {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}

function routineKey(r: Routine, today: string): string {
  if (r.every === 'day') return `${r.id}:${today}`;
  if (r.every === 'week') return `${r.id}:${weekKey(today)}`;
  return `${r.id}:${today.slice(0, 7)}`;
}

/** The done-key for a routine instance today, e.g. for marking the weekly review done from Reviews. */
export function routineInstanceId(id: string, today = todayISO()): string {
  const r = ROUTINES.find((x) => x.id === id);
  return r ? routineKey(r, today) : `${id}:${today}`;
}

function weekKey(iso: string): string {
  // Week starts Sunday, the Nepali working week.
  const wd = weekday(iso);
  return addDays(iso, -wd);
}

function routineDue(r: Routine, day: number, today: string): boolean {
  if (day < r.from) return false;
  if (r.every === 'day') return true;
  if (r.every === 'week') return weekday(today) >= (r.weekday ?? 0);
  // Monthly: due from the first of the month until done.
  return true;
}

export function isDone(s: State, id: string): boolean {
  return !!s.tasksDone[id];
}

function snoozed(s: State, id: string, today: string): boolean {
  const until = s.tasksSnoozed[id];
  return !!until && until > today;
}

function fromPlan(t: PlanTask, day: number): TodayItem {
  return { ...t, id: t.id, source: 'plan', day: t.day, overdueDays: Math.max(0, day - t.day) };
}

export function candidates(s: State, today = todayISO()): TodayItem[] {
  const day = dayNumber(s, today);
  const out: TodayItem[] = [];

  const fu = followUpsDue(s, 0);
  for (const l of fu.leads) {
    const id = `fu:${l.id}:${l.followUpAt}`;
    if (isDone(s, id) || snoozed(s, id, today)) continue;
    out.push({
      id,
      source: 'followup',
      ref: l.id,
      title: `Follow up with ${l.name}`,
      kind: 'connect',
      minutes: 10,
      why: `You set a follow-up for ${fmtDate(l.followUpAt)}. A polite, timely follow-up is often the difference between silence and a reply.`,
      how: ['Open the lead and read the last activity', 'Write a short follow-up that adds something useful (a resource, an answer, a date)', 'Send it yourself from your own email or LinkedIn', 'Log it in the lead and set the next follow-up date'],
      write: 'Use the "LinkedIn follow up with a reason" template and add one specific detail about their firm.',
      tool: `/clients/${l.id}`,
      outcome: 'Follow-up sent and logged, next date set.',
    });
  }
  for (const c of fu.contacts) {
    const id = `fuc:${c.id}:${c.followUpAt}`;
    if (isDone(s, id) || snoozed(s, id, today)) continue;
    out.push({
      id,
      source: 'followup',
      ref: c.id,
      title: `Reconnect with ${c.name}`,
      kind: 'connect',
      minutes: 10,
      why: 'Relationships fade without contact. You planned to reach out today.',
      how: ['Read your notes on this contact', 'Send a short, genuine message (congratulate, share something useful, or ask a question)', 'Update the last contact date'],
      tool: '/network',
      outcome: 'Message sent, contact updated.',
    });
  }
  for (const inv of invoicesDue(s, 0)) {
    const id = `inv:${inv.id}:${today}`;
    if (isDone(s, id) || snoozed(s, id, today)) continue;
    out.push({
      id,
      source: 'invoice',
      ref: inv.id,
      title: `Invoice ${inv.number || ''} for ${inv.client} is due`,
      kind: 'earn',
      minutes: 10,
      why: 'Unpaid invoices are the most valuable admin you can do. Collect what you have earned.',
      how: ['Check your bank or platform for receipt', 'If received, record it in Invoices with bank charges', 'If not, send a polite reminder with the invoice attached', 'Note the next check date'],
      write: 'Use the "Payment reminder: friendly" template.',
      tool: '/earnings/invoices',
      outcome: 'Payment recorded or reminder sent.',
    });
  }

  for (const t of s.customTasks) {
    if (t.done || (t.due && t.due > today) || snoozed(s, t.id, today)) continue;
    out.push({ id: t.id, source: 'custom', ref: t.id, title: t.title, kind: 'do', minutes: t.minutes || 15, why: t.notes || 'A task you added yourself.', how: t.notes ? [t.notes] : ['Do it, then mark it done.'], overdueDays: t.due ? Math.max(0, daysBetween(t.due, today)) : 0 });
  }

  for (const r of ROUTINES) {
    if (!routineDue(r, day, today)) continue;
    const id = routineKey(r, today);
    if (isDone(s, id) || snoozed(s, id, today)) continue;
    out.push({ id, source: 'routine', title: r.title, kind: r.kind, minutes: r.minutes, why: r.why, how: r.how, tool: r.tool, where: r.where });
  }

  const planDue = PLAN.filter((t) => t.day <= day && !isDone(s, t.id) && !snoozed(s, t.id, today)).sort((a, b) => a.day - b.day);
  for (const t of planDue) out.push(fromPlan(t, day));

  // Learning without action: after two weeks, if lessons are being completed
  // but nothing has been sent, put one outreach action at the front.
  if (day > 14) {
    const since = addDays(today, -14);
    const lessonsRecent = Object.values(s.lessons).filter((l) => l.done && l.at.slice(0, 10) >= since).length;
    const act = activity(s, since);
    const pushId = `push:${weekKey(today)}`;
    if (lessonsRecent >= 4 && act.contacted + act.proposals === 0 && !isDone(s, pushId)) {
      out.unshift({
        id: pushId,
        source: 'push',
        title: 'Send one real proposal or outreach message today',
        kind: 'earn',
        minutes: 30,
        why: `You completed ${lessonsRecent} lessons in two weeks but logged no proposals or outreach. Income comes from conversations with buyers, not from more study.`,
        how: ['Pick one saved opportunity or one researched firm', 'Write a short, specific message using a template', 'Send it yourself', 'Log it in Clients or Find Work'],
        tool: '/work/opportunities',
        outcome: 'One message sent and logged.',
      });
    }
  }
  return out;
}

export type Plan = { fit: TodayItem[]; later: TodayItem[]; used: number; minutes: number; day: number };

/** Fits candidates into the chosen minutes, keeping priority order. */
export function planToday(s: State, minutes: number, today = todayISO()): Plan {
  const all = candidates(s, today);
  const fit: TodayItem[] = [];
  const later: TodayItem[] = [];
  let used = 0;
  for (const item of all) {
    const must = item.source === 'followup' || item.source === 'invoice' || item.source === 'push';
    if (used + item.minutes <= minutes || (must && fit.length === 0)) {
      fit.push(item);
      used += item.minutes;
    } else later.push(item);
  }
  // Spare time: offer the next few programme tasks ahead of schedule.
  const day = dayNumber(s, today);
  if (used < minutes && later.length === 0) {
    const ahead = PLAN.filter((t) => t.day > day && t.day <= day + 14 && !isDone(s, t.id) && !snoozed(s, t.id, today)).sort((a, b) => a.day - b.day);
    for (const t of ahead) {
      if (used + t.minutes > minutes) break;
      fit.push({ ...fromPlan(t, day), ahead: true, overdueDays: 0 });
      used += t.minutes;
    }
  }
  return { fit, later, used, minutes, day };
}

export function markDone(id: string, done: boolean, set: (fn: (s: State) => Partial<State>) => void) {
  set((s) => {
    const next = { ...s.tasksDone };
    if (done) next[id] = new Date().toISOString();
    else delete next[id];
    const custom = s.customTasks.map((t) => (t.id === id ? { ...t, done, updatedAt: new Date().toISOString() } : t));
    return { tasksDone: next, customTasks: custom };
  });
}

export function snooze(id: string, days: number, set: (fn: (s: State) => Partial<State>) => void) {
  set((s) => ({ tasksSnoozed: { ...s.tasksSnoozed, [id]: addDays(todayISO(), days) } }));
}

/** Programme completion: share of tasks up to today that are done. */
export function programmeProgress(s: State, today = todayISO()) {
  const day = dayNumber(s, today);
  const due = PLAN.filter((t) => t.day <= day);
  const done = due.filter((t) => isDone(s, t.id)).length;
  const allDone = PLAN.filter((t) => isDone(s, t.id)).length;
  return { day, due: due.length, done, allDone, total: PLAN.length, behind: due.length - done };
}

/** Consecutive days, ending today or yesterday, on which at least one task was marked done. */
export function streak(s: State, today = todayISO()): number {
  const days = new Set(Object.values(s.tasksDone).map((iso) => todayISO(new Date(iso))));
  let n = 0;
  let d = days.has(today) ? today : addDays(today, -1);
  while (days.has(d)) {
    n++;
    d = addDays(d, -1);
  }
  return n;
}
