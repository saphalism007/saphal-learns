import type { Lesson } from '../types';

const V = '2026-12-10';

export const SOFTWARE: Lesson[] = [
  {
    id: 's-sequence',
    track: 'software',
    title: 'Which software to learn, in which order',
    level: 'beginner',
    minutes: 10,
    summary: 'QuickBooks Online and Excel first, Xero second, everything else when a client needs it.',
    status: 'general',
    verified: V,
    body: `## The sequence

| Order | Software | Why | Free certification |
|---|---|---|---|
| 1 | QuickBooks Online | Dominant among US small businesses and their accountants | QuickBooks ProAdvisor Level 1, through the free QuickBooks Online Accountant account |
| 2 | Microsoft Excel | Every client uses it; reconciliations, models, schedules | Microsoft Learn modules are free; the paid MOS exam is optional |
| 3 | Xero | Strong in Australia, New Zealand and the UK | Xero Advisor certification, free |
| 4 | Receipt and document tools (Dext, Hubdoc) | Common in client stacks | Partner training, generally free |
| 5 | Power BI | Dashboards for management reporting and Virtual CFO work | Microsoft Learn, free; PL-300 exam is paid |
| 6 | Zoho Books, Sage, MYOB, FreshBooks, Wave | Learn when a client uses it | Vendor academies |

## How to learn without paid courses

1. Sign up for **QuickBooks Online Accountant** (free for accounting professionals). It includes the ProAdvisor training and a sample company.
2. Sign up for the **Xero partner programme** or a free trial and use the Demo Company, which resets regularly.
3. Use the Practice Lab datasets to post a full month of fictional transactions in each.
4. Pass the free certifications and add the badges to Upwork and LinkedIn.`,
    links: [
      { label: 'QuickBooks Online Accountant and ProAdvisor programme', url: 'https://quickbooks.intuit.com/accountants/' },
      { label: 'Xero certifications', url: 'https://www.xero.com/us/certifications/' },
      { label: 'Microsoft Learn', url: 'https://learn.microsoft.com/' },
    ],
    checklist: ['QuickBooks Online Accountant account created', 'Xero partner or trial account created', 'Learning order agreed'],
    next: 's-qbo',
  },
  {
    id: 's-qbo',
    track: 'software',
    title: 'QuickBooks Online: the 20 things clients expect you to know',
    level: 'beginner',
    minutes: 25,
    summary: 'The tasks you will be asked to do in your first QuickBooks jobs, with US terminology.',
    status: 'general',
    verified: V,
    body: `## Navigation and setup

1. Company settings, accounting method (cash or accrual), fiscal year start.
2. Chart of accounts: account types and detail types; adding sub accounts.
3. Products and services list; sales tax settings (US sales tax is state based).
4. Users and accountant access; your QuickBooks Online Accountant client list.

## Daily and monthly work

5. **Bank feeds**: connecting accounts, the For Review tab, matching versus adding.
6. **Bank rules** to categorise recurring transactions automatically.
7. **Reconcile**: statement ending date and balance, ticking cleared items, the reconciliation report.
8. Undeposited Funds and Payments to Deposit: why receipts sit there and how to clear them.
9. Invoices, receive payment, credit memos and refunds.
10. Bills, pay bills, vendor credits; purchase orders if used.
11. Expenses and checks; credit card charges and payments.
12. Journal entries, recurring transactions and reversing entries.
13. Transfers between accounts; owner's draws and contributions.
14. Payroll entries from an external payroll provider (summary journals).

## Reporting and review

15. Profit and Loss, Balance Sheet, Statement of Cash Flows, by month and comparative.
16. A/R and A/P ageing; Unpaid bills; Open invoices.
17. Transaction Detail by Account to investigate balances.
18. Audit log to see who changed what.
19. Closing the books with a closing date and password.
20. Reclassify transactions in bulk (QuickBooks Online Accountant tool).

## US vocabulary to know

1099 contractors and Form 1099-NEC, W-9 forms, sales tax nexus, S corporation and LLC, owner's equity accounts, accrual vs cash basis, "books closed" and "catch up bookkeeping".`,
    exercise: 'In the QuickBooks sample company, reconcile one bank account for one month and save the reconciliation report as a PDF in your demonstration portfolio.',
    checklist: ['I can reconcile a bank account', 'I can clear Undeposited Funds', 'I can create bank rules', 'I can produce P&L and Balance Sheet by month'],
    quiz: [
      { q: 'A customer payment is sitting in Undeposited Funds and the bank shows the deposit. What should you do?', options: ['Delete the payment', 'Record a bank deposit that groups the payment and match it to the bank feed line', 'Post a journal to sales', 'Ignore it until year end'], answer: 1, why: 'Undeposited Funds holds receipts until a deposit groups them, mirroring the actual bank deposit.' },
      { q: 'Which report best helps investigate why an expense account balance looks wrong?', options: ['Balance Sheet', 'Transaction Detail by Account', 'Statement of Cash Flows', 'A/R ageing'], answer: 1, why: 'It lists every transaction posted to the account.' },
    ],
    next: 's-xero',
  },
  {
    id: 's-xero',
    track: 'software',
    title: 'Xero: what is different from QuickBooks',
    level: 'beginner',
    minutes: 20,
    summary: 'Bank reconciliation, GST and VAT, and the Australian and UK vocabulary you need.',
    status: 'general',
    verified: V,
    body: `## Key concepts

- **Bank reconciliation screen** matches statement lines to transactions; "reconcile" in Xero means matching lines, then the bank reconciliation report confirms balances.
- **Bank rules** and **cash coding** speed up categorising.
- **Tax rates** on every line: GST in Australia and New Zealand, VAT in the UK.
- **Tracking categories** for departments or locations.
- **Lock dates** to close periods.
- **Find and recode** to fix past transactions in bulk.
- **Manual journals**, repeating invoices and bills.

## Country vocabulary

| Australia | UK |
|---|---|
| BAS (Business Activity Statement), GST, PAYG withholding, Single Touch Payroll, superannuation | VAT returns, Making Tax Digital, PAYE, RTI, Corporation Tax, Companies House filings |

## Getting certified

Xero's advisor certification is free and can be completed through self paced courses, webinars or an assessment route. It is generally valid for 12 months, so put the renewal in the Certification Tracker.`,
    exercise: 'In the Xero Demo Company, reconcile one week of bank lines, create one bank rule, and run the Bank Reconciliation Summary report.',
    checklist: ['I can reconcile in Xero', 'I understand tax rates on lines', 'I know BAS and VAT return basics'],
    next: 's-excel',
  },
  {
    id: 's-excel',
    track: 'software',
    title: 'Excel for international accounting work',
    level: 'intermediate',
    minutes: 25,
    summary: 'Functions, structures and habits that make your schedules and models reviewer friendly.',
    status: 'general',
    verified: V,
    body: `## Functions you must be fluent in

XLOOKUP (or INDEX and MATCH), SUMIFS and COUNTIFS, IF and IFS, IFERROR, TEXT and date functions (EOMONTH, EDATE), UNIQUE, FILTER, SORT, LET, ROUND, and PivotTables.

## Power Query

Use Power Query to import bank CSVs, clean them (split columns, change types, remove blanks) and append months. It turns a 30 minute monthly task into a refresh.

## Reviewer friendly structure

- Inputs, calculations and outputs on separate sheets.
- Inputs in one colour, formulas in black, links to other sheets in another colour; a legend on the cover sheet.
- No hard coded numbers inside formulas.
- A checks sheet: totals that must equal zero, with conditional formatting.
- Consistent sign convention; clear units (USD, thousands).
- A cover sheet with purpose, period, preparer, reviewer, date and version.

## Automation

Learn simple Office Scripts or VBA only once the above is solid. Most clients value a clear, checked workbook more than a macro.`,
    exercise: 'Build a bank reconciliation template from the Practice Lab dataset with a checks sheet that turns green when the reconciliation balances.',
    checklist: ['I use XLOOKUP and SUMIFS confidently', 'I can clean a CSV with Power Query', 'My workbooks have a checks sheet'],
    next: 's-stack',
  },
  {
    id: 's-stack',
    track: 'software',
    title: 'The modern client tech stack and AI tools',
    level: 'intermediate',
    minutes: 12,
    summary: 'Receipt capture, payroll, payments, practice management and how AI is changing bookkeeping.',
    status: 'general',
    verified: V,
    body: `## Tools you will meet

| Category | Examples | What to know |
|---|---|---|
| Receipt capture | Dext, Hubdoc | Publishing documents into the ledger, supplier rules |
| Payroll | Gusto, ADP (US); Xero Payroll, KeyPay (AU); BrightPay (UK) | Posting payroll journals, liabilities reconciliation |
| Payments and e-commerce | Stripe, PayPal, Shopify, Amazon | Clearing accounts, fees, payouts versus sales |
| Practice management | Karbon, Financial Cents, Canopy, TaxDome | Task lists, deadlines, client requests |
| Bill pay | Bill.com, Ramp | Approval workflows, syncing to the ledger |
| Communication | Slack, Microsoft Teams, Zoom, Loom | Agree the channel with each client |

## AI in bookkeeping

Ledgers increasingly suggest categories, match transactions and draft reconciliations automatically. This reduces the value of pure data entry and **increases** the value of review, exceptions, judgement and explanation, which is exactly what a CA provides. Position your firm as the **reviewer and controller** of automated books, not the typist.

Never paste confidential client data into a public AI tool without the client's written agreement and a clear understanding of how the tool stores data.`,
    checklist: ['I know the main tools in each category', 'I position my service around review and judgement'],
  },
];

export const ENGLISH: Lesson[] = [
  {
    id: 'e-principles',
    track: 'english',
    title: 'Professional English for international clients: the principles',
    level: 'beginner',
    minutes: 12,
    summary: 'Short sentences, plain words, clear requests. The habits that make you easy to work with.',
    status: 'general',
    verified: V,
    body: `## Five principles

1. **Lead with the point.** Put the request or answer in the first sentence.
2. **One message, one topic.** Use a clear subject line.
3. **Short sentences.** Under 20 words where possible.
4. **Plain words.** "Use" not "utilise"; "send" not "revert back".
5. **Specific asks with dates.** "Please send the March bank statement by Thursday 14 March."

## South Asian phrases to replace

| Avoid | Prefer |
|---|---|
| Kindly do the needful | Could you please send the statement by Friday? |
| Please revert | Please let me know / Please reply |
| I have a doubt | I have a question |
| Prepone | Bring forward / move earlier |
| Do one thing | Here is a suggestion |
| Same to you (in writing) | Thank you, you too |
| Updation | Update |
| Passed out (graduated) | Graduated / qualified |

These phrases are correct in South Asian English but can confuse or sound unusual to US, UK and Australian clients.

## Tone

Warm, direct and calm. Avoid excessive apology and excessive formality. "Thanks, I will have this to you by Wednesday" is better than "I humbly apologise for the inconvenience and shall endeavour to revert at the earliest."`,
    checklist: ['I lead with the point', 'I have stopped using "kindly do the needful" and "revert"'],
    next: 'e-emails',
  },
  {
    id: 'e-emails',
    track: 'english',
    title: 'Everyday client emails: requests, deadlines, mistakes and bad news',
    level: 'beginner',
    minutes: 20,
    summary: 'Model emails for the situations you will meet every week.',
    status: 'general',
    verified: V,
    body: `## Requesting documents

> Subject: Documents needed for March close
>
> Hi Sarah,
>
> To close March by the 10th, I need the following:
> 1. Bank statement for the Chase operating account (March)
> 2. Receipts for the three card charges listed below
> 3. Confirmation of whether the USD 2,400 transfer on 18 March was a loan or owner's contribution
>
> If it is easier, you can upload them to the shared folder. Thanks very much.

## Confirming a deadline

> Thanks, Tom. I will deliver the reconciled trial balance by end of day Wednesday, your time.

## Reporting your own mistake

> Hi Maria, I found an error in last week's reconciliation: a USD 350 payment was posted twice. I have corrected it and attached the revised report. The net effect on profit is an increase of USD 350. I have added a duplicate check to my review list so it does not happen again.

## Delivering unwelcome news

> Hi James, I have finished the review. Cash is lower than the bank feed suggests because three customer payments were recorded but never deposited. Before I adjust anything, could we have a 15 minute call to go through them?

## Explaining a delay

> Hi Lisa, I am still waiting for the payroll report, so the close will move to Friday. Everything else is reconciled. Once I receive the report, I need about two hours.`,
    exercise: 'Rewrite one recent email you sent to a Nepali client in the style above, in English, and save both versions in your notes.',
    checklist: ['I use subject lines that say what the email is about', 'I report mistakes with the fix included'],
    next: 'e-meetings',
  },
  {
    id: 'e-meetings',
    track: 'english',
    title: 'Video meetings and phone calls',
    level: 'beginner',
    minutes: 15,
    summary: 'Phrases for opening, clarifying, disagreeing politely and closing a call.',
    status: 'general',
    verified: V,
    body: `## Opening

- "Thanks for making the time. We have 30 minutes; does that still work for you?"
- "I would like to cover three things: your current process, where the bottlenecks are, and how we might help."

## Clarifying

- "Just to make sure I understood: you need the books closed by the 5th, and your team reviews them on the 6th?"
- "Could you say a little more about that?"
- "Sorry, the line broke up. Could you repeat the last part?"

## Explaining financial information

- "In short, profit is up, but cash is down because customers are paying more slowly."
- "The difference comes from two things: timing and one misclassified payment."

## Disagreeing politely

- "I see why you would do it that way. One concern is that it may make the year end harder to audit."
- "That is possible. Can I suggest an alternative?"

## Closing

- "So the next steps are: you send read only access today, I deliver the pilot by Friday, and we review it on Monday. Does that sound right?"
- "I will send a short summary by email this afternoon."

## Practising pronunciation

Record yourself reading these phrases on your phone and listen back. Free tools such as your device's dictation feature are a useful check: if dictation writes what you said, most listeners will understand you too.`,
    checklist: ['I have practised opening and closing phrases aloud', 'I summarise next steps at the end of every call'],
    next: 'e-terms',
  },
  {
    id: 'e-terms',
    track: 'english',
    title: 'Accounting vocabulary: US, UK and Australian differences',
    level: 'intermediate',
    minutes: 12,
    summary: 'The same concept often has different names. Use the client\'s words.',
    status: 'general',
    verified: V,
    body: `| Concept | US | UK | Australia |
|---|---|---|---|
| Revenue | Revenue, sales | Turnover, revenue | Revenue, sales |
| Inventory | Inventory | Stock | Inventory, stock |
| Receivables | Accounts receivable | Debtors, trade receivables | Accounts receivable, debtors |
| Payables | Accounts payable | Creditors, trade payables | Accounts payable, creditors |
| Shares | Stock | Shares | Shares |
| Fixed assets | Property, plant and equipment, fixed assets | Fixed assets, tangible assets | Property, plant and equipment |
| Income statement | Income statement, P&L | Profit and loss account | Profit and loss, income statement |
| Financial year | Fiscal year | Financial year, accounting period | Financial year (1 July to 30 June for most) |
| Sales tax | Sales tax (state level) | VAT | GST |
| Payroll tax withheld | Federal and state withholding, FICA | PAYE, National Insurance | PAYG withholding, superannuation |
| Year end accounts filing | Varies by entity; tax return focus | Statutory accounts to Companies House | ASIC for some companies; tax return to ATO |

Spelling follows the client: "organization" for US clients, "organisation" for UK and Australian clients.`,
    checklist: ['I know the main terminology differences'],
  },
];

export const SALES: Lesson[] = [
  {
    id: 'sa-discovery',
    track: 'sales',
    title: 'The discovery call: find the real problem',
    level: 'beginner',
    minutes: 15,
    summary: 'Ask, listen and summarise before you propose anything.',
    status: 'general',
    verified: V,
    body: `## The questions

1. "What prompted you to look for help now?"
2. "Walk me through how the books are kept today."
3. "Where does it go wrong or take too long?"
4. "What happens if this is not fixed by [deadline]?"
5. "Who else is involved: an in house person, a tax preparer, an auditor?"
6. "What would good look like three months from now?"
7. "Have you worked with an outsourced or offshore team before? How did it go?"

## Listen for

Deadlines, frustration, cost of the problem, decision makers, past bad experiences. These shape your proposal and price.

## Summarise before proposing

> "So, the books are four months behind, your tax preparer needs them by 15 March, and the last bookkeeper disappeared mid way. You want them caught up and then kept current monthly by someone reliable. Is that right?"

When the client says "exactly", you have earned the right to propose.`,
    checklist: ['I ask before I propose', 'I summarise the problem back to the client'],
    next: 'sa-value',
  },
  {
    id: 'sa-value',
    track: 'sales',
    title: 'Communicating your value without exaggeration',
    level: 'beginner',
    minutes: 10,
    summary: 'Confident, true statements that buyers believe.',
    status: 'general',
    verified: V,
    body: `## Replace claims with evidence

| Weak claim | Strong, true statement |
|---|---|
| I am the best accountant | I am a Chartered Accountant qualified through both ICAI and ICAN |
| I have huge international experience | I have run audits and reporting for [n] years; I am now bringing that to international clients |
| 100 percent accuracy guaranteed | Every file is reviewed by me against a checklist before it reaches you |
| Very cheap | Our rates are typically well below a local hire, and you only pay for the work you need |
| Fast delivery | Files sent by your evening are ready by your next morning |

## When you lack something

Say it, then show how you manage it: "I have not used Bill.com before. I have used similar approval workflows and will complete the vendor's training before we start, at no cost to you."

Honesty about small gaps makes your strengths more believable.`,
    checklist: ['I use evidence instead of claims', 'I am honest about gaps'],
    next: 'sa-negotiation',
  },
  {
    id: 'sa-negotiation',
    track: 'sales',
    title: 'Pricing conversations and negotiation',
    level: 'intermediate',
    minutes: 15,
    summary: 'Hold your price by adjusting scope, not by discounting.',
    status: 'general',
    verified: V,
    body: `## Principles

- Know your floor before the call (Pricing Calculator).
- Offer **options**, not a single number: a basic and a fuller scope.
- If the client pushes on price, change **scope, frequency or turnaround**, not the rate.
- Silence is fine. State the price and wait.
- Never lie about other clients or fake scarcity.

## Phrases

- "For the scope we discussed, the fee is USD 450 a month."
- "If that is above your budget, we could move to quarterly reconciliations, which would be USD 250 a month."
- "I would rather do a smaller scope well than a full scope at a price that does not allow proper review."
- "I can offer the first month at a pilot price of USD 300, after which the standard fee applies. That lets you judge the quality before committing."

## Walking away

If the price is below your floor and no scope change helps, decline politely: "I do not think I can do this to the standard you deserve at that price. If your needs change, I would be glad to talk again."`,
    checklist: ['I know my floor before calls', 'I offer options', 'I trade scope, not rate'],
    next: 'sa-objections',
  },
  {
    id: 'sa-objections',
    track: 'sales',
    title: 'Handling objections truthfully',
    level: 'intermediate',
    minutes: 10,
    summary: 'Acknowledge, ask, answer with evidence, confirm.',
    status: 'general',
    verified: V,
    body: `## The four step method

1. **Acknowledge** the concern sincerely.
2. **Ask** a question to understand it.
3. **Answer** with evidence, a process or a low risk option.
4. **Confirm** whether that addresses it.

## Example

> Client: "We prefer local accountants."
>
> You: "That makes sense; local knowledge matters. Is the concern mainly communication, or understanding US tax?"
>
> Client: "Mostly communication."
>
> You: "We overlap with your mornings, reply to messages within four business hours, and hold a short weekly call. We could start with one client file for a month so you can see how it feels. Would that help?"

The full Objection Library (Business, Objections) has ten common objections with model answers.`,
    checklist: ['I use acknowledge, ask, answer, confirm'],
    next: 'sa-renewals',
  },
  {
    id: 'sa-renewals',
    track: 'sales',
    title: 'Payment follow ups, difficult conversations and renewals',
    level: 'advanced',
    minutes: 12,
    summary: 'Protect cash and relationships at the same time.',
    status: 'general',
    verified: V,
    body: `## Payment follow up sequence

| When | Message |
|---|---|
| Due date | Friendly reminder with invoice attached |
| 7 days late | "Could you confirm when this will be paid?" |
| 14 days late | Call or video message; pause new work politely if agreed in contract |
| 30 days late | Formal notice referencing the contract terms |

Templates are in the Template Centre.

## Difficult conversations

- **Scope creep:** "Happy to help. This is outside our agreed scope; I can add it for USD X, or we can review the monthly fee."
- **Quality complaint:** thank them, investigate, explain the cause, fix it, describe the prevention step.
- **Unreasonable deadline:** offer what is possible: "I can deliver the bank reconciliations by Friday and the full close by Tuesday."

## Renewals and fee increases

Review each recurring client every 12 months. Send a short note two months before: what you delivered this year, any scope change, and the fee for next year with the reason. Clients accept modest, explained increases from providers who have been reliable.`,
    checklist: ['I have a payment follow up sequence', 'I review every recurring client annually'],
  },
];
