import type { State } from '../types';

/*
  Optional AI. Off unless the owner pastes their own Anthropic API key in
  Settings. The key stays in this browser's storage and is sent only to
  api.anthropic.com. Every core feature works without it.

  Cost: API usage is billed by Anthropic per token to the key's owner. It is
  separate from any Claude subscription. Nothing here runs in the background.
*/

export const AI_MODELS = [
  { id: 'claude-opus-5-5', label: 'Claude Opus 5.5 (most capable, USD 4 / 20 per million tokens in / out)' },
  { id: 'claude-sonnet-5-5', label: 'Claude Sonnet 5.5 (balanced, USD 2 / 10)' },
  { id: 'claude-haiku-5-5', label: 'Claude Haiku 5.5 (cheapest, USD 0.10 / 0.50)' },
];

export function aiEnabled(s: State): boolean {
  return s.prefs.aiKey.trim().startsWith('sk-ant-');
}

/** A short, factual summary of the owner's situation for the model. No client names or contact details. */
export function contextSummary(s: State, extra: Record<string, string | number> = {}): string {
  const p = s.profile;
  const lines = [
    `Owner: ${p.title}, ${p.yearsExperience} years experience, firm of ${p.staff} staff, based in ${p.city}, ${p.country}.`,
    `Qualifications: ${p.qualifications}.`,
    ...(p.summary ? [`Background: ${p.summary}`] : []),
    `Available time: about ${p.hoursPerDay} hours a day. English confidence ${p.english} of 5.`,
    `Target countries: ${p.targetCountries.join(', ')}. Services: ${p.services.join(', ')}.`,
    `Monthly income goal: USD ${p.incomeGoalMonthly}.`,
    `Recorded so far: ${s.leads.length} leads, ${s.opportunities.length} marketplace opportunities, ${s.contacts.length} contacts, ${s.ledger.filter((e) => e.kind === 'income').length} income entries, ${Object.values(s.lessons).filter((l) => l.done).length} lessons done.`,
    ...Object.entries(extra).map(([k, v]) => `${k}: ${v}`),
  ];
  return lines.join('\n');
}

const SYSTEM = `You are Saphal Mentor, a practical business development mentor for a Nepal based Chartered Accountant building international accounting outsourcing work.
Rules:
- Give concrete next actions, short and numbered where useful.
- Never invent clients, income, job posts, links, statistics or qualifications. If you do not know a current fact (fees, rules, rates), say it must be verified and where.
- Respect professional limits: the owner may prepare work for locally licensed professionals abroad but must not sign, file or hold out as licensed there.
- Payments must follow Nepal Rastra Bank rules and come through lawful banking channels. Never suggest hiding income or using informal channels.
- Never suggest spam, fake reviews, fake engagement or automated messaging.
- Estimates must be labelled as estimates.
- Plain English. No emojis. Do not use em dashes.`;

export type AiTurn = { role: 'user' | 'assistant'; text: string };

export async function askClaude(s: State, history: AiTurn[], context: string): Promise<string> {
  if (!aiEnabled(s)) throw new Error('Add your Anthropic API key in Settings to use AI answers.');
  // Loaded only when used, so the app stays small for everyone else.
  const { default: Anthropic } = await import('@anthropic-ai/sdk');
  const client = new Anthropic({ apiKey: s.prefs.aiKey.trim(), dangerouslyAllowBrowser: true, maxRetries: 1 });
  const model = s.prefs.aiModel || 'claude-opus-5-5';
  try {
    const response = await client.beta.messages.create({
      model,
      max_tokens: 4000,
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      output_config: { effort: model === 'claude-haiku-5-5' ? 'low' : 'medium' },
      system: `${SYSTEM}\n\nAbout the owner:\n${context}`,
      messages: history.map((h) => ({ role: h.role, content: h.text })),
    });
    if (response.stop_reason === 'refusal') return 'The model declined to answer this question. Try rephrasing it as a business question.';
    const text = response.content.map((b) => (b.type === 'text' ? b.text : '')).join('').trim();
    if (response.stop_reason === 'max_tokens') return `${text}\n\n(The answer was cut off at the length limit.)`;
    return text || 'No answer returned.';
  } catch (e) {
    if (e instanceof Anthropic.AuthenticationError) throw new Error('The API key was rejected. Check it in Settings.');
    if (e instanceof Anthropic.RateLimitError) throw new Error('Rate limited by Anthropic. Wait a minute and try again.');
    if (e instanceof Anthropic.BadRequestError) throw new Error(`Request rejected: ${e.message}`);
    if (e instanceof Anthropic.APIError) throw new Error(`Anthropic API error ${e.status ?? ''}: ${e.message}`);
    throw new Error('Could not reach the Anthropic API. Check your connection.');
  }
}
