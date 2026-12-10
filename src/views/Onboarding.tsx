import { useState } from 'react';
import type { Profile } from '../types';
import { useStore, setState } from '../lib/store';
import { todayISO } from '../lib/format';
import { MARKETS } from '../content/markets';
import { SERVICES } from '../content/services';
import { go } from '../lib/router';
import { Card, Icon, Text, Num, Area, DateIn, Note } from '../ui/kit';

export const SKILL_LABELS: Record<string, string> = {
  excel: 'Excel',
  qbo: 'QuickBooks Online',
  xero: 'Xero',
  ifrs: 'IFRS and US GAAP',
  audit: 'Audit',
  tax: 'Tax',
  reporting: 'Financial reporting',
  modelling: 'Financial modelling',
  powerbi: 'Power BI and dashboards',
  freelancing: 'Freelancing platforms',
  networking: 'Professional networking',
  marketing: 'Marketing and content',
};

const SERVICE_GROUPS = [...new Set(SERVICES.map((s) => s.group))];

export function Pills({ options, value, onChange }: { options: { id: string; label: string; marked?: boolean }[]; value: string[]; onChange: (v: string[]) => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => {
        const on = value.includes(o.id);
        return (
          <button key={o.id} type="button" aria-pressed={on} onClick={() => onChange(on ? value.filter((x) => x !== o.id) : [...value, o.id])} className={`rounded-full border px-3 py-1.5 text-sm ${on ? 'border-transparent bg-brand text-brand-ink' : 'border-line bg-surface text-muted hover:bg-raised'}`}>
            {o.label}
            {o.marked && <span className={`ml-1.5 text-[11px] ${on ? 'opacity-80' : 'text-faint'}`}>support role</span>}
          </button>
        );
      })}
    </div>
  );
}

function Level({ value, onChange, label }: { value: number; onChange: (n: number) => void; label: string }) {
  const names = ['None', 'Basic', 'Working', 'Strong', 'Expert'];
  // Label above on phones and beside on wider screens, so every row looks the same.
  return (
    <div className={`flex flex-col gap-1.5 py-2 sm:flex-row sm:items-center sm:justify-between ${label ? '' : 'sm:justify-start'}`}>
      {label && <span className="text-sm">{label}</span>}
      <div className="grid grid-cols-5 gap-1 sm:flex" role="group" aria-label={label || undefined}>
        {names.map((n, i) => (
          <button key={n} type="button" onClick={() => onChange(i)} aria-pressed={value === i} className={`rounded-md px-2 py-1.5 text-xs ${value === i ? 'bg-brand text-brand-ink' : 'bg-raised text-muted hover:text-ink'}`}>
            {n}
          </button>
        ))}
      </div>
    </div>
  );
}

export function ProfileForm({ p, set, part = 'all' }: { p: Profile; set: (patch: Partial<Profile>) => void; part?: 'all' | 'about' | 'time' | 'targets' }) {
  const show = (k: 'about' | 'time' | 'targets') => part === 'all' || part === k;
  return (
    <div className="space-y-6">
      {show('about') && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Text label="Your name" value={p.name} onChange={(v) => set({ name: v })} />
          <Text label="Professional title" value={p.title} onChange={(v) => set({ title: v })} />
          <Text label="Firm" value={p.firm} onChange={(v) => set({ firm: v })} className="sm:col-span-2" />
          <Text label="Qualifications (exactly as you hold them)" value={p.qualifications} onChange={(v) => set({ qualifications: v })} className="sm:col-span-2" hint="Used in templates and proposals. Never overstate: no foreign licence unless you hold it." />
          <Text label="City" value={p.city} onChange={(v) => set({ city: v })} />
          <Text label="Country" value={p.country} onChange={(v) => set({ country: v })} />
          <Num label="Years of experience" value={p.yearsExperience} onChange={(v) => set({ yearsExperience: v })} />
          <Num label="Staff in your firm" value={p.staff} onChange={(v) => set({ staff: v })} />
          <Text label="Professional email" type="email" value={p.email} onChange={(v) => set({ email: v })} />
          <Text label="Website" value={p.website} onChange={(v) => set({ website: v })} placeholder="https://" />
          <Text label="LinkedIn profile URL" value={p.linkedin} onChange={(v) => set({ linkedin: v })} className="sm:col-span-2" placeholder="https://www.linkedin.com/in/" />
          <Text label="Phone or WhatsApp" type="tel" value={p.phone} onChange={(v) => set({ phone: v })} />
          <Text label="Languages" value={p.languages} onChange={(v) => set({ languages: v })} />
          <Area label="Professional summary" value={p.summary} onChange={(v) => set({ summary: v })} rows={5} className="sm:col-span-2" hint="Used in proposals and profile drafts. Facts only: no claims you cannot show." />
        </div>
      )}
      {show('time') && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Num label="Hours a day for international work" value={p.hoursPerDay} onChange={(v) => set({ hoursPerDay: v })} hint="Be realistic. One focused hour a day is enough to start." />
            <div>
              <span className="label">English confidence for client calls</span>
              <Level label="" value={Math.max(0, p.english - 1)} onChange={(n) => set({ english: n + 1 })} />
            </div>
          </div>
          <div>
            <div className="label">Skills today</div>
            <div className="divide rounded-xl border border-line px-3">
              {Object.entries(SKILL_LABELS).map(([k, label]) => (
                <Level key={k} label={label} value={p.skills[k] ?? 0} onChange={(n) => set({ skills: { ...p.skills, [k]: n } })} />
              ))}
            </div>
          </div>
        </div>
      )}
      {show('targets') && (
        <div className="space-y-5">
          <div>
            <div className="label">Target countries (choose one to three to start)</div>
            <Pills options={MARKETS.map((m) => ({ id: m.id, label: m.name }))} value={p.targetCountries} onChange={(v) => set({ targetCountries: v })} />
          </div>
          <div>
            <div className="label">Services to offer first (three is ideal)</div>
            <p className="mb-3 text-xs text-faint">Marked services are support work: you prepare, and a professional licensed in the client's country reviews, signs or files.</p>
            <div className="space-y-3">
              {SERVICE_GROUPS.map((g) => (
                <div key={g}>
                  <div className="mb-1.5 text-xs font-medium text-faint">{g}</div>
                  <Pills
                    options={SERVICES.filter((s) => s.group === g).map((s) => ({ id: s.id, label: s.name, marked: s.restriction === 'supervised' }))}
                    value={p.services}
                    onChange={(v) => set({ services: v })}
                  />
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Num label="Monthly income goal (USD)" value={p.incomeGoalMonthly} onChange={(v) => set({ incomeGoalMonthly: v })} />
            <Num label="First milestone (USD)" value={p.milestoneTarget} onChange={(v) => set({ milestoneTarget: v })} />
            <Text label="Milestone wording" value={p.milestoneLabel} onChange={(v) => set({ milestoneLabel: v })} className="sm:col-span-2" />
            <Area label="Long term goal" value={p.longTermGoal} onChange={(v) => set({ longTermGoal: v })} rows={2} className="sm:col-span-2" />
          </div>
        </div>
      )}
    </div>
  );
}

const STEPS = ['Welcome', 'About you', 'Time and skills', 'Targets', 'Start'];

export default function Onboarding() {
  const p = useStore((s) => s.profile);
  const [step, setStep] = useState(0);
  const set = (patch: Partial<Profile>) => setState((s) => ({ profile: { ...s.profile, ...patch } }));
  const finish = () => {
    set({ onboarded: true, startDate: p.startDate || todayISO() });
    go('/today');
  };

  return (
    <div className="min-h-dvh bg-bg safe-top">
      <div className="mx-auto max-w-2xl px-4 py-8 sm:py-12">
        <div className="mb-6 flex items-center gap-3">
          <img src="./icon.svg" alt="" width={44} height={44} className="rounded-[22%]" />
          <div>
            <div className="text-lg font-semibold">Saphal Learns</div>
            <div className="text-sm text-muted">Learn. Connect. Earn. Scale.</div>
          </div>
        </div>

        <div className="mb-5 flex gap-1.5" aria-label={`Step ${step + 1} of ${STEPS.length}`}>
          {STEPS.map((x, i) => (
            <div key={x} className={`h-1.5 flex-1 rounded-full ${i <= step ? 'bg-brand' : 'bg-line'}`} />
          ))}
        </div>

        <Card className="p-5 sm:p-7">
          {step === 0 && (
            <div>
              <h1 className="h1">Your journey to global professional success</h1>
              <p className="sub mt-3">
                Saphal Learns is your personal programme for winning international accounting clients from Nepal: a 365 day plan, an academy, a client pipeline, an income tracker and a mentor, in one app.
              </p>
              <ul className="mt-5 space-y-3 text-[15px]">
                {[
                  ['ListChecks', 'Every day it tells you exactly what to do, for the time you have.'],
                  ['GraduationCap', 'It teaches international business from zero. Your accounting expertise is assumed.'],
                  ['Lock', 'Your data stays on this device. Nothing is uploaded. You choose when to back up.'],
                  ['ShieldCheck', 'Facts that change (fees, rules, rates) are labelled with how and when they were checked.'],
                ].map(([icon, text]) => (
                  <li key={text} className="flex gap-3">
                    <Icon name={icon} size={20} className="mt-0.5 shrink-0 text-brand" />
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
              <Note className="mt-6">Your details are already filled in from what is known about your practice. Check them on the next screens and change anything that is not right.</Note>
            </div>
          )}
          {step === 1 && (
            <div>
              <h2 className="h2 mb-1">About you</h2>
              <p className="mb-5 text-sm text-muted">Used to fill templates, proposals and your profile drafts. Stored only on this device.</p>
              <ProfileForm p={p} set={set} part="about" />
            </div>
          )}
          {step === 2 && (
            <div>
              <h2 className="h2 mb-1">Time and skills</h2>
              <p className="mb-5 text-sm text-muted">Your plan adapts to your time. Skill levels decide which lessons and certifications come first.</p>
              <ProfileForm p={p} set={set} part="time" />
            </div>
          )}
          {step === 3 && (
            <div>
              <h2 className="h2 mb-1">Targets</h2>
              <p className="mb-5 text-sm text-muted">You can change all of this later. Start narrow: one country, three services.</p>
              <ProfileForm p={p} set={set} part="targets" />
            </div>
          )}
          {step === 4 && (
            <div>
              <h2 className="h2 mb-1">Start your 365 days</h2>
              <p className="mb-5 text-sm text-muted">Day 1 is your start date. If you began earlier, set that date and earlier tasks will wait in your plan.</p>
              <DateIn label="Programme start date" value={p.startDate || todayISO()} onChange={(v) => set({ startDate: v })} />
              <div className="mt-5 rounded-xl bg-raised p-4 text-sm">
                <div className="font-medium">Your first week</div>
                <p className="mt-1 text-muted">Understand the outsourcing models, know your legal limits, choose services and a target country, and write your positioning. About an hour a day.</p>
              </div>
              <Note className="mt-4">Install the app: on iPhone or iPad tap Share, then Add to Home Screen. On Mac in Safari choose File, Add to Dock. In Chrome use the install icon in the address bar.</Note>
            </div>
          )}

          <div className="mt-8 flex items-center justify-between gap-2">
            {step > 0 ? (
              <button type="button" className="btn" onClick={() => setStep(step - 1)}>
                <Icon name="ArrowLeft" size={16} /> Back
              </button>
            ) : (
              <button type="button" className="btn btn-ghost text-muted" onClick={finish}>
                Skip, use these details
              </button>
            )}
            {step < STEPS.length - 1 ? (
              <button type="button" className="btn btn-primary" onClick={() => setStep(step + 1)}>
                Continue <Icon name="ArrowRight" size={16} />
              </button>
            ) : (
              <button type="button" className="btn btn-primary" onClick={finish}>
                Start today <Icon name="ArrowRight" size={16} />
              </button>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
