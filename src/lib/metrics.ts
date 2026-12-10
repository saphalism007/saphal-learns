import type { LeadStage, LedgerEntry, State } from '../types';
import { monthKey, todayISO, addDays, daysBetween } from './format';

/*
  Everything shown as "progress" is computed here from what the owner has
  actually recorded. Nothing is simulated or invented.
*/

/** Converts a ledger entry to USD using its recorded rate. NPR entries use NPR per USD. */
export function toUSD(e: { currency: string; amount: number; fxRate: number }, fallbackNprPerUsd: number): number {
  if (e.currency === 'USD') return e.amount;
  if (e.currency === 'NPR') {
    const r = e.fxRate || fallbackNprPerUsd;
    return r ? e.amount / r : 0;
  }
  // Other currencies: fxRate is recorded as USD per unit of currency.
  return e.fxRate ? e.amount * e.fxRate : 0;
}

export type Totals = { gross: number; fees: number; bank: number; expenses: number; tax: number; net: number; operatingProfit: number };

export function totals(entries: LedgerEntry[], fx: number): Totals {
  const t: Totals = { gross: 0, fees: 0, bank: 0, expenses: 0, tax: 0, net: 0, operatingProfit: 0 };
  for (const e of entries) {
    const v = toUSD(e, fx);
    if (e.kind === 'income') t.gross += v;
    else if (e.kind === 'platform-fee') t.fees += v;
    else if (e.kind === 'bank-charge') t.bank += v;
    else if (e.kind === 'expense') t.expenses += v;
    else if (e.kind === 'tax') t.tax += v;
  }
  t.net = t.gross - t.fees - t.bank;
  t.operatingProfit = t.net - t.expenses;
  return t;
}

export function entriesInMonth(entries: LedgerEntry[], month = monthKey(todayISO())) {
  return entries.filter((e) => monthKey(e.date) === month);
}

export function lifetimeIncome(s: State): number {
  return totals(s.ledger, s.prefs.fxRate).gross;
}

/** MRR: recurring income recorded in the latest complete or current month, by client. */
export function mrr(s: State): { mrr: number; clients: Record<string, number>; month: string } {
  const now = monthKey(todayISO());
  const prev = monthKey(addDays(`${now}-01`, -1));
  const pick = (m: string) => s.ledger.filter((e) => e.kind === 'income' && e.recurring && monthKey(e.date) === m);
  let month = now;
  let list = pick(now);
  if (list.length === 0) {
    month = prev;
    list = pick(prev);
  }
  const clients: Record<string, number> = {};
  for (const e of list) clients[e.client || 'Unnamed'] = (clients[e.client || 'Unnamed'] ?? 0) + toUSD(e, s.prefs.fxRate);
  return { mrr: Object.values(clients).reduce((a, b) => a + b, 0), clients, month };
}

export function monthlySeries(s: State, months = 12): { month: string; gross: number; net: number; recurring: number; expenses: number }[] {
  const out: { month: string; gross: number; net: number; recurring: number; expenses: number }[] = [];
  const start = todayISO().slice(0, 7);
  let [y, m] = start.split('-').map(Number);
  const keys: string[] = [];
  for (let i = 0; i < months; i++) {
    keys.unshift(`${y}-${String(m).padStart(2, '0')}`);
    m -= 1;
    if (m === 0) {
      m = 12;
      y -= 1;
    }
  }
  for (const k of keys) {
    const list = s.ledger.filter((e) => monthKey(e.date) === k);
    const t = totals(list, s.prefs.fxRate);
    const recurring = list.filter((e) => e.kind === 'income' && e.recurring).reduce((a, e) => a + toUSD(e, s.prefs.fxRate), 0);
    out.push({ month: k, gross: t.gross, net: t.net, recurring, expenses: t.expenses + t.fees + t.bank });
  }
  return out;
}

export const WON: LeadStage[] = ['won', 'recurring'];

export function clientCount(s: State): number {
  const fromLeads = new Set(s.leads.filter((l) => WON.includes(l.stage)).map((l) => l.name.trim().toLowerCase()));
  for (const e of s.ledger) if (e.kind === 'income' && e.client) fromLeads.add(e.client.trim().toLowerCase());
  return fromLeads.size;
}

export function recurringClientCount(s: State): number {
  return s.leads.filter((l) => l.stage === 'recurring').length || Object.keys(mrr(s).clients).length;
}

export function cardSummary(s: State) {
  const year = s.cardYear;
  const txns = s.cardTxns.filter((t) => t.date.startsWith(year));
  const budget = s.cardCategories.reduce((a, c) => a + c.amount, 0);
  const spent = txns.reduce((a, t) => a + t.amount, 0);
  const byCat: Record<string, number> = {};
  for (const t of txns) byCat[t.category] = (byCat[t.category] ?? 0) + t.amount;
  const today = todayISO();
  const renewals = s.cardTxns.filter((t) => t.renewsAt && daysBetween(today, t.renewsAt) >= 0 && daysBetween(today, t.renewsAt) <= 30);
  return { budget, spent, remaining: budget - spent, byCat, renewals, txns };
}

export function learningProgress(s: State, total: number) {
  const done = Object.values(s.lessons).filter((l) => l.done).length;
  return { done, total, pct: total ? done / total : 0 };
}

export type Activity = {
  researched: number;
  contacted: number;
  responded: number;
  meetings: number;
  proposals: number;
  won: number;
  lost: number;
  connections: number;
  oppSaved: number;
  oppApplied: number;
  oppInterview: number;
  oppWon: number;
  followUpsDone: number;
};

const ORDER: LeadStage[] = ['identified', 'research', 'researched', 'contacted', 'responded', 'meeting', 'proposal', 'negotiation', 'trial', 'won', 'recurring'];
function reached(stage: LeadStage, target: LeadStage): boolean {
  if (stage === 'hold' || stage === 'lost') return false;
  return ORDER.indexOf(stage) >= ORDER.indexOf(target);
}

export function activity(s: State, since?: string): Activity {
  const leads = since ? s.leads.filter((l) => (l.updatedAt ?? '').slice(0, 10) >= since) : s.leads;
  const opps = since ? s.opportunities.filter((o) => (o.updatedAt ?? '').slice(0, 10) >= since) : s.opportunities;
  const contacts = since ? s.contacts.filter((c) => (c.connectedAt || c.createdAt).slice(0, 10) >= since) : s.contacts;
  const followUps = s.leads.flatMap((l) => l.activity).filter((a) => a.type === 'follow-up' && (!since || a.at.slice(0, 10) >= since)).length;
  const lostLeads = leads.filter((l) => l.stage === 'lost');
  return {
    researched: leads.filter((l) => reached(l.stage, 'researched') || (l.stage === 'lost' && !!l.contactedAt)).length,
    contacted: leads.filter((l) => reached(l.stage, 'contacted') || (l.stage === 'lost' && !!l.contactedAt) || (l.stage === 'hold' && !!l.contactedAt)).length,
    responded: leads.filter((l) => reached(l.stage, 'responded')).length,
    meetings: leads.filter((l) => reached(l.stage, 'meeting')).length,
    proposals: leads.filter((l) => reached(l.stage, 'proposal')).length + opps.filter((o) => ['applied', 'interview', 'won', 'lost'].includes(o.status)).length,
    won: leads.filter((l) => WON.includes(l.stage)).length + opps.filter((o) => o.status === 'won').length,
    lost: lostLeads.length + opps.filter((o) => o.status === 'lost').length,
    connections: contacts.length,
    oppSaved: opps.length,
    oppApplied: opps.filter((o) => ['applied', 'interview', 'won', 'lost'].includes(o.status)).length,
    oppInterview: opps.filter((o) => ['interview', 'won'].includes(o.status)).length,
    oppWon: opps.filter((o) => o.status === 'won').length,
    followUpsDone: followUps,
  };
}

export function revenueBy(s: State, key: 'source' | 'country' | 'service' | 'client'): { label: string; value: number }[] {
  const m: Record<string, number> = {};
  for (const e of s.ledger) if (e.kind === 'income') m[e[key] || 'Not recorded'] = (m[e[key] || 'Not recorded'] ?? 0) + toUSD(e, s.prefs.fxRate);
  return Object.entries(m)
    .map(([label, value]) => ({ label, value }))
    .sort((a, b) => b.value - a.value);
}

export function followUpsDue(s: State, within = 0) {
  const today = todayISO();
  const limit = addDays(today, within);
  const leads = s.leads.filter((l) => l.followUpAt && l.followUpAt <= limit && !['won', 'lost', 'hold'].includes(l.stage));
  const contacts = s.contacts.filter((c) => c.followUpAt && c.followUpAt <= limit);
  return { leads, contacts };
}

export function invoicesDue(s: State, within = 7) {
  const limit = addDays(todayISO(), within);
  return s.invoices.filter((i) => i.amount - i.received - i.withholding > 0.005 && i.dueAt && i.dueAt <= limit);
}

/** Outstanding receivables in USD, using each invoice's recorded rate. */
export function receivables(s: State) {
  return s.invoices.reduce((a, i) => a + toUSD({ currency: i.currency, amount: Math.max(0, i.amount - i.received - i.withholding), fxRate: i.fxRate }, s.prefs.fxRate), 0);
}
