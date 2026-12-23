import { useState } from 'react';
import {
  ArrowRight,
  Search,
  Phone,
  ExternalLink,
  ShieldCheck,
  HeartHandshake,
  Compass,
  ClipboardCheck,
  Route,
  TrendingUp,
  Siren,
} from 'lucide-react';
import { Link } from '@/components/Link';
import { NearbyEssentialsMap } from '@/components/NearbyEssentialsMap';
import { categories } from '@/data/categories';
import { situations } from '@/data/situations';

const helplines = [
  { number: '112', service: 'Integrated Emergency Response', primary: true },
  { number: '101', service: 'Fire and Rescue' },
  { number: '102', service: 'National Ambulance Service' },
  { number: '1930', service: 'Cyber Financial Fraud' },
  { number: '1098', service: 'Child Helpline' },
  { number: '181', service: 'Women Helpline' },
];

const stages = [
  { number: '01', name: 'Identify', text: 'Understand what happened. Name the day for what it is.', icon: Compass, color: 'text-coral-500', ring: 'ring-coral-400', line: 'from-coral-400/50' },
  { number: '02', name: 'Assess', text: 'A few quick questions so the plan fits your circumstances.', icon: ClipboardCheck, color: 'text-plum-500', ring: 'ring-plum-400', line: 'via-plum-400/40' },
  { number: '03', name: 'Prioritise', text: 'Safety before paperwork, paperwork before tidying up.', icon: Route, color: 'text-mint-600', ring: 'ring-mint-400', line: 'via-mint-400/40' },
  { number: '04', name: 'Recover', text: 'Actionable steps towards resolution, one box at a time.', icon: TrendingUp, color: 'text-sage-600', ring: 'ring-sage-400', line: 'to-sage-400/50' },
];

const commonSituationIds = ['lost-wallet', 'lost-passport-abroad', 'fire-home-building', 'cant-pay-rent', 'panic-attack', 'power-outage'];

// Bento sizing: a deliberate visual hierarchy instead of nine equal cards.
const catSize: Record<string, string> = {
  disasters: 'sm:col-span-2 sm:row-span-2',
  health: 'sm:col-span-2',
  travel: '',
  belongings: '',
  digital: '',
  money: '',
  'work-study': '',
  home: '',
  personal: '',
};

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
      {/* ── Hero: tagline + emergency left, map right ────────────────── */}
      <section className="hero-grid relative overflow-hidden">
        <div className="grid-pattern pointer-events-none absolute inset-0" aria-hidden />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 pb-16 pt-12 sm:px-6 sm:pt-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,4fr)] lg:gap-12">
          {/* LEFT column */}
          <div className="animate-fade-up">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-mint-300 bg-mint-100/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-mint-700 dark:border-mint-500/40 dark:bg-mint-500/10 dark:text-mint-300">
              <ShieldCheck className="h-3.5 w-3.5" /> Recovery navigation
            </p>
            <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-plum-800 dark:text-ink-50 sm:text-5xl lg:text-[3.4rem]">
              When life goes off script,{' '}
              <span className="text-coral-400">find your next safe step.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-600 dark:text-ink-300">
              Unexpected situations happen. Your next move doesn&apos;t have to be uncertain.
            </p>

            {/* Emergency assistance panel - directly beneath the tagline */}
            <aside
              aria-labelledby="hero-emergency"
              className="mt-7 rounded-2xl border border-coral-300/70 bg-coral-50/80 p-5 shadow-sm backdrop-blur-sm dark:border-coral-500/40 dark:bg-coral-500/10"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <a
                  href="tel:112"
                  className="inline-flex items-center gap-3 rounded-xl bg-coral-400 px-5 py-3 font-bold text-white shadow-md shadow-coral-400/30 transition-transform hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-coral-500"
                >
                  <Siren className="h-5 w-5" />
                  <span>
                    Call <span className="text-2xl tracking-wide">112</span>
                    <span className="ml-2 hidden text-xs font-semibold uppercase tracking-wide text-white/85 sm:inline">
                      India · Emergency
                    </span>
                  </span>
                </a>
                <a
                  href="https://www.india.gov.in/directory/helpline"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-coral-700 underline decoration-coral-300 underline-offset-4 hover:text-coral-600 dark:text-coral-300"
                >
                  View all emergency numbers <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
              <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1.5 sm:grid-cols-3">
                {helplines.map((h) => (
                  <li key={h.number}>
                    <a
                      href={`tel:${h.number}`}
                      className="group flex items-baseline gap-2 rounded-lg px-1.5 py-1 transition-colors hover:bg-coral-100/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-coral-400 dark:hover:bg-coral-500/15"
                    >
                      <span className="text-sm font-bold tracking-wide text-coral-600 dark:text-coral-300">{h.number}</span>
                      <span className="text-xs leading-tight text-ink-600 dark:text-ink-300">{h.service}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </aside>

            {/* Situation search */}
            <form onSubmit={submitHero} className="mt-7 flex max-w-xl flex-col gap-3 sm:flex-row" role="search">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-400" />
                <input
                  type="search"
                  value={heroQuery}
                  onChange={(e) => setHeroQuery(e.target.value)}
                  placeholder="Tell us what's going on..."
                  aria-label="Describe your situation"
                  className="w-full rounded-xl border border-ink-200 bg-white py-4 pl-12 pr-4 text-base shadow-sm outline-none transition-all focus:border-coral-400 focus:ring-4 focus:ring-coral-400/15 dark:border-ink-700 dark:bg-ink-900 dark:text-ink-100 dark:placeholder:text-ink-500"
                />
              </div>
              <button type="submit" className="btn-primary shrink-0 uppercase tracking-wide">
                Find my next step
                <ArrowRight className="h-5 w-5" />
              </button>
            </form>
            <p className="mt-4 text-sm text-ink-500 dark:text-ink-400">
              {situations.length} situations - {categories.length} categories - 2 minutes to a plan
            </p>
          </div>

          {/* RIGHT column: interactive map */}
          <div className="animate-fade-up lg:pt-6" style={{ animationDelay: '120ms' }}>
            <div className="h-[420px] lg:h-[560px]">
              <NearbyEssentialsMap />
            </div>
          </div>
        </div>
      </section>

      {/* ── Category navigation: connected bento layout ──────────────── */}
      <section id="find" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-16 sm:px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-coral-500">Where are you stuck?</p>
            <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight text-ink-950 dark:text-ink-50 sm:text-3xl">
              Find your way out
            </h2>
          </div>
          <p className="max-w-md text-sm text-ink-500 dark:text-ink-400">
            Start from the area that hurts most. Each path leads to tailored situations, then a plan built around your answers.
          </p>
        </div>

        <div className="grid auto-rows-[minmax(88px,auto)] gap-3 sm:grid-cols-3">
          {categories.map((cat, i) => (
            <Link
              key={cat.id}
              href={`#/find?category=${cat.id}`}
              className={`card card-hover animate-fade-up group relative flex flex-col justify-center p-5 ${catSize[cat.id] ?? ''}`}
              style={{ animationDelay: `${i * 50}ms` }}
            >
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blush-100 text-coral-500 transition-all group-hover:bg-coral-400 group-hover:text-white dark:bg-coral-500/15 dark:text-coral-300">
                  <cat.icon className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <h3 className="font-display font-semibold leading-snug text-ink-900 transition-colors group-hover:text-coral-500 dark:text-ink-100">
                    {cat.name}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-500 dark:text-ink-400">{cat.description}</p>
                  <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-ink-400 dark:text-ink-500">
                    {situations.filter((s) => s.categoryId === cat.id).length} situations
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Common situations ────────────────────────────────────────── */}
      <section className="section-gradient contour-pattern border-y border-ink-200/70 py-16 dark:border-ink-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-coral-500">Straight to the plan</p>
            <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight text-ink-950 dark:text-ink-50 sm:text-3xl">
              Common situations
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {commonSituations.map((s, i) => (
              <Link
                key={s.id}
                href={`#/situation/${s.id}`}
                className="card card-hover animate-fade-up group relative flex flex-col overflow-hidden p-5"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <span aria-hidden className="pointer-events-none absolute -right-3 -top-6 font-display text-7xl font-bold text-blush-100 dark:text-ink-800">
                  {String(i + 1).padStart(2, '0')}
                </span>
                {s.urgentNote && (
                  <span className="relative mb-3 inline-flex w-fit items-center gap-1 rounded-full bg-coral-400 px-2.5 py-1 text-xs font-semibold text-white">
                    <Siren className="h-3 w-3" /> Urgent
                  </span>
                )}
                <h3 className="relative font-display font-semibold leading-snug text-ink-900 transition-colors group-hover:text-coral-500 dark:text-ink-100">
                  {s.title}
                </h3>
                <p className="relative mt-1.5 flex-1 text-sm leading-relaxed text-ink-500 dark:text-ink-400">{s.blurb}</p>
                <span className="relative mt-4 inline-flex items-center gap-1 text-sm font-semibold text-coral-500">
                  Start the plan
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── How it works: connected journey ──────────────────────────── */}
      <section id="how-it-works" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-16 sm:px-6">
        <div className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-coral-500">The journey</p>
          <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight text-ink-950 dark:text-ink-50 sm:text-3xl">
            How PatchUp works
          </h2>
        </div>

        <ol className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <span
            aria-hidden
            className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-coral-400/50 via-mint-400/50 to-sage-400/50 lg:block"
          />
          {stages.map((stage) => (
            <li key={stage.number} className="relative">
              <div className="flex items-center gap-3">
                <span
                  className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white font-display text-sm font-bold ring-2 ${stage.ring} ${stage.color} dark:bg-ink-900`}
                >
                  {stage.number}
                </span>
                <span className="h-px flex-1 bg-gradient-to-r bg-gradient-to-b lg:bg-none" />
                <stage.icon className={`h-5 w-5 lg:hidden ${stage.color}`} aria-hidden />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-ink-900 dark:text-ink-100">
                {stage.name}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-ink-600 dark:text-ink-300">{stage.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ── Trust + full emergency panel ─────────────────────────────── */}
      <section id="resources" className="scroll-mt-20 border-t border-ink-200/70 bg-white/60 py-16 dark:border-ink-800 dark:bg-ink-950/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,4fr)]">
            <div>
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-mint-100 text-sage-600 dark:bg-sage-500/15 dark:text-sage-300">
                  <ShieldCheck className="h-6 w-6" />
                </span>
                <h2 className="font-display text-2xl font-semibold tracking-tight text-ink-950 dark:text-ink-50 sm:text-3xl">
                  Honest about the limits
                </h2>
              </div>
              <p className="mt-4 max-w-xl leading-relaxed text-ink-600 dark:text-ink-300">
                Some bad days need more than a checklist. Wherever a situation can involve real danger -
                to your health, safety, money or legal standing - we tell you clearly and point you to
                real-world professional help instead of pretending a to-do list is enough.
              </p>
              <div className="mt-6 space-y-4">
                <div className="card flex items-start gap-4 p-5">
                  <HeartHandshake className="mt-0.5 h-6 w-6 shrink-0 text-coral-500" />
                  <p className="text-sm leading-relaxed text-ink-600 dark:text-ink-300">
                    <span className="font-semibold text-ink-900 dark:text-ink-100">Urgent flags, not panic buttons. </span>
                    Situations that can turn dangerous carry a clear note about when to stop reading and call a professional.
                  </p>
                </div>
                <div className="card flex items-start gap-4 p-5">
                  <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-sage-500" />
                  <p className="text-sm leading-relaxed text-ink-600 dark:text-ink-300">
                    <span className="font-semibold text-ink-900 dark:text-ink-100">Sample scenarios, verified sources. </span>
                    Warnings and alerts always come from official channels like NDMA SACHET - never generated by us.
                  </p>
                </div>
              </div>
            </div>
            <EmergencyPanel />
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-20 text-center sm:px-6">
        <h2 className="font-display text-3xl font-semibold tracking-tight text-ink-950 dark:text-ink-50 sm:text-4xl">
          Today is the worst day.{' '}
          <span className="text-coral-400">Tomorrow doesn&apos;t have to be.</span>
        </h2>
        <div className="mt-8">
          <Link href="#/find" className="btn-primary uppercase tracking-wide">
            Find my next step
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </main>
  );
}

/** Full helpline directory block for the resources section. */
function EmergencyPanel() {
  const all = [
    { number: '112', service: 'Integrated Emergency Response' },
    { number: '101', service: 'Fire and Rescue' },
    { number: '102', service: 'National Ambulance Service' },
    { number: '100', service: 'Police' },
    { number: '1930', service: 'Cyber Financial Fraud' },
    { number: '1906', service: 'LPG Gas Leakage' },
    { number: '1098', service: 'Child Helpline' },
    { number: '181', service: 'Women Helpline' },
    { number: '1070', service: 'Relief Commissioner for Natural Calamities' },
  ];
  return (
    <aside aria-labelledby="all-helplines" className="card h-fit p-6">
      <h3 id="all-helplines" className="flex items-center gap-2 font-display text-lg font-semibold text-ink-900 dark:text-ink-100">
        <Phone className="h-5 w-5 text-coral-500" /> All India helplines
      </h3>
      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
        {all.map((h) => (
          <li key={h.number}>
            <a
              href={`tel:${h.number}`}
              className="group flex items-center gap-3 rounded-xl border border-ink-200/80 bg-white/70 px-4 py-3 transition-all hover:border-coral-300 hover:bg-coral-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-coral-400 dark:border-ink-700 dark:bg-ink-950/40"
            >
              <span className="w-12 shrink-0 text-lg font-bold tracking-wide text-coral-600 dark:text-coral-300">{h.number}</span>
              <span className="text-sm font-medium leading-snug text-ink-800 dark:text-ink-200">{h.service}</span>
            </a>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs">
        <a
          href="https://www.india.gov.in/directory/helpline"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-semibold text-plum-700 hover:text-coral-500 dark:text-ink-300 dark:hover:text-coral-300"
        >
          India.gov.in helpline directory <ExternalLink className="h-3 w-3" />
        </a>
        <a
          href="https://sachet.ndma.gov.in/HelpDesk"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-semibold text-plum-700 hover:text-coral-500 dark:text-ink-300 dark:hover:text-coral-300"
        >
          NDMA SACHET help desk <ExternalLink className="h-3 w-3" />
        </a>
      </div>
      <p className="mt-3 text-xs leading-relaxed text-ink-500 dark:text-ink-400">
        Availability and routing can vary by service and location - verify locally where possible.
      </p>
    </aside>
  );
}
