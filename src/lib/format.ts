/*
  Dates and money. Dates are plain YYYY-MM-DD strings in the Asia/Kathmandu
  day, so "today" means the owner's today even when a device is set to
  another zone. Money is formatted in USD or NPR, with NPR in lakh and crore
  grouping.
*/
export const TZ = 'Asia/Kathmandu';

export function todayISO(d: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);
  return parts; // en-CA gives YYYY-MM-DD
}

export function addDays(iso: string, n: number): string {
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + n));
  return dt.toISOString().slice(0, 10);
}

export function daysBetween(a: string, b: string): number {
  const pa = a.split('-').map(Number);
  const pb = b.split('-').map(Number);
  return Math.round((Date.UTC(pb[0], pb[1] - 1, pb[2]) - Date.UTC(pa[0], pa[1] - 1, pa[2])) / 86400000);
}

export function fmtDate(iso: string, opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short', year: 'numeric' }): string {
  if (!iso) return '';
  const [y, m, d] = iso.slice(0, 10).split('-').map(Number);
  if (!y) return iso;
  return new Intl.DateTimeFormat('en-GB', { ...opts, timeZone: 'UTC' }).format(new Date(Date.UTC(y, m - 1, d)));
}

export function relDay(iso: string, today = todayISO()): string {
  if (!iso) return '';
  const n = daysBetween(today, iso.slice(0, 10));
  if (n === 0) return 'today';
  if (n === 1) return 'tomorrow';
  if (n === -1) return 'yesterday';
  if (n < 0) return `${-n} days ago`;
  if (n < 14) return `in ${n} days`;
  return fmtDate(iso);
}

/** Indian and Nepali digit grouping: 12,34,567. */
export function groupLakh(n: number, decimals = 0): string {
  const neg = n < 0;
  const fixed = Math.abs(n).toFixed(decimals);
  const [int, dec] = fixed.split('.');
  let out = int;
  if (int.length > 3) {
    const last3 = int.slice(-3);
    const rest = int.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ',');
    out = `${rest},${last3}`;
  }
  return `${neg ? '-' : ''}${out}${dec ? `.${dec}` : ''}`;
}

export function usd(n: number, decimals?: number): string {
  const d = decimals ?? (Math.abs(n) < 100 && n % 1 !== 0 ? 2 : 0);
  return `USD ${n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d })}`;
}

export function npr(n: number): string {
  return `NPR ${groupLakh(Math.round(n))}`;
}

export function money(n: number, currency: string, decimals?: number): string {
  if (currency === 'NPR') return npr(n);
  if (currency === 'USD') return usd(n, decimals);
  return `${currency} ${n.toLocaleString('en-US', { maximumFractionDigits: decimals ?? 2 })}`;
}

export function pct(n: number, decimals = 0): string {
  if (!isFinite(n)) return 'n/a';
  return `${(n * 100).toFixed(decimals)}%`;
}

export function num(v: string | number): number {
  const n = typeof v === 'number' ? v : parseFloat(String(v).replace(/,/g, ''));
  return isFinite(n) ? n : 0;
}

export function greeting(d: Date = new Date()): string {
  const h = Number(new Intl.DateTimeFormat('en-GB', { timeZone: TZ, hour: 'numeric', hour12: false }).format(d));
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
}

export function monthKey(iso: string): string {
  return iso.slice(0, 7);
}

export function isoWeek(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  const day = date.getUTCDay() || 7;
  date.setUTCDate(date.getUTCDate() + 4 - day);
  const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
  const week = Math.ceil(((date.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
  return `${date.getUTCFullYear()}-W${String(week).padStart(2, '0')}`;
}
