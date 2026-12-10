/*
  Practice datasets for the Practice Lab. Every company, person and number is
  fictional and generated from a fixed seed, so the same file downloads every
  time and solutions stay valid. Deliberate errors are planted where the lab
  asks you to find them.
*/

function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const r2 = (n: number) => Math.round(n * 100) / 100;

function date(y: number, m: number, d: number) {
  return `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}

export function toCSV(rows: (string | number)[][]): string {
  return rows
    .map((r) =>
      r
        .map((v) => {
          const s = String(v ?? '');
          return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
        })
        .join(','),
    )
    .join('\n');
}

const VENDORS = ['Harbor Office Supply', 'Blue Ridge Utilities', 'Cedar Lane Rent LLC', 'Nimbus Cloud Software', 'Metro Courier Co', 'Pinecrest Insurance', 'Summit Telecom', 'Brightline Marketing', 'Oakfield Fuel', 'Keystone Legal Services'];
const CUSTOMERS = ['Alder & Finch Dental', 'Granite Peak Builders', 'Lumen Yoga Studio', 'Northwind Supplies', 'Redwood Home Care', 'Sable Coffee Roasters', 'Tidewater Logistics', 'Willow Creek Vets'];

function bankrec(): Record<string, string> {
  const r = rng(11);
  const bank: (string | number)[][] = [['Date', 'Description', 'Withdrawal', 'Deposit', 'Balance']];
  const book: (string | number)[][] = [['Date', 'Ref', 'Payee or payer', 'Account', 'Debit', 'Credit']];
  let bal = 18450.0;
  bank.push([date(2026, 10, 1), 'Opening balance', '', '', bal.toFixed(2)]);
  for (let d = 1; d <= 30; d++) {
    if (r() < 0.55) {
      const v = VENDORS[Math.floor(r() * VENDORS.length)];
      const amt = r2(80 + r() * 1800);
      bal -= amt;
      bank.push([date(2026, 10, d), `ACH ${v.toUpperCase()}`, amt.toFixed(2), '', bal.toFixed(2)]);
      book.push([date(2026, 10, d), `CHK${1000 + d}`, v, 'Operating expenses', '', amt.toFixed(2)]);
    }
    if (r() < 0.4) {
      const c = CUSTOMERS[Math.floor(r() * CUSTOMERS.length)];
      const amt = r2(400 + r() * 4200);
      bal += amt;
      bank.push([date(2026, 10, d), `DEPOSIT ${c.toUpperCase()}`, '', amt.toFixed(2), bal.toFixed(2)]);
      book.push([date(2026, 10, d), `INV${2000 + d}`, c, 'Accounts receivable', amt.toFixed(2), '']);
    }
  }
  // Planted reconciling items
  bal -= 35;
  bank.push([date(2026, 10, 31), 'MONTHLY SERVICE FEE', '35.00', '', bal.toFixed(2)]);
  bal += 4.12;
  bank.push([date(2026, 10, 31), 'INTEREST PAID', '', '4.12', bal.toFixed(2)]);
  book.push([date(2026, 10, 30), 'CHK1099', 'Keystone Legal Services', 'Professional fees', '', '1250.00']); // outstanding cheque
  book.push([date(2026, 10, 31), 'DEP', 'Sable Coffee Roasters', 'Accounts receivable', '980.00', '']); // deposit in transit
  book.push([date(2026, 10, 12), 'CHK1012B', 'Metro Courier Co', 'Postage', '', '64.00']); // duplicate posting to find
  return { 'bank-statement-oct-2026.csv': toCSV(bank), 'cash-book-oct-2026.csv': toCSV(book), 'README.txt': 'Fictional company: Lakeside Design Studio LLC (US). Opening book balance equals opening bank balance of 18,450.00. Find: bank fee, interest, one outstanding cheque, one deposit in transit, and one duplicate posting in the cash book.' };
}

function cleanup(): Record<string, string> {
  const r = rng(21);
  const rows: (string | number)[][] = [['Date', 'Description', 'Amount', 'Category (as found)']];
  const cats = ['Uncategorized Expense', 'Ask My Accountant', 'Office Expenses', 'Meals', 'Uncategorized Income', ''];
  for (let i = 0; i < 80; i++) {
    const m = 1 + Math.floor(r() * 6);
    const d = 1 + Math.floor(r() * 28);
    const income = r() < 0.25;
    const who = income ? CUSTOMERS[Math.floor(r() * CUSTOMERS.length)] : VENDORS[Math.floor(r() * VENDORS.length)];
    const amt = r2(income ? 300 + r() * 3000 : -(20 + r() * 900));
    rows.push([date(2026, m, d), who, amt.toFixed(2), cats[Math.floor(r() * cats.length)]]);
  }
  rows.push([date(2026, 3, 15), 'Transfer to Savings', '-5000.00', 'Office Expenses']);
  rows.push([date(2026, 4, 2), 'Owner draw', '-2500.00', 'Meals']);
  rows.push([date(2026, 5, 9), 'Loan payment Summit Bank', '-1200.00', 'Uncategorized Expense']);
  return { 'transactions-jan-jun-2026.csv': toCSV(rows), 'README.txt': 'Fictional: Juniper Events LLC. Six months of transactions with poor categorisation. Re-categorise to a standard chart of accounts, separate transfers, owner draws and loan principal from expenses, and list questions for the client.' };
}

function tb(): Record<string, string> {
  const rows: (string | number)[][] = [['Account code', 'Account name', 'Debit', 'Credit']];
  const lines: [string, string, number, number][] = [
    ['1000', 'Cash at bank', 42350, 0],
    ['1100', 'Accounts receivable', 28600, 0],
    ['1200', 'Inventory', 35400, 0],
    ['1300', 'Prepaid expenses', 3600, 0],
    ['1500', 'Equipment', 64000, 0],
    ['1510', 'Accumulated depreciation', 0, 21500],
    ['2000', 'Accounts payable', 0, 19800],
    ['2100', 'Accrued liabilities', 0, 4200],
    ['2300', 'Sales tax payable', 0, 2600],
    ['2500', 'Bank loan', 0, 40000],
    ['3000', 'Owner capital', 0, 50000],
    ['3100', 'Retained earnings', 0, 31250],
    ['4000', 'Sales', 0, 286400],
    ['5000', 'Cost of goods sold', 171800, 0],
    ['6000', 'Salaries', 62400, 0],
    ['6100', 'Rent', 18000, 0],
    ['6200', 'Utilities', 4300, 0],
    ['6300', 'Marketing', 6900, 0],
    ['6400', 'Depreciation', 8500, 0],
    ['6500', 'Insurance', 3200, 0],
    ['6600', 'Interest expense', 2600, 0],
    ['6700', 'Bank charges', 600, 0],
    ['6800', 'Professional fees', 3500, 0],
  ];
  for (const l of lines) rows.push([l[0], l[1], l[2] || '', l[3] || '']);
  return { 'trial-balance-fy2026.csv': toCSV(rows), 'adjustments.txt': 'Fictional: Northwind Supplies Ltd (UK style, year end 31 Dec 2026).\nAdjustments to post:\n1. Depreciation for December not yet booked: 700.\n2. Accrue December electricity 380.\n3. Prepaid insurance: 1,200 relates to next year.\n4. Closing inventory count is 33,900 (book 35,400).\nPrepare an adjusted trial balance, income statement and balance sheet.' };
}

function ap(): Record<string, string> {
  const r = rng(31);
  const rows: (string | number)[][] = [['Bill no', 'Vendor', 'Bill date', 'Due date', 'Amount', 'Paid', 'Status']];
  for (let i = 1; i <= 40; i++) {
    const v = VENDORS[Math.floor(r() * VENDORS.length)];
    const m = 8 + Math.floor(r() * 4);
    const d = 1 + Math.floor(r() * 28);
    const amt = r2(100 + r() * 3000);
    const paid = r() < 0.6 ? amt : r() < 0.5 ? r2(amt / 2) : 0;
    const due = date(2026, Math.min(12, m + 1), d);
    rows.push([`B-${3000 + i}`, v, date(2026, m, d), due, amt.toFixed(2), paid.toFixed(2), paid >= amt ? 'Paid' : paid > 0 ? 'Part paid' : 'Open']);
  }
  rows.push(['B-3041', 'Harbor Office Supply', '2026-10-14', '2026-11-14', '412.50', '0.00', 'Open']);
  rows.push(['B-3041', 'Harbor Office Supply', '2026-10-14', '2026-11-14', '412.50', '0.00', 'Open']);
  return { 'ap-bills-2026.csv': toCSV(rows), 'README.txt': 'Fictional AP ledger as at 30 Nov 2026. Prepare an aged payables report (current, 1 to 30, 31 to 60, 61 to 90, over 90), find the duplicate bill, and propose a payment run for bills due in the next 14 days.' };
}

function ar(): Record<string, string> {
  const r = rng(41);
  const rows: (string | number)[][] = [['Invoice', 'Customer', 'Invoice date', 'Terms (days)', 'Amount', 'Received']];
  for (let i = 1; i <= 45; i++) {
    const c = CUSTOMERS[Math.floor(r() * CUSTOMERS.length)];
    const m = 6 + Math.floor(r() * 6);
    const amt = r2(250 + r() * 5000);
    const rec = r() < 0.55 ? amt : r() < 0.4 ? r2(amt * 0.5) : 0;
    rows.push([`INV-${5000 + i}`, c, date(2026, m, 1 + Math.floor(r() * 28)), [15, 30, 30, 45][Math.floor(r() * 4)], amt.toFixed(2), rec.toFixed(2)]);
  }
  return { 'ar-invoices-2026.csv': toCSV(rows), 'README.txt': 'Fictional AR ledger. Age receivables at 30 Nov 2026, flag customers over 60 days, and draft a polite collection email for the largest overdue balance.' };
}

function inventory(): Record<string, string> {
  const r = rng(51);
  const rows: (string | number)[][] = [['SKU', 'Item', 'Unit cost', 'System qty', 'Counted qty']];
  const items = ['Ceramic mug', 'Steel bottle', 'Canvas tote', 'Notebook A5', 'Desk lamp', 'Phone stand', 'Cable kit', 'Wall clock', 'Plant pot', 'Throw cushion', 'Coaster set', 'Photo frame'];
  items.forEach((it, i) => {
    const sys = 20 + Math.floor(r() * 200);
    const diff = r() < 0.4 ? Math.floor((r() - 0.6) * 12) : 0;
    rows.push([`SKU-${100 + i}`, it, r2(3 + r() * 40).toFixed(2), sys, sys + diff]);
  });
  return { 'inventory-count-dec-2026.csv': toCSV(rows), 'README.txt': 'Fictional retailer. Compute quantity and value differences at cost, total the adjustment, and write a short note on likely causes and controls.' };
}

function sales(): Record<string, string> {
  const r = rng(61);
  const rows: (string | number)[][] = [['Month', 'Product', 'Units', 'Unit price', 'Unit cost', 'Region']];
  const products = ['Starter plan', 'Team plan', 'Pro plan', 'Onboarding service'];
  const regions = ['North', 'South', 'East', 'West'];
  for (let m = 1; m <= 24; m++) {
    const y = m <= 12 ? 2025 : 2026;
    const mm = ((m - 1) % 12) + 1;
    for (const p of products) {
      for (const reg of regions) {
        const base = { 'Starter plan': 40, 'Team plan': 22, 'Pro plan': 9, 'Onboarding service': 5 }[p] ?? 10;
        const units = Math.max(0, Math.round(base * (1 + m * 0.03) * (0.7 + r() * 0.6)));
        const price = { 'Starter plan': 29, 'Team plan': 99, 'Pro plan': 299, 'Onboarding service': 450 }[p] ?? 50;
        const cost = r2(price * (p === 'Onboarding service' ? 0.55 : 0.18));
        rows.push([`${y}-${String(mm).padStart(2, '0')}`, p, units, price, cost, reg]);
      }
    }
  }
  return { 'sales-2025-2026.csv': toCSV(rows), 'README.txt': 'Fictional subscription business, 24 months by product and region. Use for dashboards, forecasting and modelling labs.' };
}

function fixedassets(): Record<string, string> {
  const rows: (string | number)[][] = [['Asset ID', 'Description', 'Category', 'Acquired', 'Cost', 'Useful life (years)', 'Disposed', 'Proceeds']];
  const list: (string | number)[][] = [
    ['FA-001', 'Delivery van', 'Vehicles', '2022-04-01', 28000, 5, '', ''],
    ['FA-002', 'Office laptops (6)', 'Computers', '2024-01-15', 7800, 3, '', ''],
    ['FA-003', 'Warehouse racking', 'Fixtures', '2021-07-01', 15500, 10, '', ''],
    ['FA-004', 'Forklift', 'Machinery', '2020-03-01', 22000, 8, '2026-06-30', 6500],
    ['FA-005', 'Reception furniture', 'Fixtures', '2023-09-01', 4200, 7, '', ''],
    ['FA-006', 'Server', 'Computers', '2026-02-10', 6400, 4, '', ''],
    ['FA-007', 'Printer repair invoice', 'Computers', '2026-05-05', 480, 3, '', ''],
    ['FA-008', 'Solar panels', 'Fixtures', '2026-08-20', 12500, 15, '', ''],
  ];
  rows.push(...list);
  return { 'fixed-asset-register-2026.csv': toCSV(rows), 'README.txt': 'Fictional company, year end 31 Dec 2026, straight line, monthly proration. Prepare the lead schedule, compute 2026 depreciation and disposal gain or loss, and identify the item that should have been expensed.' };
}

function consol(): Record<string, string> {
  const parent: (string | number)[][] = [['Account', 'Debit', 'Credit'], ['Cash', 52000, ''], ['Receivable from Sub', 18000, ''], ['Investment in Sub', 60000, ''], ['Other assets', 140000, ''], ['Payables', '', 41000], ['Share capital', '', 150000], ['Retained earnings', '', 46000], ['Sales', '', 310000], ['Cost of sales', 205000, ''], ['Expenses', 72000, '']];
  const sub: (string | number)[][] = [['Account', 'Debit', 'Credit'], ['Cash', 21000, ''], ['Other assets', 98000, ''], ['Payable to Parent', '', 18000], ['Other payables', '', 15000], ['Share capital', '', 60000], ['Retained earnings', '', 9000], ['Sales', '', 145000], ['Cost of sales', 92000, ''], ['Expenses', 36000, '']];
  return { 'parent-tb.csv': toCSV(parent), 'subsidiary-tb.csv': toCSV(sub), 'README.txt': 'Fictional group, 100% owned subsidiary acquired at book value on incorporation. During the year Parent sold goods of 25,000 to Sub, all resold outside the group. Eliminate the investment, intercompany balances and intercompany sales.' };
}

function ecom(): Record<string, string> {
  const r = rng(71);
  const orders: (string | number)[][] = [['Order', 'Date', 'Gross', 'Fees', 'Refund', 'Payout ID']];
  let pid = 1;
  for (let d = 1; d <= 30; d++) {
    const n = 2 + Math.floor(r() * 5);
    for (let i = 0; i < n; i++) {
      const gross = r2(25 + r() * 180);
      const fee = r2(gross * 0.029 + 0.3);
      const refund = r() < 0.06 ? gross : 0;
      orders.push([`#${10000 + orders.length}`, date(2026, 11, d), gross.toFixed(2), fee.toFixed(2), refund.toFixed(2), `PO-${pid}`]);
    }
    if (d % 3 === 0) pid++;
  }
  return { 'orders-nov-2026.csv': toCSV(orders), 'README.txt': 'Fictional online store. Group orders by payout, compute net payout (gross less fees less refunds), and prepare one summary journal per payout: debit bank and fees, credit sales, debit refunds.' };
}

const BUILDERS: Record<string, () => Record<string, string>> = { bankrec, cleanup, tb, ap, ar, inventory, sales, fixedassets, consol, ecom };

export function datasetFiles(key: string): Record<string, string> {
  return BUILDERS[key]?.() ?? {};
}

export const DATASET_KEYS = Object.keys(BUILDERS);
