import { useEffect, useMemo, useState } from 'react';
import type { State } from '../types';
import { useStore, setState, uid, upsert, removeItem } from '../lib/store';
import { TRACKS, PILLARS } from '../content/tracks';
import { LESSONS, lessonById, lessonsForTrack } from '../content/lessons';
import { GLOSSARY } from '../content/library';
import { addDays, todayISO, fmtDate } from '../lib/format';
import { VAULTS, sendToObsidian, lessonNote } from '../lib/obsidian';
import { printHTML } from '../lib/export';
import { renderMarkdown } from '../lib/markdown';
import { go } from '../lib/router';
import { Page, Header, Card, Icon, Progress, Markdown, VBadge, Ext, A, Tabs, SearchBox, Empty, Note, toast, Area, Section } from '../ui/kit';

/* ---------------- Academy ---------------- */

function Academy() {
  const s = useStore((x) => x);
  const done = (ids: string[]) => ids.filter((id) => s.lessons[id]?.done).length;
  const total = Object.values(s.lessons).filter((l) => l.done).length;
  const resume = s.lastLesson && !s.lessons[s.lastLesson]?.done ? lessonById[s.lastLesson] : undefined;
  return (
    <Page wide>
      <Header title="Academy" sub="Fifteen tracks that teach international business from zero, written for a qualified accountant. Each lesson ends with something to do." actions={<A to="/notebook" className="btn btn-sm"><Icon name="Bookmark" size={15} /> Notebook</A>} />
      <Card className="mb-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="text-sm text-muted">Overall progress</div>
            <div className="text-xl font-semibold tabular-nums">{total} of {LESSONS.length} lessons</div>
          </div>
          {resume && (
            <A to={`/lesson/${resume.id}`} className="btn btn-primary btn-sm w-full justify-start sm:w-auto">
              <Icon name="Play" size={15} /> <span className="min-w-0 truncate">Resume: {resume.title}</span>
            </A>
          )}
        </div>
        <Progress value={total / LESSONS.length} className="mt-3" />
      </Card>
      {(['learn', 'connect', 'earn', 'scale'] as const).map((pillar) => (
        <Section key={pillar} title={PILLARS[pillar].label} sub={PILLARS[pillar].line}>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {TRACKS.filter((t) => t.pillar === pillar).map((t) => {
              const ls = lessonsForTrack(t.id);
              const d = done(ls.map((l) => l.id));
              return (
                <A key={t.id} to={`/learn/${t.id}`} className="card card-pad flex flex-col hover:bg-raised">
                  <div className="flex items-center gap-2.5">
                    <div className="rounded-lg bg-brand-soft p-2 text-brand">
                      <Icon name={t.icon} size={18} />
                    </div>
                    <div className="h3">{t.title}</div>
                  </div>
                  <p className="mt-2 flex-1 text-sm text-muted">{t.summary}</p>
                  <div className="mt-3 flex items-center gap-3">
                    <Progress value={ls.length ? d / ls.length : 0} />
                    <span className="shrink-0 text-xs text-faint tabular-nums">{d}/{ls.length}</span>
                  </div>
                </A>
              );
            })}
          </div>
        </Section>
      ))}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <A to="/flashcards" className="btn"><Icon name="Layers" size={16} /> Flashcards</A>
        <A to="/glossary" className="btn"><Icon name="BookA" size={16} /> Glossary</A>
        <A to="/lab" className="btn"><Icon name="FlaskConical" size={16} /> Practice lab</A>
      </div>
    </Page>
  );
}

function TrackView({ id }: { id: string }) {
  const s = useStore((x) => x);
  const t = TRACKS.find((x) => x.id === id);
  if (!t) return <Page><Empty title="Track not found" action={<A to="/learn" className="btn btn-sm">Academy</A>} /></Page>;
  const ls = lessonsForTrack(t.id);
  const d = ls.filter((l) => s.lessons[l.id]?.done).length;
  return (
    <Page>
      <Header backTo="/learn" eyebrow={PILLARS[t.pillar].label} title={t.title} sub={t.summary} />
      <div className="mb-5 flex items-center gap-3">
        <Progress value={ls.length ? d / ls.length : 0} />
        <span className="shrink-0 text-sm text-muted tabular-nums">{d} of {ls.length}</span>
      </div>
      <ol className="space-y-2">
        {ls.map((l, i) => {
          const done = s.lessons[l.id]?.done;
          return (
            <li key={l.id}>
              <A to={`/lesson/${l.id}`} className="card card-pad flex items-start gap-3 hover:bg-raised">
                <span className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${done ? 'bg-brand text-brand-ink' : 'bg-raised text-muted'}`}>{done ? <Icon name="Check" size={15} strokeWidth={3} /> : i + 1}</span>
                <span className="min-w-0 flex-1">
                  <span className="block font-medium">{l.title}</span>
                  <span className="mt-0.5 block text-sm text-muted">{l.summary}</span>
                  <span className="mt-1.5 flex flex-wrap gap-1.5">
                    <span className="chip">{l.minutes} min</span>
                    <span className="chip">{l.level}</span>
                    {s.bookmarks.includes(l.id) && <span className="chip chip-amber">Bookmarked</span>}
                    <VBadge status={l.status} date={l.verified} />
                  </span>
                </span>
              </A>
            </li>
          );
        })}
      </ol>
    </Page>
  );
}

function Quiz({ lessonId }: { lessonId: string }) {
  const l = lessonById[lessonId];
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [checked, setChecked] = useState(false);
  if (!l.quiz?.length) return null;
  const score = l.quiz.filter((q, i) => answers[i] === q.answer).length;
  return (
    <Section title="Check your understanding">
      <div className="space-y-4">
        {l.quiz.map((q, i) => (
          <Card key={i}>
            <div className="font-medium">{i + 1}. {q.q}</div>
            <div className="mt-3 space-y-2">
              {q.options.map((o, j) => {
                const picked = answers[i] === j;
                const right = checked && j === q.answer;
                const wrong = checked && picked && j !== q.answer;
                return (
                  <button key={j} type="button" disabled={checked} onClick={() => setAnswers({ ...answers, [i]: j })} className={`w-full rounded-xl border px-3 py-2.5 text-left text-[15px] ${right ? 'border-good bg-good/10' : wrong ? 'border-bad bg-bad/10' : picked ? 'border-brand bg-brand-soft' : 'border-line hover:bg-raised'}`}>
                    {o}
                  </button>
                );
              })}
            </div>
            {checked && <p className="mt-3 text-sm text-muted">{q.why}</p>}
          </Card>
        ))}
      </div>
      <div className="mt-4 flex items-center gap-3">
        {!checked ? (
          <button type="button" className="btn btn-primary btn-sm" disabled={Object.keys(answers).length < l.quiz.length} onClick={() => { setChecked(true); setState((s) => ({ lessons: { ...s.lessons, [lessonId]: { ...(s.lessons[lessonId] ?? { done: false, at: '' }), score: score / l.quiz!.length } } })); }}>
            Check answers
          </button>
        ) : (
          <>
            <span className="font-medium">{score} of {l.quiz.length} correct</span>
            <button type="button" className="btn btn-sm" onClick={() => { setAnswers({}); setChecked(false); }}>Try again</button>
          </>
        )}
      </div>
    </Section>
  );
}

function LessonView({ id }: { id: string }) {
  const s = useStore((x) => x);
  const l = lessonById[id];
  useEffect(() => {
    if (l && s.lastLesson !== id) setState(() => ({ lastLesson: id }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);
  if (!l) return <Page><Empty title="Lesson not found" action={<A to="/learn" className="btn btn-sm">Academy</A>} /></Page>;
  const track = TRACKS.find((t) => t.id === l.track);
  const ls = lessonsForTrack(l.track);
  const idx = ls.findIndex((x) => x.id === id);
  const next = l.next ? lessonById[l.next] : ls[idx + 1];
  const prev = ls[idx - 1];
  const done = !!s.lessons[id]?.done;
  const bookmarked = s.bookmarks.includes(id);
  const checks = s.checks[id] ?? [];
  const noteKey = `lesson:${id}`;
  const note = s.notes[noteKey] ?? '';

  const toggleDone = () => {
    setState((st) => ({ lessons: { ...st.lessons, [id]: { ...(st.lessons[id] ?? {}), done: !done, at: new Date().toISOString() } } }));
    if (!done) toast('Lesson complete');
  };

  return (
    <Page>
      <Header backTo={`/learn/${l.track}`} eyebrow={track?.title} barTitle={track?.title ?? 'Lesson'} title={l.title} sub={l.summary} />
      <div className="mb-6 flex flex-wrap items-center gap-2">
        <span className="chip"><Icon name="Clock" size={12} /> {l.minutes} min</span>
        <span className="chip">{l.level}</span>
        <VBadge status={l.status} date={l.verified} />
        <div className="ml-auto flex gap-2">
          <button type="button" className="btn btn-sm" onClick={() => setState((st) => ({ bookmarks: bookmarked ? st.bookmarks.filter((b) => b !== id) : [...st.bookmarks, id] }))} aria-pressed={bookmarked}>
            <Icon name={bookmarked ? 'BookmarkCheck' : 'Bookmark'} size={15} /> {bookmarked ? 'Saved' : 'Save'}
          </button>
          <button type="button" className="btn btn-sm" onClick={() => printHTML(l.title, `<h1>${l.title}</h1><p><em>${l.summary}</em></p>${renderMarkdown(l.body)}`)} aria-label="Print or save as PDF">
            <Icon name="Printer" size={15} />
          </button>
        </div>
      </div>

      <Markdown src={l.body} />

      {l.steps && l.steps.length > 0 && (
        <Section title="Step by step" className="mt-8">
          <ol className="space-y-3">
            {l.steps.map((st, i) => (
              <li key={i} className="card card-pad flex gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-soft text-sm font-semibold text-brand">{i + 1}</span>
                <div>
                  <div className="font-medium">{st.title}</div>
                  <div className="mt-0.5 text-[15px] text-muted">{st.detail}</div>
                </div>
              </li>
            ))}
          </ol>
        </Section>
      )}

      {l.mistakes && l.mistakes.length > 0 && (
        <Section title="Common mistakes">
          <Card>
            <ul className="space-y-2">
              {l.mistakes.map((m, i) => (
                <li key={i} className="flex gap-2.5 text-[15px]">
                  <Icon name="TriangleAlert" size={17} className="mt-0.5 shrink-0 text-warn" /> {m}
                </li>
              ))}
            </ul>
          </Card>
        </Section>
      )}

      {l.checklist && l.checklist.length > 0 && (
        <Section title="Checklist" sub={`${checks.length} of ${l.checklist.length} done`}>
          <Card>
            {l.checklist.map((c, i) => (
              <label key={i} className="flex cursor-pointer items-start gap-3 py-2">
                <input type="checkbox" className="mt-1 h-[18px] w-[18px] accent-[rgb(var(--brand))]" checked={checks.includes(i)} onChange={(e) => setState((st) => ({ checks: { ...st.checks, [id]: e.target.checked ? [...(st.checks[id] ?? []), i] : (st.checks[id] ?? []).filter((x) => x !== i) } }))} />
                <span className="text-[15px]">{c}</span>
              </label>
            ))}
          </Card>
        </Section>
      )}

      <Section title={l.exercise ? 'Exercise' : 'Your notes'}>
        <Card>
          {l.exercise && <p className="mb-3 text-[15px]">{l.exercise}</p>}
          <Area value={note} onChange={(v) => setState((st) => ({ notes: { ...st.notes, [noteKey]: v } }))} rows={5} placeholder="Write here. Saved automatically on this device." />
          <div className="mt-3 flex flex-wrap gap-2">
            {VAULTS.map((v) => (
              <button key={v.id} type="button" className="btn btn-sm" disabled={!note.trim()} onClick={() => { const n = lessonNote(s, id); sendToObsidian(v.id, n.title, n.md); }}>
                <Icon name="Send" size={14} /> {v.id.replace('Saphal ', '')}
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs text-faint">Send to Obsidian creates a new note in that vault&apos;s Saphal Learns folder.</p>
        </Card>
      </Section>

      <Quiz lessonId={id} />

      {s.prefs.nepali && l.nepali && (
        <Section title="नेपालीमा सारांश">
          <Card><p className="text-[15px] leading-relaxed">{l.nepali}</p></Card>
        </Section>
      )}

      {l.links && l.links.length > 0 && (
        <Section title="Sources and further reading">
          <Card>
            <ul className="space-y-2">
              {l.links.map((k) => (
                <li key={k.url}><Ext href={k.url}>{k.label}</Ext></li>
              ))}
            </ul>
          </Card>
        </Section>
      )}

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6">
        <button type="button" className={`btn ${done ? '' : 'btn-primary'}`} onClick={toggleDone}>
          <Icon name={done ? 'RotateCcw' : 'Check'} size={16} /> {done ? 'Mark as not done' : 'Mark lesson complete'}
        </button>
        <div className="flex gap-2">
          {prev && <A to={`/lesson/${prev.id}`} className="btn btn-sm"><Icon name="ChevronLeft" size={15} /> Previous</A>}
          {next && <A to={`/lesson/${next.id}`} className="btn btn-sm">Next: {next.title.length > 28 ? `${next.title.slice(0, 28)}...` : next.title} <Icon name="ChevronRight" size={15} /></A>}
        </div>
      </div>
    </Page>
  );
}

/* ---------------- Flashcards (spaced repetition) ---------------- */

function grade(prev: State['flash'][string] | undefined, q: 0 | 1 | 2 | 3): State['flash'][string] {
  const today = todayISO();
  const c = prev ?? { ease: 2.5, interval: 0, due: today, reps: 0 };
  if (q === 0) return { ease: Math.max(1.3, c.ease - 0.2), interval: 0, due: today, reps: 0 };
  const ease = Math.max(1.3, c.ease + (q === 1 ? -0.15 : q === 3 ? 0.15 : 0));
  const interval = c.reps === 0 ? (q === 3 ? 3 : 1) : c.reps === 1 ? (q === 1 ? 3 : 6) : Math.round(c.interval * (q === 1 ? 1.2 : ease) * (q === 3 ? 1.3 : 1));
  return { ease, interval, due: addDays(today, interval), reps: c.reps + 1 };
}

function Flashcards() {
  const flash = useStore((s) => s.flash);
  const nepali = useStore((s) => s.prefs.nepali);
  const today = todayISO();
  const deck = useMemo(() => {
    const due = GLOSSARY.filter((g) => flash[g.term] && flash[g.term].due <= today);
    const fresh = GLOSSARY.filter((g) => !flash[g.term]).slice(0, 10);
    return [...due, ...fresh];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [today]);
  const [i, setI] = useState(0);
  const [flip, setFlip] = useState(false);
  const card = deck[i];
  const learned = Object.values(flash).filter((f) => f.reps >= 2).length;
  const rate = (q: 0 | 1 | 2 | 3) => {
    setState((s) => ({ flash: { ...s.flash, [card.term]: grade(s.flash[card.term], q) } }));
    setFlip(false);
    setI(i + 1);
  };
  return (
    <Page>
      <Header backTo="/learn" title="Flashcards" sub="International accounting and business terms, reviewed at growing intervals so they stay with you. Ten new cards a day." />
      <div className="mb-4 flex gap-4 text-sm text-muted">
        <span>{Math.max(0, deck.length - i)} left today</span>
        <span>{learned} of {GLOSSARY.length} learned</span>
      </div>
      {!card ? (
        <Empty icon="CircleCheck" title="All caught up" body="Come back tomorrow for due cards. Reviewing a few minutes a day works better than long sessions." action={<A to="/glossary" className="btn btn-sm">Browse glossary</A>} />
      ) : (
        <div>
          <button type="button" onClick={() => setFlip(!flip)} className="card flex min-h-[240px] w-full flex-col items-center justify-center p-8 text-center hover:bg-raised">
            {!flip ? (
              <>
                <div className="font-display text-[28px] font-semibold">{card.term}</div>
                <div className="mt-3 text-sm text-faint">Tap to show the meaning</div>
              </>
            ) : (
              <>
                <div className="text-sm text-faint">{card.term}</div>
                <div className="mt-2 max-w-lg text-[17px] leading-relaxed">{card.def}</div>
                {nepali && card.np && <div className="mt-3 text-muted">{card.np}</div>}
              </>
            )}
          </button>
          {flip && (
            <div className="mt-4 grid grid-cols-4 gap-2">
              <button type="button" className="btn btn-sm" onClick={() => rate(0)}>Again</button>
              <button type="button" className="btn btn-sm" onClick={() => rate(1)}>Hard</button>
              <button type="button" className="btn btn-sm btn-primary" onClick={() => rate(2)}>Good</button>
              <button type="button" className="btn btn-sm" onClick={() => rate(3)}>Easy</button>
            </div>
          )}
        </div>
      )}
    </Page>
  );
}

function Glossary({ query }: { query: URLSearchParams }) {
  const [q, setQ] = useState(query.get('q') ?? '');
  const nepali = useStore((s) => s.prefs.nepali);
  const list = GLOSSARY.filter((g) => `${g.term} ${g.def} ${g.np ?? ''}`.toLowerCase().includes(q.toLowerCase()));
  return (
    <Page>
      <Header backTo="/learn" title="Glossary" sub={`${GLOSSARY.length} terms you will meet with foreign clients, with Nepali where it helps.`} />
      <SearchBox value={q} onChange={setQ} placeholder="Search terms" className="mb-4" />
      <Card pad={false}>
        <ul className="divide">
          {list.map((g) => (
            <li key={g.term} className="px-4 py-3 sm:px-5">
              <div className="font-medium">{g.term} {nepali && g.np && <span className="ml-1 font-normal text-muted">{g.np}</span>}</div>
              <div className="mt-0.5 text-[15px] text-muted">{g.def}</div>
            </li>
          ))}
        </ul>
        {list.length === 0 && <p className="p-5 text-sm text-muted">No terms match.</p>}
      </Card>
    </Page>
  );
}

function Notebook() {
  const s = useStore((x) => x);
  const [tab, setTab] = useState<'bookmarks' | 'notes' | 'journal'>('bookmarks');
  const [entry, setEntry] = useState('');
  const notes = Object.entries(s.notes).filter(([, v]) => v.trim());
  return (
    <Page>
      <Header backTo="/learn" title="Notebook" sub="Saved lessons, your lesson notes and a private journal." />
      <Tabs value={tab} onChange={setTab} tabs={[{ value: 'bookmarks', label: 'Bookmarks', count: s.bookmarks.length }, { value: 'notes', label: 'Lesson notes', count: notes.length }, { value: 'journal', label: 'Journal', count: s.journal.length }]} />
      {tab === 'bookmarks' &&
        (s.bookmarks.length === 0 ? (
          <Empty icon="Bookmark" title="No bookmarks yet" body="Tap Save on any lesson to keep it here." />
        ) : (
          <div className="space-y-2">
            {s.bookmarks.map((id) => lessonById[id] && (
              <A key={id} to={`/lesson/${id}`} className="card card-pad block hover:bg-raised">
                <div className="font-medium">{lessonById[id].title}</div>
                <div className="text-sm text-muted">{lessonById[id].summary}</div>
              </A>
            ))}
          </div>
        ))}
      {tab === 'notes' &&
        (notes.length === 0 ? (
          <Empty icon="NotebookPen" title="No notes yet" body="Notes you write in lesson exercises appear here." />
        ) : (
          <div className="space-y-3">
            {notes.map(([k, v]) => {
              const id = k.replace('lesson:', '');
              return (
                <Card key={k}>
                  <A to={`/lesson/${id}`} className="font-medium text-brand">{lessonById[id]?.title ?? k}</A>
                  <p className="mt-1 whitespace-pre-wrap text-[15px]">{v}</p>
                </Card>
              );
            })}
          </div>
        ))}
      {tab === 'journal' && (
        <div>
          <Card className="mb-4">
            <Area value={entry} onChange={setEntry} rows={4} placeholder="What did you learn or notice today?" />
            <button
              type="button"
              className="btn btn-primary btn-sm mt-3"
              disabled={!entry.trim()}
              onClick={() => {
                const now = new Date().toISOString();
                upsert('journal', { id: uid('j'), date: todayISO(), text: entry.trim(), createdAt: now, updatedAt: now });
                setEntry('');
                toast('Saved');
              }}
            >
              Save entry
            </button>
          </Card>
          <div className="space-y-3">
            {s.journal.map((j) => (
              <Card key={j.id}>
                <div className="flex justify-between text-sm text-faint">
                  {fmtDate(j.date)}
                  <button type="button" className="text-bad" onClick={() => confirm('Delete this entry?') && removeItem('journal', j.id)}>Delete</button>
                </div>
                <p className="mt-1 whitespace-pre-wrap text-[15px]">{j.text}</p>
              </Card>
            ))}
          </div>
        </div>
      )}
      <Note className="mt-6">Lesson notes can be sent to Obsidian from each lesson, or exported all at once from Settings, Obsidian.</Note>
    </Page>
  );
}

export default function Learn({ parts, query }: { parts: string[]; query: URLSearchParams }) {
  const [a, b] = parts;
  if (a === 'lesson' && b) return <LessonView key={b} id={b} />;
  if (a === 'flashcards') return <Flashcards />;
  if (a === 'glossary') return <Glossary query={query} />;
  if (a === 'notebook') return <Notebook />;
  if (a === 'learn' && b) return <TrackView id={b} />;
  if (a === 'learn') return <Academy />;
  go('/learn');
  return null;
}
