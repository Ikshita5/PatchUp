import { useState } from 'react';
import { ArrowRight, Search, Siren, ShieldCheck, HeartHandshake, Compass, ClipboardCheck, Route, TrendingUp } from 'lucide-react';
import { Link } from '@/components/Link';
import { EmergencyHelp } from '@/components/EmergencyHelp';
import { categories } from '@/data/categories';
import { situations } from '@/data/situations';

const accentMap: Record<string, string> = {
  indigo: 'text-plum-500 dark:text-plum-300',
  teal: 'text-sage-500 dark:text-sage-300',
  violet: 'text-lavender-500 dark:text-lavender-300',
  lavender: 'text-lavender-500 dark:text-lavender-300',
  coral: 'text-coral-500 dark:text-coral-300',
  amber: 'text-amber-500 dark:text-amber-300',
};

const stages = [
  { number: '01', name: 'Identify', text: 'Understand what happened. Name the day for what it is - no more, no less.', icon: Compass },
  { number: '02', name: 'Assess', text: "Answer a few questions about your circumstances, so the plan fits you and not the average case.", icon: ClipboardCheck },
  { number: '03', name: 'Prioritise', text: 'See what needs attention first. Safety before paperwork, paperwork before tidying up.', icon: Route },
  { number: '04', name: 'Recover', text: 'Follow actionable steps towards resolution, one checked box at a time.', icon: TrendingUp },
];

// Hand-picked entry points spanning different categories and urgency levels.
const commonSituationIds = [
  'lost-wallet',
  'lost-passport-abroad',
  'fire-home-building',
  'cant-pay-rent',
  'panic-attack',
  'power-outage',
];

export function HomePage() {
  const [heroQuery, setHeroQuery] = useState('');

  const submitHero = (e: React.FormEvent) => {
    e.preventDefault();
    const q = heroQuery.trim();
    window.location.hash = q ? `#/find?q=${encodeURIComponent(q)}` : '#/find';
  };

  const commonSituations = commonSituationIds
    .map((id) => situations.find((s) => s.id === id))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <main>
      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className="hero-gradient relative overflow-hidden">
        {/* Connected pathways: fine lines linking soft nodes, echoing the
            journey from crisis to recovery. */}
        <svg
          aria-hidden
          className="pointer-events-none absolute inset-0 h-full w-full opacity-60 dark:opacity-40"
          preserveAspectRatio="xMidYMid slice"
          viewBox="0 0 1200 600"
        >
          <defs>
            <linearGradient id="pathway" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#a99bff" stopOpacity="0.35" />
              <stop offset="55%" stopColor="#55d6be" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#f3be69" stopOpacity="0.2" />
            </linearGradient>
          </defs>
          <path d="M-20 420 C 240 380, 320 180, 600 220 S 980 420, 1220 300" fill="none" stroke="url(#pathway)" strokeWidth="1.5" />
          <path d="M-20 520 C 300 500, 420 320, 680 340 S 1040 520, 1220 440" fill="none" stroke="url(#pathway)" strokeWidth="1.5" />
          <circle cx="240" cy="368" r="5" fill="#a99bff" fillOpacity="0.5" />
          <circle cx="600" cy="220" r="6" fill="#55d6be" fillOpacity="0.5" />
          <circle cx="920" cy="360" r="5" fill="#f3be69" fillOpacity="0.5" />
          <circle cx="420" cy="470" r="4" fill="#a99bff" fillOpacity="0.4" />
        </svg>

        <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-16 sm:px-6 sm:pb-24 sm:pt-24">
          <div className="max-w-3xl animate-fade-up">
            <h1 className="font-display text-4xl font-semibold leading-[1.12] tracking-tight text-ink-950 dark:text-ink-50 sm:text-6xl">
              Bad day?{' '}
              <span className="text-plum-600 dark:text-lavender-300">Let&apos;s find your way out.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-600 dark:text-ink-300">
              Whatever happened, start here. We&apos;ll help you figure out what matters first and
              find your next step.
            </p>

            <form onSubmit={submitHero} className="mt-8 flex max-w-xl flex-col gap-3 sm:flex-row" role="search">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-400" />
                <input
                  type="search"
                  value={heroQuery}
                  onChange={(e) => setHeroQuery(e.target.value)}
                  placeholder="Tell us what's going on..."
                  aria-label="Describe your situation"
                  className="w-full rounded-xl border border-ink-200 bg-white py-4 pl-12 pr-4 text-base shadow-sm outline-none transition-all focus:border-plum-400 focus:ring-4 focus:ring-plum-500/15 dark:border-ink-700 dark:bg-ink-900 dark:text-ink-100 dark:placeholder:text-ink-500 dark:focus:border-plum-500 dark:focus:ring-plum-500/20"
                />
              </div>
              <button type="submit" className="btn-primary shrink-0">
                Find My Way Out
                <ArrowRight className="h-5 w-5" />
              </button>
            </form>
            <p className="mt-4 text-sm text-ink-500 dark:text-ink-400">
              {situations.length} situations - {categories.length} categories - 2 minutes to a plan
            </p>
          </div>
        </div>
      </section>

      {/* ── Categories ───────────────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="mb-8">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-ink-950 dark:text-ink-50 sm:text-3xl">
            Find your way out
          </h2>
          <p className="mt-2 max-w-xl text-ink-600 dark:text-ink-300">
            Start from the area that hurts most. Each path leads to tailored situations, then a
            plan built around your answers.
          </p>
        </div>

        <div className="relative">
          {/* Vertical connecting line tying the category nodes together */}
          <span
            aria-hidden
            className="absolute left-5 top-6 hidden h-[calc(100%-3rem)] w-px bg-gradient-to-b from-plum-400/40 via-lavender-400/30 to-sage-400/30 sm:block lg:left-1/2"
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat, i) => {
              const count = situations.filter((s) => s.categoryId === cat.id).length;
              return (
                <Link
                  key={cat.id}
                  href={`#/find?category=${cat.id}`}
                  className="card card-hover animate-fade-up group relative p-5"
                  style={{ animationDelay: `${i * 60}ms` }}
                >
                  <div className="flex items-start gap-4">
                    <span
                      className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white ring-1 ring-ink-200/80 transition-all group-hover:ring-2 group-hover:ring-plum-400 dark:bg-ink-900 dark:ring-ink-700 ${
                        accentMap[cat.accent] ?? accentMap.indigo
                      }`}
                    >
                      <cat.icon className="h-5 w-5" aria-hidden />
                    </span>
                    <div>
                      <h3 className="font-bold leading-snug text-ink-900 transition-colors group-hover:text-plum-600 dark:text-ink-100 dark:group-hover:text-plum-300">
                        {cat.name}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-ink-500 dark:text-ink-400">{cat.description}</p>
                      <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-ink-400 dark:text-ink-500">
                        {count} situations
                      </p>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Common situations ────────────────────────────────────────── */}
      <section className="section-gradient border-y border-ink-200/70 dark:border-ink-800">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="mb-8">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-ink-950 dark:text-ink-50 sm:text-3xl">
              Common situations
            </h2>
            <p className="mt-2 max-w-xl text-ink-600 dark:text-ink-300">
              The days people run into most often. Pick one to go straight to its assessment.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {commonSituations.map((s, i) => {
              const cat = categories.find((c) => c.id === s.categoryId);
              return (
                <Link
                  key={s.id}
                  href={`#/situation/${s.id}`}
                  className="card card-hover animate-fade-up group flex flex-col p-5"
                  style={{ animationDelay: `${i * 60}ms` }}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${accentMap[cat?.accent ?? 'indigo'] ?? accentMap.indigo}`}>
                      {cat ? <cat.icon className="h-5 w-5" aria-hidden /> : null}
                    </span>
                    {s.urgentNote && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-coral-500/15 px-2.5 py-1 text-xs font-semibold text-coral-700 dark:bg-coral-500/20 dark:text-coral-300">
                        <Siren className="h-3 w-3" /> Urgent
                      </span>
                    )}
                  </div>
                  <h3 className="mt-3 font-bold leading-snug text-ink-900 transition-colors group-hover:text-plum-600 dark:text-ink-100 dark:group-hover:text-plum-300">
                    {s.title}
                  </h3>
                  <p className="mt-1.5 flex-1 text-sm leading-relaxed text-ink-500 dark:text-ink-400">{s.blurb}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-plum-600 dark:text-lavender-300">
                    Start the plan
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── How it works ─────────────────────────────────────────────── */}
      <section id="how-it-works" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-14 sm:px-6">
        <div className="mb-10">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-ink-950 dark:text-ink-50 sm:text-3xl">
            How PatchUp works
          </h2>
          <p className="mt-2 max-w-xl text-ink-600 dark:text-ink-300">
            Four stages from panic to a plan - the journey is a line, not a maze.
          </p>
        </div>

        <ol className="relative space-y-8 sm:space-y-10">
          {/* Horizontal connector on desktop */}
          <span
            aria-hidden
            className="absolute left-6 top-0 hidden h-full w-px bg-gradient-to-b from-plum-400/40 via-lavender-400/30 to-sage-400/40 sm:block"
          />
          {stages.map((stage, i) => (
            <li key={stage.number} className="relative flex items-start gap-5 sm:gap-8">
              <span
                className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white font-display text-sm font-bold ring-2 transition-colors dark:bg-ink-900 ${
                  ['ring-plum-400 text-plum-600 dark:text-plum-300', 'ring-lavender-400 text-lavender-600 dark:text-lavender-300', 'ring-amber-400 text-amber-600 dark:text-amber-300', 'ring-sage-400 text-sage-600 dark:text-sage-300'][i]
                }`}
              >
                {stage.number}
              </span>
              <div className="card flex-1 p-5">
                <h3 className="font-display text-lg font-semibold text-ink-900 dark:text-ink-100">
                  {stage.name}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-600 dark:text-ink-300">{stage.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* ── Trust + resources ────────────────────────────────────────── */}
      <section id="resources" className="section-gradient scroll-mt-24 border-t border-ink-200/70 dark:border-ink-800">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="mb-8 flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-sage-500/15 text-sage-600 dark:text-sage-300">
              <ShieldCheck className="h-6 w-6" />
            </span>
            <div>
              <h2 className="font-display text-2xl font-semibold tracking-tight text-ink-950 dark:text-ink-50 sm:text-3xl">
                Honest about the limits
              </h2>
            </div>
          </div>
          <p className="max-w-2xl leading-relaxed text-ink-600 dark:text-ink-300">
            Some bad days need more than a checklist. Wherever a situation can involve real danger -
            to your health, safety, money or legal standing - we tell you clearly and point you to
            real-world professional help instead of pretending a to-do list is enough.
          </p>

          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            <div className="card flex items-start gap-4 p-5">
              <HeartHandshake className="mt-0.5 h-6 w-6 shrink-0 text-coral-500" />
              <p className="text-sm leading-relaxed text-ink-600 dark:text-ink-300">
                <span className="font-semibold text-ink-900 dark:text-ink-100">Urgent flags, not panic buttons. </span>
                Situations that can turn dangerous carry a clear note about when to stop reading and
                call a professional.
              </p>
            </div>
            <div className="card flex items-start gap-4 p-5">
              <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-plum-500 dark:text-plum-300" />
              <p className="text-sm leading-relaxed text-ink-600 dark:text-ink-300">
                <span className="font-semibold text-ink-900 dark:text-ink-100">Sample scenarios, verified sources. </span>
                The situations here are illustrative; warnings and alerts always come from official
                channels like NDMA SACHET - never generated by us.
              </p>
            </div>
          </div>

          <div className="mt-10">
            <EmergencyHelp />
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 py-20 text-center sm:px-6">
        <h2 className="font-display text-3xl font-semibold tracking-tight text-ink-950 dark:text-ink-50 sm:text-4xl">
          Today is the worst day.{' '}
          <span className="text-plum-600 dark:text-lavender-300">Tomorrow doesn&apos;t have to be.</span>
        </h2>
        <div className="mt-8">
          <Link href="#/find" className="btn-primary">
            Find My Way Out
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </main>
  );
}
