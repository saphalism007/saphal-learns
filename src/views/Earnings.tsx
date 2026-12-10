import { useMemo, useState } from 'react';
import type { CardTxn, Invoice, LedgerEntry, LedgerKind } from '../types';
import { useStore, upsert, uid, removeItem, setState, DEFAULT_CARD_CATEGORIES } from '../lib/store';
import { totals, entriesInMonth, lifetimeIncome, mrr, monthlySeries, revenueBy, cardSummary, toUSD, receivables } from '../lib/metrics';
import { pricing, simulate, clientsForTarget, type PricingInput, type SimInput } from '../lib/calc';
import { todayISO, fmtDate, usd, npr, monthKey, relDay, addDays } from '../lib/format';
import { SERVICES, RATE_NOTE, RATE_SOURCE } from '../content/services';
import { go } from '../lib/router';
import { Page, Header, Card, Icon, Sheet, Text, Num, Area, Select, DateIn, Empty, A, toast, Stat, Section, Bars, HBars, Progress, Note, Tabs, Check, Ext, VBadge } from '../ui/kit';

const KINDS: { value: LedgerKind; label: string }[] = [
  { value: 'income', label: 'Income received' },
  { value: 'platform-fee', label: 'Platform fee' },
  { value: 'bank-charge', label: 'Bank or transfer charge' },
  { value: 'expense', label: 'Business expense' },
  { value: 'tax', label: 'Tax paid' },
];
const CURRENCIES = ['USD', 'NPR', 'GBP', 'AUD', 'EUR', 'CAD', 'AED', 'SGD', 'NZD'].map((c) => ({ value: c, label: c }));

function blankEntry(kind: LedgerKind = 'income', fx = 0): LedgerEntry {
  const now = new Date().toISOString();
  return { id: uid('e'), date: todayISO(), kind, description: '', client: '', source: '', service: '', country: '', currency: 'USD', amount: 0, fxRate: fx, recurring: false, createdAt: now, updatedAt: now };
}

function EntrySheet({ entry, onClose }: { entry: LedgerEntry | null; onClose: () => void }) {
  const [d, setD] = useState<LedgerEntry | null>(entry);
  if (entry && d?.id !== entry.id) setD(entry);
  if (!entry || !d) return null;
  const set = (p: Partial<LedgerEntry>) => setD({ ...d, ...p });
  const other = d.currency !== 'USD' && d.currency !== 'NPR';
  return (
    <Sheet open onClose={onClose} title={KINDS.find((k) => k.value === d.kind)?.label ?? 'Entry'} footer={<><button type="button" className="btn btn-sm" onClick={onClose}>Cancel</button><button type="button" className="btn btn-primary btn-sm" disabled={d.amount <= 0} onClick={() => { upsert('ledger', d); toast('Saved'); onClose(); }}>Save</button></>}>
      <div className="grid grid-cols-2 gap-3">
        <Select label="Type" value={d.kind} onChange={(v) => set({ kind: v })} options={KINDS} className="col-span-2" />
        <DateIn label="Date" value={d.date} onChange={(v) => set({ date: v })} />
        <Select label="Currency" value={d.currency} onChange={(v) => set({ currency: v })} options={CURRENCIES} />
        <Num label="Amount" value={d.amount} onChange={(v) => set({ amount: v })} />
        {d.currency !== 'USD' && <Num label={other ? 'USD per 1 unit' : 'NPR per USD'} value={d.fxRate} onChange={(v) => set({ fxRate: v })} hint={other ? 'From your bank or platform statement' : 'Use the rate you were actually paid at'} />}
        <Text label="Description" value={d.description} onChange={(v) => set({ description: v })} className="col-span-2" />
        {d.kind === 'income' && (
          <>
            <Text label="Client" value={d.client} onChange={(v) => set({ client: v })} />
            <Text label="Country" value={d.country} onChange={(v) => set({ country: v })} />
            <Text label="Source" value={d.source} onChange={(v) => set({ source: v })} hint="Upwork, Fiverr, direct, referral" />
            <Select label="Service" value={d.service} onChange={(v) => set({ service: v })} options={[{ value: '', label: 'Choose' }, ...SERVICES.map((s) => ({ value: s.name, label: s.name }))]} />
            <Check checked={d.recurring} onChange={(v) => set({ recurring: v })} className="col-span-2">Recurring (monthly or retainer work)</Check>
          </>
        )}
        {d.kind !== 'income' && <Text label="Related client or platform" value={d.client} onChange={(v) => set({ client: v })} className="col-span-2" />}
      </div>
      <p className="mt-3 text-xs text-faint">Record only money actually received or paid. Estimates belong in the simulator, not here.</p>
    </Sheet>
  );
}

function Overview({ query }: { query: URLSearchParams }) {
  const s = useStore((x) => x);
  const [editing, setEditing] = useState<LedgerEntry | null>(query.get('add') === 'income' ? blankEntry('income', s.prefs.fxRate) : null);
  const [month, setMonth] = useState(monthKey(todayISO()));
  const [editMs, setEditMs] = useState(false);
  const all = totals(s.ledger, s.prefs.fxRate);
  const mt = totals(entriesInMonth(s.ledger, month), s.prefs.fxRate);
  const m = mrr(s);
  const income = lifetimeIncome(s);
  const series = monthlySeries(s, 12);
  const list = s.ledger.filter((e) => monthKey(e.date) === month).sort((a, b) => (a.date < b.date ? 1 : -1));
  const months = [...new Set([monthKey(todayISO()), ...s.ledger.map((e) => monthKey(e.date))])].sort().reverse();
  const fx = s.prefs.fxRate;
  const goal = s.profile.incomeGoalMonthly;
  return (
    <Page wide>
      <Header title="Earnings" sub="Real money only: what you received, what platforms and banks kept, and what you spent." actions={<><button type="button" className="btn btn-sm" onClick={() => setEditing(blankEntry('expense', fx))}><Icon name="Plus" size={15} /> Expense or fee</button><button type="button" className="btn btn-primary btn-sm" onClick={() => setEditing(blankEntry('income', fx))}><Icon name="Plus" size={15} /> Income</button></>} />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat label="Lifetime gross" value={usd(income)} hint={fx ? npr(income * fx) : 'Set the NRB rate for NPR'} />
        <Stat label="Lifetime net" value={usd(all.net)} hint={`After ${usd(all.fees + all.bank)} fees and charges`} />
        <Stat label="Monthly recurring" value={usd(m.mrr)} hint={goal ? `${Math.round((m.mrr / goal) * 100)}% of USD ${goal} goal` : undefined} />
        <Stat label="Receivables" value={usd(receivables(s))} hint="Invoices not yet paid" />
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <div className="mb-3 flex items-center justify-between"><div className="h3">Last 12 months (USD)</div><span className="text-xs text-faint">Gross, recurring in amber</span></div>
          <Bars data={series.map((x) => ({ label: x.month.slice(2).replace('-', '/'), value: x.gross, value2: x.recurring }))} format={(n) => usd(n)} />
        </Card>
        <Card>
          <div className="flex items-center justify-between"><div className="eyebrow">Milestone</div><button type="button" className="text-sm text-brand" onClick={() => setEditMs(!editMs)}>{editMs ? 'Done' : 'Change'}</button></div>
          {editMs ? (
            <div className="mt-2 space-y-3">
              <Text label="Milestone" value={s.profile.milestoneLabel} onChange={(v) => setState((st) => ({ profile: { ...st.profile, milestoneLabel: v } }))} />
              <Num label="Target (USD lifetime gross)" value={s.profile.milestoneTarget} onChange={(v) => setState((st) => ({ profile: { ...st.profile, milestoneTarget: v } }))} />
              <div className="flex flex-wrap gap-1.5">
                {[100, 500, 1000, 5000, 10000].map((n) => <button key={n} type="button" className="btn btn-sm" onClick={() => setState((st) => ({ profile: { ...st.profile, milestoneTarget: n, milestoneLabel: `Earn USD ${n.toLocaleString('en-US')} through international professional services` } }))}>{n.toLocaleString('en-US')}</button>)}
              </div>
            </div>
          ) : (
            <>
              <div className="mt-1 font-medium">{s.profile.milestoneLabel}</div>
              <div className="mt-3 flex justify-between text-sm"><span className="tabular-nums">{usd(income)}</span><span className="text-muted tabular-nums">{usd(s.profile.milestoneTarget)}</span></div>
              <Progress value={income / (s.profile.milestoneTarget || 1)} tone="amber" className="mt-1.5" />
              {income >= s.profile.milestoneTarget && <Note tone="good" className="mt-3">Reached. Set the next milestone.</Note>}
            </>
          )}
        </Card>
      </div>

      <Section title="Ledger" className="mt-8" actions={<select className="input w-auto" value={month} onChange={(e) => setMonth(e.target.value)} aria-label="Month">{months.map((x) => <option key={x} value={x}>{fmtDate(`${x}-01`, { month: 'long', year: 'numeric' })}</option>)}</select>}>
        <div className="mb-3 grid grid-cols-2 gap-3 sm:grid-cols-5">
          {([['Gross', mt.gross], ['Platform fees', mt.fees], ['Bank charges', mt.bank], ['Net income', mt.net], ['Operating profit', mt.operatingProfit]] as [string, number][]).map(([k, v]) => (
            <div key={k} className="rounded-xl border border-line bg-surface p-3"><div className="text-xs text-muted">{k}</div><div className="font-semibold tabular-nums">{usd(v)}</div></div>
          ))}
        </div>
        {list.length === 0 ? (
          <Empty icon="Wallet" title="Nothing recorded this month" body="When money arrives, record the gross amount, then the platform fee and bank charge as separate lines. Net income is worked out for you." />
        ) : (
          <Card pad={false}>
            <ul className="divide">
              {list.map((e) => (
                <li key={e.id} className="flex items-center gap-3 px-4 py-3 sm:px-5">
                  <button type="button" className="min-w-0 flex-1 text-left" onClick={() => setEditing(e)}>
                    <div className="truncate font-medium">{e.description || e.client || KINDS.find((k) => k.value === e.kind)?.label}</div>
                    <div className="text-sm text-muted">{fmtDate(e.date)} · {KINDS.find((k) => k.value === e.kind)?.label}{e.recurring ? ' · recurring' : ''}{e.source ? ` · ${e.source}` : ''}</div>
                  </button>
                  <div className={`text-right tabular-nums ${e.kind === 'income' ? 'text-good' : ''}`}>
                    {e.kind === 'income' ? '+' : '-'}{e.currency} {e.amount.toLocaleString('en-US', { maximumFractionDigits: 2 })}
                    {e.currency !== 'USD' && <div className="text-xs text-faint">{usd(toUSD(e, fx))}</div>}
                  </div>
                  <button type="button" className="text-faint hover:text-bad" aria-label="Delete" onClick={() => confirm('Delete this entry?') && removeItem('ledger', e.id)}><Icon name="Trash2" size={16} /></button>
                </li>
              ))}
            </ul>
          </Card>
        )}
      </Section>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card><div className="h3 mb-3">Revenue by client</div>{revenueBy(s, 'client').length ? <HBars data={revenueBy(s, 'client').slice(0, 8)} format={(n) => usd(n)} /> : <p className="text-sm text-muted">No income yet.</p>}</Card>
        <Card><div className="h3 mb-3">Revenue by service</div>{revenueBy(s, 'service').length ? <HBars data={revenueBy(s, 'service').slice(0, 8)} format={(n) => usd(n)} /> : <p className="text-sm text-muted">No income yet.</p>}</Card>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-5">
        <A to="/earnings/invoices" className="btn btn-sm"><Icon name="Receipt" size={15} /> Invoices</A>
        <A to="/card" className="btn btn-sm"><Icon name="CreditCard" size={15} /> Dollar Card</A>
        <A to="/pricing" className="btn btn-sm"><Icon name="Calculator" size={15} /> Pricing</A>
        <A to="/simulator" className="btn btn-sm"><Icon name="TrendingUp" size={15} /> Simulator</A>
        <A to="/recurring" className="btn btn-sm"><Icon name="Repeat" size={15} /> Recurring</A>
      </div>
      <Note className="mt-6">Tax: foreign income is taxable in Nepal and must arrive through banking channels. Treatment depends on whether you earn as an individual or through the firm. See <A to="/compliance" className="text-brand underline">Compliance</A> and confirm with IRD before filing.</Note>
      <EntrySheet entry={editing} onClose={() => setEditing(null)} />
    </Page>
  );
}

/* ---------------- Invoices ---------------- */

function blankInvoice(fx: number, n: number): Invoice {
  const now = new Date().toISOString();
  return { id: uid('i'), number: `SA-${new Date().getFullYear()}-${String(n).padStart(3, '0')}`, client: '', country: '', currency: 'USD', fxRate: fx, issuedAt: todayISO(), dueAt: addDays(todayISO(), 15), amount: 0, received: 0, bankCharges: 0, withholding: 0, reference: '', description: '', notes: '', createdAt: now, updatedAt: now };
}

function Invoices() {
  const s = useStore((x) => x);
  const [editing, setEditing] = useState<Invoice | null>(null);
  const [filter, setFilter] = useState<'open' | 'all'>('open');
  const today = todayISO();
  const list = s.invoices.filter((i) => filter === 'all' || i.amount - i.received - i.withholding > 0.005).sort((a, b) => (a.dueAt < b.dueAt ? -1 : 1));
  const recordReceipt = (i: Invoice) => {
    upsert('invoices', { ...i, received: i.amount - i.withholding });
    upsert('ledger', { ...blankEntry('income', i.fxRate || s.prefs.fxRate), date: today, description: `Invoice ${i.number}`, client: i.client, country: i.country, currency: i.currency, amount: i.amount });
    if (i.withholding) upsert('ledger', { ...blankEntry('tax', i.fxRate || s.prefs.fxRate), date: today, description: `Withholding tax on ${i.number}`, client: i.client, currency: i.currency, amount: i.withholding });
    if (i.bankCharges) upsert('ledger', { ...blankEntry('bank-charge', i.fxRate || s.prefs.fxRate), date: today, description: `Bank charges on ${i.number}`, client: i.client, currency: i.currency, amount: i.bankCharges });
    toast('Marked paid and added to the ledger');
  };
  return (
    <Page>
      <Header backTo="/earnings" title="Invoices" sub="Track what you billed, what arrived and what the bank kept. Overdue invoices appear in Today." actions={<button type="button" className="btn btn-primary btn-sm" onClick={() => setEditing(blankInvoice(s.prefs.fxRate, s.invoices.length + 1))}><Icon name="Plus" size={15} /> New invoice</button>} />
      <Tabs value={filter} onChange={setFilter} tabs={[{ value: 'open', label: 'Unpaid' }, { value: 'all', label: 'All', count: s.invoices.length }]} />
      {list.length === 0 ? <Empty icon="Receipt" title={filter === 'open' ? 'No unpaid invoices' : 'No invoices yet'} body="Record each invoice you issue, with its due date. Use your normal invoicing tool to send it." /> : (
        <div className="space-y-2">
          {list.map((i) => {
            const due = i.amount - i.received - i.withholding;
            return (
              <Card key={i.id}>
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <button type="button" className="text-left" onClick={() => setEditing(i)}>
                    <div className="font-medium">{i.client || 'Unnamed client'} <span className="text-faint">{i.number}</span></div>
                    <div className="text-sm text-muted">Issued {fmtDate(i.issuedAt)} · due <span className={due > 0.005 && i.dueAt < today ? 'text-bad' : ''}>{relDay(i.dueAt)}</span></div>
                  </button>
                  <div className="text-right">
                    <div className="font-semibold tabular-nums">{i.currency} {i.amount.toLocaleString('en-US')}</div>
                    <div className="text-xs text-faint">{due > 0.005 ? `${i.currency} ${due.toLocaleString('en-US', { maximumFractionDigits: 2 })} outstanding` : 'Paid'}</div>
                  </div>
                </div>
                {due > 0.005 && <div className="mt-3 flex gap-2"><button type="button" className="btn btn-sm" onClick={() => recordReceipt(i)}><Icon name="Check" size={15} /> Received in full</button><button type="button" className="btn btn-sm" onClick={() => setEditing(i)}>Part payment</button></div>}
              </Card>
            );
          })}
        </div>
      )}
      {editing && (
        <Sheet open onClose={() => setEditing(null)} title={editing.number} footer={<>{s.invoices.some((x) => x.id === editing.id) && <button type="button" className="btn btn-sm btn-danger mr-auto" onClick={() => { if (confirm('Delete this invoice?')) { removeItem('invoices', editing.id); setEditing(null); } }}>Delete</button>}<button type="button" className="btn btn-primary btn-sm" disabled={!editing.client || editing.amount <= 0} onClick={() => { upsert('invoices', editing); setEditing(null); toast('Saved'); }}>Save</button></>}>
          <div className="grid grid-cols-2 gap-3">
            <Text label="Invoice number" value={editing.number} onChange={(v) => setEditing({ ...editing, number: v })} />
            <Text label="Client" value={editing.client} onChange={(v) => setEditing({ ...editing, client: v })} />
            <Text label="Country" value={editing.country} onChange={(v) => setEditing({ ...editing, country: v })} />
            <Select label="Currency" value={editing.currency} onChange={(v) => setEditing({ ...editing, currency: v })} options={CURRENCIES} />
            <DateIn label="Issued" value={editing.issuedAt} onChange={(v) => setEditing({ ...editing, issuedAt: v })} />
            <DateIn label="Due" value={editing.dueAt} onChange={(v) => setEditing({ ...editing, dueAt: v })} />
            <Num label="Amount" value={editing.amount} onChange={(v) => setEditing({ ...editing, amount: v })} />
            <Num label="Received so far" value={editing.received} onChange={(v) => setEditing({ ...editing, received: v })} />
            <Num label="Bank charges" value={editing.bankCharges} onChange={(v) => setEditing({ ...editing, bankCharges: v })} />
            <Num label="Withholding tax deducted" value={editing.withholding} onChange={(v) => setEditing({ ...editing, withholding: v })} />
            {editing.currency !== 'USD' && <Num label={editing.currency === 'NPR' ? 'NPR per USD' : 'USD per 1 unit'} value={editing.fxRate} onChange={(v) => setEditing({ ...editing, fxRate: v })} />}
            <Text label="Bank reference" value={editing.reference} onChange={(v) => setEditing({ ...editing, reference: v })} />
            <Area label="Description" value={editing.description} onChange={(v) => setEditing({ ...editing, description: v })} rows={2} className="col-span-2" />
          </div>
          <p className="mt-3 text-xs text-faint">Keep the bank credit advice (FIRC or equivalent) for each receipt. It proves foreign currency earnings for tax and NRB purposes.</p>
        </Sheet>
      )}
    </Page>
  );
}

/* ---------------- Dollar Card ---------------- */

function Card500() {
  const s = useStore((x) => x);
  const sum = cardSummary(s);
  const [editing, setEditing] = useState<CardTxn | null>(null);
  const [editCats, setEditCats] = useState(false);
  const blank = (): CardTxn => ({ id: uid('c'), date: todayISO(), category: s.cardCategories[0]?.id ?? 'tools', merchant: '', amount: 0, renewsAt: '', outcome: '', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() });
  return (
    <Page>
      <Header backTo="/earnings" title="Dollar Card budget" sub={`Your USD ${sum.budget} for ${s.cardYear}, planned by category. Free tools first; pay only for what produces results.`} actions={<button type="button" className="btn btn-primary btn-sm" onClick={() => setEditing(blank())}><Icon name="Plus" size={15} /> Record spending</button>} />
      <Note className="mb-4">
        NRB allows each Nepali citizen to use up to USD 500 a year on a general dollar card for online payments. Separate, higher limits exist for registered service exporters and IT purchases. <A to="/compliance" className="underline">Details in Compliance</A>. <VBadge status="verify" date="2026-12-10" />
      </Note>
      <Card className="mb-4">
        <div className="flex justify-between text-sm"><span>{usd(sum.spent)} spent</span><span className="text-muted">{usd(sum.remaining)} left</span></div>
        <Progress value={sum.spent / (sum.budget || 1)} tone={sum.spent / (sum.budget || 1) > 0.8 ? 'bad' : 'brand'} className="mt-2" />
      </Card>
      <Card className="mb-4">
        <div className="mb-3 flex items-center justify-between"><div className="h3">Allocation</div><button type="button" className="text-sm text-brand" onClick={() => setEditCats(!editCats)}>{editCats ? 'Done' : 'Edit'}</button></div>
        <div className="space-y-3">
          {s.cardCategories.map((c) => {
            const spent = sum.byCat[c.id] ?? 0;
            return (
              <div key={c.id}>
                {editCats ? (
                  <div className="grid grid-cols-[1fr_110px] gap-2">
                    <input className="input" value={c.label} onChange={(e) => setState((st) => ({ cardCategories: st.cardCategories.map((x) => (x.id === c.id ? { ...x, label: e.target.value } : x)) }))} aria-label="Category" />
                    <input className="input tabular-nums" type="number" value={c.amount} onChange={(e) => setState((st) => ({ cardCategories: st.cardCategories.map((x) => (x.id === c.id ? { ...x, amount: Number(e.target.value) || 0 } : x)) }))} aria-label="Budget" />
                  </div>
                ) : (
                  <>
                    <div className="flex justify-between text-sm"><span>{c.label}</span><span className={`tabular-nums ${spent > c.amount ? 'text-bad' : 'text-muted'}`}>{usd(spent)} / {usd(c.amount)}</span></div>
                    <Progress value={spent / (c.amount || 1)} tone={spent > c.amount ? 'bad' : 'brand'} className="mt-1" />
                  </>
                )}
              </div>
            );
          })}
        </div>
        {editCats && (
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" className="btn btn-sm" onClick={() => setState(() => ({ cardCategories: DEFAULT_CARD_CATEGORIES.map((c) => ({ ...c })) }))}>Reset to default</button>
            <select className="input w-auto" value={s.cardYear} onChange={(e) => setState(() => ({ cardYear: e.target.value }))} aria-label="Year">{[0, 1, 2].map((n) => String(new Date().getFullYear() - 1 + n)).map((y) => <option key={y}>{y}</option>)}</select>
            <span className={`self-center text-sm ${sum.budget > 500 ? 'text-bad' : 'text-muted'}`}>Total {usd(sum.budget)}{sum.budget > 500 ? ', above the USD 500 general card limit' : ''}</span>
          </div>
        )}
      </Card>
      {sum.renewals.length > 0 && <Note tone="warn" className="mb-4">Renewing within 30 days: {sum.renewals.map((r) => `${r.merchant} (${fmtDate(r.renewsAt)})`).join(', ')}. Cancel before the date if it is not earning its cost.</Note>}
      <Section title="Spending">
        {sum.txns.length === 0 ? <Empty icon="CreditCard" title="No card spending recorded" body="Before you pay for anything, check the free option in the Resource library." /> : (
          <Card pad={false}>
            <ul className="divide">
              {sum.txns.sort((a, b) => (a.date < b.date ? 1 : -1)).map((t) => (
                <li key={t.id}>
                  <button type="button" className="flex w-full items-center gap-3 px-4 py-3 text-left sm:px-5" onClick={() => setEditing(t)}>
                    <div className="min-w-0 flex-1"><div className="font-medium">{t.merchant}</div><div className="text-sm text-muted">{fmtDate(t.date)} · {s.cardCategories.find((c) => c.id === t.category)?.label}{t.renewsAt ? ` · renews ${fmtDate(t.renewsAt)}` : ''}</div>{t.outcome && <div className="text-sm text-faint">Result: {t.outcome}</div>}</div>
                    <div className="tabular-nums">{usd(t.amount)}</div>
                  </button>
                </li>
              ))}
            </ul>
          </Card>
        )}
      </Section>
      {editing && (
        <Sheet open onClose={() => setEditing(null)} title="Card spending" footer={<>{s.cardTxns.some((x) => x.id === editing.id) && <button type="button" className="btn btn-sm btn-danger mr-auto" onClick={() => { removeItem('cardTxns', editing.id); setEditing(null); }}>Delete</button>}<button type="button" className="btn btn-primary btn-sm" disabled={!editing.merchant || editing.amount <= 0} onClick={() => { upsert('cardTxns', editing); setEditing(null); toast('Saved'); }}>Save</button></>}>
          <div className="grid grid-cols-2 gap-3">
            <Text label="Paid to" value={editing.merchant} onChange={(v) => setEditing({ ...editing, merchant: v })} placeholder="Upwork Connects, domain, course" />
            <Num label="Amount (USD)" value={editing.amount} onChange={(v) => setEditing({ ...editing, amount: v })} />
            <DateIn label="Date" value={editing.date} onChange={(v) => setEditing({ ...editing, date: v })} />
            <Select label="Category" value={editing.category} onChange={(v) => setEditing({ ...editing, category: v })} options={s.cardCategories.map((c) => ({ value: c.id, label: c.label }))} />
            <DateIn label="Renews on (if subscription)" value={editing.renewsAt} onChange={(v) => setEditing({ ...editing, renewsAt: v })} className="col-span-2" />
            <Area label="What did it produce?" value={editing.outcome} onChange={(v) => setEditing({ ...editing, outcome: v })} rows={2} className="col-span-2" />
          </div>
        </Sheet>
      )}
    </Page>
  );
}

/* ---------------- Pricing ---------------- */

function Pricing() {
  const fx = useStore((s) => s.prefs.fxRate) || 148;
  const [i, setI] = useState<PricingInput>({ staffCostNprMonth: 45000, overheadNprMonth: 15000, productiveHoursMonth: 120, reviewSharePct: 20, ownerHourNpr: 2000, marginPct: 50, platformFeePct: 10, bankFeePct: 2, fxRate: fx, marketLowUsd: 15, marketHighUsd: 35 });
  const r = pricing(i);
  const set = (p: Partial<PricingInput>) => setI({ ...i, ...p });
  return (
    <Page>
      <Header backTo="/earnings" title="Pricing calculator" sub="Your floor comes from your real costs; your price comes from the market and the value you add. Never quote below the floor." />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <div className="grid grid-cols-2 gap-3">
            <Num label="Staff cost (NPR a month)" value={i.staffCostNprMonth} onChange={(v) => set({ staffCostNprMonth: v })} />
            <Num label="Overheads (NPR a month)" value={i.overheadNprMonth} onChange={(v) => set({ overheadNprMonth: v })} />
            <Num label="Productive hours a month" value={i.productiveHoursMonth} onChange={(v) => set({ productiveHoursMonth: v })} />
            <Num label="Your review time (% of staff time)" value={i.reviewSharePct} onChange={(v) => set({ reviewSharePct: v })} />
            <Num label="Value of your hour (NPR)" value={i.ownerHourNpr} onChange={(v) => set({ ownerHourNpr: v })} />
            <Num label="Profit margin %" value={i.marginPct} onChange={(v) => set({ marginPct: v })} />
            <Num label="Platform fee %" value={i.platformFeePct} onChange={(v) => set({ platformFeePct: v })} hint="Upwork 0 to 15%, Fiverr 20%, direct 0%" />
            <Num label="Bank and transfer %" value={i.bankFeePct} onChange={(v) => set({ bankFeePct: v })} />
            <Num label="NPR per USD" value={i.fxRate} onChange={(v) => set({ fxRate: v })} />
            <div />
            <Num label="Market low (USD/hr)" value={i.marketLowUsd} onChange={(v) => set({ marketLowUsd: v })} />
            <Num label="Market high (USD/hr)" value={i.marketHighUsd} onChange={(v) => set({ marketHighUsd: v })} />
          </div>
          <p className="mt-3 text-xs text-faint">{RATE_NOTE} <Ext href={RATE_SOURCE.url}>{RATE_SOURCE.label}</Ext></p>
        </Card>
        <div className="space-y-3">
          <Stat label="Your cost per hour" value={usd(r.costPerHourUsd, 2)} hint={`${npr(r.costPerHourNpr)} before your review time`} />
          <Stat label="Floor rate (break even after fees)" value={`${usd(r.floorUsd, 2)}/hr`} tone="warn" />
          <Stat label="Target rate (with margin, after fees)" value={`${usd(r.targetUsd, 2)}/hr`} tone="good" hint={r.position === 'below-market' ? 'Below the market range: you can charge more.' : r.position === 'above-market' ? 'Above the market range: justify with specialisation and proof, or reduce cost.' : r.position === 'in-market' ? 'Within the market range.' : ''} />
          <Card>
            <div className="h3 mb-2">Monthly package examples at target rate</div>
            <table className="w-full text-sm">
              <tbody>
                {[5, 10, 20, 40].map((h) => <tr key={h} className="border-t border-line first:border-0"><td className="py-1.5">{h} hours a month</td><td className="text-right font-medium tabular-nums">{usd(r.monthlyPackageUsd(h))}</td></tr>)}
              </tbody>
            </table>
            <p className="mt-2 text-xs text-faint">Estimates. Quote fixed monthly fees by volume (transactions, accounts) rather than hours once you know the work.</p>
          </Card>
        </div>
      </div>
    </Page>
  );
}

/* ---------------- Simulator ---------------- */

function Simulator() {
  const goal = useStore((s) => s.profile.incomeGoalMonthly);
  const [i, setI] = useState<SimInput>({ months: 24, startClients: 0, newClientsPerMonth: 0.5, avgMonthlyFeeUsd: 300, churnPctMonthly: 4, feeGrowthPctYearly: 10, costPctOfRevenue: 35, platformFeePct: 5 });
  const rows = useMemo(() => simulate(i), [i]);
  const set = (p: Partial<SimInput>) => setI({ ...i, ...p });
  const last = rows[rows.length - 1];
  const hit = rows.find((r) => r.revenue >= goal);
  return (
    <Page>
      <Header backTo="/earnings" title="Revenue simulator" sub="See what a steady flow of clients adds up to. Illustrative only: real results depend on your work, the market and luck." />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card>
          <div className="space-y-3">
            <Num label="Months to project" value={i.months} onChange={(v) => set({ months: v })} />
            <Num label="Clients today" value={i.startClients} onChange={(v) => set({ startClients: v })} />
            <Num label="New clients a month" value={i.newClientsPerMonth} onChange={(v) => set({ newClientsPerMonth: v })} hint="0.5 means one every two months" />
            <Num label="Average monthly fee (USD)" value={i.avgMonthlyFeeUsd} onChange={(v) => set({ avgMonthlyFeeUsd: v })} />
            <Num label="Clients lost a month %" value={i.churnPctMonthly} onChange={(v) => set({ churnPctMonthly: v })} />
            <Num label="Fee increase a year %" value={i.feeGrowthPctYearly} onChange={(v) => set({ feeGrowthPctYearly: v })} />
            <Num label="Delivery cost % of revenue" value={i.costPctOfRevenue} onChange={(v) => set({ costPctOfRevenue: v })} />
            <Num label="Platform fees %" value={i.platformFeePct} onChange={(v) => set({ platformFeePct: v })} />
          </div>
        </Card>
        <div className="space-y-4 lg:col-span-2">
          <div className="grid grid-cols-2 gap-3">
            <Stat label={`Monthly revenue in month ${last?.month ?? 0}`} value={usd(last?.revenue ?? 0)} hint={`${(last?.clients ?? 0).toFixed(1)} clients`} />
            <Stat label="Cumulative profit" value={usd(last?.cumulative ?? 0)} />
            <Stat label={`Reaching USD ${goal} a month`} value={hit ? `Month ${hit.month}` : 'Not in range'} />
            <Stat label="Clients needed for goal" value={clientsForTarget(goal, i.avgMonthlyFeeUsd)} hint={`at ${usd(i.avgMonthlyFeeUsd)} each`} />
          </div>
          <Card>
            <div className="h3 mb-3">Monthly revenue (USD) <VBadge status="estimate" /></div>
            <Bars data={rows.map((r) => ({ label: String(r.month), value: r.revenue, value2: r.profit > 0 ? r.profit : 0 }))} format={(n) => usd(n)} />
            <div className="mt-2 text-xs text-faint">Revenue, with profit in amber</div>
          </Card>
        </div>
      </div>
    </Page>
  );
}

/* ---------------- Recurring revenue ---------------- */

function Recurring() {
  const s = useStore((x) => x);
  const m = mrr(s);
  const goal = s.profile.incomeGoalMonthly;
  const recurringLeads = s.leads.filter((l) => l.stage === 'recurring');
  return (
    <Page>
      <Header backTo="/earnings" title="Recurring revenue" sub="Monthly recurring revenue (MRR) is what makes the firm stable. It is measured from income you mark as recurring." />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat label={`MRR (${fmtDate(`${m.month}-01`, { month: 'short', year: 'numeric' })})`} value={usd(m.mrr)} />
        <Stat label="Recurring clients" value={Object.keys(m.clients).length} />
        <Stat label="Goal" value={usd(goal)} hint={`${Math.round((m.mrr / (goal || 1)) * 100)}% reached`} />
        <Stat label="Pipeline monthly value" value={usd(s.leads.filter((l) => !['won', 'recurring', 'lost'].includes(l.stage)).reduce((a, l) => a + l.monthly, 0))} hint="Estimates on open leads" />
      </div>
      <Card className="mt-4">
        <div className="h3 mb-3">MRR by client</div>
        {Object.keys(m.clients).length === 0 ? <p className="text-sm text-muted">No recurring income recorded yet. Tick &quot;Recurring&quot; when you record monthly or retainer income.</p> : <HBars data={Object.entries(m.clients).map(([label, value]) => ({ label, value }))} format={(n) => usd(n)} />}
        {Object.keys(m.clients).length > 0 && Math.max(...Object.values(m.clients)) / (m.mrr || 1) > 0.5 && <Note tone="warn" className="mt-3">One client is over half your MRR. Concentration risk: grow other clients before depending on it.</Note>}
      </Card>
      {recurringLeads.length > 0 && (
        <Card className="mt-4">
          <div className="h3 mb-2">Recurring clients in pipeline</div>
          <ul className="space-y-1.5 text-sm">{recurringLeads.map((l) => <li key={l.id}><A to={`/clients/${l.id}`} className="flex justify-between"><span>{l.name}</span><span className="text-muted">{usd(l.monthly)}/mo est.</span></A></li>)}</ul>
        </Card>
      )}
      <Section title="Designing a retainer" className="mt-8">
        <Card>
          <ol className="list-decimal space-y-2 pl-5 text-[15px]">
            <li>Deliver the first project well, then propose the monthly version at handover, while the value is fresh.</li>
            <li>Price by scope (accounts, transactions, deadlines), not hours. State what is included and what costs extra.</li>
            <li>Fix a monthly calendar: books closed by day 10, report by day 12. Reliability is what they pay for.</li>
            <li>Invoice at the start of the month. Review the fee every twelve months.</li>
            <li>Send a short monthly summary: what was done, issues found, what is needed from them.</li>
          </ol>
          <div className="mt-3 flex flex-wrap gap-2">
            <A to="/lesson/pr-mrr" className="btn btn-sm">Lesson: recurring revenue</A>
            <A to="/templates" className="btn btn-sm">Retainer templates</A>
            <A to="/simulator" className="btn btn-sm">Simulator</A>
          </div>
        </Card>
      </Section>
    </Page>
  );
}

export default function Earnings({ parts, query }: { parts: string[]; query: URLSearchParams }) {
  const [a, b] = parts;
  if (a === 'earnings' && b === 'invoices') return <Invoices />;
  if (a === 'card') return <Card500 />;
  if (a === 'pricing') return <Pricing />;
  if (a === 'simulator') return <Simulator />;
  if (a === 'recurring') return <Recurring />;
  if (a === 'earnings') return <Overview query={query} />;
  go('/earnings');
  return null;
}
