/*
  Calculators. Every output is an estimate from the inputs you give. None of
  it is a forecast or a promise of income.
*/

/* ---------------- Pricing ---------------- */

export type PricingInput = {
  staffCostNprMonth: number; // salary of the person doing the work
  overheadNprMonth: number; // rent, software, internet, share of admin
  productiveHoursMonth: number; // billable hours available per month
  reviewSharePct: number; // your review time as a share of staff time
  ownerHourNpr: number; // value of one hour of your own time
  marginPct: number; // profit margin on top of cost
  platformFeePct: number; // marketplace fee, 0 for direct clients
  bankFeePct: number; // bank and transfer cost as a share of payment
  fxRate: number; // NPR per USD
  marketLowUsd: number;
  marketHighUsd: number;
};

export type PricingResult = {
  costPerHourNpr: number;
  costPerHourUsd: number;
  withReviewUsd: number;
  floorUsd: number; // break even after fees
  targetUsd: number; // with margin, after fees
  position: 'below-market' | 'in-market' | 'above-market' | 'unknown';
  monthlyPackageUsd: (hours: number) => number;
};

export function pricing(i: PricingInput): PricingResult {
  const hours = Math.max(1, i.productiveHoursMonth);
  const costPerHourNpr = (i.staffCostNprMonth + i.overheadNprMonth) / hours;
  const reviewNpr = i.ownerHourNpr * (i.reviewSharePct / 100);
  const fx = i.fxRate > 0 ? i.fxRate : 1;
  const costPerHourUsd = costPerHourNpr / fx;
  const withReviewUsd = (costPerHourNpr + reviewNpr) / fx;
  const keep = Math.max(0.01, 1 - i.platformFeePct / 100 - i.bankFeePct / 100);
  const floorUsd = withReviewUsd / keep;
  const targetUsd = (withReviewUsd * (1 + i.marginPct / 100)) / keep;
  let position: PricingResult['position'] = 'unknown';
  if (i.marketLowUsd > 0 && i.marketHighUsd > 0) {
    if (targetUsd < i.marketLowUsd) position = 'below-market';
    else if (targetUsd > i.marketHighUsd) position = 'above-market';
    else position = 'in-market';
  }
  return { costPerHourNpr, costPerHourUsd, withReviewUsd, floorUsd, targetUsd, position, monthlyPackageUsd: (h) => Math.ceil((targetUsd * h) / 5) * 5 };
}

/* ---------------- Revenue simulator ---------------- */

export type SimInput = {
  months: number;
  startClients: number;
  newClientsPerMonth: number;
  avgMonthlyFeeUsd: number;
  churnPctMonthly: number;
  feeGrowthPctYearly: number;
  costPctOfRevenue: number;
  platformFeePct: number;
};

export type SimRow = { month: number; clients: number; revenue: number; fees: number; costs: number; profit: number; cumulative: number };

export function simulate(i: SimInput): SimRow[] {
  const rows: SimRow[] = [];
  let clients = i.startClients;
  let cumulative = 0;
  for (let m = 1; m <= Math.min(60, Math.max(1, i.months)); m++) {
    clients = Math.max(0, clients * (1 - i.churnPctMonthly / 100) + i.newClientsPerMonth);
    const fee = i.avgMonthlyFeeUsd * Math.pow(1 + i.feeGrowthPctYearly / 100, (m - 1) / 12);
    const revenue = clients * fee;
    const fees = revenue * (i.platformFeePct / 100);
    const costs = revenue * (i.costPctOfRevenue / 100);
    const profit = revenue - fees - costs;
    cumulative += profit;
    rows.push({ month: m, clients, revenue, fees, costs, profit, cumulative });
  }
  return rows;
}

/** Clients needed to reach a monthly target at a given fee. */
export function clientsForTarget(targetUsd: number, feeUsd: number): number {
  if (feeUsd <= 0) return 0;
  return Math.ceil(targetUsd / feeUsd);
}

/* ---------------- Opportunity evaluator ---------------- */

export const OPP_FACTORS = [
  { id: 'fit', label: 'Fits your skills and services', weight: 3 },
  { id: 'budget', label: 'Budget covers your floor rate', weight: 3 },
  { id: 'client', label: 'Client quality (verified payment, history, reviews)', weight: 3 },
  { id: 'recurring', label: 'Recurring or long term potential', weight: 2 },
  { id: 'clarity', label: 'Scope is clear and specific', weight: 2 },
  { id: 'competition', label: 'Low competition (few proposals so far)', weight: 2 },
  { id: 'portfolio', label: 'Adds to your portfolio or a target niche', weight: 1 },
  { id: 'risk', label: 'Low risk (lawful, within your licence, no red flags)', weight: 3 },
] as const;

export function evaluateOpportunity(scores: Record<string, number>) {
  let total = 0;
  let max = 0;
  for (const f of OPP_FACTORS) {
    total += (scores[f.id] ?? 0) * f.weight;
    max += 5 * f.weight;
  }
  const pct = max ? total / max : 0;
  const risk = scores.risk ?? 0;
  let verdict: 'pursue' | 'consider' | 'skip';
  if (risk > 0 && risk <= 2) verdict = 'skip';
  else if (pct >= 0.7) verdict = 'pursue';
  else if (pct >= 0.5) verdict = 'consider';
  else verdict = 'skip';
  return { pct, verdict };
}

/* ---------------- Job post analyzer (rule based) ---------------- */

export type Flag = { tone: 'good' | 'warn' | 'bad'; text: string };

export type JobAnalysis = {
  services: string[];
  software: string[];
  budgets: number[];
  hourly: boolean;
  fixed: boolean;
  flags: Flag[];
  score: number; // 0 to 100
  verdict: 'apply' | 'consider' | 'skip';
  questions: string[];
  hooks: string[];
  connectsAdvice: string;
};

const SERVICE_WORDS: [string, RegExp][] = [
  ['Bookkeeping', /\bbookkeep|categori[sz]|data entry|transactions?\b/i],
  ['Bank reconciliation', /reconcil/i],
  ['Accounts payable', /\b(accounts payable|a\/p|bill pay|vendor bills?)\b/i],
  ['Accounts receivable', /\b(accounts receivable|a\/r|invoic(e|ing)|collections?)\b/i],
  ['Financial statements', /financial statements?|balance sheet|p&l|profit and loss|income statement/i],
  ['Month end close', /month[- ]end|close process|closing/i],
  ['Cleanup and catch up', /clean ?up|catch[- ]up|behind on/i],
  ['Payroll', /payroll|gusto|adp\b/i],
  ['Financial modelling', /model(l)?ing|forecast|projection|three[- ]statement|dcf/i],
  ['Management reporting', /management report|kpi|dashboard|board pack/i],
  ['Audit support', /\baudit|working papers?|pbc\b/i],
  ['Tax preparation support', /\btax(es)?\b|1040|1120|1065|vat return|bas\b|sales tax/i],
  ['Consolidation', /consolidat/i],
  ['Inventory', /inventory|cogs|stock count/i],
  ['E-commerce accounting', /shopify|amazon seller|ecommerce|e-commerce|stripe|a2x/i],
  ['Virtual CFO', /\bcfo\b|fractional|controller/i],
];

const SOFTWARE_WORDS: [string, RegExp][] = [
  ['QuickBooks Online', /quickbooks|qbo\b/i],
  ['Xero', /\bxero\b/i],
  ['Excel', /\bexcel\b|spreadsheet/i],
  ['Google Sheets', /google sheets/i],
  ['Power BI', /power ?bi/i],
  ['Zoho Books', /zoho/i],
  ['Sage', /\bsage\b/i],
  ['MYOB', /\bmyob\b/i],
  ['NetSuite', /netsuite/i],
  ['FreshBooks', /freshbooks/i],
  ['Wave', /\bwave\b/i],
  ['Dext', /\bdext\b|receipt bank/i],
  ['Gusto', /\bgusto\b/i],
  ['Bill.com', /bill\.com/i],
];

const RED: [RegExp, string][] = [
  [/telegram|whatsapp|skype me|signal app|contact me (at|on)|email me at/i, 'Asks to move off the platform. This breaks marketplace rules and is a common scam pattern.'],
  [/pay (you )?(outside|directly)|paypal me|western union|gift card|crypto|usdt|bitcoin/i, 'Mentions paying outside the platform or in crypto. Decline: no protection, and it may breach Nepal foreign exchange rules.'],
  [/(send|share) (your )?(bank|card|password|login|id|passport)|verify your identity with/i, 'Asks for personal, bank or login details. Never share these.'],
  [/free (test|sample|trial task)|unpaid (test|trial)|test task.*(free|unpaid)/i, 'Wants free work. Offer a small paid trial instead.'],
  [/check (a|the)? ?(cheque|check)|deposit (a|the) (cheque|check)|overpay/i, 'Cheque or overpayment pattern. Classic fraud.'],
  [/sign (the )?(tax )?returns?|sign off|cpa signature|act as (our|a) cpa|file as (a|our) (cpa|ea)/i, 'Asks you to sign, file or act as a locally licensed professional. Outside your licence abroad: offer preparation support for their licensed reviewer only.'],
  [/(guarantee|guaranteed) (refund|approval|result)/i, 'Asks for guaranteed outcomes. Professional ethics do not allow this.'],
];

const AMBER: [RegExp, string][] = [
  [/urgent|asap|immediately|right away|today only/i, 'Urgent. Fine if genuine, but check that scope and payment are clear before starting.'],
  [/cheap|lowest (price|rate)|tight budget|very small budget|beginners? welcome/i, 'Price focused buyer. Usually poor fit for a CA; apply only if it adds to your portfolio.'],
  [/ongoing|long[- ]term|monthly|retainer|recurring/i, ''],
  [/access to (our|my) (bank|accounts)|full access/i, 'Wants system access. Fine for bookkeeping, but use their user invite, never shared passwords, and confirm a confidentiality agreement.'],
];

const GOOD: [RegExp, string][] = [
  [/ongoing|long[- ]term|monthly|retainer|recurring/i, 'Recurring work signal. Good for monthly revenue.'],
  [/payment (method )?verified/i, 'Payment method verified.'],
  [/\b(cpa|accounting) firm|our firm|our clients/i, 'Likely an accounting firm. Firm relationships are the best long term channel.'],
  [/\bsop|process|checklist|documentation\b/i, 'Process minded client. Mention your review checklist.'],
  [/\b(deliverables?|scope|milestones?)\b/i, 'Mentions scope or deliverables. Easier to quote accurately.'],
];

export function analyzeJob(text: string, opts: { floorUsd?: number; services?: string[] } = {}): JobAnalysis {
  const t = text || '';
  const services = SERVICE_WORDS.filter(([, re]) => re.test(t)).map(([n]) => n);
  const software = SOFTWARE_WORDS.filter(([, re]) => re.test(t)).map(([n]) => n);
  const budgets = [...t.matchAll(/\$\s?(\d{1,3}(?:,\d{3})*(?:\.\d+)?)|(?:usd|us\$)\s?(\d{1,3}(?:,\d{3})*(?:\.\d+)?)/gi)]
    .map((m) => parseFloat((m[1] ?? m[2]).replace(/,/g, '')))
    .filter((n) => isFinite(n) && n > 0);
  const hourly = /\/\s?h(ou)?r|per hour|hourly/i.test(t);
  const fixed = /fixed[- ]price|fixed budget|one[- ]time|project budget/i.test(t);
  const flags: Flag[] = [];
  for (const [re, msg] of RED) if (re.test(t)) flags.push({ tone: 'bad', text: msg });
  for (const [re, msg] of AMBER) if (re.test(t) && msg) flags.push({ tone: 'warn', text: msg });
  for (const [re, msg] of GOOD) if (re.test(t)) flags.push({ tone: 'good', text: msg });

  const wordCount = t.trim().split(/\s+/).filter(Boolean).length;
  if (wordCount > 0 && wordCount < 40) flags.push({ tone: 'warn', text: 'Very short post. Scope is unclear: ask questions before quoting a fixed price.' });
  const proposalsMatch = t.match(/proposals?:?\s*(\d+)\s*(?:to|-)\s*(\d+)|(\d+)\+?\s*proposals/i);
  if (proposalsMatch) {
    const n = parseInt(proposalsMatch[2] ?? proposalsMatch[3] ?? proposalsMatch[1], 10);
    if (n >= 50) flags.push({ tone: 'warn', text: `About ${n} proposals already. Apply only if you are a strong fit and can write a very specific first line.` });
    else if (n < 10) flags.push({ tone: 'good', text: 'Few proposals so far. Early applications get read.' });
  }
  if (opts.floorUsd && hourly && budgets.length) {
    const hi = Math.max(...budgets);
    if (hi < opts.floorUsd) flags.push({ tone: 'bad', text: `Top of budget (USD ${hi}) is below your floor rate (USD ${opts.floorUsd.toFixed(0)}/hr).` });
  }

  let score = 50;
  score += Math.min(20, services.length * 6);
  score += Math.min(10, software.length * 4);
  for (const f of flags) score += f.tone === 'good' ? 6 : f.tone === 'warn' ? -6 : -25;
  score = Math.max(0, Math.min(100, Math.round(score)));
  const hasBad = flags.some((f) => f.tone === 'bad');
  const verdict: JobAnalysis['verdict'] = hasBad && score < 60 ? 'skip' : score >= 65 ? 'apply' : score >= 45 ? 'consider' : 'skip';

  const questions: string[] = [];
  if (!/\b(volume|transactions? (per|a) month|\d+ transactions)\b/i.test(t)) questions.push('Roughly how many transactions a month, and how many bank and card accounts?');
  if (!software.length) questions.push('Which accounting software do you use, and can you invite me as a user?');
  if (!/deadline|by (monday|tuesday|wednesday|thursday|friday|the end)|due/i.test(t)) questions.push('When do you need the first deliverable?');
  if (/clean ?up|catch[- ]up/i.test(t)) questions.push('From which month are the books behind, and is the opening balance reconciled?');
  if (services.includes('Tax preparation support')) questions.push('Who is the licensed preparer who will review and file? I prepare workpapers for their review.');
  questions.push('What does a great result look like to you at the end of the first month?');

  const hooks: string[] = [];
  if (services.length) hooks.push(`Open with their problem: "${services[0]}${software[0] ? ` in ${software[0]}` : ''}" in their own words, then one line on how you would start.`);
  hooks.push('Mention one concrete control you apply (for example a reconciliation tie out or a review checklist), not a list of skills.');
  if (flags.some((f) => /firm/.test(f.text))) hooks.push('Speak to a firm: offer white label preparation with their review, and your confidentiality process.');
  hooks.push('End with one specific question, not "looking forward to hearing from you".');

  const connectsAdvice = verdict === 'skip' ? 'Do not spend Connects on this one.' : verdict === 'consider' ? 'Spend Connects only if you can answer the first question confidently and no red flags apply.' : 'Worth the Connects if you can send within a few hours of posting.';

  return { services, software, budgets, hourly, fixed, flags, score, verdict, questions, hooks, connectsAdvice };
}

/* ---------------- Capacity ---------------- */

export type CapacityClient = { name: string; hoursMonth: number; reviewPct: number };

export function capacity(people: { name: string; hoursMonth: number }[], clients: CapacityClient[], ownerHoursMonth: number) {
  const staffHours = people.reduce((a, p) => a + p.hoursMonth, 0);
  const workHours = clients.reduce((a, c) => a + c.hoursMonth, 0);
  const reviewHours = clients.reduce((a, c) => a + (c.hoursMonth * c.reviewPct) / 100, 0);
  const staffUse = staffHours ? workHours / staffHours : workHours > 0 ? Infinity : 0;
  const ownerUse = ownerHoursMonth ? reviewHours / ownerHoursMonth : reviewHours > 0 ? Infinity : 0;
  return { staffHours, workHours, reviewHours, staffUse, ownerUse, spareStaff: staffHours - workHours, spareOwner: ownerHoursMonth - reviewHours };
}

/* ---------------- Business idea evaluator ---------------- */

export const IDEA_CRITERIA = [
  { id: 'demand', label: 'Clear demand (people already pay for this)' },
  { id: 'fit', label: 'Fits your skills and reputation' },
  { id: 'cost', label: 'Low startup cost' },
  { id: 'time', label: 'Fits your available time' },
  { id: 'recurring', label: 'Recurring revenue potential' },
  { id: 'payments', label: 'Can be paid lawfully into Nepal' },
  { id: 'risk', label: 'Low legal and reputation risk' },
  { id: 'scalable', label: 'Can grow without your hours growing' },
] as const;

export function ideaScore(scores: Record<string, number>) {
  const vals = IDEA_CRITERIA.map((c) => scores[c.id] ?? 0);
  const total = vals.reduce((a, b) => a + b, 0);
  const pct = total / (IDEA_CRITERIA.length * 5);
  const blocker = (scores.payments ?? 5) <= 1 || (scores.risk ?? 5) <= 1;
  return { total, pct, verdict: blocker ? 'Blocked: fix the payment or risk issue first' : pct >= 0.7 ? 'Strong: test it with a small experiment' : pct >= 0.5 ? 'Possible: validate demand before spending' : 'Weak: park it' };
}
