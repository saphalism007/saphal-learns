/*
  Communication templates. {{tokens}} are filled from the owner's profile:
  name, firm, title, qualifications, city, email, website, linkedin,
  services. [Square brackets] are for the owner to complete each time.
  Nothing here is ever sent automatically.
*/
export type Template = { id: string; group: string; title: string; use: string; body: string };

export const TEMPLATES: Template[] = [
  { id: 't-upwork-proposal', group: 'Marketplaces', title: 'Upwork proposal: bookkeeping or cleanup', use: 'Tailor the first line and question to every job.', body: `[Restate their problem in one sentence, using their words.]

I am a Chartered Accountant ({{qualifications}}) and run {{firm}} in {{city}}. My background is audit and financial reporting, so I reconcile to source first and leave a clear trail for your reviewer.

How I would approach it:
1. [First step]
2. [Second step]
3. [What you hand over at the end]

One question: [a specific question about their situation].

I can confirm a fixed price once I see read only access.

{{name}}` },
  { id: 't-upwork-proposal-firm', group: 'Marketplaces', title: 'Upwork proposal: audit or reporting support for a firm', use: 'For posts by accounting firms.', body: `You need [audit schedules / financial statements] prepared to your firm's templates during [busy season].

I am a Chartered Accountant with an audit background and run {{firm}}. I prepare work for review by a licensed firm, cross referenced and ready for your reviewer, and I do not sign opinions or file returns.

What you would receive: [deliverables], prepared in [software], within [turnaround].

Would it help to start with one file so you can judge the quality?

{{name}}` },
  { id: 't-fiverr-gig', group: 'Marketplaces', title: 'Fiverr gig description', use: 'Adapt the bullets and limits to each package.', body: `Accurate, reconciled books you and your accountant can rely on.

I am a Chartered Accountant ({{qualifications}}) and the proprietor of {{firm}}. I reconcile methodically and document every adjustment.

What is included:
- [Item]
- [Item]
- [Item]

What I need from you:
- Read only access to [software] or statements in PDF or CSV
- The period and accounts to be covered

Your data: I work inside your systems where possible and delete any files you send once the order is complete.

Larger volume or ongoing work? Message me before ordering and I will send a custom offer.` },
  { id: 't-li-connect', group: 'LinkedIn', title: 'LinkedIn connection request', use: 'Under 200 characters on free accounts. Make the reason specific.', body: `Hello [Name], I run a Chartered Accountancy firm in {{city}} and follow [their firm type] in [location]. Your post on [topic] was useful. I would be glad to connect.` },
  { id: 't-li-first', group: 'LinkedIn', title: 'LinkedIn first message after accepting', use: 'No pitch. Ask or give.', body: `Thanks for connecting, [Name]. I noticed [Firm] focuses on [niche]. Out of interest, how are you finding staffing this [season]? Many firm owners I speak with are short of experienced bookkeepers.` },
  { id: 't-li-second', group: 'LinkedIn', title: 'LinkedIn introduction of services', use: 'Only after a reply or 7 to 10 days later.', body: `I ask because my firm, {{firm}}, supports accounting practices with bookkeeping, month end close and audit schedules, all reviewed by a qualified Chartered Accountant. If extra capacity would ever help, I would be happy to share how we work or start with a small paid pilot. No pressure at all.` },
  { id: 't-li-followup', group: 'LinkedIn', title: 'LinkedIn follow up with a reason', use: 'Use 2 to 6 weeks later with a genuine reason.', body: `Hi [Name], I saw [their post / news about their market] and thought of our conversation. [One line of value or a question.] Hope busy season is treating you well.` },
  { id: 't-li-partner', group: 'LinkedIn', title: 'Partnership proposal message', use: 'When a partnership signal appears.', body: `Hi [Name], thanks for explaining how [Firm] handles [area]. Based on what you described, a simple way to test working together would be a paid pilot: we prepare [deliverable] for one client for [period], for a fixed USD [amount], delivered within [days]. If the quality and communication suit you, we can discuss monthly volume. Shall I send a one page outline?` },
  { id: 't-cold-email', group: 'Outreach', title: 'Cold email to a foreign accounting firm', use: 'Individually written, public business address, opt out included.', body: `Subject: [Specific subject about their firm]

Hello [Name],

I saw that [specific observation about their firm].

I am a Chartered Accountant and run {{firm}} in {{city}}, Nepal. We support small accounting practices with [service], delivered overnight so files are ready when your team starts the day.

Every file is reviewed by a qualified accountant, we work inside your systems under an NDA, and we are happy to begin with one client as a paid pilot.

Would a 15 minute call next week be useful?

Kind regards,
{{name}}
{{title}}, {{firm}}
{{website}}

If you would prefer not to hear from me again, just reply and let me know.` },
  { id: 't-meeting-request', group: 'Outreach', title: 'Meeting request', use: 'After a positive reply.', body: `Thanks, [Name]. I would be glad to talk. Would any of these suit you (your time)?
- [Option 1]
- [Option 2]
- [Option 3]

I will send a video link once you confirm. The call will take 20 to 30 minutes: I would like to understand your practice and where extra capacity might help, and I can explain how we work.` },
  { id: 't-agenda', group: 'Meetings', title: 'Meeting agenda', use: 'Send the day before a discovery or partnership call.', body: `Agenda for our call on [date, time with time zone]

1. Your practice: clients, software, team and busy periods (10 min)
2. Where the bottlenecks are (5 min)
3. How {{firm}} works: onboarding, delivery, review, security (5 min)
4. A possible pilot and next steps (5 min)

If there is anything else you would like to cover, let me know.` },
  { id: 't-summary', group: 'Meetings', title: 'Meeting summary', use: 'Within two hours of the call.', body: `Hi [Name], thank you for your time today. A short summary:

Your situation: [summary]
What we agreed: [scope]
Deliverables and timing: [details]
Fee: [amount and basis]
What I need from you: [access, documents]
Next step: [action and date]

Please let me know if I have missed anything.` },
  { id: 't-quotation', group: 'Proposals', title: 'Outsourcing quotation', use: 'For direct clients after scoping.', body: `Quotation for [Client]
Prepared by {{firm}}, {{city}}, Nepal | Date: [date] | Valid for 30 days

Scope
- [Service and frequency]
- [Volume assumptions: accounts, transactions]

Deliverables
- [List]

Timeline
- [Monthly delivery date / project dates]

Fee
- [Amount and currency, per month or fixed]
- Invoiced [monthly in advance / on delivery], payable within [7 / 15] days by bank transfer

Assumptions and exclusions
- [Assumptions]
- Excludes tax filing, representation and audit opinions, which remain with your licensed adviser

{{name}}, {{title}}` },
  { id: 't-onboarding', group: 'Delivery', title: 'Client onboarding email', use: 'After the client accepts.', body: `Hi [Name], welcome, and thank you for choosing {{firm}}.

To get started:
1. Please invite [email] as [accountant / user] in [software].
2. Share [documents] through [secure method].
3. Let me know who should receive reports and who approves questions.

What happens next: I will confirm access within one working day, send a short list of questions by [date], and deliver [first deliverable] by [date].

You will receive a short status update every [Friday].` },
  { id: 't-doc-request', group: 'Delivery', title: 'Document request', use: 'One batch, numbered, with a date.', body: `Hi [Name], to complete [period] I need:
1. [Document]
2. [Document]
3. [Question needing a decision]

Could you send these by [day, date]? If anything is hard to find, tell me and I will suggest an alternative.` },
  { id: 't-completion', group: 'Delivery', title: 'Project completion email', use: 'With the final deliverables.', body: `Hi [Name], [project] is complete. Attached:
- [Deliverable]
- [Deliverable]
- A short note of adjustments made and open questions

Summary: [two or three lines of key findings].

If useful, I can keep this up to date each month for USD [amount]; I am happy to send details.` },
  { id: 't-invoice-email', group: 'Billing', title: 'Invoice cover email', use: 'With each invoice.', body: `Hi [Name], please find attached invoice [number] for [period/service], USD [amount], due on [date].

Payment details:
Bank: [bank name]
SWIFT: [code]
Account name: {{firm}}
Account number: [number]

Thank you.` },
  { id: 't-reminder-1', group: 'Billing', title: 'Payment reminder: friendly', use: 'On or just after the due date.', body: `Hi [Name], a quick reminder that invoice [number] for USD [amount] was due on [date]. I have attached it again for convenience. Please let me know if anything is needed from my side.` },
  { id: 't-reminder-2', group: 'Billing', title: 'Payment reminder: firm', use: '14 days or more overdue.', body: `Hi [Name], invoice [number] for USD [amount] is now [n] days overdue. Could you confirm when payment will be made? Under our agreement, work for [next period] begins once the balance is settled. I would be glad to discuss if there is an issue.` },
  { id: 't-feedback', group: 'Relationships', title: 'Feedback request', use: 'At day 30 and at project end.', body: `Hi [Name], I would value your honest view on how the last [month] has gone. In particular: what should we keep doing, and what should we change? Two lines is plenty.` },
  { id: 't-review-request', group: 'Relationships', title: 'Marketplace review request', use: 'Once, at delivery. Never offer anything in return.', body: `Thank you for the opportunity to work on this. If you are happy with the work, a short review would help my practice a great deal. If anything could have been better, I would prefer to hear it directly so I can fix it.` },
  { id: 't-referral', group: 'Relationships', title: 'Referral request', use: 'After delivering clear value.', body: `Hi [Name], I have really valued working with you. If you know another firm owner who is short of bookkeeping or reporting capacity, I would be grateful for an introduction. I will look after them as carefully as I have looked after you.` },
  { id: 't-renewal', group: 'Relationships', title: 'Contract renewal and fee review', use: 'Two months before the anniversary.', body: `Hi [Name], we are approaching a year of working together. This year we [results with numbers]. For next year I suggest [scope change, if any]. The monthly fee would move from USD [old] to USD [new], reflecting [reason]. Happy to talk it through on a short call.` },
  { id: 't-intro', group: 'Networking', title: 'Introduction to a Nepali professional abroad', use: 'Ask for advice, not a job.', body: `Namaste [Name], I am {{name}}, a Chartered Accountant running {{firm}} in {{city}}. I noticed you work in [role] at [firm type] in [country]. I am building an outsourcing practice serving accounting firms there and would value 15 minutes of your advice on how firms choose outsourcing partners. Would you be open to a short call?` },
  { id: 't-icai-alumni', group: 'Networking', title: 'Message to an ICAI or ICAN member abroad', use: 'Shared background as the opening.', body: `Hello [Name], as a fellow [ICAI/ICAN] member I was glad to see your work at [firm] in [country]. I run {{firm}} in {{city}} and am exploring how we can support practices abroad with bookkeeping and audit schedules. I would appreciate your perspective on the market, if you have 15 minutes in the coming weeks.` },
];
