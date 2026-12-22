import { useMemo, useState } from 'react';
import { ArrowLeft, RotateCcw, Sun, Sunrise, MoonStar, CheckCircle2, Circle, Share2, Check, ExternalLink, Phone } from 'lucide-react';
import type { Situation, SituationAnswers } from '@/types';
import { getCategory } from '@/data/categories';
import { UrgentBanner } from '@/components/UrgentBanner';

interface PlanPageProps {
  situation: Situation;
  answers: SituationAnswers;
  customNote?: string;
  onBack: () => void;
  onRestart: () => void;
}

interface Phase {
  key: 'now' | 'next' | 'later';
  label: string;
  tagline: string;
  icon: typeof Sun;
  ring: string;
  chip: string;
}

const phases: Phase[] = [
  { key: 'now', label: 'Now', tagline: 'The next hour. Stabilise, protect, breathe.', icon: Sun, ring: 'ring-coral-400/20', chip: 'bg-coral-50 text-coral-700' },
  { key: 'next', label: 'Next', tagline: 'Today and tomorrow. Fix, arrange, tell people.', icon: Sunrise, ring: 'ring-amber-400/20', chip: 'bg-amber-50 text-amber-700' },
  { key: 'later', label: 'Later', tagline: 'Afterwards. Recover and prevent a repeat.', icon: MoonStar, ring: 'ring-indigo-400/20', chip: 'bg-indigo-50 text-indigo-700' },
];

export function PlanPage({ situation, answers, customNote, onBack, onRestart }: PlanPageProps) {
  const [done, setDone] = useState<Set<string>>(new Set());
  const [showUrgent, setShowUrgent] = useState(true);
  const [copied, setCopied] = useState(false);

  const cat = getCategory(situation.categoryId);

  const allSteps = useMemo(
    () => phases.flatMap((p) => situation.plan[p.key].map((_, idx) => `${p.key}-${idx}`)),
    [situation],
  );
  const progress = Math.round((done.size / allSteps.length) * 100);

  const toggle = (id: string) =>
    setDone((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const copyPlan = async () => {
    const lines = [
      situation.title.toUpperCase(),
      customNote ? `Your situation: ${customNote}` : '',
      '',
      ...phases.flatMap((p) => [
        `${p.label.toUpperCase()} - ${p.tagline}`,
        ...situation.plan[p.key].map((s, i) => `[${done.has(`${p.key}-${i}`) ? 'x' : ' '}] ${s}`),
        '',
      ]),
      'Made with PatchUp',
    ].filter(Boolean);
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable - button simply shows no feedback */
    }
  };

  const answerEntries = Object.entries(answers);

  return (
    <main className="mx-auto max-w-4xl animate-fade-in px-4 py-10 sm:px-6 sm:py-14">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-500 transition-colors hover:text-indigo-700"
        >
          <ArrowLeft className="h-4 w-4" /> Change my answers
        </button>
        <button
          onClick={onRestart}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-500 transition-colors hover:text-indigo-700"
        >
          <RotateCcw className="h-4 w-4" /> Start over
        </button>
      </div>

      <div className="mt-4">
        <span className="inline-flex items-center gap-2 rounded-full bg-ink-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-ink-600">
          <cat.icon className="h-3.5 w-3.5" /> {cat.name}
        </span>
      </div>
      <h1 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight text-ink-950 sm:text-4xl">
        {situation.title}
      </h1>
      <p className="mt-2 text-lg text-ink-600">
        Your recovery plan is ready. Work top to bottom - the order matters.
      </p>

      {situation.urgentNote && showUrgent && (
        <div className="mt-6">
          <UrgentBanner message={situation.urgentNote} onDismiss={() => setShowUrgent(false)} />
        </div>
      )}

      {customNote && (
        <div className="mt-6 rounded-2xl border border-ink-200 bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-ink-400">What you told us</p>
          <p className="mt-1.5 leading-relaxed text-ink-800">{customNote}</p>
        </div>
      )}

      <div className="card mt-8 overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink-100 bg-ink-50/60 px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="relative h-11 w-11">
              <svg viewBox="0 0 36 36" className="h-11 w-11 -rotate-90">
                <circle cx="18" cy="18" r="15.5" fill="none" stroke="#e5e1fb" strokeWidth="4" />
                <circle
                  cx="18" cy="18" r="15.5" fill="none" stroke="#4f46c9" strokeWidth="4"
                  strokeLinecap="round"
                  strokeDasharray={`${(progress / 100) * 97.4} 97.4`}
                  className="transition-all duration-500"
                />
              </svg>
              <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-ink-800">
                {progress}%
              </span>
            </div>
            <div>
              <p className="text-sm font-bold text-ink-900">
                {done.size} of {allSteps.length} steps done
              </p>
              <p className="text-xs text-ink-500">One step at a time is still progress.</p>
            </div>
          </div>
          <button
            onClick={copyPlan}
            className="btn-secondary !px-4 !py-2 text-sm"
          >
            {copied ? <Check className="h-4 w-4 text-indigo-600" /> : <Share2 className="h-4 w-4" />}
            {copied ? 'Copied' : 'Copy plan'}
          </button>
        </div>

        <div className="divide-y divide-ink-100">
          {phases.map((phase) => (
            <section key={phase.key} className="p-6 sm:p-8">
              <div className="mb-5 flex items-start gap-4">
                <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${phase.chip}`}>
                  <phase.icon className="h-6 w-6" />
                </span>
                <div>
                  <h2 className="font-display text-2xl font-semibold text-ink-950">{phase.label}</h2>
                  <p className="text-sm text-ink-500">{phase.tagline}</p>
                </div>
              </div>
              <ul className="space-y-3">
                {situation.plan[phase.key].map((step, idx) => {
                  const id = `${phase.key}-${idx}`;
                  const isDone = done.has(id);
                  return (
                    <li key={id}>
                      <button
                        onClick={() => toggle(id)}
                        aria-pressed={isDone}
                        className={`flex w-full items-start gap-3 rounded-xl border p-4 text-left transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                          isDone
                            ? 'border-indigo-200 bg-indigo-50/60'
                            : 'border-ink-100 bg-white hover:border-indigo-200 hover:bg-lavender-50/50'
                        }`}
                      >
                        {isDone ? (
                          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-indigo-600" />
                        ) : (
                          <Circle className="mt-0.5 h-5 w-5 shrink-0 text-ink-300" />
                        )}
                        <span
                          className={`text-sm leading-relaxed transition-colors sm:text-base ${
                            isDone ? 'text-ink-400 line-through decoration-indigo-300' : 'text-ink-800'
                          }`}
                        >
                          {step}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      </div>

      {situation.officialSources && situation.officialSources.length > 0 && (
        <div className="card mt-6 p-6">
          <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-indigo-700">
            <ExternalLink className="h-4 w-4" /> Official sources &amp; live information
          </h3>
          <ul className="mt-3 space-y-2">
            {situation.officialSources.map((src) => (
              <li key={src.url}>
                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-700 hover:text-indigo-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  <ExternalLink className="h-3.5 w-3.5" /> {src.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs leading-relaxed text-ink-500">
            Use these for verified, live warnings and instructions. This app shows sample
            scenarios only and never generates government alerts. Emergency: call{' '}
            <a href="tel:112" className="inline-flex items-center gap-0.5 font-bold text-coral-600 hover:text-coral-700">
              <Phone className="h-3 w-3" /> 112
            </a>.
          </p>
        </div>
      )}

      {answerEntries.length > 0 && (
        <div className="card mt-6 p-6">
          <h3 className="text-sm font-bold uppercase tracking-wide text-ink-400">Your assessment</h3>
          <dl className="mt-3 grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {answerEntries.map(([q, a]) => {
              const question = situation.questions.find((question) => question.id === q);
              return (
                <div key={q} className="flex items-baseline justify-between gap-4 border-b border-dashed border-ink-100 pb-2">
                  <dt className="text-sm text-ink-500">{question?.label ?? q}</dt>
                  <dd className="text-sm font-semibold text-ink-900">{a}</dd>
                </div>
              );
            })}
          </dl>
        </div>
      )}

      <p className="mt-8 text-center text-xs leading-relaxed text-ink-400">
        PatchUp provides general guidance, not professional advice. Emergency contacts are
        India-specific; availability and routing can vary by service and location. When a situation
        involves danger to health, safety, or legal standing, contact the appropriate real-world service.
      </p>
    </main>
  );
}
