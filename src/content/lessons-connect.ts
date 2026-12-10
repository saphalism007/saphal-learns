import type { Lesson } from '../types';

const V = '2026-12-10';

export const LINKEDIN: Lesson[] = [
  {
    id: 'li-profile',
    track: 'linkedin',
    title: 'A LinkedIn profile built for foreign buyers',
    level: 'beginner',
    minutes: 30,
    summary: 'Photo, banner, headline, About, Experience and Featured, section by section, with text to adapt.',
    status: 'general',
    verified: V,
    body: `## Photo and banner

- **Photo:** head and shoulders, plain light background, professional dress, eye level, natural smile. Your face should fill about 60 percent of the frame.
- **Banner (1584 by 396 pixels):** your firm name, a one line service statement and your website. Plain, on brand colours. Avoid stock images of skylines.

## Headline (up to 220 characters)

Choose one and adapt:

1. Chartered Accountant (ICAI, ICAN) | Proprietor, Saphal & Associates | Bookkeeping, financial reporting and audit support for accounting firms in the US, UK and Australia
2. Helping accounting firms add reliable capacity | QuickBooks Online and Xero bookkeeping, month end close, audit support | Chartered Accountant, Kathmandu
3. Chartered Accountant and firm owner | White label accounting and reporting for CPA and accounting firms | ICAI and ICAN qualified

## About section

> I help accounting firms and growing businesses keep their books accurate, their month end on time and their audit files ready, without adding headcount.
>
> I am a Chartered Accountant, qualified through the Institute of Chartered Accountants of India and the Institute of Chartered Accountants of Nepal, and the proprietor of Saphal & Associates, Chartered Accountants in Kathmandu. My background is audit, financial reporting and taxation.
>
> What my firm provides:
> - Monthly bookkeeping and reconciliations in QuickBooks Online and Xero
> - Month end close and management reporting
> - Financial statement preparation for review by your team
> - Audit and review support: lead schedules, working papers, tie outs
>
> How we work: a defined scope, a named reviewer on every file, agreed turnaround, and work done inside your systems with confidentiality agreements in place. Our working day overlaps with Australia and the UAE, and we deliver overnight for US firms.
>
> If your firm is stretched during busy season or wants dependable monthly capacity, send me a message. I am happy to start with a small paid pilot.

## Experience

Proprietor, Saphal & Associates, Chartered Accountants. Three to five bullets about real work: audits completed, sectors served, team size, reporting delivered. Use numbers you can stand behind.

## Featured

Pin your capability statement PDF, a demonstration project, and one helpful post. Each item must be clearly labelled.

## Skills

Add the skills foreign buyers search: Bookkeeping, QuickBooks Online, Xero, Financial Reporting, Month End Close, Audit, IFRS, Management Accounting, Financial Modeling, Excel.

## Firm page

Create a LinkedIn Page for Saphal & Associates, Chartered Accountants with the same logo, a short description and your website, and list yourself as working there.`,
    checklist: ['Photo updated', 'Banner created', 'Headline written', 'About section written', 'Experience bullets factual', 'Featured section has 2 to 3 labelled items', 'Firm page created'],
    links: [{ label: 'LinkedIn Help Center (search: create a Page)', url: 'https://www.linkedin.com/help/linkedin' }],
    next: 'li-search',
  },
  {
    id: 'li-search',
    track: 'linkedin',
    title: 'Finding decision makers at foreign accounting firms',
    level: 'beginner',
    minutes: 15,
    summary: 'Search filters and job titles that lead to the person who can actually hire you.',
    status: 'general',
    verified: V,
    body: `## Who decides

In small accounting firms the decision maker is usually the **owner, managing partner, partner or director**. In larger firms, look for **operations manager, practice manager or head of outsourcing**. In businesses, the **CFO, controller, finance director or founder**.

## LinkedIn search recipe

1. Search people with a title keyword: "Managing Partner" OR "Owner" OR "Principal".
2. Add the keyword: CPA OR "accounting firm" OR bookkeeping.
3. Filter Locations: one target country or state at a time.
4. Filter Industry: Accounting.
5. Prefer 2nd degree connections and people who posted in the last 30 days.

Free accounts have a monthly limit on searches; keep searches focused rather than broad.

## Research before connecting

Open the person's profile and firm website. Note: services they offer, clients they serve, team size, any mention of growth or hiring. A firm advertising for staff accountants is a firm with capacity pressure.`,
    mistakes: ['Connecting with hundreds of people in one day. LinkedIn may restrict your account.', 'Using automation or scraping tools, which breach LinkedIn\'s User Agreement.'],
    checklist: ['I can find decision makers by title and location', 'I research before connecting'],
    next: 'li-messages',
  },
  {
    id: 'li-messages',
    track: 'linkedin',
    title: 'Connection requests and messages that get replies',
    level: 'beginner',
    minutes: 15,
    summary: 'Short, specific, no pitch in the first message.',
    status: 'general',
    verified: V,
    body: `## Connection note (under 200 characters for free accounts)

> Hello [Name], I run a Chartered Accountancy firm in Kathmandu and follow small CPA practices in [state]. Your post on [topic] was useful. I would be glad to connect.

## After they accept: the first message

Do not pitch immediately. Thank them and add value or ask a genuine question.

> Thanks for connecting, [Name]. I noticed [Firm] focuses on [niche]. Out of interest, how are you finding staffing this busy season? Many firms I speak with are short of experienced bookkeepers.

## The second message (after a reply, or 7 to 10 days later)

> I ask because my firm supports accounting practices with bookkeeping, month end close and audit schedules, done under a qualified CA's review. If extra capacity would ever help, I would be happy to share how we work or start with a small paid pilot. No pressure at all.

## The rhythm

- 5 to 10 thoughtful connection requests a day, not 100.
- Reply to every response within a day.
- Log each conversation in Network so follow ups appear on your daily plan.

All templates are in Templates, with your name and firm filled in.`,
    checklist: ['I keep connection notes short and specific', 'I do not pitch in the first message', 'I log conversations in Network'],
    next: 'li-content',
  },
  {
    id: 'li-content',
    track: 'linkedin',
    title: 'A content habit that attracts foreign buyers',
    level: 'intermediate',
    minutes: 15,
    summary: 'Two useful posts a week for your target audience, and comments that build relationships.',
    status: 'general',
    verified: V,
    body: `## Who you write for

Write for owners of small accounting firms and small business owners in your target countries. Not for other Nepali accountants.

## Post types that work

| Type | Example |
|---|---|
| Practical tip | Three reconciliation checks that catch most month end errors |
| Process | How we run a month end close for a client in five working days |
| Myth or mistake | Why "uncategorised income" in QuickBooks is a tax season problem |
| Lesson learned | What an audit taught me about documenting cut off |
| Question | How are firms handling bookkeeping capacity this tax season? |

## Rules

- Original, accurate, written in your voice. Generic generated text is easy to spot and damages credibility.
- No client names or confidential details.
- Follow ICAN's guidance on advertising and publicity; educational content is generally the safest form.
- Comment thoughtfully on posts by your target firms three to five times a week. Good comments often build more relationships than posts.

The Content Calendar in Brand gives you 30 and 90 day topic plans.`,
    checklist: ['I know my audience', 'I will post twice a week', 'I will comment on target firms\' posts'],
    next: 'li-calendar',
  },
  {
    id: 'li-calendar',
    track: 'linkedin',
    title: 'Your 30 day LinkedIn plan',
    level: 'beginner',
    minutes: 8,
    summary: 'A day by day schedule for the first month, built into your daily plan.',
    status: 'general',
    verified: V,
    body: `| Week | Daily (15 to 20 minutes) | This week's milestone |
|---|---|---|
| 1 | Finish profile sections, follow 20 target firms, join 3 relevant groups | Profile complete and reviewed |
| 2 | 5 connection requests, 3 thoughtful comments | First 2 posts published |
| 3 | 7 connection requests, 3 comments, reply to all messages | 10 conversations started |
| 4 | 7 connection requests, follow ups due, 3 comments | 2 posts, first discovery call requested |

After 30 days continue with: 5 to 10 requests a day, 3 comments, 2 posts a week, and every follow up that Network shows as due.

## Groups worth joining

Search LinkedIn groups for: QuickBooks ProAdvisors, Xero users and partners, bookkeeping business owners, CPA firm owners, accounting outsourcing. Read the rules of each group; many forbid direct promotion.`,
    checklist: ['I have started the 30 day plan'],
  },
];

export const NETWORKING: Lesson[] = [
  {
    id: 'n-what',
    track: 'networking',
    title: 'What professional networking actually is',
    level: 'beginner',
    minutes: 8,
    summary: 'Networking is not selling. It is being useful and memorable to the right people, repeatedly.',
    status: 'general',
    verified: V,
    body: `## A working definition

Networking is building relationships with people who might, over time, become clients, partners, referrers or advisers, by being genuinely useful to them. Most business from networking comes from the second, third or fifth conversation, not the first.

## Why it matters for you

Direct firm partnerships, your highest value goal, almost always start with a relationship. A firm owner who has read your posts, exchanged messages and seen you keep a promise is far more likely to try you than one who receives a cold proposal.

## The four habits

1. **Show up** where your audience is (LinkedIn, groups, webinars, associations).
2. **Give first**: share a useful checklist, answer a question, make an introduction.
3. **Follow up** at sensible intervals, with a reason.
4. **Keep records**, so you remember what matters to each person.

Saphal Learns' Network section is built around these four habits.`,
    checklist: ['I understand networking as giving first and following up'],
    next: 'n-where',
  },
  {
    id: 'n-where',
    track: 'networking',
    title: 'Where to find the right people',
    level: 'beginner',
    minutes: 12,
    summary: 'Associations, directories, communities and your own diaspora network.',
    status: 'general',
    verified: V,
    body: `## Channels

| Channel | Who you meet | How to use it |
|---|---|---|
| LinkedIn | Firm owners, CFOs, founders | Search, comment, message |
| Software partner directories | QuickBooks ProAdvisors and Xero partners near your target clients | Research firms that serve small businesses |
| Professional bodies' public directories | CPA firms by state (AICPA and state society member directories, CPA firm finders) | Identify firms, never scrape |
| Webinars and virtual events | Owners interested in growth, technology and outsourcing | Attend, ask a good question, connect afterwards |
| Nepalese professionals abroad | Accountants and finance staff in the US, UK, Australia, Gulf | Ask for advice and introductions, not jobs |
| ICAI and ICAN alumni | Members working abroad | Use alumni groups and chapters |
| Online communities | Bookkeeping and accounting forums and groups | Contribute answers; follow community rules |

## The diaspora advantage

Nepali and Indian accountants working in firms abroad know which firms outsource and who decides. A respectful message asking for 15 minutes of advice often leads to an introduction. Never ask a contact to breach their employer's confidentiality.`,
    checklist: ['I have listed five Nepali or ICAI contacts abroad to approach'],
    next: 'n-approach',
  },
  {
    id: 'n-approach',
    track: 'networking',
    title: 'Approaching, introducing yourself and following up',
    level: 'beginner',
    minutes: 12,
    summary: 'A 20 second introduction and a follow up rhythm that is persistent but never pushy.',
    status: 'general',
    verified: V,
    body: `## Your 20 second introduction

> I am Saphal, a Chartered Accountant and the proprietor of an accounting firm in Kathmandu. We help small accounting firms in the US and Australia with bookkeeping, month end close and audit support, so their partners spend less time on preparation work.

Practise it aloud until it sounds natural, not memorised.

## The follow up rhythm

| After | Action |
|---|---|
| Day 0 | First message or meeting |
| Day 3 to 5 | Thank you and one useful item (article, checklist, answer) |
| Day 14 | Light follow up with a reason: a post they wrote, news in their market |
| Day 30 to 45 | Share something relevant to them |
| Every 60 to 90 days | A genuine check in |

Stop after two unanswered messages in a row and try again in a few months with a fresh reason.

## Reasons to reconnect

A post they published, a work anniversary, a change in their market (tax deadlines, regulation), a resource you created, a question you genuinely want their view on.`,
    checklist: ['I have practised my introduction', 'I set follow up dates in Network'],
    next: 'n-referrals',
  },
  {
    id: 'n-referrals',
    track: 'networking',
    title: 'Asking for referrals and recognising partnership opportunities',
    level: 'intermediate',
    minutes: 10,
    summary: 'When and how to ask, and the signals that a relationship can become business.',
    status: 'general',
    verified: V,
    body: `## When to ask for a referral

After you have delivered value: a successful assignment, useful advice, or a long, friendly exchange.

> I have really valued working with you on this. If you know another firm owner who is stretched for bookkeeping capacity, I would be grateful for an introduction. I will look after them the way I have looked after you.

## Partnership signals

- They mention hiring difficulty, overtime or turning work away.
- They ask how you handle data security or pricing.
- They ask whether you can handle a specific software or client type.
- They share their busy season dates.

When you see a signal, offer a **specific, small, paid pilot**: one client's month end, or one audit's lead schedules.`,
    checklist: ['I know the partnership signals', 'I have a referral request message ready'],
  },
];

export const OUTREACH: Lesson[] = [
  {
    id: 'o-identify',
    track: 'outreach',
    title: 'Identifying suitable countries and firms',
    level: 'beginner',
    minutes: 15,
    summary: 'A repeatable method to build a list of 60 well researched firms in 30 days.',
    status: 'general',
    verified: V,
    body: `## Choose one country and one firm type first

Use the Market Explorer score. For most Nepal based CAs a good start is **small CPA and bookkeeping firms (2 to 20 staff) in the US or Australia**, using QuickBooks Online or Xero.

## Where firms are publicly listed

- Software partner directories: QuickBooks "Find a ProAdvisor" and Xero's advisor directory list firms by location and speciality.
- State CPA society and professional body directories, where public.
- Google Maps searches such as "CPA firm Austin TX" or "bookkeeping firm Brisbane".
- LinkedIn company search, industry Accounting, size 2 to 50.

Collect only **public business information**: firm name, website, general contact email or contact form, LinkedIn page, and decision maker names from their own website or LinkedIn. Do not buy email lists, scrape sites or guess personal email addresses.

## Daily target

Research five firms a day using the checklist in the next lesson and save each to Clients as stage "Researched".`,
    links: [
      { label: 'QuickBooks Find a ProAdvisor', url: 'https://quickbooks.intuit.com/find-an-accountant/' },
      { label: 'Xero advisor directory', url: 'https://www.xero.com/advisors/' },
    ],
    checklist: ['I have chosen one country and firm type', 'I know where firms are listed publicly'],
    next: 'o-research',
  },
  {
    id: 'o-research',
    track: 'outreach',
    title: 'The company research checklist',
    level: 'beginner',
    minutes: 12,
    summary: 'Ten minutes per firm, ten questions, a fit score.',
    status: 'general',
    verified: V,
    body: `## For each firm, answer

1. What services do they list (tax, bookkeeping, advisory, audit)?
2. Who are their clients (industries, size)?
3. Which software do they mention (QuickBooks, Xero, others)?
4. How many staff appear on their team page or LinkedIn?
5. Are they hiring accountants or bookkeepers now?
6. Who is the owner or managing partner?
7. Do they already mention offshore or outsourced staff?
8. Is there a public business contact route (email, form, LinkedIn)?
9. Any recent news, posts, awards or growth signals?
10. What specific help could you offer them?

## Fit score

Score 1 to 3 on: service match, software match, size fit, capacity pressure, reachability. A total of 11 or more out of 15 is a priority lead. The CRM's lead form has these fields; the Outreach Centre has a guided research form.`,
    checklist: ['I use the ten question checklist', 'I score fit before contacting'],
    next: 'o-first-contact',
  },
  {
    id: 'o-first-contact',
    track: 'outreach',
    title: 'The first email or message to a foreign firm',
    level: 'intermediate',
    minutes: 15,
    summary: 'A personalised introduction that leads with their situation and offers a small pilot.',
    status: 'general',
    verified: V,
    body: `## Structure (under 150 words)

1. **Subject:** specific and plain. "Bookkeeping capacity for [Firm] this tax season".
2. **Line 1:** something specific about them.
3. **Line 2 to 3:** who you are and the one thing you help with.
4. **Line 4:** how you reduce their risk (review, security, pilot).
5. **Close:** a small, easy next step.

## Example

> Subject: Month end support for [Firm]
>
> Hello [Name],
>
> I saw that [Firm] works with restaurants and retail clients across Austin and is currently hiring a staff accountant.
>
> I am a Chartered Accountant and run Saphal & Associates, an accounting firm in Kathmandu. We support small accounting practices with QuickBooks bookkeeping, reconciliations and month end close, delivered overnight so files are ready when your team starts the day.
>
> Every file is reviewed by a qualified CA, we work inside your systems under an NDA, and we are happy to start with one client as a paid pilot so you can judge the quality first.
>
> Would a 15 minute call next week be useful?
>
> Kind regards,
> Saphal Maharjan
> Chartered Accountant | Proprietor, Saphal & Associates, Chartered Accountants

## Compliance

Send individually written emails to public business addresses. Include your full name, firm and a way to opt out of further messages. Laws such as the US CAN-SPAM Act, UK PECR and GDPR, and Australia's Spam Act 2003 regulate commercial email; Australia in particular requires consent or an inferred relationship for commercial email. When unsure, prefer LinkedIn or a website contact form, and never send bulk unsolicited email.`,
    links: [
      { label: 'FTC: CAN-SPAM Act compliance guide', url: 'https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business' },
      { label: 'ICO (UK): Electronic mail marketing', url: 'https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/' },
      { label: 'ACMA (Australia): Spam', url: 'https://www.acma.gov.au/avoid-sending-spam' },
    ],
    checklist: ['Each message is individually written', 'I include opt out and full identity', 'I log each message in Clients'],
    next: 'o-pilot',
  },
  {
    id: 'o-pilot',
    track: 'outreach',
    title: 'Meetings, pilots, security questions and quotations',
    level: 'intermediate',
    minutes: 15,
    summary: 'From first call to a signed pilot and then a recurring contract.',
    status: 'general',
    verified: V,
    body: `## The introductory meeting (30 minutes)

1. Their practice: clients, software, team, busy periods.
2. Their pain: where the bottleneck is.
3. Your process: onboarding, delivery, review, communication.
4. Security: NDA, access through their systems, no local storage, staff confidentiality undertakings.
5. A pilot proposal: one defined piece of work, fixed price, clear success criteria.

## Answering security questions

Prepare a one page **Information Security Summary**: who has access, devices used, password manager and two factor authentication, no USB storage, client data stays in their cloud systems, confidentiality undertakings signed by every staff member, what happens at contract end. The SOP library has a template.

## The pilot

- Small enough for them to say yes easily (USD 150 to 600 is typical).
- Defined: which client, which period, which deliverables, review turnaround.
- Paid: unpaid pilots signal low value.
- Ends with a review call: what went well, what to change, what monthly volume could look like.

## The quotation

Use the Proposal Builder for a direct client version with scope, assumptions, exclusions, timeline, price and payment terms. Then move to an outsourcing agreement and SOW from the Contract Toolkit.`,
    checklist: ['I have an Information Security Summary', 'I offer paid pilots with clear success criteria', 'I follow a pilot with a review call'],
    next: 'o-recurring',
  },
  {
    id: 'o-recurring',
    track: 'outreach',
    title: 'Negotiating terms and converting to a recurring contract',
    level: 'advanced',
    minutes: 12,
    summary: 'Pricing models for firm partnerships and the terms that keep them healthy.',
    status: 'general',
    verified: V,
    body: `## Pricing models for firm partnerships

| Model | How it works | Best for |
|---|---|---|
| Per client per month | Fixed fee per client file based on volume tier | Bookkeeping, reconciliations |
| Hourly with monthly cap | Hours logged, capped | Variable work, early stage |
| Dedicated staff | Monthly fee for a named team member | Steady high volume |
| Per deliverable | Fixed price per return workpaper, per audit file | Seasonal work |

## Terms to agree

- Scope per client and what counts as extra.
- Turnaround times and communication channels.
- Review responsibility: you review your team's work; they review before issuing to their client.
- Confidentiality, data handling and return or deletion at the end.
- Invoicing monthly in advance or arrears, payment within 7 to 15 days.
- Notice period of 30 to 60 days for either side.
- Liability limited to fees paid for the affected work, subject to legal advice in their jurisdiction.

## Health checks

Hold a short monthly call: volume, quality issues, upcoming peaks. Most partnerships end because of silence, not mistakes.`,
    checklist: ['I know four pricing models', 'I have a list of terms to agree', 'I hold monthly partner check ins'],
  },
];
