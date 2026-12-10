import { useRef, useState } from 'react';
import type { Profile, Prefs } from '../types';
import { useStore, setState, getState, replaceState, mergeStates, defaultState, storageMode, lastSaveError } from '../lib/store';
import { downloadBackup, parseBackup, readFile, downloadExcel, tables, csvFor, download } from '../lib/export';
import { refreshFx } from '../lib/fx';
import { requestNotifications, notificationsSupported, downloadCalendar } from '../lib/notify';
import { VAULTS, obsidianOpenUrl, obsidianNewUrl, exportAllMarkdown } from '../lib/obsidian';
import { AI_MODELS, aiEnabled, askClaude, contextSummary } from '../lib/ai';
import { useUpdate, versionLabel, checkForUpdate, updateNow } from '../lib/update';
import { fmtDate, todayISO } from '../lib/format';
import { go } from '../lib/router';
import { ProfileForm } from './Onboarding';
import { Page, Header, Card, Tabs, Select, Num, Text, Icon, Note, toast, Section, Ext, Check } from '../ui/kit';

type Tab = 'profile' | 'prefs' | 'data' | 'obsidian' | 'ai' | 'about';

function ProfileTab() {
  const p = useStore((s) => s.profile);
  const set = (patch: Partial<Profile>) => setState((s) => ({ profile: { ...s.profile, ...patch } }));
  return (
    <Card>
      <ProfileForm p={p} set={set} />
      <div className="mt-6 border-t border-line pt-4">
        <button type="button" className="btn btn-sm" onClick={() => { set({ onboarded: false }); go('/'); }}>
          Run the welcome setup again
        </button>
      </div>
    </Card>
  );
}

function PrefsTab() {
  const prefs = useStore((s) => s.prefs);
  const set = (patch: Partial<Prefs>) => setState((s) => ({ prefs: { ...s.prefs, ...patch } }));
  const [busy, setBusy] = useState(false);
  const fx = async () => {
    setBusy(true);
    try {
      const r = await refreshFx();
      toast(`NRB rate for ${fmtDate(r.date)}: buy ${r.buy.toFixed(2)}, sell ${r.sell.toFixed(2)}`);
    } catch (e) {
      toast(`Could not reach NRB: ${(e as Error).message}`);
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="space-y-4">
      <Card>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Select label="Appearance" value={prefs.theme} onChange={(v) => set({ theme: v })} options={[{ value: 'system', label: 'Match device' }, { value: 'light', label: 'Light' }, { value: 'dark', label: 'Dark' }]} />
          <Select label="Show money in" value={prefs.currency} onChange={(v) => set({ currency: v })} options={[{ value: 'USD', label: 'US dollars' }, { value: 'NPR', label: 'Nepali rupees' }]} />
          <Num label="Default daily minutes" value={prefs.defaultMinutes} onChange={(v) => set({ defaultMinutes: v })} />
          <div>
            <span className="label">Nepali terms</span>
            <Check checked={prefs.nepali} onChange={(v) => set({ nepali: v })}>Show Nepali translations of key terms</Check>
          </div>
        </div>
        <p className="mt-3 text-xs text-faint">Time zone: Asia/Kathmandu. Dates and "today" follow Nepal time on every device.</p>
      </Card>
      <Card>
        <div className="h3">USD to NPR rate</div>
        <p className="mt-1 text-sm text-muted">Used to show NPR equivalents and to convert NPR entries. Fetched from Nepal Rastra Bank&apos;s official forex API (buying rate). You can also type it.</p>
        <div className="mt-3 flex flex-wrap items-end gap-3">
          <div className="w-40">
            <Num label="NPR per USD" value={prefs.fxRate} onChange={(v) => set({ fxRate: v, fxDate: todayISO() })} />
          </div>
          <button type="button" className="btn" onClick={fx} disabled={busy}>
            <Icon name="RefreshCw" size={16} /> {busy ? 'Fetching' : 'Get NRB rate'}
          </button>
          {prefs.fxDate && <span className="pb-3 text-sm text-faint">Rate date {fmtDate(prefs.fxDate)}</span>}
        </div>
        <div className="mt-2 text-xs"><Ext href="https://www.nrb.org.np/forex/">NRB forex page</Ext></div>
      </Card>
      <Card>
        <div className="h3">Reminders</div>
        <p className="mt-1 text-sm text-muted">
          A web app cannot wake your phone without a server. Saphal Learns shows due items every time you open it, can show one notification when you open the app, and can export a calendar file so Apple or Google Calendar alerts you while the app is closed.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            className="btn btn-sm"
            disabled={!notificationsSupported()}
            onClick={async () => {
              const r = await requestNotifications();
              set({ notifications: r === 'granted' });
              toast(r === 'granted' ? 'Notifications on' : r === 'unsupported' ? 'Not supported here. On iPhone, install the app first.' : 'Notifications were not allowed');
            }}
          >
            <Icon name="Bell" size={15} /> {prefs.notifications ? 'Notifications on' : 'Allow notifications'}
          </button>
          {prefs.notifications && (
            <button type="button" className="btn btn-sm" onClick={() => set({ notifications: false })}>
              Turn off
            </button>
          )}
          <button type="button" className="btn btn-sm" onClick={() => downloadCalendar(getState())}>
            <Icon name="Calendar" size={15} /> Add reminders to calendar (.ics)
          </button>
        </div>
        <p className="mt-2 text-xs text-faint">The calendar file includes routines, follow-ups and invoice due dates as of now. Export again after adding new follow-ups. Importing twice may create duplicates in some calendars.</p>
      </Card>
    </div>
  );
}

function DataTab() {
  const s = useStore((x) => x);
  const restoreRef = useRef<HTMLInputElement>(null);
  const mergeRef = useRef<HTMLInputElement>(null);
  const [confirmReset, setConfirmReset] = useState('');
  const backup = () => {
    downloadBackup(getState());
    setState(() => ({ lastBackupAt: new Date().toISOString() }));
    toast('Backup downloaded');
  };
  const onFile = async (file: File | undefined, mode: 'restore' | 'merge') => {
    if (!file) return;
    try {
      const incoming = parseBackup(await readFile(file));
      if (mode === 'restore') {
        if (!confirm('Replace everything on this device with the backup? Download a backup of the current data first if unsure.')) return;
        replaceState(incoming);
        toast('Backup restored');
      } else {
        replaceState(mergeStates(getState(), incoming));
        toast('Merged. Newer edits kept, nothing deleted unless deleted on purpose.');
      }
    } catch (e) {
      toast((e as Error).message);
    }
  };
  const count = s.leads.length + s.contacts.length + s.opportunities.length + s.ledger.length + s.invoices.length + s.cardTxns.length + s.reviews.length;
  return (
    <div className="space-y-4">
      <Note>
        <b>Where your data lives.</b> Everything you record is stored in this browser on this device ({storageMode === 'indexeddb' ? 'IndexedDB' : storageMode === 'localstorage' ? 'local storage' : 'memory only, not saved'}). It is not sent to GitHub or any server. The app&apos;s code is hosted on GitHub Pages; your records are not. Backups are files you control.
      </Note>
      {lastSaveError && <Note tone="bad">The last save failed: {lastSaveError}. Download a backup now.</Note>}
      <Card>
        <div className="h3">Backup and restore</div>
        <p className="mt-1 text-sm text-muted">{count} records. Last backup: {s.lastBackupAt ? fmtDate(s.lastBackupAt.slice(0, 10)) : 'never'}.</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" className="btn btn-primary btn-sm" onClick={backup}>
            <Icon name="Download" size={15} /> Download backup (JSON)
          </button>
          <button type="button" className="btn btn-sm" onClick={() => restoreRef.current?.click()}>
            <Icon name="Upload" size={15} /> Restore from backup
          </button>
          <input ref={restoreRef} type="file" accept="application/json,.json" className="hidden" onChange={(e) => { void onFile(e.target.files?.[0], 'restore'); e.target.value = ''; }} />
        </div>
      </Card>
      <Card>
        <div className="h3">Sync between your Mac, iPad and iPhone</div>
        <p className="mt-1 text-sm text-muted">Free, private sync through your own iCloud Drive. No account or server needed.</p>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm">
          <li>On the device with the newest changes, tap <b>Download backup</b> and save it to iCloud Drive (for example a folder named Saphal Learns).</li>
          <li>On the other device, tap <b>Merge from a backup</b> and pick that file.</li>
          <li>Merging keeps the newer version of every record and never deletes anything you did not delete on purpose.</li>
        </ol>
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" className="btn btn-sm" onClick={() => mergeRef.current?.click()}>
            <Icon name="RefreshCw" size={15} /> Merge from a backup
          </button>
          <input ref={mergeRef} type="file" accept="application/json,.json" className="hidden" onChange={(e) => { void onFile(e.target.files?.[0], 'merge'); e.target.value = ''; }} />
        </div>
        <p className="mt-2 text-xs text-faint">Automatic cloud sync would need a paid or self hosted server and an account. It is not set up, by design, to keep costs at zero and data private.</p>
      </Card>
      <Card>
        <div className="h3">Export for Excel and other tools</div>
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" className="btn btn-sm" onClick={() => downloadExcel(getState())}>
            <Icon name="FileDown" size={15} /> Excel workbook (all records)
          </button>
          {tables(s).map((t) => (
            <button key={t.name} type="button" className="btn btn-sm" onClick={() => download(`saphal-learns-${t.name.toLowerCase().replace(/\s+/g, '-')}-${todayISO()}.csv`, csvFor(t), 'text/csv')}>
              {t.name} CSV
            </button>
          ))}
        </div>
      </Card>
      <Card>
        <div className="h3 text-bad">Erase all data on this device</div>
        <p className="mt-1 text-sm text-muted">Removes every record from this browser. This cannot be undone. Type ERASE to confirm.</p>
        <div className="mt-3 flex flex-wrap items-end gap-2">
          <div className="w-40">
            <Text value={confirmReset} onChange={setConfirmReset} placeholder="ERASE" />
          </div>
          <button
            type="button"
            className="btn btn-danger btn-sm mb-[2px]"
            disabled={confirmReset !== 'ERASE'}
            onClick={() => {
              downloadBackup(getState(), 'before-erase');
              replaceState(defaultState());
              setConfirmReset('');
              toast('Erased. A backup of the old data was downloaded first.');
            }}
          >
            Erase (downloads a backup first)
          </button>
        </div>
      </Card>
    </div>
  );
}

function ObsidianTab() {
  const home = `# Saphal Learns\n\nNotes sent from the Saphal Learns app land in this folder.\n\n- App: https://saphalism007.github.io/saphal-learns/\n- Lesson notes, reviews and research notes are created here with the date first.\n- Saphal Learns never reads or changes other notes in this vault.\n`;
  return (
    <div className="space-y-4">
      <Note>
        Your three Obsidian vaults live in iCloud Drive. Saphal Learns sends notes to them with Obsidian&apos;s own links: it opens Obsidian and creates a new note inside a <b>Saphal Learns</b> folder. It never reads your vaults and never edits existing notes. Requires Obsidian on the same device.
      </Note>
      {VAULTS.map((v) => (
        <Card key={v.id}>
          <div className="h3">{v.id}</div>
          <p className="mt-0.5 text-sm text-muted">{v.use}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <a className="btn btn-sm" href={obsidianOpenUrl(v.id)}>
              <Icon name="ExternalLink" size={15} /> Open Saphal Learns home
            </a>
            <a className="btn btn-sm" href={obsidianNewUrl(v.id, 'Saphal Learns Home', home)}>
              <Icon name="Plus" size={15} /> Create home note
            </a>
          </div>
        </Card>
      ))}
      <Card>
        <div className="h3">Export everything as Markdown</div>
        <p className="mt-1 text-sm text-muted">Lesson notes, reviews, journal and a pipeline table in one .md file. Save it into a vault&apos;s Saphal Learns folder.</p>
        <button type="button" className="btn btn-sm mt-3" onClick={() => exportAllMarkdown(getState())}>
          <Icon name="FileDown" size={15} /> Download Markdown
        </button>
      </Card>
      <p className="text-sm text-muted">Send a single lesson note from any lesson page with &quot;Send to Obsidian&quot;.</p>
    </div>
  );
}

function AiTab() {
  const prefs = useStore((s) => s.prefs);
  const set = (patch: Partial<Prefs>) => setState((s) => ({ prefs: { ...s.prefs, ...patch } }));
  const [show, setShow] = useState(false);
  const [status, setStatus] = useState('');
  const test = async () => {
    setStatus('Testing');
    try {
      const r = await askClaude(getState(), [{ role: 'user', text: 'Reply with one short sentence confirming you can help me find international accounting clients.' }], contextSummary(getState()));
      setStatus(`Working: ${r}`);
    } catch (e) {
      setStatus((e as Error).message);
    }
  };
  return (
    <div className="space-y-4">
      <Note>
        AI is optional. Saphal Mentor, the planner, the job analyzer and every calculator work without it. A Claude subscription does not include API access: the API is billed separately by Anthropic, per use, to whoever owns the key. Add a key only if you choose to pay for usage.
      </Note>
      <Card>
        <div className="grid grid-cols-1 gap-4">
          <div>
            <span className="label">Anthropic API key</span>
            <div className="flex gap-2">
              <input className="input font-mono text-sm" type={show ? 'text' : 'password'} value={prefs.aiKey} onChange={(e) => set({ aiKey: e.target.value.trim() })} placeholder="sk-ant-..." autoComplete="off" spellCheck={false} />
              <button type="button" className="btn" onClick={() => setShow(!show)} aria-label={show ? 'Hide key' : 'Show key'}>
                <Icon name={show ? 'EyeOff' : 'Eye'} size={16} />
              </button>
            </div>
            <span className="mt-1 block text-xs text-faint">Stored only in this browser. Sent only to api.anthropic.com. Not included in Excel or CSV exports, but it is included in JSON backups, so keep those private. Set a monthly spend limit in the Anthropic Console.</span>
          </div>
          <Select label="Model" value={prefs.aiModel} onChange={(v) => set({ aiModel: v })} options={AI_MODELS.map((m) => ({ value: m.id, label: m.label }))} />
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" className="btn btn-sm" onClick={test} disabled={!aiEnabled(getState())}>
            Test the key
          </button>
          {prefs.aiKey && (
            <button type="button" className="btn btn-sm btn-danger" onClick={() => { set({ aiKey: '' }); setStatus(''); }}>
              Remove key
            </button>
          )}
          <Ext href="https://console.anthropic.com/settings/keys" className="self-center text-sm">Anthropic Console</Ext>
        </div>
        {status && <p className="mt-3 text-sm text-muted">{status}</p>}
      </Card>
    </div>
  );
}

function ktm(iso: string | null): string {
  if (!iso) return 'not yet';
  return new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kathmandu', day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }).format(new Date(iso));
}

function AboutTab() {
  const u = useUpdate();
  const match = u.status === 'current';
  const rows: [string, string][] = [
    ['This app', `${versionLabel(u.running, u.runningBuild)}, built ${ktm(u.builtAt)}`],
    ['On the server', u.published ? `${versionLabel(u.published, u.publishedBuild)}, built ${ktm(u.publishedAt)}` : u.status === 'offline' ? 'Could not reach the server' : 'Not checked yet'],
    ['Last checked', ktm(u.checkedAt)],
  ];
  return (
    <div className="space-y-4">
      <Card>
        <div className="flex items-center gap-3">
          <img src="./icon.svg" alt="" width={48} height={48} className="rounded-[22%]" />
          <div>
            <div className="font-semibold">Saphal Learns</div>
            <div className="text-sm text-muted tabular-nums">Version {versionLabel(u.running, u.runningBuild)}</div>
          </div>
        </div>
        <div className="mt-4 rounded-xl border border-line">
          {rows.map(([k, v]) => (
            <div key={k} className="flex flex-wrap justify-between gap-x-4 gap-y-0.5 border-b border-line px-3 py-2 text-sm last:border-0">
              <span className="text-muted">{k}</span>
              <span className="tabular-nums">{v}</span>
            </div>
          ))}
        </div>
        <p className={`mt-3 text-sm font-medium ${match ? 'text-brand' : u.status === 'outdated' || u.ready ? 'text-amber' : 'text-muted'}`} role="status">
          {match
            ? 'Matched: this app is the version on the server.'
            : u.status === 'outdated' || u.ready
              ? u.applying
                ? 'Updating now. Your data is saved first.'
                : 'Not matched: a newer version is on the server. It installs automatically, or press Update now.'
              : u.status === 'offline'
                ? 'Offline: the check runs again when the connection returns.'
                : 'Checking.'}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" className="btn btn-sm" onClick={async () => { const r = await checkForUpdate(); toast(r.status === 'current' ? 'You have the latest version' : r.status === 'outdated' ? 'An update is available' : r.status === 'offline' ? 'Offline, could not check' : 'Checked'); }}>
            <Icon name="RefreshCw" size={15} /> Check for updates
          </button>
          <button type="button" className="btn btn-primary btn-sm" onClick={() => void updateNow()}>
            Update now
          </button>
        </div>
        <p className="mt-2 text-xs text-faint">The app checks every minute while open and whenever you return to it, and updates itself as soon as you are not typing. The number in brackets is the build code: it matches the commit on GitHub. Updates never touch your data; they replace the app files only.</p>
      </Card>
      <Section title="Privacy and costs">
        <Card>
          <ul className="list-disc space-y-1.5 pl-5 text-sm">
            <li>Hosting: GitHub Pages, free. The public repository contains only code and fictional demonstration data.</li>
            <li>Your records: on your devices only. No analytics, no tracking, no cookies.</li>
            <li>Exchange rates: requested from Nepal Rastra Bank when you tap the button.</li>
            <li>AI: off unless you add your own key. Usage billed by Anthropic.</li>
            <li>Links to marketplaces and resources open the official sites. Saphal Learns never logs in, scrapes or sends messages for you.</li>
          </ul>
        </Card>
      </Section>
      <p className="text-sm text-muted">
        Companion app: <Ext href="https://saphalism007.github.io/saphal-hub/">Saphal Hub</Ext>. The two apps are separate and do not share data.
      </p>
    </div>
  );
}

export default function Settings({ query }: { query: URLSearchParams }) {
  const tab = (query.get('tab') as Tab) || 'profile';
  const setTab = (t: Tab) => go(`/settings?tab=${t}`);
  return (
    <Page>
      <Header title="Settings" sub="Your profile, preferences, data, Obsidian and optional AI." />
      <Tabs<Tab>
        value={tab}
        onChange={setTab}
        tabs={[
          { value: 'profile', label: 'Profile' },
          { value: 'prefs', label: 'Preferences' },
          { value: 'data', label: 'Backup and sync' },
          { value: 'obsidian', label: 'Obsidian' },
          { value: 'ai', label: 'AI' },
          { value: 'about', label: 'About' },
        ]}
      />
      {tab === 'profile' && <ProfileTab />}
      {tab === 'prefs' && <PrefsTab />}
      {tab === 'data' && <DataTab />}
      {tab === 'obsidian' && <ObsidianTab />}
      {tab === 'ai' && <AiTab />}
      {tab === 'about' && <AboutTab />}
    </Page>
  );
}
