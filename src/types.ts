/*
  Shared types. Content types describe the read-only knowledge base in
  src/content. State types describe what the owner records, which lives in
  IndexedDB on each device and never leaves it unless the owner exports it.
*/

/** How sure we are of a statement. Shown as a label beside the content. */
export type Verification = 'verified' | 'reported' | 'verify' | 'general' | 'estimate' | 'illustrative';

export type Level = 'beginner' | 'intermediate' | 'advanced';

export type Link = { label: string; url: string };

export type QuizItem = { q: string; options: string[]; answer: number; why: string };

export type Step = { title: string; detail: string };

export type Lesson = {
  id: string;
  track: string;
  title: string;
  level: Level;
  minutes: number;
  summary: string;
  body: string;
  steps?: Step[];
  mistakes?: string[];
  exercise?: string;
  checklist?: string[];
  quiz?: QuizItem[];
  links?: Link[];
  nepali?: string;
  status?: Verification;
  verified?: string;
  next?: string;
};

export type Track = {
  id: string;
  title: string;
  pillar: 'learn' | 'connect' | 'earn' | 'scale';
  summary: string;
  icon: string;
};

export type TaskKind = 'learn' | 'do' | 'connect' | 'earn' | 'review' | 'scale';

export type PlanTask = {
  id: string;
  day: number;
  title: string;
  kind: TaskKind;
  minutes: number;
  why: string;
  how: string[];
  where?: Link;
  write?: string;
  prepare?: string;
  cost?: string;
  mistakes?: string[];
  outcome: string;
  next?: string;
  lesson?: string;
  tool?: string;
  /** Only shown when this predicate on state passes. */
  when?: 'no-upwork' | 'no-proposals' | 'no-leads' | 'has-client';
};

export type Stage = {
  id: number;
  title: string;
  from: number;
  to: number;
  goals: string[];
  exit: string;
};

/* ---------------- Owner records ---------------- */

export type Profile = {
  name: string;
  title: string;
  firm: string;
  city: string;
  country: string;
  email: string;
  website: string;
  linkedin: string;
  phone: string;
  languages: string;
  /** Short professional summary used in proposals and profile drafts. */
  summary: string;
  qualifications: string;
  yearsExperience: number;
  staff: number;
  hoursPerDay: number;
  english: number;
  skills: Record<string, number>;
  targetCountries: string[];
  services: string[];
  incomeGoalMonthly: number;
  longTermGoal: string;
  startDate: string;
  onboarded: boolean;
  milestoneLabel: string;
  milestoneTarget: number;
};

export type Prefs = {
  theme: 'system' | 'light' | 'dark';
  currency: 'USD' | 'NPR';
  fxRate: number;
  fxDate: string;
  notifications: boolean;
  defaultMinutes: number;
  nepali: boolean;
  aiKey: string;
  aiModel: string;
};

export type LeadStage =
  | 'identified'
  | 'research'
  | 'researched'
  | 'contacted'
  | 'responded'
  | 'meeting'
  | 'proposal'
  | 'negotiation'
  | 'trial'
  | 'won'
  | 'recurring'
  | 'hold'
  | 'lost';

export type Activity = { id: string; at: string; type: string; note: string };

export type Lead = {
  id: string;
  name: string;
  country: string;
  industry: string;
  website: string;
  contactInfo: string;
  contactPerson: string;
  position: string;
  services: string;
  source: string;
  value: number;
  monthly: number;
  identifiedAt: string;
  contactedAt: string;
  lastContactAt: string;
  followUpAt: string;
  stage: LeadStage;
  proposal: string;
  notes: string;
  actualRevenue: number;
  lostReason: string;
  priority: 1 | 2 | 3;
  activity: Activity[];
  createdAt: string;
  updatedAt: string;
};

export type Contact = {
  id: string;
  name: string;
  organisation: string;
  country: string;
  position: string;
  relationship: string;
  website: string;
  linkedin: string;
  connectedAt: string;
  lastContactAt: string;
  followUpAt: string;
  strength: 1 | 2 | 3 | 4 | 5;
  interests: string;
  opportunities: string;
  referrals: string;
  notes: string;
  createdAt: string;
  updatedAt: string;
};

export type Opportunity = {
  id: string;
  title: string;
  source: string;
  url: string;
  country: string;
  service: string;
  budget: number;
  contractType: string;
  deadline: string;
  competition: string;
  status: 'saved' | 'applied' | 'interview' | 'won' | 'lost' | 'skipped';
  appliedAt: string;
  notes: string;
  createdAt: string;
  updatedAt: string;
};

export type LedgerKind = 'income' | 'platform-fee' | 'bank-charge' | 'expense' | 'tax';

export type LedgerEntry = {
  id: string;
  date: string;
  kind: LedgerKind;
  description: string;
  client: string;
  source: string;
  service: string;
  country: string;
  currency: string;
  amount: number;
  fxRate: number;
  recurring: boolean;
  createdAt: string;
  updatedAt: string;
};

export type Invoice = {
  id: string;
  number: string;
  client: string;
  country: string;
  currency: string;
  fxRate: number;
  issuedAt: string;
  dueAt: string;
  amount: number;
  received: number;
  bankCharges: number;
  withholding: number;
  reference: string;
  description: string;
  notes: string;
  createdAt: string;
  updatedAt: string;
};

export type CardCategory = { id: string; label: string; amount: number };

export type CardTxn = {
  id: string;
  date: string;
  category: string;
  merchant: string;
  amount: number;
  renewsAt: string;
  outcome: string;
  createdAt: string;
  updatedAt: string;
};

export type CertState = {
  status: 'planned' | 'registered' | 'studying' | 'booked' | 'done' | 'dropped';
  examDate: string;
  completedAt: string;
  renewalAt: string;
  progress: number;
  notes: string;
};

export type Review = {
  id: string;
  period: 'daily' | 'weekly' | 'monthly' | 'quarterly';
  date: string;
  answers: Record<string, string>;
  createdAt: string;
  updatedAt: string;
};

export type SavedDoc = {
  id: string;
  kind: 'proposal' | 'template' | 'portfolio';
  title: string;
  body: string;
  createdAt: string;
  updatedAt: string;
};

export type CustomTask = {
  id: string;
  title: string;
  minutes: number;
  due: string;
  notes: string;
  done: boolean;
  createdAt: string;
  updatedAt: string;
};

export type IdeaScore = {
  id: string;
  name: string;
  scores: Record<string, number>;
  notes: string;
  createdAt: string;
  updatedAt: string;
};

export type ChatMessage = { role: 'user' | 'assistant'; text: string; at: string };

export type CardFlash = { ease: number; interval: number; due: string; reps: number };

export type State = {
  schema: 1;
  /** 1 once the built-in owner details have been applied to stored data. */
  ownerSeed?: number;
  profile: Profile;
  prefs: Prefs;
  lessons: Record<string, { done: boolean; at: string; score?: number }>;
  checks: Record<string, number[]>;
  lastLesson: string;
  bookmarks: string[];
  notes: Record<string, string>;
  tasksDone: Record<string, string>;
  tasksSnoozed: Record<string, string>;
  customTasks: CustomTask[];
  leads: Lead[];
  contacts: Contact[];
  opportunities: Opportunity[];
  ledger: LedgerEntry[];
  invoices: Invoice[];
  cardYear: string;
  cardCategories: CardCategory[];
  cardTxns: CardTxn[];
  certs: Record<string, CertState>;
  reviews: Review[];
  docs: SavedDoc[];
  ideas: IdeaScore[];
  flash: Record<string, CardFlash>;
  chat: ChatMessage[];
  journal: { id: string; date: string; text: string; createdAt: string; updatedAt: string }[];
  resourceDone: string[];
  recentSearches: string[];
  deleted: Record<string, string>;
  lastBackupAt: string;
  updatedAt: string;
};
