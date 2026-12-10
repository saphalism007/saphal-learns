import type { Link } from '../types';

export type Software = {
  id: string;
  name: string;
  use: string;
  markets: string;
  priority: 1 | 2 | 3;
  free: string;
  paid: string;
  cert: string;
  certCost: string;
  sequence: string[];
  exercises: string[];
  links: Link[];
};

export const SOFTWARE_LIST: Software[] = [
  { id: 'qbo', name: 'QuickBooks Online', use: 'Small business bookkeeping, the most requested software on US marketplaces.', markets: 'US, Canada, also UK and Australia', priority: 1, free: 'QuickBooks Online Accountant account and ProAdvisor Academy training are free for accounting professionals.', paid: 'Client subscriptions are paid by clients.', cert: 'QuickBooks ProAdvisor Level 1, then Level 2 (formerly Core and Advanced)', certCost: 'Free (verified Dec 2026)', sequence: ['Create QuickBooks Online Accountant account', 'Explore the sample company', 'Bank feeds, rules and reconciliation', 'Sales and purchases cycles', 'Reports and closing', 'ProAdvisor Level 1 exam', 'Level 2 exam'], exercises: ['Reconcile a month in the sample company', 'Create five bank rules', 'Close a month and export P&L and balance sheet'], links: [{ label: 'QuickBooks for accountants', url: 'https://quickbooks.intuit.com/accountants/' }] },
  { id: 'xero', name: 'Xero', use: 'Dominant cloud ledger in Australia and New Zealand, strong in the UK.', markets: 'Australia, New Zealand, UK, Singapore', priority: 1, free: 'Xero certification courses free; Demo Company available in trial and partner accounts.', paid: 'Client subscriptions paid by clients.', cert: 'Xero Advisor Certification', certCost: 'Free; renew every 12 months (verified Dec 2026)', sequence: ['Start a trial or join the partner programme', 'Demo Company tour', 'Bank reconciliation and rules', 'Invoices, bills, GST and VAT', 'Reports and lock dates', 'Advisor certification'], exercises: ['Reconcile a week of Demo Company bank lines', 'Run a GST or VAT report'], links: [{ label: 'Xero certifications', url: 'https://www.xero.com/us/certifications/' }] },
  { id: 'excel', name: 'Microsoft Excel', use: 'Reconciliations, schedules, models and almost every deliverable.', markets: 'All', priority: 1, free: 'Microsoft Learn modules and Microsoft\'s Excel help and training pages.', paid: 'Microsoft Office Specialist (MOS) exam is paid; optional.', cert: 'Microsoft Office Specialist: Excel Expert (optional)', certCost: 'Paid; check local test centre price', sequence: ['Lookup and SUMIFS fluency', 'PivotTables', 'Power Query', 'Model structure and checks', 'Dynamic arrays and LET'], exercises: ['Practice Lab bank reconciliation workbook', 'Cash flow forecast model'], links: [{ label: 'Excel help and learning', url: 'https://support.microsoft.com/excel' }, { label: 'Microsoft Learn', url: 'https://learn.microsoft.com/' }] },
  { id: 'gsheets', name: 'Google Sheets', use: 'Many startups and small businesses share files in Google Workspace.', markets: 'All', priority: 2, free: 'Free with a Google account.', paid: 'None needed.', cert: 'None needed', certCost: 'Free', sequence: ['Sharing and permissions', 'QUERY, FILTER, IMPORTRANGE', 'Version history'], exercises: ['Rebuild the reconciliation template in Sheets'], links: [{ label: 'Google Sheets training', url: 'https://support.google.com/a/users/answer/9282959' }] },
  { id: 'powerbi', name: 'Microsoft Power BI', use: 'Dashboards for management reporting and Virtual CFO services.', markets: 'All', priority: 2, free: 'Power BI Desktop is free; Microsoft Learn paths are free.', paid: 'PL-300 exam paid; Pro licences for sharing are paid.', cert: 'Microsoft Certified: Power BI Data Analyst Associate (PL-300)', certCost: 'Paid exam; check current price', sequence: ['Power Query', 'Data model and relationships', 'DAX basics', 'Report design'], exercises: ['Build a P&L dashboard from Practice Lab data'], links: [{ label: 'Power BI learning', url: 'https://learn.microsoft.com/power-bi/' }] },
  { id: 'zoho', name: 'Zoho Books', use: 'Popular in the UAE, India and with some small businesses globally.', markets: 'UAE, India, some US', priority: 3, free: 'Free plan and trials; Zoho learning resources.', paid: 'Client subscriptions.', cert: 'Zoho Books certification programmes (check availability)', certCost: 'Verify', sequence: ['Setup and banking', 'VAT settings for UAE', 'Reports'], exercises: ['Set up a trial company and reconcile'], links: [{ label: 'Zoho Books', url: 'https://www.zoho.com/books/' }] },
  { id: 'sage', name: 'Sage', use: 'Established in the UK and with mid size businesses.', markets: 'UK, Ireland, South Africa, US mid market', priority: 3, free: 'Sage University has free and paid content.', paid: 'Some certifications paid.', cert: 'Sage certifications by product', certCost: 'Varies', sequence: ['Learn only when a client uses it'], exercises: [], links: [{ label: 'Sage University', url: 'https://www.sageu.com/' }] },
  { id: 'myob', name: 'MYOB', use: 'Second ledger in Australia and New Zealand.', markets: 'Australia, New Zealand', priority: 3, free: 'MYOB Academy resources for partners.', paid: 'Client subscriptions.', cert: 'MYOB partner training', certCost: 'Verify', sequence: ['Learn only when a client uses it'], exercises: [], links: [{ label: 'MYOB', url: 'https://www.myob.com/' }] },
  { id: 'freshbooks', name: 'FreshBooks', use: 'Invoicing focused, used by freelancers and very small businesses.', markets: 'US, Canada', priority: 3, free: 'Trials and help centre.', paid: 'Client subscriptions.', cert: 'Partner programme', certCost: 'Verify', sequence: ['Learn when needed'], exercises: [], links: [{ label: 'FreshBooks', url: 'https://www.freshbooks.com/' }] },
  { id: 'wave', name: 'Wave', use: 'Free accounting for micro businesses in the US and Canada.', markets: 'US, Canada', priority: 3, free: 'Free accounting core.', paid: 'Payments and payroll add ons.', cert: 'None', certCost: 'Free', sequence: ['Learn when needed'], exercises: [], links: [{ label: 'Wave', url: 'https://www.waveapps.com/' }] },
  { id: 'dext', name: 'Dext and Hubdoc', use: 'Receipt and bill capture that publishes into QuickBooks and Xero.', markets: 'All', priority: 2, free: 'Partner training generally free.', paid: 'Client subscriptions.', cert: 'Dext partner certification', certCost: 'Free (verify)', sequence: ['Publishing workflow', 'Supplier rules', 'Integration settings'], exercises: [], links: [{ label: 'Dext', url: 'https://dext.com/' }, { label: 'Hubdoc', url: 'https://www.hubdoc.com/' }] },
  { id: 'a2x', name: 'A2X', use: 'Summarises Shopify and Amazon payouts into accounting entries.', markets: 'E-commerce worldwide', priority: 2, free: 'A2X certification and training for partners.', paid: 'Client subscriptions.', cert: 'A2X certification', certCost: 'Free (verify)', sequence: ['Payout settlement concept', 'Account mapping', 'Reconciling payouts'], exercises: ['Practice Lab e-commerce payout exercise'], links: [{ label: 'A2X', url: 'https://www.a2xaccounting.com/' }] },
  { id: 'caseware', name: 'Audit documentation software (CaseWare and firm platforms)', use: 'Audit firms prepare working papers in CaseWare or proprietary platforms.', markets: 'All', priority: 2, free: 'Learn the structure through firm onboarding.', paid: 'Licences paid by firms.', cert: 'Vendor training', certCost: 'Varies', sequence: ['Lead schedules, mapping, tick marks', 'Firm templates'], exercises: ['Practice Lab audit lead schedule in Excel'], links: [{ label: 'CaseWare', url: 'https://www.caseware.com/' }] },
  { id: 'automation', name: 'Automation platforms (Zapier, Make, Power Automate)', use: 'Connecting apps: forms to sheets, emails to tasks.', markets: 'All', priority: 3, free: 'Free tiers exist.', paid: 'Usage based plans.', cert: 'None needed', certCost: 'Free tiers', sequence: ['Automate one internal workflow first'], exercises: [], links: [{ label: 'Power Automate', url: 'https://learn.microsoft.com/power-automate/' }] },
];

export type Cert = {
  id: string;
  name: string;
  body: string;
  recognition: number;
  cost: string;
  costUSD: number;
  hours: string;
  nepal: string;
  relevance: number;
  credibility: number;
  usefulness: number;
  renewal: string;
  url: string;
  priority: 1 | 2 | 3;
};

export const CERTS: Cert[] = [
  { id: 'qbo-l1', name: 'QuickBooks Online ProAdvisor Level 1', body: 'Intuit', recognition: 5, cost: 'Free', costUSD: 0, hours: '10 to 20', nepal: 'Available online', relevance: 5, credibility: 4, usefulness: 5, renewal: 'Annual recertification', url: 'https://quickbooks.intuit.com/accountants/', priority: 1 },
  { id: 'qbo-l2', name: 'QuickBooks Online ProAdvisor Level 2', body: 'Intuit', recognition: 5, cost: 'Free', costUSD: 0, hours: '10 to 20', nepal: 'Available online', relevance: 4, credibility: 4, usefulness: 4, renewal: 'Annual recertification', url: 'https://quickbooks.intuit.com/accountants/', priority: 1 },
  { id: 'xero-advisor', name: 'Xero Advisor Certification', body: 'Xero', recognition: 5, cost: 'Free', costUSD: 0, hours: '6 to 12', nepal: 'Available online', relevance: 5, credibility: 4, usefulness: 5, renewal: 'Every 12 months', url: 'https://www.xero.com/us/certifications/', priority: 1 },
  { id: 'xero-payroll', name: 'Xero Payroll Certification (region specific)', body: 'Xero', recognition: 3, cost: 'Free', costUSD: 0, hours: '4 to 8', nepal: 'Available online', relevance: 3, credibility: 3, usefulness: 3, renewal: 'Every 12 months', url: 'https://www.xero.com/us/certifications/', priority: 2 },
  { id: 'dext', name: 'Dext Partner Certification', body: 'Dext', recognition: 3, cost: 'Free (verify)', costUSD: 0, hours: '2 to 4', nepal: 'Online', relevance: 3, credibility: 2, usefulness: 3, renewal: 'Varies', url: 'https://dext.com/', priority: 2 },
  { id: 'a2x', name: 'A2X Certification', body: 'A2X', recognition: 3, cost: 'Free (verify)', costUSD: 0, hours: '3 to 6', nepal: 'Online', relevance: 3, credibility: 3, usefulness: 4, renewal: 'Varies', url: 'https://www.a2xaccounting.com/', priority: 2 },
  { id: 'pl300', name: 'Power BI Data Analyst Associate (PL-300)', body: 'Microsoft', recognition: 4, cost: 'Paid exam; price varies by country', costUSD: 100, hours: '40 to 80', nepal: 'Online proctored or test centre; check availability', relevance: 3, credibility: 4, usefulness: 4, renewal: 'Free annual renewal assessment', url: 'https://learn.microsoft.com/credentials/certifications/data-analyst-associate/', priority: 2 },
  { id: 'mos-excel', name: 'Microsoft Office Specialist: Excel Expert', body: 'Microsoft via Certiport', recognition: 3, cost: 'Paid; check local centre', costUSD: 100, hours: '30 to 50', nepal: 'Through authorised centres', relevance: 3, credibility: 3, usefulness: 3, renewal: 'None', url: 'https://certiport.pearsonvue.com/', priority: 3 },
  { id: 'fmva', name: 'Financial modelling certificate (CFI FMVA or similar)', body: 'Corporate Finance Institute and others', recognition: 3, cost: 'Paid subscription', costUSD: 500, hours: '100 to 150', nepal: 'Online', relevance: 3, credibility: 3, usefulness: 4, renewal: 'Subscription based', url: 'https://corporatefinanceinstitute.com/', priority: 3 },
  { id: 'ifrs-cert', name: 'Diploma in IFRS (ACCA DipIFR)', body: 'ACCA', recognition: 4, cost: 'Paid; exam and registration', costUSD: 400, hours: '100 to 150', nepal: 'Exams available through ACCA centres; check', relevance: 2, credibility: 4, usefulness: 3, renewal: 'None', url: 'https://www.accaglobal.com/', priority: 3 },
  { id: 'ea', name: 'US Enrolled Agent (EA)', body: 'IRS', recognition: 4, cost: 'Exam fees per part; Prometric centres', costUSD: 800, hours: '150 to 250', nepal: 'Check Prometric international availability', relevance: 3, credibility: 5, usefulness: 3, renewal: 'Continuing education every 3 years', url: 'https://www.irs.gov/tax-professionals/enrolled-agents', priority: 3 },
  { id: 'cpa-us', name: 'US CPA licence', body: 'State boards and AICPA', recognition: 5, cost: 'High: evaluation, exams, licensing', costUSD: 3000, hours: '400 plus', nepal: 'International testing available in some countries; licensing rules vary by state', relevance: 2, credibility: 5, usefulness: 3, renewal: 'CPE requirements', url: 'https://nasba.org/', priority: 3 },
  { id: 'linkedin-learning', name: 'LinkedIn Learning certificates', body: 'LinkedIn', recognition: 2, cost: 'Paid subscription after trial', costUSD: 0, hours: 'Varies', nepal: 'Online', relevance: 2, credibility: 2, usefulness: 3, renewal: 'None', url: 'https://www.linkedin.com/learning/', priority: 3 },
];
