import { useEffect, useRef, useState } from 'react';
import type { ChatMessage, State } from '../types';
import { useStore, setState } from '../lib/store';
import { recommendations } from '../lib/recommend';
import { search } from '../lib/search';
import { aiEnabled, askClaude, contextSummary } from '../lib/ai';
import { dayNumber, stageFor } from '../lib/planner';
import { Page, Header, Card, Icon, A, Markdown, Note } from '../ui/kit';

/** Rule-based answers that work with no AI and no internet. Each links to the screen that helps. */
const TOPICS: { keys: RegExp; answer: (s: State) => string }[] = [
  {
    keys: /first client|get (a )?client|no client|start(ing)? out|where (do|should) i start/i,
    answer: () => `The fastest route to a first international client for you is usually Upwork plus your existing network, in parallel.

1. Finish the Upwork profile with one clear service and a demonstration case study ([Upwork lessons](#/learn/upwork)).
2. Apply to three well matched posts a day using the [analyzer](#/work/analyzer) and a tailored proposal.
3. Message ten people you already know abroad, asking for advice, not work ([Relationships](#/network)).
4. Price the first job a little lower for a review, but never below your [floor](#/pricing).

Expect several weeks of steady proposals before the first contract. That is normal.`,
  },
  {
    keys: /price|pricing|rate|charge|how much/i,
    answer: () => `Set price from three things: your floor (cost plus fees), the market range, and the value to the client.

1. Work out your floor in the [pricing calculator](#/pricing). Never quote below it.
2. Check the market range for your service in the [service catalogue](#/services).
3. For recurring work, quote a monthly fee by volume, not hours.
4. Raise the price after every three to five good reviews.`,
  },
  {
    keys: /upwork|connects|proposal/i,
    answer: () => `For Upwork proposals:

1. Open with their problem in their words, not your biography.
2. Show one specific relevant thing you have done (a lab or real work).
3. Ask one smart question about their books.
4. Keep it under 150 words.
5. Spend Connects only on posts the [analyzer](#/work/analyzer) scores "apply".

Use the [proposal template](#/templates?id=t-upwork-proposal) and track every application in the [tracker](#/work/opportunities).`,
  },
  {
    keys: /dollar card|card limit|500|pay for/i,
    answer: (s) => `Your Dollar Card budget for ${s.cardYear} is planned in [Dollar Card](#/card). The general card allows up to USD 500 a year; separate limits may apply to service exporters. Spend first on what produces clients (marketplace Connects, a domain), keep a reserve, and cancel subscriptions that do not earn their cost. Confirm current limits with your bank.`,
  },
  {
    keys: /tax|vat|ird|nrb|remit|receive|payment|bank|paypal|payoneer|wise/i,
    answer: () => `Foreign income must reach Nepal through a bank or approved channel, in convertible currency, with records kept.

1. Read the [Compliance centre](#/compliance) for NRB, income tax and VAT points.
2. Keep the bank credit advice for every receipt.
3. Record gross income, platform fees and bank charges separately in [Earnings](#/earnings).
4. Confirm tax treatment (individual or firm) with IRD or your tax adviser before filing.

Rules change: treat anything marked Verify as needing a fresh check.`,
  },
  {
    keys: /linkedin|post|content|network/i,
    answer: () => `On LinkedIn, consistency beats volume.

1. Rebuild the profile with the [LinkedIn builder](#/linkedin).
2. Each day: 5 personal connection requests to target firm owners, 3 useful comments.
3. One post a week from the [content calendar](#/content).
4. Move conversations to a call only after a few useful exchanges.

No automation, pods or bulk messages.`,
  },
  {
    keys: /firm|partner|white label|outsourc/i,
    answer: () => `Partnerships with small accounting firms abroad give the most stable volume.

1. Research five firms a week in [Firm outreach](#/outreach) and score them.
2. Connect, engage with their posts, then offer specific busy season help.
3. Propose a small paid pilot with clear scope.
4. After a good pilot, propose monthly volume with a service level.`,
  },
  {
    keys: /licen[cs]|sign|cpa|audit opinion|allowed|legal|ethic/i,
    answer: () => `You can prepare work, but you cannot sign or file where you are not licensed. Audit and review opinions, tax return signing and representation are reserved to local licensed professionals in most target countries. Offer these as support to a licensed firm, state it in every proposal's exclusions, and never call yourself a CPA or local accountant. See [Compliance](#/compliance) and each [market](#/markets) page.`,
  },
  {
    keys: /time|busy|hours|schedule|routine|today/i,
    answer: (s) => `With about ${s.profile.hoursPerDay} hours a day, protect one fixed block for business development and use [Today](#/today) to choose what fits. A good split: half on outreach and proposals, a quarter on learning, a quarter on delivery and review. Follow-ups always come first.`,
  },
  {
    keys: /staff|team|delegat|scale|hire/i,
    answer: () => `Scale only after delivery is reliable.

1. Write the [SOPs](#/sops) for the services you sell.
2. Train staff in the [practice lab](#/lab) before they touch client files.
3. Use the [delegation guide](#/staff) and keep review with you.
4. Check the [capacity planner](#/capacity) before each new client.`,
  },
  {
    keys: /motivat|stuck|no response|reject|discourag|not working/i,
    answer: () => `Slow early results are normal in this work. Check the numbers, not the feeling:

1. How many proposals and messages did you send in the last 30 days? Under 30 is too few to judge.
2. Are proposals specific to each post? Re-read three against the [checklist](#/lesson/u-proposal).
3. Is the profile clear about one service for one kind of client?
4. Review [Analytics](#/analytics) monthly and change one thing at a time.`,
  },
];

function ruleAnswer(q: string, s: State): string {
  const topic = TOPICS.find((t) => t.keys.test(q));
  const hits = search(q, s).filter((h) => h.type !== 'Screen').slice(0, 5);
  const related = hits.length ? `\n\n**Related in the app**\n${hits.map((h) => `- [${h.title}](#${h.path}) (${h.type})`).join('\n')}` : '';
  if (topic) return topic.answer(s) + related;
  if (hits.length) return `Here is what the app has on that:${related.replace('\n\n**Related in the app**', '')}`;
  return 'I could not match that question. Try different words, or look in the [lessons](#/learn) and [resources](#/resources).';
}

export default function Mentor() {
  const s = useStore((x) => x);
  const chat = s.chat;
  const recs = recommendations(s).slice(0, 4);
  const [q, setQ] = useState('');
  const [busy, setBusy] = useState(false);
  const [useAi, setUseAi] = useState(aiEnabled(s));
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => {
    end.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [chat.length, busy]);
  const push = (m: ChatMessage) => setState((st) => ({ chat: [...st.chat, m].slice(-60) }));
  const ask = async (text: string) => {
    const t = text.trim();
    if (!t || busy) return;
    setQ('');
    push({ role: 'user', text: t, at: new Date().toISOString() });
    if (useAi && aiEnabled(s)) {
      setBusy(true);
      try {
        const day = dayNumber(s);
        const history = [...s.chat.slice(-10), { role: 'user' as const, text: t, at: '' }].map((m) => ({ role: m.role, text: m.text }));
        const reply = await askClaude(s, history, contextSummary(s, { 'Programme day': day, Stage: stageFor(day).title }));
        push({ role: 'assistant', text: reply, at: new Date().toISOString() });
      } catch (e) {
        push({ role: 'assistant', text: `${(e as Error).message}\n\nHere is the built-in answer instead:\n\n${ruleAnswer(t, s)}`, at: new Date().toISOString() });
      } finally {
        setBusy(false);
      }
    } else {
      push({ role: 'assistant', text: ruleAnswer(t, s), at: new Date().toISOString() });
    }
  };
  const starters = ['How do I get my first client?', 'What should I charge for bookkeeping?', 'How do I receive payment in Nepal?', 'I am getting no responses'];
  return (
    <Page>
      <Header title="Saphal Mentor" sub="Advice from your own data and the app's guidance. Works fully offline. Optional AI answers use your own Anthropic API key." actions={chat.length > 0 ? <button type="button" className="btn btn-sm" onClick={() => confirm('Clear the conversation?') && setState(() => ({ chat: [] }))}>Clear</button> : undefined} />
      {recs.length > 0 && (
        <div className="mb-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {recs.map((r) => (
            <A key={r.id} to={r.path} className="card card-pad block hover:bg-raised">
              <div className="flex items-start gap-2.5">
                <Icon name={r.tone === 'urgent' ? 'CircleAlert' : r.tone === 'learn' ? 'GraduationCap' : 'ArrowRight'} size={17} className={`mt-0.5 shrink-0 ${r.tone === 'urgent' ? 'text-bad' : 'text-brand'}`} />
                <div><div className="font-medium">{r.title}</div><div className="text-sm text-muted">{r.why}</div></div>
              </div>
            </A>
          ))}
        </div>
      )}
      <Card className="mb-3 min-h-[200px]">
        {chat.length === 0 ? (
          <div>
            <p className="text-sm text-muted">Ask anything about winning and running international work.</p>
            <div className="mt-3 flex flex-wrap gap-1.5">{starters.map((x) => <button key={x} type="button" className="chip" onClick={() => ask(x)}>{x}</button>)}</div>
          </div>
        ) : (
          <div className="space-y-4">
            {chat.map((m, i) => (
              <div key={i} className={m.role === 'user' ? 'flex justify-end' : ''}>
                {m.role === 'user' ? <div className="max-w-[85%] rounded-2xl bg-brand px-4 py-2 text-brand-ink">{m.text}</div> : <div className="max-w-full"><Markdown src={m.text} /></div>}
              </div>
            ))}
            {busy && <div className="text-sm text-muted">Thinking...</div>}
            <div ref={end} />
          </div>
        )}
      </Card>
      <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); ask(q); }}>
        <input className="input flex-1" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ask Saphal Mentor" aria-label="Question" />
        <button type="submit" className="btn btn-primary" disabled={!q.trim() || busy} aria-label="Ask"><Icon name="Send" size={16} /></button>
      </form>
      <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
        {aiEnabled(s) ? (
          <label className="flex items-center gap-2"><input type="checkbox" className="h-4 w-4 accent-[rgb(var(--brand))]" checked={useAi} onChange={(e) => setUseAi(e.target.checked)} /> Use AI answers (billed to your API key)</label>
        ) : (
          <span className="text-muted">Built-in answers. <A to="/settings?tab=ai" className="text-brand">Add an API key</A> for AI answers (optional, paid per use).</span>
        )}
      </div>
      {useAi && aiEnabled(s) && <Note className="mt-3">AI answers send your question and a short summary of your profile and progress (no client names or contact details) to Anthropic. Check important facts before acting.</Note>}
    </Page>
  );
}
