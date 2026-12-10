import type { State } from '../types';
import { LESSONS } from '../content/lessons';
import { dayNumber, programmeProgress } from './planner';
import { activity, cardSummary, followUpsDue, invoicesDue, clientCount, lifetimeIncome } from './metrics';
import { addDays, daysBetween, todayISO } from './format';

/*
  Rule based recommendations. Each rule reads real records and explains why
  it fired. Ordered by importance. No AI needed.
*/
export type Rec = { id: string; tone: 'urgent' | 'action' | 'learn' | 'info'; title: string; why: string; path: string; cta: string };

export function recommendations(s: State): Rec[] {
  const out: Rec[] = [];
  const today = todayISO();
  const day = dayNumber(s, today);
  const prog = programmeProgress(s, today);
  const fu = followUpsDue(s, 0);
  const inv = invoicesDue(s, 0);
  const act14 = activity(s, addDays(today, -14));
  const lessonsDone = Object.values(s.lessons).filter((l) => l.done).length;

  if (!s.profile.onboarded) out.push({ id: 'onboard', tone: 'action', title: 'Finish setting up your profile', why: 'Your plan, templates and mentor use your services, countries and available time.', path: '/settings?tab=profile', cta: 'Open profile' });
  if (fu.leads.length + fu.contacts.length) out.push({ id: 'followups', tone: 'urgent', title: `${fu.leads.length + fu.contacts.length} follow-up${fu.leads.length + fu.contacts.length > 1 ? 's' : ''} due`, why: 'Most replies come after a follow-up. Commitments to people come first.', path: '/today', cta: 'See today' });
  if (inv.length) out.push({ id: 'invoices', tone: 'urgent', title: `${inv.length} invoice${inv.length > 1 ? 's' : ''} due or overdue`, why: 'Check receipt or send a polite reminder.', path: '/earnings/invoices', cta: 'Open invoices' });
  if (prog.behind > 5) out.push({ id: 'behind', tone: 'action', title: `${prog.behind} programme tasks waiting`, why: 'Missed tasks roll forward. Choose a longer session today, or snooze ones that no longer apply.', path: '/today', cta: 'Plan today' });
  if (day > 14 && lessonsDone >= 6 && act14.contacted + act14.proposals === 0) out.push({ id: 'act', tone: 'urgent', title: 'Time to act, not study', why: `No proposals or outreach logged in 14 days, with ${lessonsDone} lessons done. Income starts with conversations.`, path: '/work/opportunities', cta: 'Log an application' });
  if (lessonsDone === 0) out.push({ id: 'start', tone: 'learn', title: 'Start with Outsourcing Fundamentals', why: 'Fifteen minutes explains the models foreign firms buy and where you fit.', path: '/lesson/f-what-is-outsourcing', cta: 'Start lesson' });
  if (s.lastLesson && !s.lessons[s.lastLesson]?.done) out.push({ id: 'resume', tone: 'learn', title: 'Resume your lesson', why: 'You left a lesson unfinished.', path: `/lesson/${s.lastLesson}`, cta: 'Resume' });
  if (day >= 10 && s.leads.length < 5) out.push({ id: 'leads', tone: 'action', title: 'Add five target firms to your pipeline', why: 'Partnerships with foreign accounting firms are the strongest long term channel. Start with research, not messages.', path: '/outreach', cta: 'Open outreach' });
  if (day >= 18 && s.opportunities.length === 0) out.push({ id: 'opps', tone: 'action', title: 'Save your first three marketplace opportunities', why: 'Tracking real job posts shows which services and prices are in demand.', path: '/work/search', cta: 'Search marketplaces' });
  const card = cardSummary(s);
  if (card.budget && card.spent / card.budget > 0.8) out.push({ id: 'card', tone: 'action', title: 'Dollar Card budget above 80% used', why: `Spent USD ${card.spent.toFixed(0)} of ${card.budget}. Cancel anything not producing results.`, path: '/card', cta: 'Review spending' });
  if (card.renewals.length) out.push({ id: 'renew', tone: 'action', title: `${card.renewals.length} subscription renewal${card.renewals.length > 1 ? 's' : ''} within 30 days`, why: 'Decide before it renews, not after.', path: '/card', cta: 'Check renewals' });
  const doneCerts = Object.values(s.certs).filter((c) => c.status === 'done').length;
  if (day >= 20 && doneCerts === 0 && !Object.values(s.certs).some((c) => c.status === 'studying')) out.push({ id: 'cert', tone: 'learn', title: 'Start QuickBooks Online Certification Level 1 (free)', why: 'Foreign buyers filter by software. The ProAdvisor certification is free.', path: '/certs', cta: 'Plan certification' });
  if (!s.lastBackupAt || daysBetween(s.lastBackupAt.slice(0, 10), today) > 14) out.push({ id: 'backup', tone: 'info', title: 'Back up your data', why: s.lastBackupAt ? 'Your last backup is over two weeks old.' : 'You have never exported a backup. Your data lives only on this device.', path: '/settings?tab=data', cta: 'Back up now' });
  if (clientCount(s) > 0 && !s.reviews.some((r) => r.period === 'monthly')) out.push({ id: 'monthly', tone: 'info', title: 'Do your first monthly review', why: 'You have clients now: track what is working each month.', path: '/reviews', cta: 'Open reviews' });
  if (lifetimeIncome(s) >= s.profile.milestoneTarget && s.profile.milestoneTarget > 0) out.push({ id: 'milestone', tone: 'info', title: 'Milestone reached: set the next one', why: 'You passed your current income milestone. Raise the target in Earnings.', path: '/earnings', cta: 'Set milestone' });
  if (!s.prefs.fxRate) out.push({ id: 'fx', tone: 'info', title: 'Get today\'s NRB exchange rate', why: 'NPR figures need a USD rate. One tap fetches the official rate.', path: '/settings?tab=prefs', cta: 'Set rate' });
  return out;
}

export function nextLesson(s: State): string {
  const first = LESSONS.find((l) => !s.lessons[l.id]?.done);
  return first?.id ?? LESSONS[0].id;
}
