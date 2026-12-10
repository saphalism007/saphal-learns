import type { State } from '../types';
import { toCSV } from './datasets';
import { migrate } from './store';
import { todayISO } from './format';

/*
  Files out and in. Everything happens in the browser: nothing is uploaded.
*/

export function download(filename: string, content: string | Blob, mime = 'text/plain;charset=utf-8') {
  const blob = typeof content === 'string' ? new Blob([content], { type: mime }) : content;
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

export function backupJSON(s: State): string {
  return JSON.stringify({ app: 'saphal-learns', exportedAt: new Date().toISOString(), state: s }, null, 2);
}

export function downloadBackup(s: State, label = 'backup') {
  download(`saphal-learns-${label}-${todayISO()}.json`, backupJSON(s), 'application/json');
}

/** Reads a backup file and returns a validated state, or throws a readable error. */
export function parseBackup(text: string): State {
  let json: unknown;
  try {
    json = JSON.parse(text);
  } catch {
    throw new Error('This file is not valid JSON.');
  }
  const obj = json as { app?: string; state?: unknown };
  const raw = obj && obj.app === 'saphal-learns' && obj.state ? obj.state : json;
  const r = raw as Partial<State>;
  if (!r || typeof r !== 'object' || !r.profile || !Array.isArray(r.leads)) throw new Error('This does not look like a Saphal Learns backup.');
  return migrate(r);
}

export type Table = { name: string; rows: (string | number)[][] };

/** Tables of everything the owner recorded, for CSV and Excel export. */
export function tables(s: State): Table[] {
  return [
    { name: 'Leads', rows: [['Name', 'Country', 'Industry', 'Website', 'Contact person', 'Position', 'Contact info', 'Services', 'Source', 'Stage', 'Priority', 'Value USD', 'Monthly USD', 'Identified', 'Contacted', 'Last contact', 'Follow up', 'Proposal', 'Actual revenue USD', 'Lost reason', 'Notes'], ...s.leads.map((l) => [l.name, l.country, l.industry, l.website, l.contactPerson, l.position, l.contactInfo, l.services, l.source, l.stage, l.priority, l.value, l.monthly, l.identifiedAt, l.contactedAt, l.lastContactAt, l.followUpAt, l.proposal, l.actualRevenue, l.lostReason, l.notes])] },
    { name: 'Contacts', rows: [['Name', 'Organisation', 'Country', 'Position', 'Relationship', 'Website', 'LinkedIn', 'Connected', 'Last contact', 'Follow up', 'Strength', 'Interests', 'Opportunities', 'Referrals', 'Notes'], ...s.contacts.map((c) => [c.name, c.organisation, c.country, c.position, c.relationship, c.website, c.linkedin, c.connectedAt, c.lastContactAt, c.followUpAt, c.strength, c.interests, c.opportunities, c.referrals, c.notes])] },
    { name: 'Opportunities', rows: [['Title', 'Source', 'URL', 'Country', 'Service', 'Budget', 'Contract type', 'Deadline', 'Competition', 'Status', 'Applied', 'Notes'], ...s.opportunities.map((o) => [o.title, o.source, o.url, o.country, o.service, o.budget, o.contractType, o.deadline, o.competition, o.status, o.appliedAt, o.notes])] },
    { name: 'Ledger', rows: [['Date', 'Kind', 'Description', 'Client', 'Source', 'Service', 'Country', 'Currency', 'Amount', 'FX rate', 'Recurring'], ...s.ledger.map((e) => [e.date, e.kind, e.description, e.client, e.source, e.service, e.country, e.currency, e.amount, e.fxRate, e.recurring ? 'Yes' : 'No'])] },
    { name: 'Invoices', rows: [['Number', 'Client', 'Country', 'Currency', 'FX rate', 'Issued', 'Due', 'Amount', 'Received', 'Bank charges', 'Withholding', 'Reference', 'Description', 'Notes'], ...s.invoices.map((i) => [i.number, i.client, i.country, i.currency, i.fxRate, i.issuedAt, i.dueAt, i.amount, i.received, i.bankCharges, i.withholding, i.reference, i.description, i.notes])] },
    { name: 'Dollar Card', rows: [['Date', 'Category', 'Merchant', 'Amount USD', 'Renews', 'Outcome'], ...s.cardTxns.map((t) => [t.date, t.category, t.merchant, t.amount, t.renewsAt, t.outcome])] },
    { name: 'Reviews', rows: [['Period', 'Date', 'Answers'], ...s.reviews.map((r) => [r.period, r.date, Object.entries(r.answers).map(([k, v]) => `${k}: ${v}`).join(' | ')])] },
  ];
}

export function csvFor(t: Table): string {
  return toCSV(t.rows);
}

function xmlEscape(s: string) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/** One Excel workbook (SpreadsheetML 2003), one sheet per table. Opens in Excel, Numbers and LibreOffice. */
export function excelWorkbook(list: Table[]): string {
  const sheets = list
    .map((t) => {
      const rows = t.rows
        .map((r, i) => `<Row>${r.map((v) => (typeof v === 'number' && i > 0 ? `<Cell><Data ss:Type="Number">${v}</Data></Cell>` : `<Cell${i === 0 ? ' ss:StyleID="h"' : ''}><Data ss:Type="String">${xmlEscape(String(v ?? ''))}</Data></Cell>`)).join('')}</Row>`)
        .join('');
      return `<Worksheet ss:Name="${xmlEscape(t.name.slice(0, 31))}"><Table>${rows}</Table></Worksheet>`;
    })
    .join('');
  return `<?xml version="1.0"?><?mso-application progid="Excel.Sheet"?><Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet"><Styles><Style ss:ID="h"><Font ss:Bold="1"/></Style></Styles>${sheets}</Workbook>`;
}

export function downloadExcel(s: State) {
  download(`saphal-learns-records-${todayISO()}.xls`, excelWorkbook(tables(s)), 'application/vnd.ms-excel');
}

/** Word compatible document from HTML. Opens and edits in Word, Pages and Google Docs. */
export function downloadDoc(filename: string, title: string, html: string) {
  const doc = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"><title>${xmlEscape(title)}</title><style>body{font-family:Calibri,Arial,sans-serif;font-size:11pt;line-height:1.45}h1{font-size:18pt}h2{font-size:14pt;margin-top:14pt}table{border-collapse:collapse}td,th{border:1px solid #999;padding:4pt 6pt}</style></head><body>${html}</body></html>`;
  download(filename.endsWith('.doc') ? filename : `${filename}.doc`, doc, 'application/msword');
}

/** Opens a clean print view. Choose "Save as PDF" in the print dialog. */
export function printHTML(title: string, html: string) {
  const w = window.open('', '_blank');
  if (!w) {
    alert('Allow pop-ups for this site to print or save as PDF.');
    return;
  }
  w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>${xmlEscape(title)}</title><style>body{font-family:-apple-system,Segoe UI,Helvetica,Arial,sans-serif;max-width:720px;margin:32px auto;padding:0 24px;color:#111;line-height:1.5;font-size:14px}h1{font-size:24px}h2{font-size:17px;margin-top:24px}table{border-collapse:collapse;width:100%}td,th{border:1px solid #bbb;padding:6px 8px;text-align:left}@media print{body{margin:0}}</style></head><body>${html}<script>window.onload=()=>setTimeout(()=>window.print(),200)</script></body></html>`);
  w.document.close();
}

/** Minimal CSV parser for imports (handles quotes and commas). */
export function parseCSV(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let q = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (q) {
      if (ch === '"' && text[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') q = false;
      else cell += ch;
    } else if (ch === '"') q = true;
    else if (ch === ',') {
      row.push(cell);
      cell = '';
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && text[i + 1] === '\n') i++;
      row.push(cell);
      if (row.some((c) => c.trim())) rows.push(row);
      row = [];
      cell = '';
    } else cell += ch;
  }
  row.push(cell);
  if (row.some((c) => c.trim())) rows.push(row);
  return rows;
}

export function readFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result ?? ''));
    r.onerror = () => reject(r.error);
    r.readAsText(file);
  });
}

export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  }
}
