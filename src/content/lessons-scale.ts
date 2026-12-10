import type { Lesson } from '../types';

const V = '2026-12-10';

export const BRAND: Lesson[] = [
  {
    id: 'b-positioning',
    track: 'brand',
    title: 'Personal and firm positioning',
    level: 'beginner',
    minutes: 12,
    summary: 'One sentence that says who you serve, what you do and why you are credible.',
    status: 'general',
    verified: V,
    body: `## The positioning formula

**For** [specific client] **who** [specific problem], **Saphal & Associates** provides [service] **led by** [credibility], **unlike** [alternative] **we** [difference].

Example:

> For small CPA and bookkeeping firms in the US and Australia who cannot hire enough experienced staff, Saphal & Associates, Chartered Accountants provides white label bookkeeping, month end close and audit support, led by a Chartered Accountant qualified through ICAI and ICAN. Unlike large offshore providers, every file is reviewed personally by a qualified CA and you deal with the same small team every month.

## Personal brand versus firm brand

- **Personal:** CA Saphal Maharjan, the expert and reviewer. Used on LinkedIn, Upwork and in content.
- **Firm:** Saphal & Associates, Chartered Accountants, the reliable team and process. Used on the website, proposals and contracts.

Both must tell the same story with the same facts.`,
    exercise: 'Write your positioning statement and save it in the Portfolio builder. It feeds every template.',
    checklist: ['I have a written positioning statement'],
    next: 'b-portfolio',
  },
  {
    id: 'b-portfolio',
    track: 'brand',
    title: 'Building an honest international portfolio',
    level: 'beginner',
    minutes: 15,
    summary: 'CV, biography, capability statement and samples, clearly labelled as actual or demonstration.',
    status: 'general',
    verified: V,
    body: `## The pieces

| Item | Purpose | Where it is used |
|---|---|---|
| International CV (2 pages) | Detailed credentials | Upwork, firm partnership discussions |
| Short biography (100 words) | Quick introduction | Proposals, LinkedIn, website |
| Capability statement (1 page PDF) | What the firm does, how, for whom | Outreach emails, Featured section |
| Service brochure | Packages and process | Discovery calls |
| Demonstration projects | Show skill on fictional data | Upwork portfolio, website |
| Anonymised case studies | Show real experience safely | Website, proposals, with permission |

## Labelling rules

- **Actual professional experience:** real work you performed, described without confidential details.
- **Demonstration project:** fictional company, created to show skills. Must say "Demonstration" in the title.
- **Anonymised case study:** real engagement, client not identifiable, permission obtained where needed.

The Portfolio Builder generates the CV, biography and capability statement from your profile, and labels every sample automatically.`,
    checklist: ['CV drafted', 'Biography drafted', 'Capability statement drafted', 'Two demonstration projects labelled'],
    next: 'b-website',
  },
  {
    id: 'b-website',
    track: 'brand',
    title: 'An international website on a small budget',
    level: 'intermediate',
    minutes: 15,
    summary: 'Structure, content, domain, email and free or low cost hosting.',
    status: 'general',
    verified: V,
    body: `## Structure (six pages are enough)

1. **Home:** positioning, three services, how you work, call to action.
2. **Services:** one section per service with what is included and who it suits.
3. **For accounting firms:** white label and audit support, security, pilot offer.
4. **About:** you, qualifications, team, values.
5. **Security and confidentiality:** your information security summary.
6. **Contact:** form, email, time zone and response time.

Plus Privacy Policy and Terms pages.

## Domain and email

You already have a firm website domain. If a separate international page is useful, consider a subdomain or a section on the existing site rather than a new domain. A professional email on your domain is important; avoid using a free webmail address for outreach.

## Hosting options

| Option | Cost | Notes |
|---|---|---|
| Section on your existing site | Existing cost | Simplest; keeps one brand |
| GitHub Pages static site | Free | You already deploy apps this way |
| Website builders | Monthly fees | Easiest editing, recurring cost |

Do not modify your existing firm website without deciding to; the website guide in Business gives full page content you can paste in when ready.

## Ethics

Follow ICAN's guidance on publicity: factual, dignified, no comparisons with other members, no claims you cannot substantiate.`,
    checklist: ['Website structure planned', 'Professional email confirmed', 'Content drafted from the website guide'],
    next: 'b-content',
  },
  {
    id: 'b-content',
    track: 'brand',
    title: 'Content that attracts international clients',
    level: 'intermediate',
    minutes: 12,
    summary: 'Educational content, SEO basics and a sustainable publishing rhythm.',
    status: 'general',
    verified: V,
    body: `## What to publish

Useful, specific, accurate posts and short articles for your target audience: month end checklists, reconciliation errors, QuickBooks and Xero tips, cash flow basics, how outsourcing pilots work.

## SEO basics for a professional site

- One topic per page, with the phrase clients search in the title (for example "white label bookkeeping for CPA firms").
- Clear headings, short paragraphs, descriptive page titles and meta descriptions.
- Fast loading, mobile friendly pages.
- Link from LinkedIn posts to relevant articles.

## Rhythm

Two LinkedIn posts a week, one article a month. The Content Calendar in Business gives 90 days of topics. Video is optional; a three minute screen recording explaining a reconciliation is often more convincing than a long article.`,
    checklist: ['I have a 90 day content plan'],
  },
];

export const SCALE: Lesson[] = [
  {
    id: 'sc-delivery',
    track: 'scale',
    title: 'Designing the delivery system before you need it',
    level: 'intermediate',
    minutes: 15,
    summary: 'Intake, work, review, delivery, feedback: the five stages every assignment passes through.',
    status: 'general',
    verified: V,
    body: `## The five stages

| Stage | Owner | Output |
|---|---|---|
| Intake | You | Signed scope, access, document checklist |
| Work | Staff | Prepared file and questions log |
| Review | You or senior reviewer | Review notes cleared, sign off |
| Delivery | You | Deliverables with cover note |
| Feedback and billing | You | Client feedback, invoice, next period scheduled |

## Tools

- A task tracker per client and period (a free practice management tool or a shared spreadsheet).
- A checklist per service from the SOP Library.
- A questions log shared with the client.
- A file naming convention: Client_Service_Period_Version (for example AcmeCo_BankRec_2026-11_v2).

Use the Client Service Delivery Centre in Business to walk through each stage with templates.`,
    checklist: ['I have a five stage delivery process', 'I use checklists from the SOP Library'],
    next: 'sc-quality',
  },
  {
    id: 'sc-quality',
    track: 'scale',
    title: 'Quality control and professional supervision',
    level: 'intermediate',
    minutes: 12,
    summary: 'What must be reviewed, by whom, and how to evidence it.',
    status: 'general',
    verified: V,
    body: `## Review levels

| Work | Prepared by | Reviewed by |
|---|---|---|
| Data entry, categorisation | Junior staff | Senior staff, sample review |
| Reconciliations | Staff | Senior staff, every account |
| Month end pack, financial statements | Senior staff | You, every file |
| Audit support working papers | Staff | You, every file |
| Advisory, models, CFO reports | You | Self review with checklist, peer review where possible |

## Evidence of review

Preparer and reviewer initials and dates on every working paper, review notes cleared and kept, and a final checklist signed off. This mirrors ISQM 1 thinking without the full formality, and it is what foreign firms expect to see.

## Error log

Record every error found by you or the client: what, why, fix, prevention. Review it monthly. Errors that repeat point to training or checklist gaps.`,
    checklist: ['Review levels defined', 'Error log started'],
    next: 'sc-staff',
  },
  {
    id: 'sc-staff',
    track: 'scale',
    title: 'Training staff for international work',
    level: 'intermediate',
    minutes: 15,
    summary: 'A 6 week training path and a readiness test before staff touch client files.',
    status: 'general',
    verified: V,
    body: `## Six week path

| Week | Focus | Evidence |
|---|---|---|
| 1 | Confidentiality, security, communication rules, firm SOPs | Signed undertakings, quiz |
| 2 | QuickBooks Online basics in a sample company | ProAdvisor modules started |
| 3 | Bank reconciliations and clearing accounts | Practice Lab reconciliation passed |
| 4 | Xero basics; US, UK and AU vocabulary | Xero Demo Company exercise |
| 5 | Month end close on a fictional company | Full close pack reviewed |
| 6 | Shadowing on a real file, no client contact | Reviewer sign off |

## Readiness test

A staff member is ready for supervised client work when they: complete a month end close on fictional data with no material errors, explain every reconciling item, follow the SOP without prompting, and pass the confidentiality quiz.

The Staff Training Academy in Business has the assessment rubric and records each person's readiness.`,
    checklist: ['Training path agreed', 'Readiness test defined'],
    next: 'sc-hiring',
  },
  {
    id: 'sc-hiring',
    track: 'scale',
    title: 'When to hire, and how to protect profitability',
    level: 'advanced',
    minutes: 12,
    summary: 'Hire on evidence: sustained utilisation, recurring revenue cover and a cash buffer.',
    status: 'general',
    verified: V,
    body: `## Hire when all three are true

1. **Utilisation** of current people has been above 80 percent for two to three months.
2. **Recurring revenue** covers the new person's full cost at least 1.5 times, or signed work will within 60 days.
3. **Cash buffer** covers three months of the new cost.

## Capacity arithmetic

Available hours per person per month (around 130 productive) times target utilisation (75 to 80 percent) gives billable capacity. Compare with hours needed for current clients. The Capacity Planner does this.

## Concentration risk

If one client provides more than a third of revenue, hire carefully: losing that client would leave the new person idle. Diversify before scaling.`,
    checklist: ['I know my utilisation', 'I will hire only when the three tests pass'],
    next: 'sc-contracts',
  },
  {
    id: 'sc-contracts',
    track: 'scale',
    title: 'Contracts, data protection and business continuity',
    level: 'advanced',
    minutes: 12,
    summary: 'The documents and arrangements foreign firms expect from a serious provider.',
    status: 'general',
    verified: V,
    body: `## The document set

Outsourcing services agreement, statement of work per engagement, NDA, service level agreement, data processing agreement (essential where UK or EU personal data is processed under GDPR), staff confidentiality undertakings, pricing schedule. Templates are in the Contract Toolkit, each marked where jurisdiction specific legal review is needed.

## Data protection basics

- Work inside client systems; avoid downloading data.
- Unique accounts, password manager, two factor authentication for all staff.
- Devices with screen lock, disk encryption and updated software.
- No personal email or messaging apps for client data.
- Access removed promptly when staff leave or a contract ends.

## Business continuity

Backup internet (a second provider or mobile data), backup power (UPS or inverter), a second trained person for every client, and documented procedures so work continues if someone is absent. Write this down in a one page continuity plan; firms ask for it.`,
    checklist: ['Document set prepared', 'Security basics in place', 'Continuity plan written'],
  },
];

export const INCOME: Lesson[] = [
  {
    id: 'in-overview',
    track: 'income',
    title: 'Active, semi passive and passive income: an honest map',
    level: 'beginner',
    minutes: 12,
    summary: 'What each kind of income really requires, and which ones complement your practice.',
    status: 'general',
    verified: V,
    body: `## Definitions

- **Active:** paid for your time or a deliverable. Stops when you stop. Client work, training, tutoring.
- **Semi passive:** built once, sold many times, but needs updates, marketing and support. Templates, courses, newsletters.
- **Passive:** genuinely little ongoing work. Rare. Licensing an existing product, royalties.

Most "passive income" advertised online is semi passive at best. Templates need updates when software or law changes; courses need marketing and student support.

## What complements your practice

| Income | Type | Why it fits |
|---|---|---|
| Excel templates (reconciliation, cash flow, budgets) | Semi passive | Uses the same skills; doubles as marketing |
| Software training for staff of local firms | Active | Uses your QuickBooks and Xero learning |
| CA exam coaching | Active | Uses your knowledge; local demand |
| A short online course on bookkeeping for small business owners | Semi passive | Builds authority abroad |
| A paid newsletter or community | Semi passive | Only after you have an audience |

## What to avoid

Pyramid schemes, "trading signals", gambling, guaranteed return schemes, and anything that conflicts with ICAN's ethical requirements.

## The priority rule

Additional income should not take more than 20 percent of your business development time until your first recurring outsourcing clients are in place. Use the Idea Evaluator before starting any new stream.`,
    checklist: ['I understand the difference between active and semi passive', 'I will cap side streams at 20 percent of my time'],
    next: 'in-templates',
  },
  {
    id: 'in-templates',
    track: 'income',
    title: 'Building and selling accounting templates',
    level: 'intermediate',
    minutes: 15,
    summary: 'From idea to listing, with platform eligibility from Nepal checked first.',
    status: 'verify',
    verified: V,
    body: `## Steps

1. **Pick a narrow problem:** "monthly bank reconciliation for small businesses using Xero exports".
2. **Research:** search Etsy, Gumroad and other marketplaces for existing templates; note prices, reviews and complaints.
3. **Build** in Excel and Google Sheets, with instructions, a sample and a checks sheet.
4. **Test** with three people; fix confusion.
5. **Price:** most finance templates sell between USD 9 and 49; bundles more.
6. **List** with clear screenshots, what is included, and compatibility.
7. **Support:** a short FAQ and a contact email.
8. **Update** when users report issues.

## Platforms and Nepal

| Platform | Sell from Nepal? | Payout | Status |
|---|---|---|---|
| Gumroad | Check seller country support | Payouts by bank or PayPal depending on country; PayPal unavailable in Nepal | Verify before listing |
| Payhip | Check | PayPal or Stripe payouts; Stripe does not support Nepal as a business country | Verify |
| Etsy | Check | Etsy Payments eligibility depends on country | Verify |
| Your own website with a payment processor | Depends on a Nepal capable processor | Domestic gateways for NPR; foreign cards limited | Verify |
| Udemy (courses) | Instructor payouts through Payoneer or PayPal in many countries | Verify for Nepal | Verify |

Payout eligibility is the first thing to check, not the last. The Digital Product Lab walks through each step and records your checks.`,
    links: [
      { label: 'Gumroad', url: 'https://gumroad.com/' },
      { label: 'Payhip', url: 'https://payhip.com/' },
      { label: 'Etsy: Sell on Etsy', url: 'https://www.etsy.com/sell' },
      { label: 'Udemy: Teach on Udemy', url: 'https://www.udemy.com/teaching/' },
    ],
    checklist: ['Template idea chosen', 'Payout eligibility from Nepal confirmed before building'],
    next: 'in-education',
  },
  {
    id: 'in-education',
    track: 'income',
    title: 'Teaching and educational content as a business',
    level: 'intermediate',
    minutes: 12,
    summary: 'Workshops, courses, coaching and video, built responsibly.',
    status: 'general',
    verified: V,
    body: `## Options in order of speed to first income

1. **Paid workshops for Nepali firms and students** (QuickBooks, Xero, Excel for accountants). Local payment, fast to start.
2. **CA exam coaching** (individual or small groups). Strong local demand.
3. **International workshops** on topics such as bookkeeping for small business owners, through your network.
4. **Recorded courses** on a platform or your site.
5. **YouTube educational channel.** Slow to monetise, valuable for credibility.

## Curriculum design

Outcome first: what will the learner be able to do? Then 5 to 8 short modules, each with a practical exercise. Record in short segments; good audio matters more than video quality.

## Copyright

Use only your own material and properly licensed resources. Do not reproduce ICAN or ICAI study material, textbooks or paid courses.`,
    checklist: ['I have chosen one education product to test'],
    next: 'in-evaluate',
  },
  {
    id: 'in-evaluate',
    track: 'income',
    title: 'Evaluating new business ideas without losing focus',
    level: 'intermediate',
    minutes: 10,
    summary: 'Score ideas on fit, cost, time, demand and payment availability before you start.',
    status: 'general',
    verified: V,
    body: `## The 13 criteria

Compatibility with your qualifications, required investment, required time, startup difficulty, international demand, competition, revenue potential, scalability, recurring revenue, legal compliance, payment availability in Nepal, long term sustainability, personal interest.

The Idea Evaluator scores each from 1 to 5, weights them, and warns you when you are running more than two streams at once.

## The focus test

Before starting, answer: "Does this help me win or serve outsourcing clients, or does it compete for the same hours?" If it competes and your outsourcing pipeline is thin, park it.`,
    checklist: ['I use the Idea Evaluator before starting anything new'],
  },
];
