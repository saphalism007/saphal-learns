import type { Track } from '../types';

export const TRACKS: Track[] = [
  { id: 'foundations', title: 'Outsourcing Fundamentals', pillar: 'learn', icon: 'Compass', summary: 'How international accounting outsourcing works, why foreign firms buy it, and where a Nepal based CA fits.' },
  { id: 'upwork', title: 'Upwork Mastery', pillar: 'earn', icon: 'Briefcase', summary: 'Registration from Nepal, a profile that wins, Connects budgeting, proposals, contracts and agency growth.' },
  { id: 'fiverr', title: 'Fiverr Mastery', pillar: 'earn', icon: 'Package', summary: 'Gigs that sell professional services, packages, delivery, reviews and payouts.' },
  { id: 'platforms', title: 'Other Marketplaces', pillar: 'earn', icon: 'Store', summary: 'Freelancer, PeoplePerHour, Guru, Contra, Toptal and accounting specific channels, compared honestly.' },
  { id: 'linkedin', title: 'LinkedIn Mastery', pillar: 'connect', icon: 'Linkedin', summary: 'A profile built for foreign buyers, finding decision makers, messages that get replies, and a content habit.' },
  { id: 'networking', title: 'Networking Academy', pillar: 'connect', icon: 'Users', summary: 'Professional networking from first principles: where to find people, how to approach, follow up and ask for referrals.' },
  { id: 'outreach', title: 'Foreign Firm Outreach', pillar: 'connect', icon: 'Building2', summary: 'Find, research and approach CPA and accounting firms abroad, and turn a pilot into a recurring contract.' },
  { id: 'software', title: 'Accounting Software Academy', pillar: 'learn', icon: 'MonitorCog', summary: 'QuickBooks Online, Xero, Excel and the tools foreign clients expect, with free certifications first.' },
  { id: 'english', title: 'Business English', pillar: 'learn', icon: 'MessagesSquare', summary: 'The phrases, emails and meeting language international clients expect from their accountant.' },
  { id: 'sales', title: 'Interviews and Sales', pillar: 'earn', icon: 'Handshake', summary: 'Discovery calls, interviews, scoping, negotiation and handling objections without pressure or pretence.' },
  { id: 'payments', title: 'Payments and Nepal Compliance', pillar: 'earn', icon: 'Landmark', summary: 'Receiving foreign income lawfully, Dollar Card rules, tax, VAT, ICAN ethics and records.' },
  { id: 'pricing', title: 'Pricing and Recurring Revenue', pillar: 'earn', icon: 'Calculator', summary: 'Cost based floors, market rates, retainers and the arithmetic of monthly recurring revenue.' },
  { id: 'brand', title: 'Brand, Portfolio and Website', pillar: 'connect', icon: 'BadgeCheck', summary: 'Credibility without exaggeration: portfolio, capability statement, website, content and ethics.' },
  { id: 'scale', title: 'Firm Expansion and Team', pillar: 'scale', icon: 'TrendingUp', summary: 'From freelancer to outsourcing practice: delivery systems, quality control, staff, SOPs and contracts.' },
  { id: 'income', title: 'Additional Income', pillar: 'scale', icon: 'Layers', summary: 'Templates, courses, training and other legitimate income that complements the practice.' },
];

export const PILLARS = {
  learn: { label: 'Learn', line: 'Acquire internationally relevant skills and knowledge.' },
  connect: { label: 'Connect', line: 'Build relationships with firms, owners and decision makers abroad.' },
  earn: { label: 'Earn', line: 'Turn knowledge and relationships into paid, recurring work.' },
  scale: { label: 'Scale', line: 'Grow the firm, the team and additional income streams.' },
} as const;
