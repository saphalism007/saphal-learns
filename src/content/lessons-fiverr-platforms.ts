import type { Lesson } from '../types';

const V = '2026-12-10';

export const FIVERR: Lesson[] = [
  {
    id: 'fv-how-fiverr-works',
    track: 'fiverr',
    title: 'How Fiverr works for professional services',
    level: 'beginner',
    minutes: 10,
    summary: 'Buyers come to you through gigs. Fees, clearing periods and payouts explained.',
    status: 'reported',
    verified: V,
    body: `## The model

On Upwork you apply to jobs. On Fiverr, buyers search and buy **gigs**: packaged services with fixed scope and price. Your gig must be found in search and must convince in seconds.

## Costs and timing (confirm in your seller dashboard)

| Item | Current position |
|---|---|
| Seller commission | 20 percent of each order, including tips (Fiverr help centre, reported consistently) |
| Clearing period | Funds clear after a period, commonly 14 days, shorter for higher seller levels |
| Payout options | PayPal, Payoneer, bank transfer through Payoneer, depending on country. PayPal does not currently support Nepali withdrawals, so Payoneer is the usual route. Verify Payoneer's current Nepal availability before relying on it |
| Withdrawal fees | Vary by method; Fiverr's own help pages have shown different figures for bank transfer through Payoneer. Check the payout page in your account |
| Per withdrawal limit | Reported at USD 5,000 per transaction |

## Is Fiverr right for you?

Fiverr works best for **clearly packaged** services: a reconciliation, a set of financial statements from a trial balance, a cash flow forecast template, a cleanup of a defined period. It is weaker for complex, ongoing relationships, which are better on Upwork or direct. Use Fiverr as a second channel, not the first.`,
    links: [
      { label: 'Fiverr Help: Withdrawing your earnings', url: 'https://help.fiverr.com/hc/en-us/articles/360010530058-Withdrawing-your-earnings-managing-payout-methods' },
      { label: 'Fiverr: Become a seller', url: 'https://www.fiverr.com/start_selling' },
    ],
    checklist: ['I know Fiverr takes 20 percent', 'I know how I would withdraw from Nepal'],
    next: 'fv-validate',
  },
  {
    id: 'fv-validate',
    track: 'fiverr',
    title: 'Validating demand and competition before publishing a gig',
    level: 'beginner',
    minutes: 15,
    summary: 'A 20 minute research routine that stops you publishing gigs nobody buys.',
    status: 'general',
    verified: V,
    body: `## The routine

1. Search Fiverr for your gig phrase, for example "QuickBooks bank reconciliation".
2. Note how many services appear. Thousands means heavy competition; a few hundred is workable.
3. Open the top ten gigs. For each, record: price of Basic, Standard and Premium; number of reviews; how recent the reviews are; seller level; delivery time.
4. Recent reviews are evidence of current demand. A gig with many reviews in the last month is selling.
5. Look for **gaps**: no seller mentions a CA qualification, or none offers audit ready schedules, or none serves UK VAT registered businesses.

## Decide

Publish where there is recent demand and a gap you can fill truthfully. Record your research in Notes so you can compare later results.`,
    exercise: 'Research two candidate gigs using the routine and record the ten competitor prices for each in your notes.',
    checklist: ['I have researched at least two gig ideas', 'I have identified a truthful gap'],
    next: 'fv-gig',
  },
  {
    id: 'fv-gig',
    track: 'fiverr',
    title: 'Creating a gig: title, packages, description, images',
    level: 'beginner',
    minutes: 30,
    summary: 'Every field of the gig form, with suggested text for a CA.',
    status: 'general',
    verified: V,
    body: `## Seller registration

Go to Fiverr and choose Become a Seller. Complete the seller profile: real name, professional photo, description, languages (English: fluent or conversational as true), skills, education and certifications. Link your LinkedIn profile if offered. Complete phone and identity verification when asked.

## Gig title

Fiverr titles begin with "I will". Be specific:

- I will reconcile your QuickBooks Online bank and credit card accounts
- I will prepare financial statements from your trial balance
- I will build a 12 month cash flow forecast in Excel
- I will clean up and catch up your Xero bookkeeping
- I will prepare audit support schedules for your accounting firm

## Packages

| | Basic | Standard | Premium |
|---|---|---|---|
| Example: bank reconciliation | 1 account, 1 month | Up to 3 accounts, 1 month | Up to 3 accounts, 3 months with discrepancy report |
| Illustrative price | USD 40 | USD 90 | USD 220 |
| Delivery | 3 days | 4 days | 7 days |
| Revisions | 1 | 2 | 2 |

Prices are illustrative; set yours from competitor research and your floor rate. Define limits clearly (accounts, months, transactions) so scope cannot creep.

## Description structure

1. Outcome in one sentence.
2. Who you are: qualification and firm.
3. What is included, as bullets.
4. What you need from the buyer.
5. How you protect their data.
6. "Message me before ordering if your volume is larger" to capture custom orders.

## Tags and keywords

Use the five tags for the phrases buyers search: bookkeeping, quickbooks online, bank reconciliation, financial statements, xero.

## Images

Create a clean 1280 by 769 pixel image: your service name, three short bullets, your firm name. No stock photos of laptops and coins. A short video of you explaining the service raises trust.

## Requirements

Ask for the information you need at order time: software, access method, period, number of accounts.`,
    mistakes: ['Vague package boundaries, which lead to disputes.', 'Promising one day delivery you cannot sustain.', 'Using images or text copied from other gigs.'],
    checklist: ['Seller profile complete', 'Gig title specific', 'Three packages with clear limits', 'Description includes data protection', 'Requirements form set up'],
    next: 'fv-orders',
  },
  {
    id: 'fv-orders',
    track: 'fiverr',
    title: 'Orders, communication, upselling and legitimate reviews',
    level: 'intermediate',
    minutes: 12,
    summary: 'Deliver orders in a way that earns repeat buyers and good reviews.',
    status: 'general',
    verified: V,
    body: `## Handling an order

1. Reply to new messages quickly; response rate and time affect your gig's visibility.
2. On order start, confirm the requirements and any assumption in one message.
3. Deliver a day early with a short delivery note explaining what you did.
4. Offer the logical next step through a custom offer: monthly reconciliation, a quarterly pack.

## Upselling without pressure

Upsell only what genuinely helps: "Your books are reconciled to March. If you would like, I can keep them reconciled each month for USD X; I will send a custom offer you can accept or ignore."

## Reviews

Ask once, politely, at delivery. Never offer anything in exchange for a review, never ask for five stars specifically, and never use friends to buy gigs. Fiverr treats these as serious violations.

## Rules to know

Keep communication and payment on Fiverr. Do not share personal emails or phone numbers to move buyers off platform. Read Fiverr's Terms of Service and Community Standards once in full.`,
    links: [{ label: 'Fiverr Terms of Service', url: 'https://www.fiverr.com/legal-portal/legal-terms/terms-of-service' }],
    checklist: ['I deliver early with a note', 'I offer monthly continuation through custom offers', 'I keep everything on platform'],
    next: 'fv-gig-ideas',
  },
  {
    id: 'fv-gig-ideas',
    track: 'fiverr',
    title: 'Seven professional gigs suited to your qualifications',
    level: 'beginner',
    minutes: 10,
    summary: 'Ready concepts to research, adapt and publish.',
    status: 'illustrative',
    verified: V,
    body: `| Gig | Who buys it | Why you fit | Recurring path |
|---|---|---|---|
| I will perform professional bank reconciliation | Small businesses behind on books | Audit trained, reconciles methodically | Monthly reconciliation |
| I will clean up your QuickBooks accounting records | Owners before tax season | Spots misclassifications quickly | Monthly bookkeeping |
| I will prepare financial statements and management reports | Startups, small firms, lenders' applicants | Statement preparation is core CA work | Monthly or quarterly packs |
| I will build a professional Excel financial model | Founders raising money | Modelling and accounting together | Model updates |
| I will provide monthly bookkeeping support | Small businesses | Reliable process | Retainer by design |
| I will prepare cash flow forecasts and budgets | Owners under cash pressure | Management accounting skill | Monthly forecast refresh |
| I will assist your accounting firm with financial reporting and audit documentation | Small accounting firms | Rare skill on Fiverr | White label partnership |

Start with two: bank reconciliation and financial statements. Add others when the first two have reviews.`,
    checklist: ['I have chosen my first two gigs'],
  },
];

export const PLATFORMS: Lesson[] = [
  {
    id: 'p-compare',
    track: 'platforms',
    title: 'Every marketplace compared for a Nepal based CA',
    level: 'beginner',
    minutes: 15,
    summary: 'Which platforms are worth your time, which are not, and why.',
    status: 'reported',
    verified: V,
    body: `Availability and fees change. Each row was checked against public information on ${V}; confirm on the platform before committing money.

| Platform | Suits you? | How it works | Costs to you | Nepal notes |
|---|---|---|---|---|
| Upwork | Yes, primary marketplace | You apply to jobs with Connects | Variable 0 to 15 percent service fee; Connects | Freelancers in Nepal can register; check withdrawal options under Get Paid |
| Fiverr | Yes, secondary | Buyers purchase packaged gigs | 20 percent commission | Payout usually through Payoneer; PayPal withdrawals not available in Nepal |
| LinkedIn | Yes, essential | Direct relationships and content | Free; Premium optional | Fully available |
| Freelancer.com | Possibly | Bidding on projects, contests | Project fees and paid membership options | Heavy price competition |
| PeoplePerHour | Possibly, UK focus | Proposals and fixed price offers | Service fee on earnings | Seller approval required; check country acceptance |
| Guru | Low priority | Proposals with paid bid allowance | Fee per invoice, memberships | Low volume in accounting |
| Contra | Low priority now | Commission free profiles and portfolio | Free basic, paid Pro | Better for creative work; useful as a portfolio page |
| Toptal | Later, if eligible | Screened network of senior finance experts | No fee to freelancer; strict screening | Finance experts track exists; demanding tests and interviews |
| Accounting specific networks | Yes, for partnerships | Directories and communities for firms | Varies | See the Outreach track |

## Recommendation

Focus: **LinkedIn plus Upwork** for the first 90 days, **Fiverr** as a second channel from day 30, and **direct firm outreach** from day 31. Consider Toptal's finance track only once you have international references, because its screening rewards demonstrated experience.`,
    links: [
      { label: 'Freelancer.com', url: 'https://www.freelancer.com/' },
      { label: 'PeoplePerHour', url: 'https://www.peopleperhour.com/' },
      { label: 'Guru', url: 'https://www.guru.com/' },
      { label: 'Contra', url: 'https://contra.com/' },
      { label: 'Toptal finance experts', url: 'https://www.toptal.com/management-consultants/finance' },
    ],
    checklist: ['I know which three channels I will focus on first'],
    next: 'p-remote-roles',
  },
  {
    id: 'p-remote-roles',
    track: 'platforms',
    title: 'Remote roles and contract positions',
    level: 'intermediate',
    minutes: 10,
    summary: 'Remote job boards for accounting roles, and how they fit a firm owner.',
    status: 'general',
    verified: V,
    body: `## Should a firm owner look at remote roles?

A remote part time or contract role can provide steady foreign income and deep exposure to how a foreign finance team works. The risk is that it absorbs the time you need to build your firm. Prefer **contract roles your firm can staff** over personal employment.

## Where to look

- LinkedIn Jobs with the Remote filter and the location set to the target country, then check whether the employer hires internationally.
- Remote focused boards that list finance roles open to worldwide applicants.
- Outsourcing companies abroad that hire offshore accountants as contractors.

## Questions to ask

- Does the employer hire contractors in Nepal, or only in specific countries?
- Is it an employment contract or a services contract with your firm?
- How will payment be made, and can it be received lawfully in Nepal?

Record any role you pursue in Find Work so it appears in your analytics.`,
    links: [
      { label: 'LinkedIn Jobs', url: 'https://www.linkedin.com/jobs/' },
      { label: 'We Work Remotely', url: 'https://weworkremotely.com/' },
      { label: 'Remote OK', url: 'https://remoteok.com/' },
    ],
    checklist: ['I know when a remote role helps and when it distracts'],
  },
];
