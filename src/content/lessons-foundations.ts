import type { Lesson } from '../types';

const V = '2026-12-10';

export const FOUNDATIONS: Lesson[] = [
  {
    id: 'f-what-is-outsourcing',
    track: 'foundations',
    title: 'Freelancing, outsourcing, BPO, KPO and white label: what each one means',
    level: 'beginner',
    minutes: 12,
    summary: 'The vocabulary of the market you are entering, and which model suits a qualified CA with a firm.',
    status: 'general',
    verified: V,
    body: `## Why the words matter

Foreign buyers use these terms to decide whom to hire. If you call yourself a freelancer, they compare you with students charging USD 8 an hour. If you describe a white label outsourcing service led by a Chartered Accountant, they compare you with offshore firms in India and the Philippines. Same work, very different price.

## The models

| Term | What it means | Who buys it | Fit for you |
|---|---|---|---|
| Freelancing | An individual sells their own time or a deliverable, usually through a marketplace | Small businesses, startups, individuals | Good entry point, low ceiling |
| Outsourcing | A business hands a defined function to an outside provider under contract | Any business with a recurring function | Core of your strategy |
| Offshore outsourcing | Outsourcing to a provider in another country, usually for cost and capacity | US, UK, Australian and Canadian firms | Exactly where Nepal competes |
| BPO (business process outsourcing) | Rule based, repeatable processes: data entry, AP, AR, payroll processing | Larger businesses, shared service buyers | Fine for staff delegation, low margin |
| KPO (knowledge process outsourcing) | Work that needs professional judgement: financial reporting, analysis, audit support, modelling | Accounting firms, CFOs, investors | Where your CA qualification earns a premium |
| White label accounting | You do the work, the client firm presents it to its own clients under its own name | CPA firms, bookkeeping firms, accountants in practice | Priority one: recurring, scalable, team friendly |
| Staff augmentation | A dedicated person works as part of the client's team, billed monthly | Firms with steady volume | Natural next step after white label |

## Where you should sit

Start with **KPO and white label services for accounting firms**, supported by **bookkeeping on QuickBooks Online and Xero**, and use marketplaces to gain your first reviews. The reason is simple: an accounting firm abroad has recurring work, understands the value of a qualified accountant, and can give your team steady monthly volume. A single small business rarely can.

## What you already have

You already understand double entry, reconciliations, financial statements, audit evidence and working papers better than most offshore bookkeepers. What you are missing is local software fluency, local terminology (US GAAP vocabulary, UK and Australian tax terms), proof that you can deliver to foreign standards, and a way to be found. Those are learnable in weeks, not years.`,
    steps: [
      { title: 'Write your one line positioning', detail: 'Complete this sentence in your notes: "I lead a Nepal based Chartered Accountancy firm that provides white label bookkeeping, financial reporting and audit support to accounting firms in [country]." Keep it; you will reuse it everywhere.' },
      { title: 'Pick your model for the next 90 days', detail: 'Marketplaces for first reviews, LinkedIn and direct outreach for firm partnerships. Write both down.' },
    ],
    mistakes: [
      'Describing yourself as a freelancer who can do anything in accounting. Buyers trust specialists.',
      'Treating BPO data entry as your main offer. It pays least and gives the qualification no weight.',
      'Promising services that need a foreign licence, such as signing a US audit opinion.',
    ],
    exercise: 'List five services you have personally delivered in Nepal. Next to each, write whether it is BPO, KPO or white label friendly, and whether a foreign accounting firm would buy it.',
    checklist: ['I can explain the difference between BPO and KPO', 'I know what white label accounting means', 'I have written my one line positioning'],
    quiz: [
      { q: 'A US CPA firm pays you to prepare monthly financial statements that it sends to its clients under its own name. What is this?', options: ['Freelancing', 'White label accounting', 'Staff augmentation', 'BPO data entry'], answer: 1, why: 'The work is presented under the client firm\'s brand. That is white label.' },
      { q: 'Which model gives your CA qualification the most commercial weight?', options: ['BPO', 'KPO', 'General freelancing', 'Data entry'], answer: 1, why: 'Knowledge process work depends on professional judgement, which is what the qualification evidences.' },
    ],
    nepali: 'White label भनेको तपाईंले काम गर्नुहुन्छ तर विदेशी फर्मले आफ्नै नाममा आफ्नो ग्राहकलाई बुझाउँछ। यसले नियमित मासिक काम दिन्छ।',
    next: 'f-why-firms-outsource',
  },
  {
    id: 'f-why-firms-outsource',
    track: 'foundations',
    title: 'Why foreign accounting firms outsource, and what they fear',
    level: 'beginner',
    minutes: 10,
    summary: 'Understand the buyer: capacity shortages, seasonal peaks, margin pressure, and the risks that stop them from hiring you.',
    status: 'general',
    verified: V,
    body: `## The pressures on a small CPA or accounting firm abroad

- **People shortage.** Accounting firms in the US, UK and Australia have struggled for years to hire and keep junior staff. The work does not shrink when people leave.
- **Seasonal peaks.** Tax season in the US (January to April), year end in the UK and the June 30 year end in Australia create months where partners work seventy hour weeks.
- **Margin pressure.** Clients resist fee increases while salaries rise. Offshore support lets a firm keep its fees and protect its margin.
- **Growth without hiring.** A firm that wins new clients needs capacity immediately, not after a three month hiring process.

## What they fear

| Fear | What they are really asking | How you answer |
|---|---|---|
| Quality | Will I spend more time reviewing than doing it myself? | A paid pilot, review checklists, a CA reviewing every file |
| Confidentiality and data security | Will my client data leak? | NDA, access through their systems, no local downloads, written security policy |
| Communication | Will I understand you and will you respond? | Clear written English, agreed response times, overlap hours |
| Reliability | Will you disappear in month three? | A firm, not an individual; a named backup reviewer |
| Compliance | Am I allowed to use you? | You work under their supervision; they sign and own the client relationship |

## The insight that wins work

Firms do not buy cheap labour. They buy **time back for partners** and **reliable capacity**. Price matters, but a firm will happily pay more to someone who needs less review. Your CA qualification and audit background are evidence that you need less review. Lead with that.`,
    mistakes: ['Opening with price. Open with reliability and reduced review time.', 'Ignoring data security until the client asks. Raise it first.'],
    exercise: 'Write three sentences you would say to a US firm owner who is worried about quality. Save them in your notes for the objection library.',
    checklist: ['I can name three reasons firms outsource', 'I can answer the five common fears'],
    quiz: [{ q: 'What does a small accounting firm usually value most from an outsourcing partner?', options: ['The lowest hourly rate', 'Work that needs little review, delivered reliably', 'A large team', 'A foreign address'], answer: 1, why: 'Partner time is the scarce resource. Low review time saves it.' }],
    next: 'f-how-firms-evaluate',
  },
  {
    id: 'f-how-firms-evaluate',
    track: 'foundations',
    title: 'How foreign clients evaluate an outsourcing provider',
    level: 'beginner',
    minutes: 10,
    summary: 'The informal scorecard buyers use, and how to score well on it without any foreign experience yet.',
    status: 'general',
    verified: V,
    body: `## The buyer's scorecard

Most buyers never write it down, but they judge you on roughly these points, in this order:

1. **Relevance.** Have you done this exact kind of work? Do you know their software?
2. **Proof.** Reviews, samples, case studies, certifications, a real website.
3. **Communication.** Is the first message clear, specific and free of errors?
4. **Process.** Do you explain how you will work, review and deliver?
5. **Security.** Do you mention confidentiality before they ask?
6. **Price and terms.** Is the price sensible for the value and the risk?

## Scoring well with no foreign clients yet

| Gap | Honest way to close it |
|---|---|
| No foreign reviews | Win three to five small marketplace jobs, deliver brilliantly, ask for honest feedback |
| No foreign samples | Build demonstration projects on fictional companies in QuickBooks Online and Xero, labelled as demonstrations |
| No local software proof | Earn the free QuickBooks ProAdvisor and Xero Advisor certifications |
| No visible presence | A clean LinkedIn profile, a simple firm website, a capability statement PDF |
| No local knowledge | Learn the vocabulary: 1099s, sales tax, VAT returns, BAS, accruals vs cash basis |

## What you must never do

Do not claim foreign clients you do not have, invent testimonials, or imply you hold a CPA licence. A single discovered exaggeration ends a relationship and can raise professional conduct issues with ICAN. Your real story is strong enough: dual qualified CA, years of audit and reporting work, your own firm, and a team you can scale.`,
    exercise: 'Score yourself 1 to 5 on each of the six scorecard points. The two lowest scores become your focus for the next 30 days.',
    checklist: ['I know the six things buyers judge', 'I have scored myself and picked two focus areas'],
    next: 'f-nepal-advantage',
  },
  {
    id: 'f-nepal-advantage',
    track: 'foundations',
    title: 'The Nepal advantage: positioning against India and the Philippines',
    level: 'beginner',
    minutes: 10,
    summary: 'How a Nepalese CA competes with established offshore providers, and which advantages are real.',
    status: 'general',
    verified: V,
    body: `## Real advantages

- **Qualification depth.** ICAI and ICAN syllabi cover financial reporting, audit and taxation to a depth that most offshore bookkeepers lack. Being qualified through both is uncommon.
- **Time zone.** Nepal is UTC+5:45. Work handed over at the end of a US day is done by the next US morning. For Australia and the UAE the overlap is large. For the UK there is a comfortable afternoon overlap.
- **Cost structure.** Your costs in Nepal let you charge well below a local hire while still earning a strong margin.
- **Owner attention.** A large Indian BPO puts a junior on the account. You can promise that a qualified CA reviews every file. Small firms value this.

## Real disadvantages, and what to do about them

| Disadvantage | Response |
|---|---|
| Nepal is less known as an outsourcing destination | Lead with your qualification and process, not the country |
| Payment receipt is less familiar to clients | Offer clear options: bank wire, Upwork, Payoneer where available |
| Fewer reference clients in the market | Pilots, marketplace reviews, careful case studies |
| Internet and power reliability concerns | Mention backup connectivity and power in your security and continuity note |

## Working hours compared with Nepal

| Location | Difference from Nepal | Practical overlap |
|---|---|---|
| New York (EST) | Nepal is 10h45m ahead (9h45m in US summer) | Their 8 to 10 am is your 6:45 to 8:45 pm |
| London (GMT) | Nepal is 5h45m ahead (4h45m in UK summer) | Their 9 am to 1 pm is your 2:45 to 6:45 pm |
| Sydney (AEST) | Sydney is 4h15m ahead (5h15m in summer) | Their 1 to 5 pm is your 8:45 am to 12:45 pm |
| Dubai (GST) | Nepal is 1h45m ahead | Almost full overlap |
| Singapore | Singapore is 2h15m ahead | Almost full overlap |

Daylight saving changes these by an hour for part of the year. Check any meeting time with a world clock before you confirm it.`,
    exercise: 'Write a 60 word paragraph explaining why a US firm should consider a Nepal based CA firm, using only true statements.',
    checklist: ['I can name four real advantages', 'I know my overlap hours with the US, UK and Australia'],
    next: 'f-services-to-offer',
  },
  {
    id: 'f-services-to-offer',
    track: 'foundations',
    title: 'Choosing your first three services',
    level: 'beginner',
    minutes: 12,
    summary: 'Focus wins. Pick three services that are in demand, match your skills, and can become recurring.',
    status: 'general',
    verified: V,
    body: `## The rule of three

Offering twenty services tells buyers you are not expert in any. Offer three, done excellently, with a fourth for later. Use the Service Catalogue in Business to compare all forty options with demand, difficulty and recurring potential.

## A recommended starting set for you

1. **Monthly bookkeeping and bank reconciliation on QuickBooks Online and Xero.** Highest volume of demand, recurring by nature, easy to delegate to trained staff later.
2. **Month end close and management reporting.** Builds on bookkeeping and uses your reporting skill. Higher value per hour.
3. **Audit and review support for accounting firms.** Working papers, lead schedules, tie outs, PBC tracking. Uses your audit background and is rare among bookkeepers.

Later: accounting cleanup projects, financial modelling and Virtual CFO reporting.

## How to test a service before committing

- Search the service on Upwork and count jobs posted in the last 30 days.
- Look at budgets and client hire rates.
- Search the same phrase on LinkedIn for firms advertising it, and note their prices if shown.
- Ask two people in your network abroad whether firms they know buy it.

If a service has steady demand, budgets you can live with, and a path to monthly work, keep it.`,
    steps: [
      { title: 'Open the Service Catalogue', detail: 'Go to Business, then Service Catalogue. Sort by recurring potential.' },
      { title: 'Shortlist five, choose three', detail: 'Save your three choices in Settings under Preferred services. The daily plan and templates will use them.' },
      { title: 'Validate demand', detail: 'Use the search links in Find Work to count recent jobs for each service.' },
    ],
    mistakes: ['Choosing services because they sound impressive rather than because buyers ask for them.', 'Leading with tax return preparation for foreign jurisdictions where you are not licensed.'],
    checklist: ['I have chosen three services', 'I have saved them in Settings', 'I have checked recent demand for each'],
    next: 'f-legal-limits',
  },
  {
    id: 'f-legal-limits',
    track: 'foundations',
    title: 'What you may and may not do for foreign clients',
    level: 'beginner',
    minutes: 12,
    summary: 'Your ICAI and ICAN qualifications do not license reserved work abroad. Know the boundary before you sell.',
    status: 'general',
    verified: V,
    body: `## The principle

Your qualifications let you practise as a Chartered Accountant in Nepal (ICAN) and India (ICAI, subject to its membership and practice rules). They do **not** give you a licence to perform reserved activities in other countries. Reserved activities are those a law restricts to locally licensed professionals.

## Usually reserved abroad

| Activity | Typical position |
|---|---|
| Signing a statutory audit or review opinion | Reserved to licensed auditors (for example a CPA firm registered with a US state board, a UK registered auditor, an Australian registered company auditor) |
| Representing a taxpayer before a tax authority | Restricted (for example US representation is limited to CPAs, attorneys and enrolled agents; UK and Australia have their own rules, Australia requires registered tax agents to lodge for a fee) |
| Using a protected title | You may not call yourself a CPA, Chartered Accountant (UK sense), or registered tax agent unless licensed there |
| Signing tax returns as preparer | Rules vary; in the US a paid preparer needs a PTIN, and in Australia a fee charging preparer must be a registered tax agent |

## Usually open, under the client's supervision

- Bookkeeping, reconciliations, payables, receivables, payroll processing support.
- Preparing draft financial statements, management accounts and reports for the client firm to review and issue.
- Audit support: working papers, testing, schedules, which the licensed firm reviews and signs.
- Tax workpapers and draft returns for review and filing by a licensed preparer at the client firm.
- Financial modelling, budgeting, forecasting, analysis, dashboards and process documentation.

## Your own professional obligations

ICAN's Code of Ethics continues to apply to you wherever your clients are: integrity, objectivity, professional competence, confidentiality and professional behaviour. Check ICAN's current rules on what a member in practice may undertake, on advertising, and on whether outsourcing work should be done through the firm or a separate entity. See the Compliance Centre for links.

> This is educational guidance. Licensing rules differ by state and country and change. Confirm the position for each jurisdiction before you accept reserved work.`,
    mistakes: ['Writing "CPA level services" or similar phrases that imply a licence.', 'Agreeing to file returns directly with a foreign tax authority for a fee.'],
    checklist: ['I know which activities are usually reserved abroad', 'I will always work under the licensed client firm for reserved areas', 'I have read ICAN\'s current rules on practice and advertising'],
    links: [
      { label: 'ICAN, The Institute of Chartered Accountants of Nepal', url: 'https://www.ican.org.np/' },
      { label: 'IRS: Understanding tax return preparer credentials', url: 'https://www.irs.gov/tax-professionals/understanding-tax-return-preparer-credentials-and-qualifications' },
      { label: 'Tax Practitioners Board (Australia)', url: 'https://www.tpb.gov.au/' },
    ],
    quiz: [{ q: 'A UK client asks you to sign its statutory audit report. What do you do?', options: ['Sign it under your ICAN membership', 'Decline the signing; offer audit support to a UK registered auditor', 'Sign it as a Chartered Accountant', 'Ask a friend to sign'], answer: 1, why: 'Statutory audit opinions are reserved to registered auditors in that jurisdiction.' }],
    next: 'f-business-model',
  },
  {
    id: 'f-business-model',
    track: 'foundations',
    title: 'From one assignment to an outsourcing firm: the business model',
    level: 'intermediate',
    minutes: 14,
    summary: 'The path from first marketplace job to recurring contracts that keep a team busy.',
    status: 'general',
    verified: V,
    body: `## The ladder

| Rung | What it looks like | Revenue shape | Your role |
|---|---|---|---|
| 1. First jobs | Small fixed price tasks on Upwork or Fiverr | Irregular | You do everything |
| 2. Repeat clients | Two or three clients come back monthly | Becoming regular | You do, staff assist |
| 3. Retainers | Monthly bookkeeping or reporting packages | Recurring | You review, staff prepare |
| 4. Firm partnerships | White label contracts with accounting firms | Recurring, larger | You manage, team delivers |
| 5. Dedicated staff | Firms pay monthly for named team members | Recurring, predictable | You build the team and quality system |

## The economics in one paragraph

A single marketplace job may pay USD 50 to 300. A monthly bookkeeping client might pay USD 200 to 800. A white label partnership with an accounting firm might send ten such clients. A dedicated accountant placed with a firm may bill USD 1,200 to 2,500 a month. These ranges are illustrative, not promises, but they show why the ladder matters: each rung multiplies revenue without multiplying your sales effort.

## What changes at each rung

- At rung 2 you need **written processes** so quality does not depend on memory.
- At rung 3 you need **engagement letters and SLAs**.
- At rung 4 you need **a quality review system and data security policy**.
- At rung 5 you need **hiring, training and utilisation tracking**.

Saphal Learns has tools for each: SOP library, contract toolkit, capacity planner and staff training.`,
    exercise: 'Write down which rung you are on today and what single event would move you to the next one.',
    checklist: ['I know the five rungs', 'I know what I need to build before each rung'],
    next: 'f-trust',
  },
  {
    id: 'f-trust',
    track: 'foundations',
    title: 'Building trust with a client who has never met you',
    level: 'intermediate',
    minutes: 10,
    summary: 'Trust is built by small, kept promises. A practical sequence for the first 30 days with any new client.',
    status: 'general',
    verified: V,
    body: `## Trust is a sequence, not a claim

Nobody trusts a stranger because the stranger says they are trustworthy. They trust a stranger who keeps a small promise, then a bigger one.

## The first 30 days with a new client

1. **Before the start.** Send a short written plan: what you will do, what you need from them, when they will hear from you.
2. **Day 1.** Confirm access works and list any missing documents in one message, not five.
3. **First delivery.** Deliver a day early. Include a short note on what you did, what you assumed and what needs their decision.
4. **Every week.** A three line status update, even when nothing is wrong.
5. **First problem.** Report it immediately with a proposed fix. Clients forgive mistakes; they do not forgive surprises.
6. **Day 30.** Ask for feedback: what should we keep doing, what should we change?

## Small signals that matter

- Reply within the agreed time, even if only to say when you will answer fully.
- Use the client's terminology and chart of accounts names.
- Keep a running questions log instead of interrupting them repeatedly.
- Never send work you have not reviewed yourself.`,
    checklist: ['I have a first 30 days routine', 'I will send a weekly status even when nothing is wrong'],
    next: 'f-first-90-days',
  },
  {
    id: 'f-first-90-days',
    track: 'foundations',
    title: 'Your first 90 days: what success realistically looks like',
    level: 'beginner',
    minutes: 8,
    summary: 'Set expectations you can meet, and measure activity before results.',
    status: 'estimate',
    verified: V,
    body: `## Realistic targets

Results lag activity. In the first 90 days, measure what you control:

| Measure | Reasonable 90 day target |
|---|---|
| Profiles complete (LinkedIn, Upwork, one more) | 3 |
| Free certifications earned (QuickBooks, Xero) | 2 |
| Demonstration portfolio pieces | 4 |
| Tailored marketplace proposals | 40 to 60 |
| Foreign accounting firms researched | 60 |
| Personalised outreach messages | 40 |
| Discovery calls | 3 to 6 |
| Paid clients | 1 to 3 |

These are planning estimates based on typical conversion in professional services, not promises. Your own data, recorded in the CRM and analytics, will replace them within weeks.

## The one rule

**Do not spend more than one third of your time studying.** Every week must include proposals or outreach. Saphal Learns enforces this: if you finish lessons without taking action, the daily plan will move execution tasks to the top.`,
    checklist: ['I accept that activity comes before results', 'I will track my activity in Saphal Learns'],
  },
];
