import { ArrowRight, ShieldCheck, ListChecks, ClipboardList, Search, HeartHandshake } from 'lucide-react';
import { Link } from '@/components/Link';
import { EmergencyHelp } from '@/components/EmergencyHelp';
import { categories } from '@/data/categories';
import { situations } from '@/data/situations';

const steps = [
  {
    number: '01',
    icon: Search,
    title: 'Find your situation',
    text: 'Search or browse real, common crises across nine areas of life - from lost passports to floods and fires.',
  },
  {
    number: '02',
    icon: ClipboardList,
    title: 'Answer a few relevant questions',
    text: 'A few quick questions so the plan fits what actually happened, not the average case.',
  },
  {
    number: '03',
    icon: ListChecks,
    title: 'Follow your personalised recovery plan',
    text: 'Get a clear, prioritised checklist - Now, Next, Later - that turns panic into progress, one step at a time.',
  },
];

export function HomePage() {
  return (
    <main>
      <section className="hero-gradient relative overflow-hidden">
        <div className="mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6 sm:pb-20 sm:pt-20">
          <div className="max-w-2xl animate-fade-up">
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-plum-600 dark:text-plum-300">
              PatchUp - Because bad days don&apos;t define you.
            </p>
            <h1 className="font-display text-4xl font-semibold leading-[1.15] tracking-tight text-ink-950 dark:text-ink-50 sm:text-5xl">
              When life goes off-script, <br className="hidden sm:block" />
              find your{' '}
              <span className="text-plum-600 dark:text-peach-300">
                next safe step.
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-600 dark:text-ink-300">
              Unexpected situations happen. Get clear, prioritised and personalised guidance to
              navigate what comes next.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link href="#/find" className="btn-primary">
                Find Your Way Out
                <ArrowRight className="h-5 w-5" />
              </Link>
              <span className="text-sm text-ink-500 dark:text-ink-400">
                {situations.length} situations - {categories.length} categories - 2 minutes to a plan
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-14 sm:px-6">
        <EmergencyHelp />
      </section>

      <section className="section-gradient border-y border-ink-100 dark:border-ink-800">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-ink-950 dark:text-ink-50 sm:text-3xl">
            How it works
          </h2>
          <p className="mt-2 text-ink-600 dark:text-ink-300">Three steps from panic to a plan.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {steps.map((step, i) => (
              <div key={step.number} className="card relative overflow-hidden p-6" style={{ animationDelay: `${i * 90}ms` }}>
                <span aria-hidden className="pointer-events-none absolute -right-2 -top-4 font-display text-7xl font-semibold text-lavender-200 dark:text-plum-900">
                  {step.number}
                </span>
                <span className="relative mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-sage-100 text-sage-700 dark:bg-sage-900 dark:text-sage-200">
                  <step.icon className="h-5 w-5" />
                </span>
                <h3 className="relative text-lg font-bold text-ink-900 dark:text-ink-100">{step.title}</h3>
                <p className="relative mt-2 text-sm leading-relaxed text-ink-600 dark:text-ink-300">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-ink-950 dark:text-ink-50 sm:text-3xl">
              What kind of day is it?
            </h2>
            <p className="mt-2 text-ink-600 dark:text-ink-300">Pick a category to see the situations we cover.</p>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat, i) => {
            const count = situations.filter((s) => s.categoryId === cat.id).length;
            return (
              <Link
                key={cat.id}
                href={`#/find?category=${cat.id}`}
                className="card card-hover animate-fade-up group p-5"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-ink-50 text-ink-700 transition-colors group-hover:bg-plum-50 group-hover:text-plum-600 dark:bg-ink-800 dark:text-ink-300 dark:group-hover:bg-plum-950 dark:group-hover:text-plum-300">
                  <cat.icon className="h-5 w-5" />
                </span>
                <h3 className="font-bold leading-snug text-ink-900 dark:text-ink-100">{cat.name}</h3>
                <p className="mt-1 text-sm text-ink-500 dark:text-ink-400">{count} situations</p>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="border-y border-ink-100 bg-white dark:border-ink-800 dark:bg-ink-900">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-8 px-4 py-16 sm:px-6 lg:flex-row lg:items-center">
          <div className="flex-1">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-sage-100 text-sage-700 dark:bg-sage-900 dark:text-sage-200">
                <ShieldCheck className="h-6 w-6" />
              </span>
              <h2 className="font-display text-2xl font-semibold tracking-tight text-ink-950 dark:text-ink-50 sm:text-3xl">
                Honest about the limits
              </h2>
            </div>
            <p className="mt-4 max-w-xl leading-relaxed text-ink-600 dark:text-ink-300">
              Some bad days need more than a checklist. Wherever a situation can involve real
              danger - to your health, safety, money or legal standing - we tell you clearly and
              point you to real-world professional help instead of pretending a to-do list is enough.
            </p>
          </div>
          <div className="flex-1 space-y-4">
            <div className="card flex items-start gap-4 p-5">
              <HeartHandshake className="mt-0.5 h-6 w-6 shrink-0 text-coral-500" />
              <p className="text-sm leading-relaxed text-ink-600 dark:text-ink-300">
                <span className="font-semibold text-ink-900 dark:text-ink-100">Urgent flags, not panic buttons. </span>
                Situations that can turn dangerous carry a clear note about when to stop reading and
                call a professional.
              </p>
            </div>
            <div className="card flex items-start gap-4 p-5">
              <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-plum-500" />
              <p className="text-sm leading-relaxed text-ink-600 dark:text-ink-300">
                <span className="font-semibold text-ink-900 dark:text-ink-100">Sample scenarios, verified sources. </span>
                The situations here are illustrative; warnings and alerts always come from official
                channels like NDMA SACHET - never generated by us.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 text-center sm:px-6">
        <h2 className="font-display text-3xl font-semibold tracking-tight text-ink-950 dark:text-ink-50 sm:text-4xl">
          Today is the worst day. <span className="text-plum-600 dark:text-peach-300">Tomorrow doesn&apos;t have to be.</span>
        </h2>
        <div className="mt-8">
          <Link href="#/find" className="btn-primary">
            Find Your Way Out
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </main>
  );
}
