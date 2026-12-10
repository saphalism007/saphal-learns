import { describe, expect, it } from 'vitest';
import type { LedgerEntry, State } from '../src/types';
import { defaultState, mergeStates, migrate } from '../src/lib/store';
import { dayNumber, stageFor, planToday, routineInstanceId, candidates } from '../src/lib/planner';
import { pricing, simulate, clientsForTarget, evaluateOpportunity, OPP_FACTORS, analyzeJob, capacity, ideaScore } from '../src/lib/calc';
import { toUSD, totals, cardSummary } from '../src/lib/metrics';
import { datasetFiles, DATASET_KEYS, toCSV } from '../src/lib/datasets';
import { renderMarkdown } from '../src/lib/markdown';
import { fillTokens } from '../src/views/Docs';
import { PLAN, STAGES } from '../src/content/roadmap';

const stamp = '2026-12-01T00:00:00.000Z';
function entry(p: Partial<LedgerEntry>): LedgerEntry {
  return { id: Math.random().toString(36).slice(2), date: '2026-12-05', kind: 'income', description: '', client: '', source: '', service: '', country: '', currency: 'USD', amount: 0, fxRate: 0, recurring: false, createdAt: stamp, updatedAt: stamp, ...p };
}
function started(startDate: string): State {
  const s = defaultState();
  s.profile.startDate = startDate;
  s.profile.onboarded = true;
  return s;
}

describe('programme planner', () => {
  it('counts day 1 on the start date and maps days to the 7 stages', () => {
    const s = started('2026-12-10');
    expect(dayNumber(s, '2026-12-10')).toBe(1);
    expect(dayNumber(s, '2026-12-19')).toBe(10);
    expect(STAGES).toHaveLength(7);
    expect(stageFor(1).id).toBe(STAGES[0].id);
    expect(stageFor(365).id).toBe(STAGES[6].id);
    expect(stageFor(10_000).id).toBe(STAGES[6].id);
  });

  it('keeps the plan inside the chosen time, except for one urgent item', () => {
    const s = started('2026-11-01');
    for (const m of [15, 30, 60, 120]) {
      const p = planToday(s, m, '2026-12-10');
      const urgent = p.fit.filter((x) => ['followup', 'invoice', 'push'].includes(x.source));
      if (urgent.length === 0) expect(p.used).toBeLessThanOrEqual(m);
      expect(p.fit.length + p.later.length).toBeGreaterThan(0);
    }
  });

  it('puts overdue follow-ups first', () => {
    const s = started('2026-12-01');
    s.leads.push({ id: 'l1', name: 'Fictional Firm LLC', country: 'United States', industry: '', website: '', contactInfo: '', contactPerson: '', position: '', services: '', source: 'Directory', value: 0, monthly: 0, identifiedAt: '2026-12-01', contactedAt: '2026-12-02', lastContactAt: '2026-12-02', followUpAt: '2026-12-08', stage: 'contacted', proposal: '', notes: '', actualRevenue: 0, lostReason: '', priority: 2, activity: [], createdAt: stamp, updatedAt: stamp });
    expect(candidates(s, '2026-12-10')[0].source).toBe('followup');
  });

  it('offers tasks ahead of schedule when there is spare time', () => {
    const s = started('2026-12-10');
    const p = planToday(s, 180, '2026-12-10');
    expect(p.fit.some((x) => x.ahead)).toBe(true);
  });

  it('keys routines by day, Sunday week and month', () => {
    expect(routineInstanceId('rt-upwork-scan', '2026-12-10')).toMatch(/2026-12-10$/);
    // 10 Dec 2026 is a Thursday, so its week starts on Sunday 6 Dec.
    expect(routineInstanceId('rt-weekly-research', '2026-12-10')).toMatch(/2026-12-06$/);
  });

  it('has plan tasks with unique ids inside 365 days', () => {
    const ids = PLAN.map((t) => t.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(PLAN.every((t) => t.day >= 1 && t.day <= 365 && t.minutes > 0)).toBe(true);
  });
});

describe('calculators', () => {
  const base = { staffCostNprMonth: 45000, overheadNprMonth: 15000, productiveHoursMonth: 120, reviewSharePct: 20, ownerHourNpr: 2000, marginPct: 50, platformFeePct: 10, bankFeePct: 2, fxRate: 148, marketLowUsd: 15, marketHighUsd: 35 };

  it('prices floor below target and grosses up for fees', () => {
    const r = pricing(base);
    expect(r.costPerHourNpr).toBe(500);
    expect(r.floorUsd).toBeCloseTo((500 + 400) / 148 / 0.88, 6);
    expect(r.targetUsd).toBeCloseTo(r.floorUsd * 1.5, 6);
    expect(r.position).toBe('below-market');
    expect(r.monthlyPackageUsd(10) % 5).toBe(0);
  });

  it('simulates growth and churn without negatives', () => {
    const rows = simulate({ months: 24, startClients: 0, newClientsPerMonth: 1, avgMonthlyFeeUsd: 300, churnPctMonthly: 5, feeGrowthPctYearly: 0, costPctOfRevenue: 30, platformFeePct: 0 });
    expect(rows).toHaveLength(24);
    expect(rows[0].clients).toBe(1);
    expect(rows[23].clients).toBeLessThan(20);
    expect(rows.every((r) => r.revenue >= 0)).toBe(true);
    expect(clientsForTarget(2000, 300)).toBe(7);
    expect(clientsForTarget(2000, 0)).toBe(0);
  });

  it('skips any opportunity with high risk, whatever the total', () => {
    const all5 = Object.fromEntries(OPP_FACTORS.map((f) => [f.id, 5]));
    expect(evaluateOpportunity(all5).verdict).toBe('pursue');
    expect(evaluateOpportunity({ ...all5, risk: 1 }).verdict).toBe('skip');
  });

  it('flags a risky job post and recognises a good one', () => {
    const bad = analyzeJob('Need cheap bookkeeper, pay $3/hr, please contact me on WhatsApp and do a free test first. Payment outside Upwork.', { floorUsd: 9 });
    expect(bad.verdict).toBe('skip');
    expect(bad.flags.some((f) => f.tone === 'bad')).toBe(true);
    const good = analyzeJob('US CPA firm seeking an experienced bookkeeper for monthly QuickBooks Online reconciliations and month end close for 6 small business clients. Ongoing work, $25 to $35 per hour. Payment verified.', { floorUsd: 9 });
    expect(good.software).toContain('QuickBooks Online');
    expect(good.score).toBeGreaterThan(bad.score);
    expect(good.verdict).not.toBe('skip');
  });

  it('works out capacity and idea scores', () => {
    const c = capacity([{ name: 'A', hoursMonth: 100 }], [{ name: 'X', hoursMonth: 50, reviewPct: 20 }], 20);
    expect(c.staffUse).toBe(0.5);
    expect(c.reviewHours).toBe(10);
    expect(c.ownerUse).toBe(0.5);
    expect(ideaScore({ payments: 1 }).verdict).toMatch(/^Blocked/);
  });
});

describe('money', () => {
  it('converts NPR and other currencies to USD', () => {
    expect(toUSD({ currency: 'USD', amount: 100, fxRate: 0 }, 148)).toBe(100);
    expect(toUSD({ currency: 'NPR', amount: 14800, fxRate: 0 }, 148)).toBe(100);
    expect(toUSD({ currency: 'NPR', amount: 15000, fxRate: 150 }, 148)).toBe(100);
    expect(toUSD({ currency: 'GBP', amount: 100, fxRate: 1.25 }, 148)).toBe(125);
    expect(toUSD({ currency: 'GBP', amount: 100, fxRate: 0 }, 148)).toBe(0);
  });

  it('nets fees and bank charges from gross, and expenses from net', () => {
    const t = totals([entry({ amount: 1000 }), entry({ kind: 'platform-fee', amount: 100 }), entry({ kind: 'bank-charge', amount: 20 }), entry({ kind: 'expense', amount: 80 }), entry({ kind: 'tax', amount: 50 })], 148);
    expect(t).toMatchObject({ gross: 1000, fees: 100, bank: 20, expenses: 80, tax: 50, net: 880, operatingProfit: 800 });
  });

  it('defaults the Dollar Card to the USD 500 split', () => {
    const s = defaultState();
    const c = cardSummary(s);
    expect(c.budget).toBe(500);
    expect(Object.fromEntries(s.cardCategories.map((x) => [x.id, x.amount]))).toMatchObject({ marketplace: 100, branding: 50, education: 100, experiments: 50, tools: 50, reserve: 150 });
  });
});

describe('storage and sync', () => {
  it('migrates unknown or partial input to a full state', () => {
    const s = migrate({ profile: { name: 'Test' } });
    expect(s.schema).toBe(1);
    expect(s.profile.name).toBe('Test');
    expect(Array.isArray(s.leads)).toBe(true);
  });

  it('merges two devices: newest edit wins, deletions stick, nothing else is lost', () => {
    const a = defaultState();
    const b = defaultState();
    const lead = (id: string, name: string, at: string) => ({ ...(migrate({}).leads[0] ?? {}), id, name, country: '', industry: '', website: '', contactInfo: '', contactPerson: '', position: '', services: '', source: '', value: 0, monthly: 0, identifiedAt: '', contactedAt: '', lastContactAt: '', followUpAt: '', stage: 'identified' as const, proposal: '', notes: '', actualRevenue: 0, lostReason: '', priority: 2 as const, activity: [], createdAt: at, updatedAt: at });
    a.leads = [lead('1', 'Old name', '2026-12-01T00:00:00Z'), lead('2', 'Only on A', '2026-12-01T00:00:00Z'), lead('3', 'Deleted on B', '2026-12-01T00:00:00Z')];
    b.leads = [lead('1', 'New name', '2026-12-05T00:00:00Z'), lead('4', 'Only on B', '2026-12-02T00:00:00Z')];
    b.deleted = { '3': '2026-12-03T00:00:00Z' };
    a.updatedAt = '2026-12-01T00:00:00Z';
    b.updatedAt = '2026-12-05T00:00:00Z';
    const m = mergeStates(a, b);
    const names = Object.fromEntries(m.leads.map((l) => [l.id, l.name]));
    expect(names).toEqual({ '1': 'New name', '2': 'Only on A', '4': 'Only on B' });
    expect(mergeStates(b, a).leads.map((l) => l.id).sort()).toEqual(['1', '2', '4']);
  });
});

describe('practice datasets', () => {
  it('builds every dataset deterministically with fictional data', () => {
    for (const key of DATASET_KEYS) {
      const one = datasetFiles(key);
      const two = datasetFiles(key);
      expect(Object.keys(one).length).toBeGreaterThan(0);
      expect(one).toEqual(two);
      for (const text of Object.values(one)) expect(text.length).toBeGreaterThan(20);
    }
    expect(toCSV([['a', 'b,c'], [1, 'say "hi"']])).toBe('a,"b,c"\n1,"say ""hi"""');
  });
});

describe('text safety', () => {
  it('escapes HTML and drops unsafe link schemes', () => {
    const html = renderMarkdown('Hi <script>x</script> [bad](javascript:alert(1)) [ok](#/today) [web](https://example.com)');
    expect(html).not.toContain('<script>');
    expect(html).not.toContain('javascript:');
    expect(html).toContain('href="#/today"');
    expect(html).toContain('target="_blank"');
  });

  it('fills profile tokens and leaves unknown ones', () => {
    const p = defaultState().profile;
    expect(fillTokens('{{firm}} in {{city}} {{unknown}}', p)).toBe(`${p.firm} in ${p.city} {{unknown}}`);
  });
});

describe('built-in owner details', () => {
  it('fill empty fields once and never overwrite what was typed', async () => {
    const { migrate, defaultState } = await import('../src/lib/store');
    const { OWNER } = await import('../src/content/owner');
    const fresh = defaultState();
    expect(fresh.profile.email).toBe(OWNER.email);
    expect(fresh.profile.yearsExperience).toBe(8);

    const old = { profile: { ...fresh.profile, email: '', website: '', linkedin: '', phone: undefined, summary: undefined, city: 'Lalitpur', yearsExperience: 5, staff: 4 } };
    delete (old as { ownerSeed?: number }).ownerSeed;
    const m = migrate(old);
    expect(m.profile.email).toBe(OWNER.email);
    expect(m.profile.linkedin).toBe(OWNER.linkedin);
    expect(m.profile.phone).toBe(OWNER.phone);
    expect(m.profile.city).toBe('Lalitpur');
    expect(m.profile.yearsExperience).toBe(8);
    expect(m.profile.staff).toBe(4);
    expect(m.ownerSeed).toBe(1);

    // After the one-time fill, a field cleared on purpose stays cleared.
    const cleared = migrate({ ...m, profile: { ...m.profile, phone: '' } });
    expect(cleared.profile.phone).toBe('');
  });
});

describe('calendar export', () => {
  it('writes a valid, folded calendar with escaped text and aligned routines', async () => {
    const { buildCalendar } = await import('../src/lib/notify');
    const s = defaultState();
    s.leads = [{ ...(s.leads[0] ?? {}), id: 'l1', name: 'Fictional Firm; Ltd, Sydney', stage: 'contacted', followUpAt: '2026-12-12' } as State['leads'][number]];
    const ics = buildCalendar(s, '2026-12-10', 9, new Date('2026-12-10T03:00:00Z'));
    expect(ics.startsWith('BEGIN:VCALENDAR\r\n')).toBe(true);
    expect(ics.endsWith('END:VCALENDAR\r\n')).toBe(true);
    expect(ics.replace(/\r\n/g, '')).not.toMatch(/[\r\n]/);
    for (const line of ics.split('\r\n')) expect(new TextEncoder().encode(line).length).toBeLessThanOrEqual(75);
    const unfolded = ics.replace(/\r\n /g, '');
    expect(unfolded).toContain('SUMMARY:Follow up: Fictional Firm\\; Ltd\\, Sydney');
    expect(unfolded).toContain('DTSTART;TZID=Asia/Kathmandu:20261212T090000');
    expect(unfolded.match(/BEGIN:VEVENT/g)?.length).toBe(unfolded.match(/END:VEVENT/g)?.length);
    // Every weekly or monthly routine starts on a day its rule produces.
    const events = unfolded.split('BEGIN:VEVENT').slice(1);
    const days = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'];
    for (const e of events) {
      const rule = e.match(/RRULE:(.+)/)?.[1];
      if (!rule) continue;
      const [, y, m, d] = e.match(/DTSTART;TZID=Asia\/Kathmandu:(\d{4})(\d{2})(\d{2})/)!;
      const date = new Date(Date.UTC(+y, +m - 1, +d));
      const byday = rule.match(/BYDAY=(\w\w)/)?.[1];
      if (byday) expect(days[date.getUTCDay()]).toBe(byday);
      if (rule.includes('BYMONTHDAY=1')) expect(date.getUTCDate()).toBe(1);
    }
  });
});

describe('Obsidian links', () => {
  it('encode vault, folder, title and content so Obsidian reads them back exactly', async () => {
    const { obsidianNewUrl, obsidianOpenUrl } = await import('../src/lib/obsidian');
    const content = '# Notes & ideas\n\nRate: USD 25+ per hour; 50% upfront?\nLink: https://example.com/a?b=c#d';
    const url = obsidianNewUrl('Saphal Knowledge Universe', '2026-12-10 Lesson - Pricing', content);
    expect(url.startsWith('obsidian://new?')).toBe(true);
    expect(url).not.toContain('+');
    expect(url).not.toMatch(/\s/);
    const params = Object.fromEntries(url.slice('obsidian://new?'.length).split('&').map((kv) => kv.split('=').map(decodeURIComponent)));
    expect(params.vault).toBe('Saphal Knowledge Universe');
    expect(params.file).toBe('Saphal Learns/2026-12-10 Lesson - Pricing');
    expect(params.content).toBe(content);
    expect(obsidianOpenUrl('Saphal CA Intelligence')).toBe('obsidian://open?vault=Saphal%20CA%20Intelligence&file=Saphal%20Learns%2FSaphal%20Learns%20Home');
  });
});

describe('version reconciliation', () => {
  it('matches on version and build code, and reads older servers by version', async () => {
    const { sameBuild, versionLabel } = await import('../src/lib/update');
    const running = { version: '1.2.0', build: 'abc1234' };
    expect(sameBuild(running, { version: '1.2.0', build: 'abc1234' })).toBe(true);
    expect(sameBuild(running, { version: '1.2.0', build: 'def5678' })).toBe(false);
    expect(sameBuild(running, { version: '1.2.1', build: 'abc1234' })).toBe(false);
    expect(sameBuild(running, { version: '1.2.0', build: null })).toBe(true);
    expect(sameBuild(running, { version: null, build: null })).toBe(true);
    expect(versionLabel('1.2.0', 'abc1234')).toBe('1.2.0 (abc1234)');
    expect(versionLabel(null, null)).toBe('unknown');
  });
});
