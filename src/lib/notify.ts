import type { State } from '../types';
import { candidates } from './planner';
import { todayISO, addDays } from './format';
import { download } from './export';
import { ROUTINES } from '../content/roadmap';

/*
  Reminders, honestly. A web app without a server cannot wake your phone at a
  set time. What works:
    1. In-app reminders: shown on Home and Today every time you open the app.
    2. A local notification when the app is opened or brought back, if you
       allow notifications (iPhone and iPad: only for the installed app,
       iOS 16.4 or later).
    3. Calendar file (.ics): adds follow-ups and routines to Apple or Google
       Calendar, which then reminds you at the time you choose. This is the
       reliable way to get alerts while the app is closed.
*/

export function notificationsSupported(): boolean {
  return typeof window !== 'undefined' && 'Notification' in window;
}

export async function requestNotifications(): Promise<NotificationPermission | 'unsupported'> {
  if (!notificationsSupported()) return 'unsupported';
  return Notification.requestPermission();
}

const LAST_KEY = 'saphal-learns.lastNotified';

/** Shows at most one summary notification per day, when the app is opened. */
export async function notifyDue(s: State) {
  if (!s.prefs.notifications || !notificationsSupported() || Notification.permission !== 'granted') return;
  const today = todayISO();
  if (localStorage.getItem(LAST_KEY) === today) return;
  const items = candidates(s, today);
  const people = items.filter((i) => i.source === 'followup' || i.source === 'invoice').length;
  const body = people ? `${people} follow-up or invoice item${people > 1 ? 's' : ''} due, ${items.length} tasks in total.` : `${items.length} tasks ready for today.`;
  try {
    const reg = await navigator.serviceWorker?.getRegistration();
    if (reg) await reg.showNotification('Saphal Learns', { body, icon: './icon-192.png', badge: './icon-192.png', tag: 'daily' });
    else new Notification('Saphal Learns', { body, icon: './icon-192.png' });
    localStorage.setItem(LAST_KEY, today);
  } catch {
    /* ignore */
  }
}

function icsDate(iso: string) {
  return iso.replace(/-/g, '');
}

function icsEscape(s: string) {
  return s.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
}

/** RFC 5545 line folding: at most 75 bytes per line, continued with CRLF and a space. */
export function icsFold(line: string): string {
  const enc = new TextEncoder();
  const out: string[] = [];
  let cur = '';
  let bytes = 0;
  for (const ch of line) {
    const n = enc.encode(ch).length;
    const limit = out.length ? 74 : 75; // continuation lines start with a space
    if (bytes + n > limit) {
      out.push(cur);
      cur = '';
      bytes = 0;
    }
    cur += ch;
    bytes += n;
  }
  out.push(cur);
  return out.join('\r\n ');
}

/** First date after today that matches a routine's repeat rule. */
function firstOccurrence(today: string, every: string, weekday = 0): string {
  for (let i = 1; i <= 31; i++) {
    const d = addDays(today, i);
    const dt = new Date(`${d}T00:00:00Z`);
    if (every === 'day') return d;
    if (every === 'week' && dt.getUTCDay() === weekday) return d;
    if (every === 'month' && dt.getUTCDate() === 1) return d;
  }
  return addDays(today, 1);
}

/** Calendar text with follow-ups, invoice due dates and routines, each with an alert at the chosen hour. */
export function buildCalendar(s: State, today = todayISO(), hour = 9, now = new Date()): string {
  const stamp = now.toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  const ev: string[] = [];
  const add = (uid: string, date: string, title: string, desc: string, rrule?: string) => {
    ev.push(
      'BEGIN:VEVENT',
      `UID:${uid}@saphal-learns`,
      `DTSTAMP:${stamp}`,
      `DTSTART;TZID=Asia/Kathmandu:${icsDate(date)}T${String(hour).padStart(2, '0')}0000`,
      `DURATION:PT15M`,
      ...(rrule ? [`RRULE:${rrule}`] : []),
      `SUMMARY:${icsEscape(title)}`,
      `DESCRIPTION:${icsEscape(desc)}`,
      'BEGIN:VALARM',
      'ACTION:DISPLAY',
      `DESCRIPTION:${icsEscape(title)}`,
      'TRIGGER:PT0M',
      'END:VALARM',
      'END:VEVENT',
    );
  };
  for (const l of s.leads) if (l.followUpAt && l.followUpAt >= today && !['won', 'lost'].includes(l.stage)) add(`lead-${l.id}-${l.followUpAt}`, l.followUpAt, `Follow up: ${l.name}`, 'From Saphal Learns. Open the lead, send your follow-up yourself, then log it.');
  for (const c of s.contacts) if (c.followUpAt && c.followUpAt >= today) add(`contact-${c.id}-${c.followUpAt}`, c.followUpAt, `Reconnect: ${c.name}`, 'From Saphal Learns.');
  for (const i of s.invoices) if (i.dueAt && i.dueAt >= today && i.amount - i.received > 0) add(`inv-${i.id}`, i.dueAt, `Invoice due: ${i.client} ${i.number}`, 'Check receipt and record it in Saphal Learns.');
  const dayMap = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'];
  for (const r of ROUTINES) {
    const rule = r.every === 'day' ? 'FREQ=DAILY' : r.every === 'week' ? `FREQ=WEEKLY;BYDAY=${dayMap[r.weekday ?? 0]}` : 'FREQ=MONTHLY;BYMONTHDAY=1';
    add(`routine-${r.id}`, firstOccurrence(today, r.every, r.weekday ?? 0), r.title, `${r.why} Open Saphal Learns, Today.`, rule);
  }
  const tz = ['BEGIN:VTIMEZONE', 'TZID:Asia/Kathmandu', 'BEGIN:STANDARD', 'DTSTART:19860101T000000', 'TZOFFSETFROM:+0530', 'TZOFFSETTO:+0545', 'TZNAME:NPT', 'END:STANDARD', 'END:VTIMEZONE'];
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Saphal Learns//EN', 'CALSCALE:GREGORIAN', 'X-WR-CALNAME:Saphal Learns', ...tz, ...ev, 'END:VCALENDAR'].map(icsFold).join('\r\n') + '\r\n';
}

export function downloadCalendar(s: State, hour = 9) {
  download(`saphal-learns-reminders-${todayISO()}.ics`, buildCalendar(s, todayISO(), hour), 'text/calendar');
}
