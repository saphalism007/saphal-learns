import type { Lesson } from '../types';

const V = '2026-12-10';

export const PAYMENTS: Lesson[] = [
  {
    id: 'pay-card-vs-income',
    track: 'payments',
    title: 'Dollar Card spending versus receiving foreign income',
    level: 'beginner',
    minutes: 12,
    summary: 'Your Dollar Card is for paying abroad. It is not how clients pay you. Keep the two separate.',
    status: 'reported',
    verified: V,
    body: `## Two different things

| | Dollar Card (prepaid) | Receiving foreign income |
|---|---|---|
| Purpose | Paying foreign websites: Connects, domains, certifications, software | Getting paid by foreign clients or platforms |
| Rule source | NRB foreign exchange directives through your bank | NRB foreign exchange rules, Income Tax Act, VAT Act |
| Typical limit | General prepaid dollar card: USD 500 per person per year, shared across all your dollar cards (reported, unchanged in NRB's October 2026 amendments) | No small cap on receiving lawful export income through banks |
| Records | Card statement, invoices for business expenses | Contract, invoice, bank credit advice, platform statement |

## Service exporter cards

NRB's foreign exchange circulars also allow **service exporters and freelancers** who earn foreign currency to use a card linked to those earnings. Reporting on NRB's 5 October 2026 circular states that the annual limit for service exporters' cards was raised to the lower of foreign income earned plus USD 500, or USD 10,000 a year, and that freelancers can credit online foreign earnings to card balances or bank accounts. **Status: reported by secondary sources, confirm with your bank and the NRB circular text before relying on it.** Once you have export income, this may give you more room than the USD 500 general card.

## Practical consequence

- Keep your USD 500 for genuine business development spending (see Earnings, Dollar Card).
- Set up proper channels to **receive** income (next lessons).
- Keep receipts for every card expense: they are business expenses of your firm.`,
    links: [
      { label: 'Nepal Rastra Bank: Foreign Exchange Management Department', url: 'https://www.nrb.org.np/' },
      { label: 'Report: NRB foreign exchange limits 2083 summary', url: 'https://nexusadvisory.com.np/nrb-foreign-exchange-limits-2083/' },
    ],
    nepali: 'डलर कार्ड विदेशमा भुक्तानी गर्नका लागि हो। विदेशी ग्राहकबाट पैसा लिनका लागि बैंक मार्फत ल्याउनुपर्छ।',
    checklist: ['I understand the card is for spending, not receiving', 'I have asked my bank about service exporter card provisions'],
    next: 'pay-channels',
  },
  {
    id: 'pay-channels',
    track: 'payments',
    title: 'Ways to receive foreign income in Nepal',
    level: 'beginner',
    minutes: 15,
    summary: 'SWIFT, platform withdrawals, Payoneer, Wise and what is and is not available.',
    status: 'verify',
    verified: V,
    body: `## The channels

| Channel | How it works | Status for Nepal | Typical cost |
|---|---|---|---|
| SWIFT wire to a Nepali bank | Client or platform sends USD to your bank account using SWIFT code and account details | Available at commercial banks | Sender fee, intermediary bank fee (often USD 10 to 30), your bank's charge |
| Upwork withdrawal | Upwork pays to a method you add under Settings, Get Paid | Check which methods Upwork offers for Nepal in your account; wire transfer has a published USD 50 per withdrawal fee on Upwork's help pages | Varies by method |
| Fiverr withdrawal | Usually through Payoneer | PayPal withdrawals are not available in Nepal; confirm Payoneer | Per withdrawal fee shown in Fiverr |
| Payoneer | Receive from platforms and clients; withdraw to a Nepali bank | Widely used by Nepali freelancers per many reports; no official NRB or Payoneer Nepal confirmation found during research. **Verify** with Payoneer support and your bank | Receiving and withdrawal fees vary |
| Wise | Wise can send money **to** Nepali bank accounts from many countries | Residents of Nepal generally cannot open a Wise account to receive; a foreign client can use Wise to pay your Nepali account | Low sender fees |
| PayPal | | Not available for receiving or withdrawing in Nepal at the time of research | |
| Cryptocurrency, hundi, informal transfer | | **Not lawful** routes for export income; do not use | |

## Recommended setup for you

1. A **USD account or USD receipt facility** at a reputable commercial bank, in the firm's name, with SWIFT details ready to share.
2. **Upwork** and **Fiverr** withdrawal methods configured and tested with a small amount.
3. Ask your bank in writing how service export receipts are recorded so they qualify for tax treatment and the service exporter card.

Keep a one page "How to pay us" sheet with bank name, SWIFT, account name and number, and the purpose code your bank recommends.`,
    links: [
      { label: 'Upwork Help Center (search: withdrawal methods)', url: 'https://support.upwork.com/' },
      { label: 'Payoneer: Withdraw funds', url: 'https://www.payoneer.com/withdraw-funds/' },
      { label: 'Wise: Send money to Nepal', url: 'https://wise.com/us/send-money/send-money-to-nepal' },
    ],
    mistakes: ['Leaving earnings in a foreign wallet indefinitely.', 'Accepting payment through informal channels to save fees.', 'Receiving firm income into a personal account.'],
    checklist: ['Bank receipt facility confirmed', 'Upwork and Fiverr withdrawal tested', '"How to pay us" sheet prepared'],
    next: 'pay-tax',
  },
  {
    id: 'pay-tax',
    track: 'payments',
    title: 'Income tax on foreign service income in Nepal',
    level: 'intermediate',
    minutes: 15,
    summary: 'The 5 percent final withholding for individuals, the concession for entities, and when a normal return is better.',
    status: 'verify',
    verified: V,
    body: `## Individuals

Multiple sources report that an individual receiving foreign currency income from exporting IT and digital services (including BPO type services) through a bank or licensed institution can have **5 percent withheld as a final tax** on the gross amount, instead of including it in a normal return. Sources differ on the scope of qualifying services, whether an annual threshold (NPR 40 lakh is mentioned) caps the treatment or only triggers a filing duty, and from which date the treatment became final. Saphal Hub records this point with a verify flag as well.

**Before relying on it:** read the current Income Tax Act and Finance Act text on IRD's website, confirm whether accounting and bookkeeping services qualify, and confirm how your bank applies the withholding.

## Entities

Saphal Hub's tax notes record that an entity earning foreign currency from BPO, software and IT services receives a concession on tax on that income for a period under section 11 of the Income Tax Act, subject to conditions. Whether accounting outsourcing qualifies as BPO for your structure is a question to confirm with IRD guidance.

## Normal return versus final withholding

| Route | Better when |
|---|---|
| 5 percent final withholding | High margin, few expenses, simple records |
| Normal return as business income | High expenses (staff, software), or low profit |

## Your firm versus you personally

Income earned by Saphal & Associates, Chartered Accountants as a firm is firm income, taxed under the rules for that firm type. Income you earn personally on Upwork is personal income. Decide deliberately which entity contracts with each client, and keep records separate.

> Educational guidance only. Tax rates, thresholds and conditions change with each Finance Act. Confirm with the current law and IRD before filing.`,
    links: [
      { label: 'Inland Revenue Department Nepal', url: 'https://ird.gov.np/' },
      { label: 'Ministry of Finance Nepal (Finance Act and budget)', url: 'https://mof.gov.np/' },
      { label: 'Nepal Law Commission (Acts)', url: 'https://lawcommission.gov.np/' },
    ],
    checklist: ['I have read the current Finance Act provision', 'I have decided which entity contracts with foreign clients'],
    next: 'pay-vat',
  },
  {
    id: 'pay-vat',
    track: 'payments',
    title: 'VAT on exported services and invoicing in foreign currency',
    level: 'intermediate',
    minutes: 12,
    summary: 'Zero rating conditions, invoice contents and exchange rate records.',
    status: 'verify',
    verified: V,
    body: `## VAT position

Exports of services from Nepal can be zero rated under the VAT Act where conditions are met, notably that consideration is received in convertible foreign currency through the banking system. Not every exported service automatically qualifies, and registration may still be required. Confirm the current VAT Act, Rules and any IRD directives.

## What to put on a foreign invoice

- Your firm name, address, PAN and VAT number if registered.
- Client legal name and address.
- Invoice number and date; service period.
- Clear service description.
- Amount and currency (USD, GBP, AUD).
- Payment instructions: bank, SWIFT, account name and number.
- Payment terms.
- Zero rating or VAT note as advised.

## Exchange rates

Record the NPR value on the date the income is recognised and on the date it is received. Differences are exchange gains or losses. Keep the bank's credit advice showing the rate applied. The Invoice Tracker stores both rates.`,
    links: [{ label: 'Inland Revenue Department: VAT', url: 'https://ird.gov.np/' }],
    checklist: ['I know the zero rating conditions to confirm', 'My invoice template has all required fields'],
    next: 'pay-records',
  },
  {
    id: 'pay-records',
    track: 'payments',
    title: 'Records, accounting for foreign income, and ICAN considerations',
    level: 'intermediate',
    minutes: 12,
    summary: 'What to keep for every receipt, and professional points to check with ICAN.',
    status: 'general',
    verified: V,
    body: `## For every foreign client keep

1. Signed agreement or accepted proposal.
2. Invoices.
3. Platform statements (Upwork, Fiverr) showing gross, fees and net.
4. Bank credit advice with exchange rate.
5. Evidence of work delivered.
6. Withholding certificates or statements where tax was withheld.

## Recording platform income correctly

Record **gross revenue**, then platform fees and withdrawal charges as expenses. Do not record only the net amount received. Saphal Learns' ledger separates gross revenue, platform fees, bank charges, taxes and operating expenses for this reason.

## ICAN considerations

- Whether the work should be done through your CA firm or a separate entity, given ICAN rules on activities permitted to members in practice.
- Advertising and solicitation rules, which affect marketing.
- Independence: do not provide outsourcing services to a foreign firm in a way that conflicts with audit relationships in Nepal.
- Confidentiality and data protection for foreign client data.

Check the current ICAN Code of Ethics and any directives, and ask ICAN in writing where unclear.`,
    links: [{ label: 'ICAN', url: 'https://www.ican.org.np/' }, { label: 'IFAC Code of Ethics (IESBA)', url: 'https://www.ethicsboard.org/' }],
    checklist: ['I record gross revenue and fees separately', 'I keep the six documents for every client', 'I have checked ICAN rules on structure and advertising'],
  },
];

export const PRICING: Lesson[] = [
  {
    id: 'pr-floor',
    track: 'pricing',
    title: 'Your price floor: what every hour actually costs',
    level: 'beginner',
    minutes: 12,
    summary: 'Cost plus margin sets the minimum. The market sets the ceiling.',
    status: 'general',
    verified: V,
    body: `## The formula

**Cost per productive hour** = (monthly staff cost + share of overheads + software + communication) divided by productive hours per month.

Productive hours are not all paid hours. A full time staff member paid for 176 hours may produce 120 to 140 billable hours after training, admin and review.

**Minimum rate** = cost per productive hour plus your review time cost, divided by (1 minus platform fee minus payment charges), then plus contingency.

**Target rate** = minimum rate divided by (1 minus target margin).

## Worked example (illustrative)

| Item | Amount |
|---|---|
| Staff salary and benefits | NPR 60,000 a month |
| Overheads share | NPR 15,000 a month |
| Software and internet share | NPR 5,000 a month |
| Total | NPR 80,000 |
| Productive hours | 130 |
| Cost per hour | NPR 615, about USD 4.2 at NPR 148 per USD |
| Your review, 20 percent of hours at your cost of USD 15 an hour | adds USD 3.0 |
| Cost incl. review | USD 7.2 |
| Divide by (1 minus 10 percent fee minus 2 percent charges) | USD 8.2 minimum |
| Target margin 50 percent | USD 16.4 target |

The Pricing Calculator does this with your own numbers and shows the result in USD and NPR.`,
    checklist: ['I have calculated my minimum and target rate'],
    next: 'pr-models',
  },
  {
    id: 'pr-models',
    track: 'pricing',
    title: 'Hourly, fixed, retainer, dedicated staff and white label pricing',
    level: 'intermediate',
    minutes: 12,
    summary: 'Pick the model that matches the work and protects your margin.',
    status: 'general',
    verified: V,
    body: `| Model | Use when | Risk to you | Tip |
|---|---|---|---|
| Hourly | Scope uncertain, early relationship | Efficiency is not rewarded | Cap weekly hours; move to fixed once known |
| Fixed project | Clear deliverable | Scope creep | Define limits and exclusions in writing |
| Monthly retainer | Recurring bookkeeping or reporting | Volume grows silently | Volume tiers (up to 150 transactions, 151 to 300) |
| Dedicated staff | Steady full time volume | Staff leaving | Include replacement and training commitment |
| White label package | Accounting firm partners | Partner leaves with clients | Per client pricing, notice period |
| Volume contract | Seasonal high volume (tax season) | Peak capacity | Agree minimum volume and booking window |

## Volume tiers example (illustrative)

| Monthly transactions | Bookkeeping and reconciliation | With management report |
|---|---|---|
| Up to 100 | USD 200 | USD 300 |
| 101 to 300 | USD 350 | USD 475 |
| 301 to 600 | USD 600 | USD 750 |

Compare these with your floor and with market research before publishing.`,
    checklist: ['I know which model to use for each service', 'I use volume tiers for retainers'],
    next: 'pr-mrr',
  },
  {
    id: 'pr-mrr',
    track: 'pricing',
    title: 'Recurring revenue: MRR, ARR, churn and concentration',
    level: 'intermediate',
    minutes: 12,
    summary: 'The measures that tell you whether your outsourcing business is healthy.',
    status: 'general',
    verified: V,
    body: `## Definitions

- **MRR (monthly recurring revenue):** total of monthly fees from clients on recurring arrangements.
- **ARR:** MRR times 12.
- **Churn:** share of MRR lost in a month from clients leaving or reducing scope.
- **Net revenue retention:** this month's MRR from last month's clients divided by last month's MRR. Above 100 percent means existing clients grow.
- **Average client value:** MRR divided by recurring clients.
- **Concentration:** largest client's share of MRR. Above 30 to 40 percent is risky.
- **Utilisation:** billable hours divided by available hours.

## Why recurring matters

One time projects require you to sell again every month. Recurring work compounds: every new client adds to the base. A practice with USD 3,000 MRR and 2 percent monthly churn is far more valuable and calmer than one earning USD 3,000 from projects.

## Converting projects into recurring work

At the end of every project, propose a monthly service that keeps the result: cleanup becomes monthly bookkeeping; a model becomes a monthly forecast update; statements become monthly management accounts.

The Recurring Revenue page calculates these measures from your recorded income and clients.`,
    checklist: ['I track MRR and concentration', 'I propose a monthly service at the end of every project'],
  },
];
