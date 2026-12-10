import type { Lesson } from '../types';

const V = '2026-12-10';

export const UPWORK: Lesson[] = [
  {
    id: 'u-why-upwork',
    track: 'upwork',
    title: 'What Upwork is good for, and what it is not',
    level: 'beginner',
    minutes: 8,
    summary: 'Use Upwork to earn first reviews and learn client expectations, not as your whole business.',
    status: 'reported',
    verified: V,
    body: `## The role Upwork plays in your plan

Upwork is the largest general freelance marketplace with real demand for bookkeeping, QuickBooks, Xero, financial reporting and modelling. It is available to freelancers in Nepal. Its value for you is threefold:

1. **First international reviews**, which buyers everywhere trust.
2. **Fast exposure** to what foreign clients ask for, how they phrase it, and what they pay.
3. **Payment protection** while you have no reputation.

## Its limits

- Fees: Upwork moved from a fixed 10 percent freelancer fee to a **variable service fee of 0 to 15 percent per contract** from May 2025, shown when you submit a proposal. Reported by several sources; confirm on the proposal screen.
- **Connects**: proposals cost Connects. Extra Connects cost USD 0.15 each. A competitive job may need 6 to 16 or more.
- Competition from low price providers is intense on simple tasks.
- Upwork's terms restrict moving clients you met on Upwork off the platform for a period (generally 24 months) unless you pay a conversion fee. Respect this.

## The right posture

Treat Upwork as a **paid marketing channel that also pays you**. Aim for three to five excellent reviews in the first 90 days, then shift effort toward direct firm partnerships while keeping one or two strong Upwork clients.`,
    links: [
      { label: 'Upwork: Is Upwork free to join? (pricing)', url: 'https://www.upwork.com/resources/is-upwork-free' },
      { label: 'Upwork Terms of Service', url: 'https://www.upwork.com/legal' },
    ],
    checklist: ['I understand the service fee and Connects', 'I know the off platform restriction', 'I will treat Upwork as a review building channel'],
    next: 'u-register',
  },
  {
    id: 'u-register',
    track: 'upwork',
    title: 'Registering on Upwork from Nepal, step by step',
    level: 'beginner',
    minutes: 20,
    summary: 'Exactly which pages to open, which options to choose, and what to enter.',
    status: 'reported',
    verified: V,
    body: `## Before you start

Have ready: a professional photograph (head and shoulders, plain background, good light), your passport or citizenship certificate for identity verification, a phone number that can receive SMS, a professional email, your positioning line from the Fundamentals track, and your three chosen services.

Use your real legal name exactly as on your ID. Upwork verifies identity and mismatches cause delays or suspension.

## Freelancer or agency?

Create a **freelancer profile first**. An agency profile is a second layer you add later (see Agency lesson) to bring team members under your firm's name. You cannot win as an agency without at least one active freelancer profile.`,
    steps: [
      { title: 'Open the sign up page', detail: 'Go to upwork.com and choose Sign Up. Select "I\'m a freelancer, looking for work". Sign up with your professional email rather than a social login, so the account is not tied to a personal Google account.' },
      { title: 'Confirm your email', detail: 'Click the link Upwork sends. Choose Nepal as your country.' },
      { title: 'Answer the onboarding questions', detail: 'Experience level: Expert. Goal: main income or building a business. Work preference: you can choose both. These answers do not appear publicly.' },
      { title: 'Choose a category', detail: 'Category: Accounting and Consulting. Specialities: Bookkeeping, Financial Analysis and Modeling, Accounting. You can usually choose up to three.' },
      { title: 'Add skills', detail: 'Add up to the maximum allowed: Bookkeeping, QuickBooks Online, Xero, Bank Reconciliation, Financial Reporting, Accounting, Month End Close, Financial Statements, Microsoft Excel, Audit, IFRS, Accounts Payable, Accounts Receivable, Financial Modeling, Management Accounting.' },
      { title: 'Write the title and overview', detail: 'Use the next lesson. Do not rush this; it decides whether you appear in search and whether clients click.' },
      { title: 'Add experience and education', detail: 'Add Saphal & Associates, Chartered Accountants as your current role (Proprietor), with three or four achievement bullets. Add your ICAI and ICAN qualifications under education or certifications.' },
      { title: 'Set your hourly rate', detail: 'Use the rate lesson. A reasonable starting range for a qualified accountant offering bookkeeping and reporting is USD 15 to 30 an hour, rising as reviews arrive.' },
      { title: 'Upload your photo and address', detail: 'Use your real address. Upwork may ask for proof later.' },
      { title: 'Verify identity and phone', detail: 'Complete phone verification. When prompted, complete ID verification, which may include uploading ID images and a short video call. Keep your ID ready.' },
      { title: 'Submit the profile', detail: 'Upwork reviews new profiles. In some categories it may hold profiles when supply is high. If held, improve specificity and resubmit rather than creating a second account, which is prohibited.' },
    ],
    mistakes: [
      'Creating more than one freelancer account. This violates Upwork rules and can lead to permanent suspension.',
      'Using a nickname, stock photo or logo as the profile picture.',
      'Leaving the overview generic: "I am a hardworking accountant with good skills."',
      'Selecting unrelated categories such as data entry and virtual assistance to look busier.',
    ],
    checklist: ['Account created with professional email', 'Category and specialities selected', 'Skills added', 'Photo uploaded', 'Phone verified', 'ID verification completed or scheduled', 'Profile submitted'],
    links: [
      { label: 'Upwork sign up', url: 'https://www.upwork.com/nx/signup/' },
      { label: 'Upwork Help Center (search: identity verification)', url: 'https://support.upwork.com/' },
    ],
    nepali: 'आफ्नो नाम नागरिकता वा राहदानीमा जस्तो छ, ठ्याक्कै त्यस्तै लेख्नुहोस्। एकभन्दा बढी खाता नखोल्नुहोस्।',
    next: 'u-profile',
  },
  {
    id: 'u-profile',
    track: 'upwork',
    title: 'Writing the profile title and overview that clients click',
    level: 'beginner',
    minutes: 25,
    summary: 'A tested structure for the title and the first two lines, which are all most clients read.',
    status: 'general',
    verified: V,
    body: `## The title

The title appears in search beside your photo. It must say **what you do, for whom, and in which software**. Avoid adjectives.

Strong options (choose one, adapt to your services):

- Chartered Accountant | QuickBooks Online and Xero Bookkeeping, Month End Close
- Qualified CA | Bookkeeping, Bank Reconciliation and Financial Statements
- Chartered Accountant | Audit Support and Financial Reporting for Accounting Firms

Weak: "Expert Accountant", "Hardworking Finance Professional", "Accounting Guru".

## The overview: structure

Clients see the first two lines before clicking "more". Spend most effort there.

1. **Line 1 to 2:** the outcome you deliver and the proof. Example: "I keep small business books accurate and closed on time every month. I am a Chartered Accountant (ICAI and ICAN) and run my own accounting firm in Kathmandu."
2. **What I can do for you:** four to six bullets in the client's language.
3. **How I work:** process, review, communication, turnaround.
4. **Tools:** QuickBooks Online, Xero, Excel, Google Sheets, Dext or Hubdoc as you learn them.
5. **Confidentiality:** one line on how you protect data.
6. **Call to action:** "Send me a message with your software and monthly transaction volume and I will reply with a clear quote."

## A full example to adapt

> I keep your books accurate, reconciled and closed on time every month, so you and your accountant can rely on the numbers.
>
> I am a Chartered Accountant, qualified through ICAI (India) and ICAN (Nepal), and the proprietor of Saphal & Associates, Chartered Accountants in Kathmandu. My background is audit, financial reporting and taxation, which means I look at your books the way your reviewer will.
>
> What I can do for you:
> - Monthly bookkeeping in QuickBooks Online or Xero
> - Bank and credit card reconciliations
> - Month end close with a short management report
> - Cleanup of books that have fallen behind
> - Audit support schedules and working papers for accounting firms
>
> How I work: a short onboarding call, a written checklist of what I need, delivery on an agreed day each month, and a clear note of anything that needs your decision. Every file is reviewed by me before it reaches you.
>
> Confidentiality: I work inside your systems, sign an NDA on request and do not store your data on personal devices.
>
> Tell me your software and roughly how many transactions you have each month, and I will reply with a fixed monthly quote.

Edit the bullets to match only what you actually do. If you have not yet used Xero, remove it until you have.`,
    mistakes: ['Starting with "Hello, my name is". Start with the client\'s outcome.', 'Listing software you have never used.', 'Walls of text without line breaks.'],
    exercise: 'Write your title and overview in the Portfolio builder (Business, Portfolio). Read the first two lines aloud: would a busy US firm owner click "more"?',
    checklist: ['Title says what, for whom and which software', 'First two lines state outcome and proof', 'Overview includes process and confidentiality', 'Every claim is true today'],
    next: 'u-rate-portfolio',
  },
  {
    id: 'u-rate-portfolio',
    track: 'upwork',
    title: 'Hourly rate, project pricing and an honest portfolio',
    level: 'beginner',
    minutes: 15,
    summary: 'Set a rate that wins early work without anchoring you low, and build portfolio items that are clearly labelled demonstrations.',
    status: 'estimate',
    verified: V,
    body: `## Setting the starting rate

Three inputs:

1. **Your floor.** Use the Pricing Calculator. If a staff member does the work later, the floor must cover their cost, your review time, fees and margin.
2. **The market.** Search Upwork talent for "QuickBooks bookkeeping" filtered to accountants with similar experience. Note the rates of profiles with 10 to 50 jobs.
3. **Your proof.** With zero reviews, price slightly below established profiles, not at the bottom.

Illustrative starting ranges for a qualified accountant (verify against current listings):

| Service | Starting hourly | After 5 good reviews |
|---|---|---|
| Bookkeeping and reconciliation | USD 15 to 25 | USD 25 to 35 |
| Financial reporting and month end | USD 20 to 30 | USD 30 to 45 |
| Financial modelling | USD 25 to 40 | USD 40 to 60 |
| Audit support for firms | USD 20 to 35 | USD 35 to 50 |

Raise your rate after every two or three positive reviews. New clients see the new rate; existing clients keep theirs until you agree a change.

## Fixed price versus hourly

Prefer **fixed price with milestones** for defined deliverables such as a cleanup, a model or a set of statements. Prefer **hourly** for ongoing or uncertain work. Monthly bookkeeping is best as a fixed monthly fee once you know the volume.

## Portfolio without foreign clients

Build three to four demonstration projects on fictional companies using the Practice Lab datasets:

1. Bank reconciliation for a fictional US retailer, with a reconciliation report.
2. Month end close pack: trial balance, P&L, balance sheet, short commentary.
3. A 12 month cash flow forecast model in Excel.
4. An audit lead schedule and testing working paper.

Title each item clearly, for example "Demonstration: month end close pack for a fictional US retailer". Never imply it was client work. Real Nepalese work may be shown only if anonymised, permitted by the client and consistent with ICAN confidentiality rules.`,
    mistakes: ['Pricing at USD 5 to 8 an hour. It attracts poor clients and is hard to raise.', 'Uploading real client statements, even with names removed, without permission.'],
    checklist: ['I have calculated my floor rate', 'I have checked market rates', 'I have three demonstration items, clearly labelled'],
    next: 'u-connects',
  },
  {
    id: 'u-connects',
    track: 'upwork',
    title: 'Connects budgeting: spend USD 100 a year wisely',
    level: 'beginner',
    minutes: 10,
    summary: 'Treat Connects as a marketing budget with a target cost per interview.',
    status: 'reported',
    verified: V,
    body: `## How Connects work

Each proposal costs a number of Connects shown on the job. Extra Connects cost USD 0.15 each (reported by Upwork's pricing page). Some accounts receive a small monthly allowance. You can "boost" a proposal with extra Connects to appear higher; use this rarely.

## A budget that fits your Dollar Card plan

Your suggested marketplace allocation is USD 100 for the year.

| Item | Amount |
|---|---|
| Connects bundles, months 1 to 3 | USD 45 (300 Connects) |
| Connects, months 4 to 12 as needed | USD 40 |
| Reserve for a Freelancer Plus month if analysis supports it | USD 15 to 20 |

At an average of 12 Connects per proposal, 300 Connects buys about 25 proposals. If one in eight proposals produces a reply and one in four replies produces a contract, 25 proposals should produce around three conversations and one contract. These ratios are planning assumptions; your own data will replace them.

## Rules that protect the budget

- Only apply to jobs posted in the last 24 to 48 hours.
- Only apply where the client has a verified payment method and either hire history or a credible first job description.
- Skip jobs with 50 or more proposals unless you are an exact fit.
- Record every proposal in Find Work so analytics can tell you your real cost per interview.`,
    links: [{ label: 'Upwork pricing for freelancers', url: 'https://www.upwork.com/resources/is-upwork-free' }],
    checklist: ['I have set a Connects budget', 'I will record each proposal in Find Work'],
    next: 'u-search',
  },
  {
    id: 'u-search',
    track: 'upwork',
    title: 'Job search strategies and saved searches for accounting work',
    level: 'intermediate',
    minutes: 15,
    summary: 'Saved searches for twelve services, filters that remove poor jobs, and a daily ten minute routine.',
    status: 'general',
    verified: V,
    body: `## Filters to use on every search

- **Payment verified** only.
- **Client history:** prefer 1 to 9 hires or 10+ hires; allow "no hires" only when the post is detailed and specific.
- **Experience level:** Intermediate and Expert.
- **Hourly rate** at or above your floor, or fixed price above USD 100 for project work.
- **Proposals:** fewer than 20 where possible.
- **Client location:** start with the US, UK, Canada, Australia, UAE and Singapore if you prefer those time zones.

## Saved search phrases

Search Upwork with these phrases and save each as a saved search so you can check them in two minutes each morning. The Find Work section builds direct links for all of them.

| Service | Search phrase |
|---|---|
| Bookkeeping | "bookkeeping" QuickBooks OR Xero |
| Bank reconciliation | "bank reconciliation" |
| QuickBooks | "QuickBooks Online" bookkeeper |
| Xero | "Xero" bookkeeping |
| Financial modelling | "financial model" OR "financial modeling" |
| Financial reporting | "financial statements" OR "financial reporting" |
| Audit support | "audit" workpapers OR "audit support" |
| Excel automation | Excel automation accounting OR "Excel template" finance |
| Management accounting | "management accounts" OR "management reporting" |
| Virtual CFO | "fractional CFO" OR "virtual CFO" |
| Accounting cleanup | "catch up" bookkeeping OR "cleanup" QuickBooks |
| Month end close | "month end close" |

## The ten minute morning routine

1. Open three saved searches.
2. Shortlist up to three jobs that pass the filters.
3. Paste each job into the Job Post Analyzer (Find Work) to score fit and risk.
4. Write one or two tailored proposals for the best fits. Quality over volume.`,
    checklist: ['I have saved at least five searches', 'I use payment verified and proposal count filters', 'I analyse jobs before spending Connects'],
    next: 'u-evaluate',
  },
  {
    id: 'u-evaluate',
    track: 'upwork',
    title: 'Evaluating a client before you apply',
    level: 'intermediate',
    minutes: 12,
    summary: 'Read the client panel like an auditor reads a trial balance.',
    status: 'general',
    verified: V,
    body: `## The client panel, field by field

| Field | Good sign | Warning sign |
|---|---|---|
| Payment method | Verified | Not verified |
| Total spent | Any spend, ideally USD 1,000+ | Zero spend with many posted jobs |
| Hire rate | 50 percent or more | Under 20 percent with many jobs posted |
| Average hourly rate paid | Near or above your rate | Far below your floor |
| Reviews from freelancers | Specific and positive | Complaints about scope creep or non payment |
| Member since | Any; older accounts with history are safer | New account offering large budget for vague work |
| Location and local time | Matches the work described | Mismatch with odd urgency |

## Read the job description

- **Specific** posts (software named, volume stated, deliverable clear) usually come from real buyers.
- **Vague** posts with very high pay ("easy task, USD 50 an hour, no experience needed") are suspicious.
- Look for the **real need behind the request**. "Need someone to categorise transactions" often means "my books are a mess and my tax deadline is near".

## Questions to ask before quoting

- Which software and which plan are you on?
- How many bank and card accounts, and roughly how many transactions per month?
- What period needs work, and what is the deadline?
- Who else uses the file (an accountant, a tax preparer)?
- What does done look like for you?`,
    checklist: ['I check six client fields before applying', 'I identify the real need behind the post'],
    next: 'u-fraud',
  },
  {
    id: 'u-fraud',
    track: 'upwork',
    title: 'Avoiding fraud and account suspension',
    level: 'beginner',
    minutes: 10,
    summary: 'The scams that target new freelancers and the rule breaks that get accounts closed.',
    status: 'general',
    verified: V,
    body: `## Common scams

- **Move to chat apps.** The "client" asks you to continue on Telegram, WhatsApp or another app before a contract exists. Decline politely; keep communication on Upwork.
- **Pay to start.** Any request to buy software, training, equipment or a "starter kit" is a scam.
- **Cheques and overpayment.** Someone sends money and asks you to send part back. Never.
- **Install this tool.** Requests to install remote access or unknown software before a contract. Decline.
- **Free test work.** A short paid test is normal. Long unpaid tests are free labour.
- **Account sharing.** Requests to "rent" your account or let someone else work through it. This breaks Upwork rules and can be illegal.

## Rule breaks that suspend accounts

- Multiple accounts, or a profile that does not match your identity.
- Asking for or accepting payment outside Upwork from a client you met there, during the restricted period.
- Sharing personal contact details before a contract to move the client off platform.
- Misrepresenting skills, location or experience.

## If something feels wrong

Stop, do not click links, and report the job or message through Upwork's reporting tools. Record it in your notes so you recognise the pattern next time.`,
    links: [
      { label: 'Upwork Trust and Safety', url: 'https://support.upwork.com/hc/en-us/articles/25205969832083-Upwork-Trust-and-Safety' },
      { label: 'Upwork: recognize red flags and avoid scams', url: 'https://support.upwork.com/hc/en-us/articles/35088484250003-Recognize-red-flags-and-avoid-scams' },
    ],
    checklist: ['I will keep all communication on Upwork before a contract', 'I will never pay to start a job'],
    next: 'u-proposal',
  },
  {
    id: 'u-proposal',
    track: 'upwork',
    title: 'Writing personalised proposals that win interviews',
    level: 'intermediate',
    minutes: 20,
    summary: 'A short, specific structure that shows you understood the problem.',
    status: 'general',
    verified: V,
    body: `## The structure

1. **First line: their problem, in their words.** Clients see only the first two lines in the list.
2. **Why you:** one or two sentences of relevant proof.
3. **How you would approach it:** three short steps.
4. **One smart question** that shows you thought about their situation.
5. **Next step:** a short call or a fixed quote once you see the file.

Keep it under 150 words. Never paste the same proposal twice.

## Example for a bookkeeping cleanup post

> You need six months of QuickBooks Online transactions categorised and reconciled before your tax preparer's deadline.
>
> I am a Chartered Accountant (ICAI and ICAN) with an audit background, so I reconcile to bank statements first and leave a clean trail your preparer can follow.
>
> How I would approach it:
> 1. Reconcile each bank and card account month by month.
> 2. Fix miscategorised and duplicate transactions, with a list of changes.
> 3. Hand over a reconciled trial balance and a short note of open questions.
>
> One question: are any transactions from a payment processor such as Stripe or Shopify, which often need separate clearing accounts?
>
> I can confirm a fixed price within an hour of seeing read only access.

## Using the template centre

The Templates section has proposal templates that fill in your name, firm and services. Always edit them for the specific job.`,
    mistakes: ['Opening with "Dear Hiring Manager" or "I have read your job description carefully".', 'Writing about yourself for the first half.', 'Attaching a long CV instead of one relevant sample.'],
    exercise: 'Pick one real job from your saved searches. Write a proposal using the structure, then run it through the Job Post Analyzer checklist before submitting.',
    checklist: ['First line restates their problem', 'Under 150 words', 'Includes a specific question', 'Recorded in Find Work after submitting'],
    next: 'u-interview',
  },
  {
    id: 'u-interview',
    track: 'upwork',
    title: 'Client interviews on Upwork',
    level: 'intermediate',
    minutes: 15,
    summary: 'How to run a 20 minute call that ends with a clear scope and a contract.',
    status: 'general',
    verified: V,
    body: `## Before the call

- Re read the job and the client's history.
- Prepare three questions about scope and one about how they measure success.
- Test your camera, microphone and connection. Have a backup connection ready.
- Confirm the time in both time zones in writing.

## Call structure (20 minutes)

| Minutes | What happens |
|---|---|
| 0 to 2 | Thank them, confirm the time they have, state the purpose |
| 2 to 10 | Ask about the situation, the pain and the deadline. Listen more than you talk |
| 10 to 15 | Summarise what you heard. Explain how you would do it in three steps |
| 15 to 18 | Discuss price and timing. Offer two options if helpful |
| 18 to 20 | Agree next step: contract, access, start date |

## After the call

Send a written summary within two hours: scope, deliverables, timeline, price, what you need from them. This becomes the basis of the contract and protects both sides.

Practise with the Interview Simulator in Learn (Interviews and Sales track).`,
    checklist: ['I prepare questions before calls', 'I send a written summary after every call'],
    next: 'u-contracts',
  },
  {
    id: 'u-contracts',
    track: 'upwork',
    title: 'Hourly and fixed price contracts, milestones and payment protection',
    level: 'intermediate',
    minutes: 12,
    summary: 'How each contract type works and how to stay protected.',
    status: 'reported',
    verified: V,
    body: `## Fixed price

The client funds a milestone in escrow before you start. You submit work against the milestone, the client approves, and funds release. If the client does not respond within the review period, funds are typically released automatically. **Never start work on an unfunded milestone.**

Break larger jobs into milestones: for a six month cleanup, one milestone per two months.

## Hourly

Hourly contracts are protected by Upwork's Hourly Protection when you log time with the Upwork desktop app (Work Diary) and meet the programme's conditions, such as memo entries and activity that matches the contract. Manual time is generally not protected. Read the current Hourly Protection terms.

## Weekly limits and payment timing

Hourly contracts have a weekly limit set by the client. Payments go through a review and security period before they become available to withdraw. Typical timing is shown in your Reports; it is not instant.

## Scope changes

When the client asks for more, confirm in writing: "Happy to help with that. It is outside the current milestone; shall I add a new milestone of USD X?" This keeps the relationship professional and protects your time.`,
    links: [{ label: 'Upwork Help Center (search: Hourly Protection)', url: 'https://support.upwork.com/' }],
    checklist: ['I never start unfunded milestones', 'I log hourly time with the desktop app', 'I confirm scope changes in writing'],
    next: 'u-reviews',
  },
  {
    id: 'u-reviews',
    track: 'upwork',
    title: 'Reviews, Job Success Score and long term contracts',
    level: 'intermediate',
    minutes: 10,
    summary: 'How reputation is calculated and how to earn it honestly.',
    status: 'general',
    verified: V,
    body: `## How reputation builds

Upwork shows public feedback and a **Job Success Score** (JSS) calculated from contract outcomes, including private feedback you cannot see. Badges such as Rising Talent and Top Rated depend on JSS, earnings and account standing.

## Earning reviews honestly

- Deliver early and over communicate on the first three contracts.
- At the end, ask: "If you are happy with the work, a short review would help my practice a great deal. If anything could have been better, I would value hearing it directly."
- Never offer discounts in exchange for reviews or ask friends to post jobs. This violates Upwork rules and professional ethics.

## Turning a job into a long term contract

At delivery, propose the next logical step: "Now that the books are clean, I can keep them reconciled each month for a fixed USD X. You would receive a short management report by the 10th of each month." Monthly work is where marketplace income becomes recurring revenue.`,
    checklist: ['I ask for feedback at the end of each contract', 'I propose a monthly continuation at delivery'],
    next: 'u-agency',
  },
  {
    id: 'u-agency',
    track: 'upwork',
    title: 'Agency expansion: bringing your team onto Upwork',
    level: 'advanced',
    minutes: 12,
    summary: 'When and how to create an Upwork agency for Saphal & Associates, Chartered Accountants.',
    status: 'reported',
    verified: V,
    body: `## What an agency profile does

An agency profile lets Saphal & Associates, Chartered Accountants appear as a firm, add team members, assign them to contracts and collect earnings centrally. Clients can hire the agency rather than an individual.

## When to create it

- You have at least one strong freelancer profile with good reviews.
- You have at least one trained staff member who can deliver under your review.
- You have repeat clients whose volume exceeds your own hours.

## Setup outline

1. From your freelancer account, choose the option to create an agency.
2. Add the firm name, logo, overview and services. Keep the overview consistent with your website and LinkedIn firm page.
3. Invite team members; each needs their own verified freelancer account.
4. Decide the agency's take from each member's earnings and how staff are paid in Nepal through payroll.
5. Assign contracts to team members while you remain the reviewer and client contact.

Check Upwork's current agency plan options and any fees before creating it. Staff earnings received through Upwork must still be recorded and taxed correctly in Nepal.`,
    links: [{ label: 'Upwork Help Center (search: agency)', url: 'https://support.upwork.com/' }],
    checklist: ['I know when an agency profile makes sense', 'I have a staff payment and quality plan before creating it'],
  },
];
