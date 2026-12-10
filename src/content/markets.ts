import type { Link } from '../types';

/*
  Market Explorer data. Factor scores are 1 to 5 editorial judgements for a
  Nepal based CA firm starting out (5 is most favourable to you, so a high
  "competition" score means competition is manageable). Reasoning is given
  for each so the owner can disagree and re-weight in the app.
*/
export type MarketFactors = {
  demand: number;
  compatibility: number;
  competition: number;
  entry: number;
  profit: number;
  regulation: number;
  communication: number;
  timezone: number;
  payment: number;
  growth: number;
};

export type Market = {
  id: string;
  name: string;
  factors: MarketFactors;
  reasoning: string;
  demandNote: string;
  services: string[];
  industries: string;
  software: string;
  frameworks: string;
  regulation: string;
  culture: string;
  expectations: string;
  pricing: string;
  hours: string;
  language: string;
  payment: string;
  channels: string;
  bodies: Link[];
  barriers: string;
  recurring: string;
};

export const FACTOR_LABELS: Record<keyof MarketFactors, string> = {
  demand: 'Demand for outsourcing',
  compatibility: 'Professional compatibility',
  competition: 'Competition (higher is easier)',
  entry: 'Ease of entry',
  profit: 'Profit potential',
  regulation: 'Regulatory freedom',
  communication: 'Communication fit',
  timezone: 'Time zone fit',
  payment: 'Payment accessibility',
  growth: 'Long term growth',
};

export const MARKETS: Market[] = [
  {
    id: 'us',
    name: 'United States',
    factors: { demand: 5, compatibility: 4, competition: 2, entry: 3, profit: 5, regulation: 3, communication: 4, timezone: 3, payment: 4, growth: 5 },
    reasoning: 'Largest market for offshore bookkeeping and tax season support, driven by staffing shortages in CPA firms. QuickBooks dominance makes skills transferable. Strong competition from India and the Philippines. Overnight turnaround suits the time difference.',
    demandNote: 'High and persistent, especially January to April (tax season) and for small business bookkeeping.',
    services: ['bookkeeping', 'cleanup', 'month-end', 'tax-prep-support', 'audit-support', 'ecommerce'],
    industries: 'Professional services, construction, real estate, restaurants, e-commerce, healthcare practices',
    software: 'QuickBooks Online dominates small business; Xero smaller share; Gusto and ADP for payroll; Bill.com',
    frameworks: 'US GAAP; many small businesses use tax basis or cash basis',
    regulation: 'CPA licences are issued by state boards. Audit and review opinions are reserved to licensed CPA firms. Tax representation is limited to CPAs, attorneys and enrolled agents; paid preparers need a PTIN.',
    culture: 'Direct, informal, fast. First names. Responsiveness valued highly.',
    expectations: 'Quick replies, clear scope, proactive updates, work ready at start of their day.',
    pricing: 'Offshore bookkeeping commonly USD 15 to 35 hourly; monthly packages USD 200 to 800 for small clients.',
    hours: 'Eastern Time is 10h45m behind Nepal (9h45m in US summer). Their morning is your evening.',
    language: 'American English; US spelling.',
    payment: 'Upwork, ACH or wire; clients may ask for US based payment methods. Plan for SWIFT to Nepal.',
    channels: 'Upwork, LinkedIn, QuickBooks ProAdvisor directory, state CPA society directories, CPA firm owner communities',
    bodies: [
      { label: 'AICPA', url: 'https://www.aicpa-cima.com/' },
      { label: 'NASBA (state boards)', url: 'https://nasba.org/' },
      { label: 'IRS: preparer credentials', url: 'https://www.irs.gov/tax-professionals/understanding-tax-return-preparer-credentials-and-qualifications' },
    ],
    barriers: 'Trust, data security expectations, competition from established offshore firms.',
    recurring: 'Very high: monthly bookkeeping and annual tax season contracts.',
  },
  {
    id: 'uk',
    name: 'United Kingdom',
    factors: { demand: 4, compatibility: 4, competition: 3, entry: 3, profit: 4, regulation: 3, communication: 4, timezone: 4, payment: 4, growth: 4 },
    reasoning: 'Many small accounting practices facing staffing gaps; Making Tax Digital increases bookkeeping digitisation. Good afternoon overlap. Requires FRS 102 and VAT familiarity. GDPR obligations require data processing agreements.',
    demandNote: 'Steady, with peaks around January self assessment and year end accounts.',
    services: ['bookkeeping', 'financial-statements', 'year-end', 'tax-prep-support', 'management-accounting'],
    industries: 'Professional services, hospitality, construction, retail, property',
    software: 'Xero strong, QuickBooks, Sage; IRIS and CCH for practices; Dext',
    frameworks: 'FRS 102, FRS 105 for micro entities, IFRS for listed groups',
    regulation: 'Statutory audit reserved to registered auditors. Accountancy services are supervised for anti money laundering. Personal data falls under UK GDPR.',
    culture: 'Polite, understated, reliable. Avoid over promising.',
    expectations: 'Accuracy, VAT knowledge, consistent communication, data protection compliance.',
    pricing: 'Offshore support commonly GBP 12 to 30 hourly; practices prefer per client monthly fees.',
    hours: 'London is 5h45m behind Nepal (4h45m in UK summer). Their morning is your afternoon.',
    language: 'British English; UK spelling.',
    payment: 'Bank transfer (SWIFT), Upwork; clients familiar with paying overseas suppliers.',
    channels: 'LinkedIn, Xero advisor directory, UK practice owner communities, accounting bodies\' events',
    bodies: [
      { label: 'ICAEW', url: 'https://www.icaew.com/' },
      { label: 'ACCA', url: 'https://www.accaglobal.com/' },
      { label: 'ICO (data protection)', url: 'https://ico.org.uk/' },
    ],
    barriers: 'GDPR documentation, preference for UK based staff among some practices.',
    recurring: 'High: monthly bookkeeping and annual accounts cycles.',
  },
  {
    id: 'au',
    name: 'Australia',
    factors: { demand: 5, compatibility: 4, competition: 3, entry: 3, profit: 4, regulation: 3, communication: 4, timezone: 5, payment: 4, growth: 4 },
    reasoning: 'Australian firms have used offshore teams in Asia for years and accept the model. Excellent time zone overlap with Nepal. Xero dominance. Tax agent services are regulated, so work must be supervised by registered agents.',
    demandNote: 'High, with peaks around 30 June year end and BAS quarters.',
    services: ['bookkeeping', 'dedicated-staff', 'year-end', 'tax-prep-support', 'month-end'],
    industries: 'Trades, construction, hospitality, professional services, property',
    software: 'Xero dominant, MYOB, QuickBooks; Xero Practice Manager',
    frameworks: 'AASB standards; many small entities prepare special purpose reports',
    regulation: 'Fee charging tax and BAS services require registration with the Tax Practitioners Board. Offshore staff work under the registered agent\'s supervision.',
    culture: 'Friendly, informal, direct. Practical over theoretical.',
    expectations: 'Xero fluency, BAS and GST knowledge, overlap during their business day.',
    pricing: 'Offshore staff commonly AUD 15 to 35 hourly or dedicated staff AUD 1,800 to 3,500 per month.',
    hours: 'Sydney is 4h15m ahead of Nepal (5h15m in Australian summer). Your morning is their afternoon.',
    language: 'Australian English; UK style spelling.',
    payment: 'Bank transfer, Upwork; comfortable paying offshore teams.',
    channels: 'LinkedIn, Xero advisor directory, Australian accounting practice communities',
    bodies: [
      { label: 'CPA Australia', url: 'https://www.cpaaustralia.com.au/' },
      { label: 'CA ANZ', url: 'https://www.charteredaccountantsanz.com/' },
      { label: 'Tax Practitioners Board', url: 'https://www.tpb.gov.au/' },
    ],
    barriers: 'Competition from established Philippine and Indian providers; strict commercial email rules.',
    recurring: 'Very high: dedicated staff and monthly arrangements are common.',
  },
  {
    id: 'ca',
    name: 'Canada',
    factors: { demand: 4, compatibility: 4, competition: 3, entry: 3, profit: 4, regulation: 3, communication: 4, timezone: 3, payment: 4, growth: 4 },
    reasoning: 'Similar to the US with QuickBooks and Xero usage and small firm staffing pressure. Provincial GST, HST and PST add complexity.',
    demandNote: 'Steady, with peaks around April personal tax and fiscal year ends.',
    services: ['bookkeeping', 'cleanup', 'year-end', 'month-end'],
    industries: 'Professional services, construction, real estate, retail',
    software: 'QuickBooks Online, Xero, Sage',
    frameworks: 'ASPE for private companies, IFRS for public',
    regulation: 'CPA designations regulated provincially; public accounting licensing applies to assurance.',
    culture: 'Polite, collaborative, direct.',
    expectations: 'Sales tax knowledge, reliability, clear communication.',
    pricing: 'Similar to US ranges, in CAD.',
    hours: 'Toronto is 10h45m behind Nepal (9h45m in summer).',
    language: 'English (and French in Quebec).',
    payment: 'Bank transfer, Upwork.',
    channels: 'LinkedIn, QuickBooks ProAdvisor directory, CPA Canada resources',
    bodies: [{ label: 'CPA Canada', url: 'https://www.cpacanada.ca/' }],
    barriers: 'Provincial differences, smaller market than US.',
    recurring: 'High.',
  },
  {
    id: 'ae',
    name: 'United Arab Emirates',
    factors: { demand: 4, compatibility: 5, competition: 2, entry: 4, profit: 3, regulation: 3, communication: 4, timezone: 5, payment: 4, growth: 5 },
    reasoning: 'Corporate tax (from 2023) and VAT have increased demand for bookkeeping and compliance support. Large South Asian professional community and near full time zone overlap. Prices are lower than US and UK and competition from Indian providers is strong.',
    demandNote: 'Growing since VAT (2018) and corporate tax (2023).',
    services: ['bookkeeping', 'financial-statements', 'month-end', 'audit-support', 'vcfo'],
    industries: 'Trading, real estate, hospitality, logistics, free zone companies',
    software: 'Zoho Books, QuickBooks, Xero, Tally',
    frameworks: 'IFRS',
    regulation: 'Tax agents registered with the Federal Tax Authority for representation; audit by registered auditors.',
    culture: 'Relationship driven, formal at first, values trust and referrals.',
    expectations: 'VAT and corporate tax awareness, IFRS, responsiveness.',
    pricing: 'Lower than Western markets; monthly packages often AED 500 to 2,500.',
    hours: 'Dubai is 1h45m behind Nepal: almost full overlap.',
    language: 'English widely used in business.',
    payment: 'Bank transfer; familiar with South Asian providers.',
    channels: 'LinkedIn, Nepali and Indian professional networks in the Gulf, ICAI Dubai chapter events',
    bodies: [{ label: 'UAE Federal Tax Authority', url: 'https://tax.gov.ae/' }],
    barriers: 'Price sensitivity, relationship building takes time.',
    recurring: 'High for bookkeeping and VAT support.',
  },
  {
    id: 'sg',
    name: 'Singapore',
    factors: { demand: 3, compatibility: 4, competition: 3, entry: 3, profit: 4, regulation: 3, communication: 4, timezone: 5, payment: 4, growth: 4 },
    reasoning: 'Regional hub with many small companies needing bookkeeping and financial statements. Strong time zone overlap. Corporate service providers often outsource.',
    demandNote: 'Moderate, steady.',
    services: ['bookkeeping', 'financial-statements', 'year-end'],
    industries: 'Holding companies, trading, tech startups, services',
    software: 'Xero, QuickBooks',
    frameworks: 'SFRS (aligned with IFRS)',
    regulation: 'Public accountants registered with ACRA for audit.',
    culture: 'Efficient, precise, formal.',
    expectations: 'Accuracy, punctuality, XBRL awareness for filings.',
    pricing: 'Mid range.',
    hours: 'Singapore is 2h15m ahead of Nepal.',
    language: 'English.',
    payment: 'Bank transfer.',
    channels: 'LinkedIn, corporate service providers',
    bodies: [{ label: 'ISCA', url: 'https://isca.org.sg/' }, { label: 'ACRA', url: 'https://www.acra.gov.sg/' }],
    barriers: 'Smaller market; strong local providers.',
    recurring: 'Moderate to high.',
  },
  {
    id: 'nz',
    name: 'New Zealand',
    factors: { demand: 3, compatibility: 4, competition: 3, entry: 3, profit: 4, regulation: 4, communication: 4, timezone: 4, payment: 4, growth: 3 },
    reasoning: 'Small but Xero centric market with practices open to offshore support; Xero originated there.',
    demandNote: 'Moderate.',
    services: ['bookkeeping', 'year-end', 'dedicated-staff'],
    industries: 'Agriculture, trades, hospitality, services',
    software: 'Xero dominant, MYOB',
    frameworks: 'NZ IFRS and simplified frameworks',
    regulation: 'Tax agent registration with IRD NZ for agent services.',
    culture: 'Friendly, informal, honest.',
    expectations: 'Xero skill, GST knowledge.',
    pricing: 'Similar to Australia in NZD.',
    hours: 'Auckland is 6h15m ahead of Nepal (7h15m in NZ summer).',
    language: 'English.',
    payment: 'Bank transfer.',
    channels: 'LinkedIn, Xero advisor directory',
    bodies: [{ label: 'CA ANZ', url: 'https://www.charteredaccountantsanz.com/' }],
    barriers: 'Small market size.',
    recurring: 'High.',
  },
  {
    id: 'ie',
    name: 'Ireland',
    factors: { demand: 3, compatibility: 4, competition: 3, entry: 3, profit: 4, regulation: 3, communication: 4, timezone: 4, payment: 4, growth: 3 },
    reasoning: 'Similar practice structure to the UK with EU GDPR obligations. Smaller market.',
    demandNote: 'Moderate.',
    services: ['bookkeeping', 'year-end', 'payroll'],
    industries: 'Services, hospitality, tech',
    software: 'Xero, Sage, Surf Accounts',
    frameworks: 'FRS 102 (Irish GAAP), IFRS',
    regulation: 'Registered auditors for audit; EU GDPR.',
    culture: 'Friendly, relationship oriented.',
    expectations: 'VAT knowledge, data protection.',
    pricing: 'Similar to UK in EUR.',
    hours: 'Dublin is 5h45m behind Nepal (4h45m in summer).',
    language: 'English.',
    payment: 'SEPA or SWIFT.',
    channels: 'LinkedIn, Chartered Accountants Ireland events',
    bodies: [{ label: 'Chartered Accountants Ireland', url: 'https://www.charteredaccountants.ie/' }],
    barriers: 'GDPR data transfer requirements.',
    recurring: 'Moderate to high.',
  },
  {
    id: 'eu',
    name: 'Other European markets',
    factors: { demand: 3, compatibility: 3, competition: 3, entry: 2, profit: 4, regulation: 2, communication: 2, timezone: 4, payment: 4, growth: 3 },
    reasoning: 'Demand exists, especially in the Netherlands and Nordics, but local language, local GAAP and local tax rules raise entry barriers. Best approached through English speaking international groups.',
    demandNote: 'Varies by country.',
    services: ['financial-reporting', 'consolidation', 'modelling'],
    industries: 'International groups, tech',
    software: 'Varies by country; Exact, Visma, SAP',
    frameworks: 'Local GAAP, IFRS for groups',
    regulation: 'Local licensing; EU GDPR.',
    culture: 'Varies; generally formal and precise.',
    expectations: 'Language and local rules.',
    pricing: 'Mid to high.',
    hours: 'Central Europe is 4h45m behind Nepal (3h45m in summer).',
    language: 'Local languages often required.',
    payment: 'SEPA or SWIFT.',
    channels: 'LinkedIn, international groups',
    bodies: [{ label: 'Accountancy Europe', url: 'https://accountancyeurope.eu/' }],
    barriers: 'Language and local rules.',
    recurring: 'Moderate.',
  },
];

export const marketById: Record<string, Market> = Object.fromEntries(MARKETS.map((m) => [m.id, m]));

export type Niche = { id: string; name: string; complexity: number; demand: number; acquisition: number; profit: number; recurring: number; fit: number; note: string };

/* 1 to 5; acquisition is ease of acquisition (5 easiest). Fit reflects a CA with audit and reporting background. */
export const NICHES: Niche[] = [
  { id: 'cpa', name: 'Small accounting and CPA firms', complexity: 3, demand: 5, acquisition: 3, profit: 4, recurring: 5, fit: 5, note: 'Best fit: they value qualifications and send repeat volume. Priority one.' },
  { id: 'bookkeeping-firms', name: 'Bookkeeping firms', complexity: 2, demand: 4, acquisition: 3, profit: 3, recurring: 5, fit: 4, note: 'Volume work, price sensitive; good for staff delegation.' },
  { id: 'vcfo-firms', name: 'Virtual CFO businesses', complexity: 4, demand: 3, acquisition: 3, profit: 4, recurring: 4, fit: 4, note: 'Need reporting and modelling support; higher value.' },
  { id: 'ecom', name: 'E-commerce businesses', complexity: 3, demand: 4, acquisition: 4, profit: 3, recurring: 5, fit: 3, note: 'Large demand on marketplaces; learn A2X and payout reconciliation.' },
  { id: 'amazon', name: 'Amazon sellers', complexity: 4, demand: 3, acquisition: 4, profit: 3, recurring: 4, fit: 3, note: 'Specialist tools and fee structures; good niche once learned.' },
  { id: 'shopify', name: 'Shopify businesses', complexity: 3, demand: 4, acquisition: 4, profit: 3, recurring: 5, fit: 3, note: 'Similar to e-commerce; many small brands.' },
  { id: 're', name: 'Real estate businesses', complexity: 3, demand: 3, acquisition: 3, profit: 3, recurring: 5, fit: 3, note: 'Stable recurring work; property level tracking.' },
  { id: 'construction', name: 'Construction businesses', complexity: 4, demand: 3, acquisition: 3, profit: 4, recurring: 4, fit: 4, note: 'Job costing and WIP need real accounting skill.' },
  { id: 'startups', name: 'Startups', complexity: 3, demand: 3, acquisition: 3, profit: 3, recurring: 4, fit: 3, note: 'Fast moving; investors want clean books.' },
  { id: 'saas', name: 'SaaS companies', complexity: 4, demand: 3, acquisition: 2, profit: 4, recurring: 5, fit: 4, note: 'Revenue recognition makes your reporting skills valuable.' },
  { id: 'prof-services', name: 'Professional service firms', complexity: 2, demand: 3, acquisition: 3, profit: 3, recurring: 5, fit: 4, note: 'Simple books, loyal clients.' },
  { id: 'nonprofit', name: 'Nonprofit organisations', complexity: 3, demand: 3, acquisition: 3, profit: 3, recurring: 5, fit: 5, note: 'Your NGO audit experience in Nepal transfers well.' },
  { id: 'healthcare', name: 'Healthcare practices', complexity: 3, demand: 3, acquisition: 2, profit: 4, recurring: 5, fit: 3, note: 'Privacy rules (such as HIPAA in the US) raise security demands.' },
  { id: 'hospitality', name: 'Hospitality businesses', complexity: 3, demand: 3, acquisition: 3, profit: 2, recurring: 4, fit: 4, note: 'Your hotel sector audit experience helps; thin margins.' },
  { id: 'sme', name: 'Small and medium enterprises (general)', complexity: 2, demand: 4, acquisition: 3, profit: 3, recurring: 4, fit: 4, note: 'Broad but unfocused; choose an industry within it.' },
];
