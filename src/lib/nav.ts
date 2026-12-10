/*
  Every screen in the app, for navigation, the hub pages and global search.
*/
export type Page = { path: string; title: string; group: Group; icon: string; desc: string };
export type Group = 'Home' | 'Learn' | 'Find Work' | 'Network' | 'Clients' | 'Business' | 'Earnings' | 'Resources' | 'Mentor' | 'Settings';

export const PAGES: Page[] = [
  { path: '/', title: 'Home', group: 'Home', icon: 'House', desc: 'Your dashboard: today, milestone, pipeline and income.' },
  { path: '/today', title: 'What should I do today?', group: 'Home', icon: 'ListChecks', desc: 'Pick your time and get a step by step plan.' },
  { path: '/roadmap', title: '365 day programme', group: 'Home', icon: 'Map', desc: 'Seven stages, every task by day, progress and catch up.' },
  { path: '/journeys', title: 'First client journeys', group: 'Home', icon: 'Route', desc: 'Guided paths to your first Upwork, Fiverr, direct, firm and recurring client.' },
  { path: '/reviews', title: 'Reviews', group: 'Home', icon: 'NotebookPen', desc: 'Daily, weekly, monthly and quarterly reflection.' },

  { path: '/learn', title: 'Academy', group: 'Learn', icon: 'GraduationCap', desc: 'Fifteen tracks from fundamentals to firm expansion.' },
  { path: '/flashcards', title: 'Flashcards', group: 'Learn', icon: 'Layers', desc: 'Spaced repetition for terms and phrases.' },
  { path: '/glossary', title: 'Glossary', group: 'Learn', icon: 'BookA', desc: 'International accounting and business terms, with Nepali.' },
  { path: '/notebook', title: 'Notebook', group: 'Learn', icon: 'Bookmark', desc: 'Bookmarks, lesson notes and your journal.' },
  { path: '/lab', title: 'Practice lab', group: 'Learn', icon: 'FlaskConical', desc: 'Realistic fictional exercises with downloadable datasets.' },
  { path: '/software', title: 'Software academy', group: 'Learn', icon: 'MonitorCog', desc: 'QuickBooks, Xero, Excel and more, in learning order.' },
  { path: '/certs', title: 'Certifications', group: 'Learn', icon: 'Award', desc: 'Plan, track and renew certifications.' },

  { path: '/work', title: 'Find work', group: 'Find Work', icon: 'Briefcase', desc: 'Marketplaces, opportunities and tools.' },
  { path: '/work/search', title: 'Search marketplaces', group: 'Find Work', icon: 'Search', desc: 'Ready made searches on Upwork, Fiverr, LinkedIn and more.' },
  { path: '/work/opportunities', title: 'Opportunity tracker', group: 'Find Work', icon: 'ClipboardList', desc: 'Jobs you found, applied to, won or skipped.' },
  { path: '/work/analyzer', title: 'Job post analyzer', group: 'Find Work', icon: 'ScanSearch', desc: 'Paste a job post: fit, red flags, questions and proposal hooks.' },
  { path: '/work/evaluator', title: 'Opportunity evaluator', group: 'Find Work', icon: 'Scale', desc: 'Score an opportunity before spending time or Connects.' },

  { path: '/network', title: 'Relationships', group: 'Network', icon: 'Users', desc: 'Contacts, strength, follow ups and referrals.' },
  { path: '/outreach', title: 'Firm outreach centre', group: 'Network', icon: 'Building2', desc: 'Research and score foreign firms, then approach them.' },
  { path: '/linkedin', title: 'LinkedIn builder', group: 'Network', icon: 'Linkedin', desc: 'Headline, About and a 30 and 90 day plan.' },
  { path: '/content', title: 'Content calendar', group: 'Network', icon: 'CalendarDays', desc: '13 weeks of LinkedIn topics for foreign buyers.' },

  { path: '/clients', title: 'Client pipeline', group: 'Clients', icon: 'KanbanSquare', desc: 'CRM with 13 stages, follow ups and history.' },
  { path: '/analytics', title: 'Acquisition analytics', group: 'Clients', icon: 'ChartColumn', desc: 'Conversion rates and what is working, from your records.' },

  { path: '/business', title: 'Business toolkit', group: 'Business', icon: 'BriefcaseBusiness', desc: 'Strategy, services, markets, proposals and operations.' },
  { path: '/strategy', title: 'Strategy', group: 'Business', icon: 'Target', desc: 'The recommended order of channels and why.' },
  { path: '/services', title: 'Service catalogue', group: 'Business', icon: 'LayoutGrid', desc: 'Every service with demand, difficulty and limits.' },
  { path: '/markets', title: 'Global market explorer', group: 'Business', icon: 'Globe', desc: 'Score countries for your firm.' },
  { path: '/niche', title: 'Niche selector', group: 'Business', icon: 'Crosshair', desc: 'Pick the client niche to specialise in.' },
  { path: '/proposal', title: 'Proposal builder', group: 'Business', icon: 'FileSignature', desc: 'Build a proposal and export to Word or PDF.' },
  { path: '/templates', title: 'Template centre', group: 'Business', icon: 'Mail', desc: 'Emails, messages and documents, filled with your details.' },
  { path: '/portfolio', title: 'Portfolio builder', group: 'Business', icon: 'FolderOpen', desc: 'Case studies from demonstration work, labelled honestly.' },
  { path: '/objections', title: 'Objection library', group: 'Business', icon: 'MessageSquareWarning', desc: 'What buyers worry about and how to answer.' },
  { path: '/interview', title: 'Interview practice', group: 'Business', icon: 'Mic', desc: 'Questions buyers ask, with strong answers.' },
  { path: '/compliance', title: 'Compliance centre', group: 'Business', icon: 'ShieldCheck', desc: 'Nepal tax, foreign exchange, ICAN ethics and records.' },
  { path: '/sops', title: 'SOP library', group: 'Business', icon: 'ListOrdered', desc: 'Standard procedures for delivery and quality.' },
  { path: '/contracts', title: 'Contract toolkit', group: 'Business', icon: 'FileText', desc: 'Engagement letters, NDAs and key clauses.' },
  { path: '/delivery', title: 'Client delivery centre', group: 'Business', icon: 'PackageCheck', desc: 'From acceptance to renewal, stage by stage.' },
  { path: '/capacity', title: 'Capacity planner', group: 'Business', icon: 'Gauge', desc: 'Can your team take another client?' },
  { path: '/staff', title: 'Staff training', group: 'Business', icon: 'UserCog', desc: 'Hiring criteria, delegation and training plan.' },
  { path: '/website', title: 'Website guide', group: 'Business', icon: 'AppWindow', desc: 'Pages and content for a credible firm site.' },
  { path: '/ideas', title: 'Idea evaluator', group: 'Business', icon: 'Lightbulb', desc: 'Score business and income ideas.' },
  { path: '/income', title: 'Additional income', group: 'Business', icon: 'Coins', desc: 'Active and passive income sources, compared.' },
  { path: '/products', title: 'Digital product lab', group: 'Business', icon: 'Package', desc: 'From idea to a published template or course.' },
  { path: '/intel', title: 'Business intelligence', group: 'Business', icon: 'Newspaper', desc: 'Verified developments that affect your plan.' },

  { path: '/earnings', title: 'Earnings', group: 'Earnings', icon: 'Wallet', desc: 'Income ledger, net income, MRR and milestones.' },
  { path: '/earnings/invoices', title: 'Invoices', group: 'Earnings', icon: 'Receipt', desc: 'Issued, received, overdue, bank charges.' },
  { path: '/card', title: 'Dollar Card budget', group: 'Earnings', icon: 'CreditCard', desc: 'Your USD 500 a year, by category, with renewals.' },
  { path: '/pricing', title: 'Pricing calculator', group: 'Earnings', icon: 'Calculator', desc: 'Floor and target rates from your real costs.' },
  { path: '/simulator', title: 'Revenue simulator', group: 'Earnings', icon: 'TrendingUp', desc: 'What clients, fees and churn add up to.' },
  { path: '/recurring', title: 'Recurring revenue', group: 'Earnings', icon: 'Repeat', desc: 'MRR by client and retainer design.' },

  { path: '/resources', title: 'Resource library', group: 'Resources', icon: 'Library', desc: 'Official, checked links by category.' },
  { path: '/mentor', title: 'Saphal Mentor', group: 'Mentor', icon: 'Sparkles', desc: 'Recommendations and answers, with optional AI.' },
  { path: '/settings', title: 'Settings', group: 'Settings', icon: 'Settings', desc: 'Profile, preferences, backup, sync, Obsidian, AI.' },
];

export const pageByPath: Record<string, Page> = Object.fromEntries(PAGES.map((p) => [p.path, p]));

export const MAIN_NAV: { path: string; label: string; icon: string; group: Group }[] = [
  { path: '/', label: 'Home', icon: 'House', group: 'Home' },
  { path: '/learn', label: 'Learn', icon: 'GraduationCap', group: 'Learn' },
  { path: '/work', label: 'Find Work', icon: 'Briefcase', group: 'Find Work' },
  { path: '/network', label: 'Network', icon: 'Users', group: 'Network' },
  { path: '/clients', label: 'Clients', icon: 'KanbanSquare', group: 'Clients' },
  { path: '/business', label: 'Business', icon: 'BriefcaseBusiness', group: 'Business' },
  { path: '/earnings', label: 'Earnings', icon: 'Wallet', group: 'Earnings' },
  { path: '/resources', label: 'Resources', icon: 'Library', group: 'Resources' },
  { path: '/mentor', label: 'Mentor', icon: 'Sparkles', group: 'Mentor' },
  { path: '/settings', label: 'Settings', icon: 'Settings', group: 'Settings' },
];

export const MOBILE_NAV = ['/', '/today', '/learn', '/clients'];

export function groupForPath(path: string): Group {
  const exact = pageByPath[path];
  if (exact) return exact.group;
  const first = '/' + (path.split('/')[1] ?? '');
  if (first === '/lesson') return 'Learn';
  if (first === '/journeys') return 'Home';
  if (first === '/markets') return 'Business';
  if (first === '/lab') return 'Learn';
  return pageByPath[first]?.group ?? 'Home';
}
