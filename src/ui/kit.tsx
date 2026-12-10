import { useEffect, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import * as L from 'lucide-react';
import type { Verification } from '../types';
import { setParent, setScreenTitle, useRoute } from '../lib/router';
import { renderMarkdown } from '../lib/markdown';
import { copyText } from '../lib/export';
import { fmtDate } from '../lib/format';

/* ---------------- Icons: one set (Lucide), referenced by name ---------------- */

const ICONS = {
  House: L.House, ListChecks: L.ListChecks, Map: L.Map, Route: L.Route, NotebookPen: L.NotebookPen, GraduationCap: L.GraduationCap, Layers: L.Layers, BookA: L.BookA, Bookmark: L.Bookmark, BookmarkCheck: L.BookmarkCheck, FlaskConical: L.FlaskConical, MonitorCog: L.MonitorCog, Award: L.Award, Briefcase: L.Briefcase, Search: L.Search, ClipboardList: L.ClipboardList, ScanSearch: L.ScanSearch, Scale: L.Scale, Users: L.Users, Building2: L.Building2, Linkedin: L.Linkedin, CalendarDays: L.CalendarDays, KanbanSquare: L.SquareKanban, ChartColumn: L.ChartColumn, BriefcaseBusiness: L.BriefcaseBusiness, Target: L.Target, LayoutGrid: L.LayoutGrid, Globe: L.Globe, Crosshair: L.Crosshair, FileSignature: L.FilePen, Mail: L.Mail, FolderOpen: L.FolderOpen, MessageSquareWarning: L.MessageSquareWarning, Mic: L.Mic, ShieldCheck: L.ShieldCheck, ListOrdered: L.ListOrdered, FileText: L.FileText, PackageCheck: L.PackageCheck, Gauge: L.Gauge, UserCog: L.UserCog, AppWindow: L.AppWindow, Lightbulb: L.Lightbulb, Coins: L.Coins, Package: L.Package, Newspaper: L.Newspaper, Wallet: L.Wallet, Receipt: L.Receipt, CreditCard: L.CreditCard, Calculator: L.Calculator, TrendingUp: L.TrendingUp, Repeat: L.Repeat, Library: L.Library, Sparkles: L.Sparkles, Settings: L.Settings, Compass: L.Compass, Store: L.Store, MessagesSquare: L.MessagesSquare, Handshake: L.Handshake, Landmark: L.Landmark, BadgeCheck: L.BadgeCheck,
  Check: L.Check, X: L.X, Plus: L.Plus, Trash2: L.Trash2, ChevronRight: L.ChevronRight, ChevronLeft: L.ChevronLeft, ChevronDown: L.ChevronDown, ArrowLeft: L.ArrowLeft, ArrowRight: L.ArrowRight, Clock: L.Clock, Download: L.Download, Upload: L.Upload, Copy: L.Copy, ExternalLink: L.ExternalLink, Moon: L.Moon, Sun: L.Sun, Monitor: L.Monitor, RefreshCw: L.RefreshCw, Bell: L.Bell, CircleAlert: L.CircleAlert, TriangleAlert: L.TriangleAlert, Info: L.Info, Pencil: L.Pencil, Filter: L.Filter, ArrowUpDown: L.ArrowUpDown, Star: L.Star, Send: L.Send, Play: L.Play, RotateCcw: L.RotateCcw, CircleCheck: L.CircleCheck, Circle: L.Circle, Flame: L.Flame, Menu: L.Menu, Calendar: L.Calendar, Link2: L.Link2, FileDown: L.FileDown, Printer: L.Printer, Cloud: L.Cloud, HardDrive: L.HardDrive, Lock: L.Lock, Eye: L.Eye, EyeOff: L.EyeOff, Zap: L.Zap, CircleHelp: L.CircleHelp, GripVertical: L.GripVertical, Archive: L.Archive, SkipForward: L.SkipForward, AlarmClock: L.AlarmClock, Hourglass: L.Hourglass, Inbox: L.Inbox, List: L.List,
} as const;

export type IconName = keyof typeof ICONS;

export function Icon({ name, size = 18, className = '', strokeWidth = 1.8 }: { name: string; size?: number; className?: string; strokeWidth?: number }) {
  const C = ICONS[name as IconName] ?? L.Circle;
  return <C size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" />;
}

/* ---------------- Layout ---------------- */

export function Page({ children, wide = false }: { children: ReactNode; wide?: boolean }) {
  return <div className={`mx-auto w-full ${wide ? 'max-w-6xl' : 'max-w-4xl'} px-4 sm:px-6 lg:px-8 py-5 sm:py-8 fade-in`}>{children}</div>;
}

export function Header({ title, sub, eyebrow, backTo, actions, barTitle }: { title: ReactNode; sub?: ReactNode; eyebrow?: ReactNode; backTo?: string; actions?: ReactNode; barTitle?: string }) {
  // The Back button lives in the top bar of every screen; a Header only says
  // which screen is its parent, for when the screen was opened directly.
  const { path } = useRoute();
  useEffect(() => {
    setParent(path, backTo);
    return () => setParent(path, undefined);
  }, [path, backTo]);
  // The top bar names this screen: the short name given, or the title.
  const name = barTitle ?? (typeof title === 'string' ? title : undefined);
  useEffect(() => {
    setScreenTitle(path, name);
    return () => setScreenTitle(path, undefined);
  }, [path, name]);
  return (
    <header className="mb-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="min-w-0">
          {eyebrow && <div className="eyebrow mb-1">{eyebrow}</div>}
          <h1 className="h1">{title}</h1>
          {sub && <p className="sub mt-1.5 max-w-2xl">{sub}</p>}
        </div>
        {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
      </div>
    </header>
  );
}

export function Section({ title, sub, actions, children, className = '' }: { title?: ReactNode; sub?: ReactNode; actions?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={`mb-8 ${className}`}>
      {(title || actions) && (
        <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
          <div>
            {title && <h2 className="h2">{title}</h2>}
            {sub && <p className="text-sm text-muted mt-0.5">{sub}</p>}
          </div>
          {actions}
        </div>
      )}
      {children}
    </section>
  );
}

export function Card({ children, className = '', pad = true }: { children: ReactNode; className?: string; pad?: boolean }) {
  return <div className={`card ${pad ? 'card-pad' : ''} ${className}`}>{children}</div>;
}

export function Grid({ children, cols = 2, className = '' }: { children: ReactNode; cols?: 2 | 3 | 4; className?: string }) {
  const c = cols === 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : cols === 3 ? 'sm:grid-cols-2 lg:grid-cols-3' : 'sm:grid-cols-2';
  return <div className={`grid grid-cols-1 gap-3 ${c} ${className}`}>{children}</div>;
}

export function Stat({ label, value, hint, tone }: { label: string; value: ReactNode; hint?: ReactNode; tone?: 'good' | 'warn' | 'bad' }) {
  const t = tone === 'good' ? 'text-good' : tone === 'warn' ? 'text-warn' : tone === 'bad' ? 'text-bad' : '';
  return (
    <div className="card card-pad">
      <div className="text-[13px] text-muted">{label}</div>
      <div className={`mt-1 text-[22px] font-semibold tracking-tight tabular-nums ${t}`}>{value}</div>
      {hint && <div className="mt-0.5 text-xs text-faint">{hint}</div>}
    </div>
  );
}

export function Empty({ icon = 'Inbox', title, body, action }: { icon?: string; title: string; body?: ReactNode; action?: ReactNode }) {
  return (
    <div className="card card-pad flex flex-col items-center text-center py-10">
      <div className="mb-3 rounded-full bg-raised p-3 text-faint">
        <Icon name={icon} size={22} />
      </div>
      <div className="h3">{title}</div>
      {body && <p className="mt-1 max-w-md text-sm text-muted">{body}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export function Progress({ value, tone = 'brand', className = '' }: { value: number; tone?: 'brand' | 'amber' | 'good' | 'bad'; className?: string }) {
  const v = Math.max(0, Math.min(1, isFinite(value) ? value : 0));
  const bg = tone === 'amber' ? 'bg-amber' : tone === 'good' ? 'bg-good' : tone === 'bad' ? 'bg-bad' : 'bg-brand';
  return (
    <div className={`h-2 w-full overflow-hidden rounded-full bg-raised border border-line ${className}`} role="progressbar" aria-valuenow={Math.round(v * 100)} aria-valuemin={0} aria-valuemax={100}>
      <div className={`h-full rounded-full ${bg} transition-[width] duration-300`} style={{ width: `${v * 100}%` }} />
    </div>
  );
}

/* ---------------- Labels ---------------- */

const V_LABEL: Record<Verification, { label: string; cls: string; tip: string }> = {
  verified: { label: 'Verified', cls: 'chip-brand', tip: 'Checked against an official or primary source on the date shown.' },
  reported: { label: 'Reported', cls: 'chip-amber', tip: 'Reported by credible secondary sources. Confirm with the official source before relying on it.' },
  verify: { label: 'Verify before use', cls: 'chip-amber', tip: 'Rules or prices change often. Check the official source each time.' },
  general: { label: 'General guidance', cls: '', tip: 'Professional guidance, not a statement of current rules.' },
  estimate: { label: 'Estimate', cls: '', tip: 'An estimate from stated assumptions. Not a guarantee.' },
  illustrative: { label: 'Illustrative', cls: '', tip: 'An example to explain an idea. Not real data.' },
};

export function VBadge({ status, date }: { status?: Verification; date?: string }) {
  if (!status) return null;
  const v = V_LABEL[status];
  return (
    <span className={`chip ${v.cls}`} title={v.tip}>
      {v.label}
      {date && status !== 'general' && status !== 'illustrative' ? ` ${fmtDate(date)}` : ''}
    </span>
  );
}

export function Dots({ n, max = 5, label }: { n: number; max?: number; label?: string }) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`${label ?? ''} ${n} of ${max}`} title={`${n} of ${max}`}>
      {Array.from({ length: max }, (_, i) => (
        <span key={i} className={`h-1.5 w-3 rounded-full ${i < n ? 'bg-brand' : 'bg-line'}`} />
      ))}
    </span>
  );
}

/* ---------------- Links and text ---------------- */

export function A({ to, children, className = '' }: { to: string; children: ReactNode; className?: string }) {
  return (
    <a href={`#${to}`} className={className}>
      {children}
    </a>
  );
}

export function Ext({ href, children, className = '' }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-1 text-brand underline underline-offset-2 decoration-1 ${className}`}>
      {children}
      <Icon name="ExternalLink" size={13} />
    </a>
  );
}

export function Markdown({ src, className = '' }: { src: string; className?: string }) {
  // Only used for the app's own content, never for text the owner typed.
  return <div className={`prose ${className}`} dangerouslySetInnerHTML={{ __html: renderMarkdown(src) }} />;
}

export function CopyBtn({ text, label = 'Copy', className = '' }: { text: string; label?: string; className?: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className={`btn btn-sm ${className}`}
      onClick={async () => {
        if (await copyText(text)) {
          setDone(true);
          setTimeout(() => setDone(false), 1500);
        }
      }}
    >
      <Icon name={done ? 'Check' : 'Copy'} size={15} /> {done ? 'Copied' : label}
    </button>
  );
}

/* ---------------- Form fields ---------------- */

type FieldProps = { label?: string; hint?: ReactNode; className?: string };

export function Field({ label, hint, className = '', children }: FieldProps & { children: ReactNode }) {
  return (
    <label className={`block min-w-0 ${className}`}>
      {label && <span className="label">{label}</span>}
      {children}
      {hint && <span className="mt-1 block text-xs text-faint">{hint}</span>}
    </label>
  );
}

export function Text({ value, onChange, placeholder, type = 'text', ...f }: FieldProps & { value: string; onChange: (v: string) => void; placeholder?: string; type?: string }) {
  return (
    <Field {...f}>
      <input className="input" type={type} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
    </Field>
  );
}

export function Num({ value, onChange, step = 'any', min, ...f }: FieldProps & { value: number; onChange: (v: number) => void; step?: string; min?: number }) {
  const [raw, setRaw] = useState(String(value ?? ''));
  useEffect(() => {
    if (parseFloat(raw) !== value) setRaw(value === 0 && raw === '' ? '' : String(value ?? ''));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);
  return (
    <Field {...f}>
      <input
        className="input tabular-nums"
        inputMode="decimal"
        type="number"
        step={step}
        min={min}
        value={raw}
        onChange={(e) => {
          setRaw(e.target.value);
          const n = parseFloat(e.target.value);
          onChange(isFinite(n) ? n : 0);
        }}
      />
    </Field>
  );
}

export function Area({ value, onChange, rows = 4, placeholder, ...f }: FieldProps & { value: string; onChange: (v: string) => void; rows?: number; placeholder?: string }) {
  return (
    <Field {...f}>
      <textarea className="input" rows={rows} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
    </Field>
  );
}

export function Select<T extends string | number>({ value, onChange, options, ...f }: FieldProps & { value: T; onChange: (v: T) => void; options: { value: T; label: string }[] }) {
  return (
    <Field {...f}>
      <select
        className="input"
        value={String(value)}
        onChange={(e) => {
          const o = options.find((x) => String(x.value) === e.target.value);
          if (o) onChange(o.value);
        }}
      >
        {options.map((o) => (
          <option key={String(o.value)} value={String(o.value)}>
            {o.label}
          </option>
        ))}
      </select>
    </Field>
  );
}

export function DateIn({ value, onChange, ...f }: FieldProps & { value: string; onChange: (v: string) => void }) {
  return (
    <Field {...f}>
      <input className="input" type="date" value={value} onChange={(e) => onChange(e.target.value)} />
    </Field>
  );
}

export function Check({ checked, onChange, children, className = '' }: { checked: boolean; onChange: (v: boolean) => void; children: ReactNode; className?: string }) {
  return (
    <label className={`flex cursor-pointer items-start gap-3 py-2 ${className}`}>
      <input type="checkbox" className="mt-1 h-[18px] w-[18px] shrink-0 accent-[rgb(var(--brand))]" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span className={`text-[15px] ${checked ? 'text-muted line-through decoration-faint' : ''}`}>{children}</span>
    </label>
  );
}

export function Score({ value, onChange, label }: { value: number; onChange: (v: number) => void; label: string }) {
  return (
    <div className="py-2">
      <div className="mb-1.5 text-sm">{label}</div>
      <div className="flex gap-1.5" role="radiogroup" aria-label={label}>
        {[1, 2, 3, 4, 5].map((n) => (
          <button key={n} type="button" role="radio" aria-checked={value === n} onClick={() => onChange(n)} className={`h-11 w-11 rounded-lg border text-sm font-medium ${value === n ? 'bg-brand text-brand-ink border-transparent' : 'border-line bg-surface text-muted hover:bg-raised'}`}>
            {n}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Tabs, sheets, toasts ---------------- */

export function Tabs<T extends string>({ value, onChange, tabs, className = '' }: { value: T; onChange: (v: T) => void; tabs: { value: T; label: string; count?: number }[]; className?: string }) {
  return (
    <div className={`scroll-x no-scrollbar -mx-1 mb-5 ${className}`}>
      <div className="mx-1 inline-flex max-w-[calc(100%-0.5rem)] flex-wrap gap-1 rounded-xl border border-line bg-raised p-1" role="tablist">
        {tabs.map((t) => (
          <button key={t.value} type="button" role="tab" aria-selected={value === t.value} onClick={() => onChange(t.value)} className={`min-h-[36px] whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-medium ${value === t.value ? 'bg-surface text-ink shadow-sm border border-line' : 'text-muted border border-transparent hover:text-ink'}`}>
            {t.label}
            {t.count !== undefined && <span className="ml-1.5 text-faint tabular-nums">{t.count}</span>}
          </button>
        ))}
      </div>
    </div>
  );
}

export function Sheet({ open, onClose, title, children, footer, wide = false }: { open: boolean; onClose: () => void; title: ReactNode; children: ReactNode; footer?: ReactNode; wide?: boolean }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);
  if (!open) return null;
  // Rendered at the top of the page, so nothing on the screen behind it
  // (an animation, a sticky bar) can trap it under the top bar or tabs.
  return createPortal(
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center" role="dialog" aria-modal="true">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className={`relative flex max-h-[92dvh] w-full flex-col rounded-t-2xl border border-line bg-surface shadow-xl sm:rounded-2xl ${wide ? 'sm:max-w-3xl' : 'sm:max-w-xl'} fade-in`}>
        <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3.5">
          <div className="h2 min-w-0 truncate">{title}</div>
          <button type="button" className="btn btn-ghost btn-sm -mr-2" onClick={onClose} aria-label="Close">
            <Icon name="X" />
          </button>
        </div>
        <div className="overflow-y-auto px-5 py-4">{children}</div>
        {footer && <div className="flex flex-wrap justify-end gap-2 border-t border-line px-5 py-3 safe-bottom">{footer}</div>}
      </div>
    </div>,
    document.body,
  );
}

let toastFn: ((m: string) => void) | null = null;
export function toast(message: string) {
  toastFn?.(message);
}

export function Toaster() {
  const [msg, setMsg] = useState('');
  useEffect(() => {
    let t: number | undefined;
    toastFn = (m) => {
      setMsg(m);
      window.clearTimeout(t);
      t = window.setTimeout(() => setMsg(''), 2600);
    };
    return () => {
      toastFn = null;
    };
  }, []);
  if (!msg) return null;
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-24 z-[60] flex justify-center px-4 lg:bottom-8" role="status" aria-live="polite">
      <div className="fade-in rounded-xl bg-ink px-4 py-2.5 text-sm font-medium text-bg shadow-lg">{msg}</div>
    </div>
  );
}

/* ---------------- Charts (plain SVG, no library) ---------------- */

/** '2026-11' as 'Nov', for chart labels. */
export function monthShort(month: string): string {
  const [y, m] = month.split('-').map(Number);
  return new Date(y, (m || 1) - 1, 1).toLocaleString('en', { month: 'short' });
}

export function Bars({ data, format = (n) => String(Math.round(n)), height = 140 }: { data: { label: string; value: number; value2?: number }[]; format?: (n: number) => string; height?: number }) {
  const max = Math.max(1, ...data.map((d) => Math.max(d.value, d.value2 ?? 0)));
  return (
    <div>
      <div className="flex items-end gap-1.5" style={{ height }}>
        {data.map((d) => (
          <div key={d.label} className="group relative flex h-full flex-1 flex-col justify-end" title={`${d.label}: ${format(d.value)}${d.value2 !== undefined ? ` (recurring ${format(d.value2)})` : ''}`}>
            <div className="relative w-full rounded-t-md bg-brand/80" style={{ height: `${(d.value / max) * 100}%`, minHeight: d.value > 0 ? 2 : 0 }}>
              {d.value2 !== undefined && d.value2 > 0 && <div className="absolute bottom-0 w-full rounded-t-md bg-amber" style={{ height: `${(d.value2 / Math.max(d.value, 0.0001)) * 100}%` }} />}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-1.5 flex gap-1.5">
        {data.map((d, i) => (
          // Long runs label every second or third bar so each label stays whole.
          <div key={d.label} className="min-w-0 flex-1 overflow-visible whitespace-nowrap text-center text-xs text-faint">
            {i % Math.ceil(data.length / 12) === 0 ? d.label : ''}
          </div>
        ))}
      </div>
    </div>
  );
}

export function HBars({ data, format = (n) => String(Math.round(n)) }: { data: { label: string; value: number }[]; format?: (n: number) => string }) {
  const max = Math.max(1, ...data.map((d) => d.value));
  return (
    <div className="space-y-2">
      {data.map((d) => (
        <div key={d.label}>
          <div className="flex justify-between text-sm">
            <span className="truncate pr-2">{d.label}</span>
            <span className="tabular-nums text-muted">{format(d.value)}</span>
          </div>
          <div className="mt-1 h-2 rounded-full bg-raised">
            <div className="h-2 rounded-full bg-brand" style={{ width: `${(d.value / max) * 100}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}

/** Simple search box with a clear button. */
export function SearchBox({ value, onChange, placeholder = 'Search', className = '' }: { value: string; onChange: (v: string) => void; placeholder?: string; className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <Icon name="Search" size={17} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-faint" />
      <input className="input pl-9 pr-9" type="search" value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} aria-label={placeholder} />
      {value && (
        <button type="button" className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-faint hover:text-ink" onClick={() => onChange('')} aria-label="Clear">
          <Icon name="X" size={16} />
        </button>
      )}
    </div>
  );
}

/** Hub tile linking to a screen. */
export function Tile({ to, icon, title, desc, meta }: { to: string; icon: string; title: string; desc?: string; meta?: ReactNode }) {
  return (
    <a href={`#${to}`} className="card card-pad group flex items-start gap-3 transition-colors hover:bg-raised">
      <div className="shrink-0 rounded-xl bg-brand-soft p-2.5 text-brand">
        <Icon name={icon} size={20} />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <div className="h3 min-w-0 break-words [hyphens:auto]">{title}</div>
          <Icon name="ChevronRight" size={16} className="shrink-0 text-faint transition-transform group-hover:translate-x-0.5" />
        </div>
        {desc && <p className="mt-0.5 text-sm text-muted">{desc}</p>}
        {meta && <div className="mt-2">{meta}</div>}
      </div>
    </a>
  );
}

export function Note({ tone = 'info', children, className = '' }: { tone?: 'info' | 'warn' | 'bad' | 'good'; children: ReactNode; className?: string }) {
  const styles = { info: 'bg-raised border-line text-muted', warn: 'bg-amber-soft border-transparent text-ink', bad: 'border-bad/40 bg-bad/5 text-ink', good: 'bg-brand-soft border-transparent text-ink' }[tone];
  const icon = { info: 'Info', warn: 'TriangleAlert', bad: 'CircleAlert', good: 'CircleCheck' }[tone];
  return (
    <div className={`flex gap-2.5 rounded-xl border px-3.5 py-3 text-sm ${styles} ${className}`}>
      <Icon name={icon} size={17} className="mt-0.5 shrink-0" />
      <div className="min-w-0">{children}</div>
    </div>
  );
}
