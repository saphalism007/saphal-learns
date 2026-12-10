import { Component, lazy, Suspense, useEffect, useState, type ComponentType, type ReactNode } from 'react';
import { useRoute, go } from './lib/router';
import { useStore } from './lib/store';
import { MAIN_NAV, MOBILE_NAV, PAGES, groupForPath, pageByPath, type Group } from './lib/nav';
import { Icon, Sheet, Toaster } from './ui/kit';
import { useUpdate, updateNow, versionLabel } from './lib/update';
import { notifyDue } from './lib/notify';
import { getState } from './lib/store';

/*
  App shell: sidebar on desktop and iPad landscape, bottom tabs on phones,
  hash routes, one lazy chunk per area so the first screen loads fast.
*/

const Home = lazy(() => import('./views/Home'));
const Today = lazy(() => import('./views/Today'));
const Programme = lazy(() => import('./views/Programme'));
const Learn = lazy(() => import('./views/Learn'));
const Practice = lazy(() => import('./views/Practice'));
const Work = lazy(() => import('./views/Work'));
const Network = lazy(() => import('./views/Network'));
const Clients = lazy(() => import('./views/Clients'));
const Business = lazy(() => import('./views/Business'));
const Docs = lazy(() => import('./views/Docs'));
const Ops = lazy(() => import('./views/Ops'));
const Earnings = lazy(() => import('./views/Earnings'));
const Resources = lazy(() => import('./views/Resources'));
const Mentor = lazy(() => import('./views/Mentor'));
const Settings = lazy(() => import('./views/Settings'));
const SearchView = lazy(() => import('./views/Search'));
const Onboarding = lazy(() => import('./views/Onboarding'));

type Routed = { C: ComponentType<{ parts: string[]; query: URLSearchParams }> };

const ROUTES: Record<string, Routed['C']> = {
  '': Home,
  today: Today,
  roadmap: Programme,
  journeys: Programme,
  reviews: Programme,
  learn: Learn,
  lesson: Learn,
  flashcards: Learn,
  glossary: Learn,
  notebook: Learn,
  lab: Practice,
  software: Practice,
  certs: Practice,
  work: Work,
  opportunities: Work,
  network: Network,
  outreach: Network,
  linkedin: Network,
  content: Network,
  clients: Clients,
  analytics: Clients,
  business: Business,
  strategy: Business,
  services: Business,
  markets: Business,
  niche: Business,
  compliance: Business,
  intel: Business,
  proposal: Docs,
  templates: Docs,
  portfolio: Docs,
  objections: Docs,
  interview: Docs,
  sops: Ops,
  contracts: Ops,
  delivery: Ops,
  capacity: Ops,
  staff: Ops,
  website: Ops,
  ideas: Ops,
  income: Ops,
  products: Ops,
  earnings: Earnings,
  card: Earnings,
  pricing: Earnings,
  simulator: Earnings,
  recurring: Earnings,
  resources: Resources,
  mentor: Mentor,
  settings: Settings,
  search: SearchView,
};

function Loading() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center text-faint" aria-busy="true">
      <div className="h-6 w-6 animate-spin rounded-full border-2 border-line border-t-brand" />
    </div>
  );
}

function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-6 py-16 text-center">
      <h1 className="h1">Page not found</h1>
      <p className="sub mt-2">This link does not match any screen.</p>
      <a href="#/" className="btn btn-primary mt-6">
        Go home
      </a>
    </div>
  );
}

function Logo({ size = 30 }: { size?: number }) {
  return <img src="./icon.svg" width={size} height={size} alt="" className="rounded-[22%]" />;
}

function Sidebar({ path }: { path: string }) {
  const group = groupForPath(path);
  return (
    <aside className="no-print sticky top-0 hidden h-dvh w-[260px] shrink-0 flex-col border-r border-line bg-surface lg:flex">
      <a href="#/" className="flex items-center gap-2.5 px-5 pb-4 pt-5">
        <Logo />
        <div>
          <div className="text-[15px] font-semibold leading-tight">Saphal Learns</div>
          <div className="text-[11px] text-faint">Learn. Connect. Earn. Scale.</div>
        </div>
      </a>
      <button type="button" onClick={() => go('/search')} className="mx-3 mb-3 flex items-center gap-2 rounded-xl border border-line bg-raised px-3 py-2 text-sm text-faint hover:text-ink">
        <Icon name="Search" size={16} /> Search
        <span className="ml-auto rounded border border-line px-1.5 text-[11px]">⌘K</span>
      </button>
      <nav className="flex-1 overflow-y-auto px-3 pb-4" aria-label="Main">
        <a href="#/today" className={`mb-2 flex items-center gap-3 rounded-xl px-3 py-2 text-[14px] font-medium ${path === '/today' ? 'bg-amber-soft text-amber' : 'text-ink hover:bg-raised'}`}>
          <Icon name="ListChecks" size={18} /> Today
        </a>
        {MAIN_NAV.map((n) => {
          const active = group === n.group;
          const subs = PAGES.filter((p) => p.group === n.group && p.path !== n.path && p.path !== '/today');
          return (
            <div key={n.path}>
              <a href={`#${n.path}`} className={`flex items-center gap-3 rounded-xl px-3 py-2 text-[14px] font-medium ${active ? 'bg-brand-soft text-brand' : 'text-ink hover:bg-raised'}`} aria-current={path === n.path ? 'page' : undefined}>
                <Icon name={n.icon} size={18} /> {n.label}
              </a>
              {active && subs.length > 0 && (
                <div className="mb-1 ml-[22px] mt-0.5 border-l border-line pl-3">
                  {subs.map((p) => (
                    <a key={p.path} href={`#${p.path}`} className={`block rounded-lg px-2 py-1.5 text-[13px] ${path === p.path || path.startsWith(p.path + '/') ? 'font-medium text-ink' : 'text-muted hover:text-ink'}`}>
                      {p.title}
                    </a>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </nav>
      <VersionBadge className="border-t border-line px-5 py-3" />
    </aside>
  );
}

function MobileTop({ path, onMenu }: { path: string; onMenu: () => void }) {
  const page = pageByPath[path];
  const title = page?.title ?? groupForPath(path);
  return (
    <header className="no-print sticky top-0 z-30 border-b border-line bg-bg/90 backdrop-blur safe-top lg:hidden">
      <div className="flex h-12 items-center gap-2 px-3">
        <a href="#/" className="flex items-center gap-2" aria-label="Home">
          <Logo size={26} />
        </a>
        <div className="min-w-0 flex-1 truncate text-[15px] font-semibold">{path === '/' ? 'Saphal Learns' : title}</div>
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => go('/search')} aria-label="Search">
          <Icon name="Search" />
        </button>
        <button type="button" className="btn btn-ghost btn-sm" onClick={onMenu} aria-label="All sections">
          <Icon name="Menu" />
        </button>
      </div>
    </header>
  );
}

function BottomNav({ path, onMore }: { path: string; onMore: () => void }) {
  const items = MOBILE_NAV.map((p) => ({ path: p, ...(p === '/today' ? { label: 'Today', icon: 'ListChecks' } : { label: MAIN_NAV.find((n) => n.path === p)?.label ?? '', icon: MAIN_NAV.find((n) => n.path === p)?.icon ?? 'Circle' }) }));
  const g = groupForPath(path);
  return (
    <nav className="no-print fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface/95 backdrop-blur safe-bottom lg:hidden" aria-label="Main">
      <div className="mx-auto flex max-w-xl">
        {items.map((it) => {
          const active = it.path === '/today' ? path === '/today' : it.path === '/' ? path === '/' : g === MAIN_NAV.find((n) => n.path === it.path)?.group;
          return (
            <a key={it.path} href={`#${it.path}`} className={`flex flex-1 flex-col items-center gap-0.5 py-2 text-[11px] font-medium ${active ? 'text-brand' : 'text-faint'}`} aria-current={active ? 'page' : undefined}>
              <Icon name={it.icon} size={22} strokeWidth={active ? 2.1 : 1.7} />
              {it.label}
            </a>
          );
        })}
        <button type="button" onClick={onMore} className="flex flex-1 flex-col items-center gap-0.5 py-2 text-[11px] font-medium text-faint">
          <Icon name="LayoutGrid" size={22} strokeWidth={1.7} />
          More
        </button>
      </div>
    </nav>
  );
}

function MoreSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const groups = [...new Set(PAGES.map((p) => p.group))] as Group[];
  return (
    <Sheet open={open} onClose={onClose} title="All sections">
      <div className="space-y-5">
        {groups.map((g) => (
          <div key={g}>
            <div className="eyebrow mb-2">{g}</div>
            <div className="grid grid-cols-2 gap-2">
              {PAGES.filter((p) => p.group === g).map((p) => (
                <a key={p.path} href={`#${p.path}`} onClick={onClose} className="flex items-center gap-2 rounded-xl border border-line px-3 py-2.5 text-sm hover:bg-raised">
                  <Icon name={p.icon} size={16} className="shrink-0 text-brand" />
                  <span className="truncate">{p.title}</span>
                </a>
              ))}
            </div>
          </div>
        ))}
        <VersionBadge className="border-t border-line pt-3" />
      </div>
    </Sheet>
  );
}

/** Running version and build, with a dot for whether it matches the server. Opens Settings, About. */
function VersionBadge({ className = '' }: { className?: string }) {
  const u = useUpdate();
  const dot = u.status === 'current' ? 'bg-brand' : u.status === 'outdated' || u.ready ? 'bg-amber' : 'bg-faint';
  const note = u.status === 'current' ? 'Latest' : u.status === 'outdated' || u.ready ? 'Update ready' : u.status === 'checking' ? 'Checking' : u.status === 'offline' ? 'Offline' : '';
  return (
    <a href="#/settings?tab=about" className={`flex items-center gap-2 text-[12px] text-faint hover:text-ink ${className}`} aria-label={`Version ${versionLabel(u.running, u.runningBuild)}${note ? `, ${note}` : ''}`}>
      <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${dot}`} aria-hidden />
      <span className="min-w-0 truncate whitespace-nowrap tabular-nums">Version {versionLabel(u.running, u.runningBuild)}</span>
      {note && <span className="ml-auto shrink-0 whitespace-nowrap">{note}</span>}
    </a>
  );
}

function UpdateBar() {
  const u = useUpdate();
  if (u.status !== 'outdated' && !u.ready) return null;
  const next = versionLabel(u.published, u.publishedBuild);
  return (
    <div className="no-print flex flex-wrap items-center justify-center gap-x-3 gap-y-1 bg-brand px-4 py-2 text-center text-sm text-brand-ink" role="status">
      {u.applying
        ? `Updating to version ${next}. Your data is saved.`
        : u.waitingForIdle
          ? `Version ${next} is ready. It installs when you finish typing.`
          : `Version ${next} is ready.`}
      {!u.applying && (
        <button type="button" className="rounded-lg bg-brand-ink/15 px-3 py-1 font-medium" onClick={() => void updateNow()}>
          Update now
        </button>
      )}
    </div>
  );
}

/** Keeps one broken screen from blanking the app. Resets when the path changes. */
class ScreenBoundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) {
    return { error };
  }
  componentDidCatch(error: Error) {
    console.error('Screen error', error);
  }
  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div className="mx-auto max-w-xl px-5 py-16 text-center">
        <div className="h2">This screen hit a problem</div>
        <p className="sub mt-2">Your data is safe: it is stored separately and was not changed. Try again, or go to Home.</p>
        <p className="mt-3 text-xs text-faint">{this.state.error.message}</p>
        <div className="mt-5 flex justify-center gap-2">
          <button type="button" className="btn btn-sm" onClick={() => this.setState({ error: null })}>Try again</button>
          <a href="#/" className="btn btn-primary btn-sm">Home</a>
        </div>
      </div>
    );
  }
}

export default function App() {
  const { path, parts, query } = useRoute();
  const theme = useStore((s) => s.prefs.theme);
  const [more, setMore] = useState(false);

  useEffect(() => {
    const apply = () => {
      const dark = theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
      document.documentElement.dataset.theme = dark ? 'dark' : 'light';
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#0a1311' : '#f6f4ee');
      try {
        localStorage.setItem('saphal-learns.theme', theme);
      } catch {
        /* ignore */
      }
    };
    apply();
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, [theme]);

  useEffect(() => {
    window.scrollTo(0, 0);
    setMore(false);
    const page = pageByPath[path];
    document.title = page && path !== '/' ? `${page.title} · Saphal Learns` : 'Saphal Learns';
  }, [path]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        go('/search');
      }
    };
    window.addEventListener('keydown', onKey);
    void notifyDue(getState());
    const onVis = () => document.visibilityState === 'visible' && void notifyDue(getState());
    document.addEventListener('visibilitychange', onVis);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  // The app opens straight in: your details are built in. The welcome setup
  // shows only when you ask for it from Settings.
  if (path === '/welcome') {
    return (
      <Suspense fallback={<Loading />}>
        <Onboarding />
        <Toaster />
      </Suspense>
    );
  }

  const View = ROUTES[parts[0] ?? ''];
  return (
    <div className="flex min-h-dvh">
      <Sidebar path={path} />
      <div className="flex min-w-0 flex-1 flex-col">
        <UpdateBar />
        <MobileTop path={path} onMenu={() => setMore(true)} />
        <main className="flex-1 pb-24 lg:pb-8" id="main">
          <ScreenBoundary key={path}>
            <Suspense fallback={<Loading />}>{View ? <View parts={parts} query={query} /> : <NotFound />}</Suspense>
          </ScreenBoundary>
        </main>
      </div>
      <BottomNav path={path} onMore={() => setMore(true)} />
      <MoreSheet open={more} onClose={() => setMore(false)} />
      <Toaster />
    </div>
  );
}
