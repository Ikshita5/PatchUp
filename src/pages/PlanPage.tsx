import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  RotateCcw,
  CheckCircle2,
  Circle,
  Share2,
  Check,
  ExternalLink,
  Phone,
  Compass,
  Zap,
  CalendarClock,
  Sparkles,
} from 'lucide-react';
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

interface Stage {
  key: 'now' | 'next' | 'later';
  number: string;
  label: string;
  tagline: string;
  icon: typeof Zap;
  accentText: string;
  accentBg: string;
  nodeRing: string;
  priority: string;
}

// The four journey stages map onto the existing Now / Next / Later plan:
// Understand (context: blurb + assessment) leads, then the three action phases.
const stages: Stage[] = [
  {
    key: 'now',
    number: '02',
    label: 'Handle immediate priorities',
    tagline: 'The next hour. Stabilise, protect, breathe.',
    icon: Zap,
    accentText: 'text-coral-600 dark:text-coral-300',
    accentBg: 'bg-blush-100 text-coral-600 dark:bg-coral-500/15 dark:text-coral-300',
    nodeRing: 'ring-coral-400',
    priority: 'Critical first',
  },
  {
    key: 'next',
    number: '03',
    label: 'Resolve remaining issues',
    tagline: 'Today and tomorrow. Fix, arrange, tell people.',
    icon: CalendarClock,
    accentText: 'text-mint-700 dark:text-mint-300',
    accentBg: 'bg-mint-100 text-mint-700 dark:bg-mint-500/15 dark:text-mint-300',
    nodeRing: 'ring-mint-400',
    priority: 'Then today',
  },
  {
    key: 'later',
    number: '04',
    label: 'Complete recovery',
    tagline: 'Afterwards. Recover and prevent a repeat.',
    icon: Sparkles,
    accentText: 'text-sage-600 dark:text-sage-300',
    accentBg: 'bg-mint-100 text-sage-600 dark:bg-sage-500/15 dark:text-sage-300',
    nodeRing: 'ring-sage-400',
    priority: 'Afterwards',
  },
];

function normalizeProgressText(value: string) {
  return value.trim().toLowerCase().replace(/\s+/g, ' ');
}

// Use the stage and step text rather than the step's array position, so reordering
// the plan does not accidentally move a user's saved completion to another step.
function getProgressStepId(stageKey: Stage['key'], step: string) {
  return `${stageKey}:${normalizeProgressText(step)}`;
}

function readSavedProgress(storageKey: string): Set<string> {
  try {
    if (typeof window === 'undefined') return new Set();

    const saved = window.localStorage.getItem(storageKey);
    if (!saved) return new Set();

    const parsed: unknown = JSON.parse(saved);
    if (!Array.isArray(parsed)) return new Set();

    return new Set(
      parsed.filter((item): item is string => typeof item === 'string'),
    );
  } catch {
    return new Set();
  }
}

export function PlanPage({ situation, answers, customNote, onBack, onRestart }: PlanPageProps) {
  const cat = getCategory(situation.categoryId);

  // Keep each situation's progress separate on this browser and device.
  const storageKey = `patchup-progress:v1:${situation.categoryId}:${normalizeProgressText(situation.title)}`;

  const allSteps = useMemo(
    () => stages.flatMap((stage) =>
      situation.plan[stage.key].map((step) => getProgressStepId(stage.key, step)),
    ),
    [situation],
  );

  const [done, setDone] = useState<Set<string>>(() => {
    const saved = readSavedProgress(storageKey);
    return new Set([...saved].filter((id) => allSteps.includes(id)));
  });
  const [loadedStorageKey, setLoadedStorageKey] = useState(storageKey);
  const [saveStatus, setSaveStatus] = useState<'saved' | 'unavailable'>('saved');
  const [showUrgent, setShowUrgent] = useState(true);
  const [copied, setCopied] = useState(false);

  // Restore saved progress when a different situation is opened.
  useEffect(() => {
    const saved = readSavedProgress(storageKey);
    const validProgress = new Set(
      [...saved].filter((id) => allSteps.includes(id)),
    );

    setDone(validProgress);
    setLoadedStorageKey(storageKey);
  }, [storageKey, allSteps]);

  // Save automatically whenever a step is checked or unchecked.
  useEffect(() => {
    // Prevent the previous situation's progress from being written under a new key.
    if (loadedStorageKey !== storageKey) return;

    try {
      window.localStorage.setItem(storageKey, JSON.stringify([...done]));
      setSaveStatus('saved');
    } catch {
      setSaveStatus('unavailable');
    }
  }, [done, storageKey, loadedStorageKey]);

  const progress = allSteps.length
    ? Math.round((done.size / allSteps.length) * 100)
    : 0;

  const toggle = (id: string) =>
    setDone((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const resetProgress = () => {
    if (done.size === 0) return;

    if (window.confirm('Reset saved progress for this recovery plan?')) {
      setDone(new Set());
    }
  };

  const copyPlan = async () => {
    const lines = [
      situation.title.toUpperCase(),
      customNote ? `Your situation: ${customNote}` : '',
      '',
      ...stages.flatMap((stage) => [
        `${stage.label.toUpperCase()} - ${stage.tagline}`,
        ...situation.plan[stage.key].map((step) =>
          `[${done.has(getProgressStepId(stage.key, step)) ? 'x' : ' '}] ${step}`,
        ),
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
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-500 transition-colors hover:text-coral-500 dark:text-ink-400 dark:hover:text-coral-300"
        >
          <ArrowLeft className="h-4 w-4" /> Change my answers
        </button>
        <button
          onClick={onRestart}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-500 transition-colors hover:text-coral-500 dark:text-ink-400 dark:hover:text-coral-300"
        >
          <RotateCcw className="h-4 w-4" /> Start over
        </button>
      </div>

      <div className="mt-4">
        <span className="inline-flex items-center gap-2 rounded-full bg-blush-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-coral-600 dark:bg-coral-500/15 dark:text-coral-300">
          <cat.icon className="h-3.5 w-3.5" /> {cat.name}
        </span>
      </div>
      <h1 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight text-ink-950 dark:text-ink-50 sm:text-4xl">
        {situation.title}
      </h1>
      <p className="mt-2 text-lg text-ink-600 dark:text-ink-300">
        Your recovery plan is ready. Work through the journey top to bottom - the order matters.
      </p>

      {situation.urgentNote && showUrgent && (
        <div className="mt-6">
          <UrgentBanner message={situation.urgentNote} onDismiss={() => setShowUrgent(false)} />
        </div>
      )}

      {customNote && (
        <div className="card mt-6 p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-ink-400 dark:text-ink-500">What you told us</p>
          <p className="mt-1.5 leading-relaxed text-ink-800 dark:text-ink-200">{customNote}</p>
        </div>
      )}

      {/* Progress + save status + actions */}
      <div className="card mt-8 overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink-200/70 bg-mint-100/40 px-6 py-4 dark:border-ink-800 dark:bg-ink-950/40">
          <div className="flex items-center gap-3">
            <div className="relative h-11 w-11">
              <svg viewBox="0 0 36 36" className="h-11 w-11 -rotate-90">
                <circle cx="18" cy="18" r="15.5" fill="none" strokeWidth="4" className="stroke-ink-200 dark:stroke-ink-800" />
                <circle
                  cx="18" cy="18" r="15.5" fill="none" strokeWidth="4"
                  strokeLinecap="round"
                  strokeDasharray={`${(progress / 100) * 97.4} 97.4`}
                  className="stroke-sage-500 transition-all duration-500"
                />
              </svg>
              <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-ink-800 dark:text-ink-100">
                {progress}%
              </span>
            </div>
            <div>
              <p className="text-sm font-bold text-ink-900 dark:text-ink-100">
                {done.size} of {allSteps.length} steps done
              </p>
              <p className="text-xs text-ink-500 dark:text-ink-400">One step at a time is still progress.</p>
              <p className="mt-1 text-xs text-sage-600 dark:text-mint-300" role="status" aria-live="polite">
                {saveStatus === 'saved'
                  ? '✓ Progress saved on this device'
                  : 'Progress could not be saved on this device.'}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={resetProgress}
              disabled={done.size === 0}
              className="btn-secondary !px-3 !py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
            >
              <RotateCcw className="h-4 w-4" /> Reset progress
            </button>
            <button onClick={copyPlan} className="btn-secondary !px-4 !py-2 text-sm">
              {copied ? <Check className="h-4 w-4 text-sage-500" /> : <Share2 className="h-4 w-4" />}
              {copied ? 'Copied' : 'Copy plan'}
            </button>
          </div>
        </div>

        {/* ── Journey timeline ─────────────────────────────────────── */}
        <div className="relative px-6 py-8 sm:px-10">
          {/* Vertical connector line through the stage nodes */}
          <span
            aria-hidden
            className="absolute left-9 top-10 hidden h-[calc(100%-6rem)] w-px bg-gradient-to-b from-coral-400/50 via-mint-400/50 to-sage-400/50 sm:block"
          />

          {/* Stage 01 - Understand: context, not checkboxes */}
          <section className="relative mb-10">
            <div className="flex items-start gap-5">
              <span className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white font-display text-xs font-bold text-coral-500 ring-2 ring-coral-400 dark:bg-ink-900 dark:text-coral-300">
                01
              </span>
              <div className="card flex-1 p-5">
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blush-100 text-coral-500 dark:bg-coral-500/15 dark:text-coral-300">
                    <Compass className="h-5 w-5" />
                  </span>
                  <div>
                    <h2 className="font-display text-xl font-semibold text-ink-950 dark:text-ink-50">
                      Understand the situation
                    </h2>
                    <p className="mt-1 text-sm text-ink-500 dark:text-ink-400">
                      What you are dealing with, in plain terms.
                    </p>
                  </div>
                </div>
                <p className="mt-4 leading-relaxed text-ink-700 dark:text-ink-200">{situation.blurb}</p>
                {answerEntries.length > 0 && (
                  <dl className="mt-4 grid gap-x-8 gap-y-2 border-t border-dashed border-ink-200 pt-4 dark:border-ink-700 sm:grid-cols-2">
                    {answerEntries.map(([q, a]) => {
                      const question = situation.questions.find((question) => question.id === q);
                      return (
                        <div key={q} className="flex items-baseline justify-between gap-4">
                          <dt className="text-sm text-ink-500 dark:text-ink-400">{question?.label ?? q}</dt>
                          <dd className="text-sm font-semibold text-ink-900 dark:text-ink-100">{a}</dd>
                        </div>
                      );
                    })}
                  </dl>
                )}
              </div>
            </div>
          </section>

          {stages.map((stage) => (
            <section key={stage.key} className="relative mb-10 last:mb-0">
              <div className="flex items-start gap-5">
                <span
                  className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white font-display text-xs font-bold ring-2 dark:bg-ink-900 ${stage.nodeRing} ${stage.accentText}`}
                >
                  {stage.number}
                </span>
                <div className="flex-1">
                  <div className="card p-5 sm:p-6">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex items-start gap-4">
                        <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${stage.accentBg}`}>
                          <stage.icon className="h-6 w-6" />
                        </span>
                        <div>
                          <h2 className="font-display text-xl font-semibold text-ink-950 dark:text-ink-50">
                            {stage.label}
                          </h2>
                          <p className="text-sm text-ink-500 dark:text-ink-400">{stage.tagline}</p>
                        </div>
                      </div>
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ${stage.accentBg}`}
                      >
                        {stage.priority}
                      </span>
                    </div>

                    <ul className="mt-5 space-y-3">
                      {situation.plan[stage.key].map((step) => {
                        const id = getProgressStepId(stage.key, step);
                        const isDone = done.has(id);
                        return (
                          <li key={id}>
                            <button
                              onClick={() => toggle(id)}
                              aria-pressed={isDone}
                              className={`flex w-full items-start gap-3 rounded-xl border p-4 text-left transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-coral-400 ${
                                isDone
                                  ? 'border-sage-400/60 bg-mint-100/70'
                                  : 'border-ink-200/80 bg-white hover:border-coral-300 hover:bg-coral-50/50 dark:border-ink-800 dark:bg-ink-900 dark:hover:border-coral-400'
                              }`}
                            >
                              {isDone ? (
                                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-sage-500 dark:text-sage-300" />
                              ) : (
                                <Circle className="mt-0.5 h-5 w-5 shrink-0 text-ink-300 dark:text-ink-600" />
                              )}
                              <span
                                className={`text-sm leading-relaxed transition-colors sm:text-base ${
                                  isDone ? 'text-ink-400 line-through decoration-sage-400 dark:text-ink-500' : 'text-ink-800 dark:text-ink-200'
                                }`}
                              >
                                {step}
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              </div>
            </section>
          ))}
        </div>
      </div>

      {situation.officialSources && situation.officialSources.length > 0 && (
        <div className="card mt-6 p-6">
          <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-sage-700 dark:text-mint-300">
            <ExternalLink className="h-4 w-4" /> Official sources &amp; live information
          </h3>
          <ul className="mt-3 space-y-2">
            {situation.officialSources.map((src) => (
              <li key={src.url}>
                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-sage-700 hover:text-coral-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-coral-400 dark:text-mint-300 dark:hover:text-coral-300"
                >
                  <ExternalLink className="h-3.5 w-3.5" /> {src.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs leading-relaxed text-ink-500 dark:text-ink-400">
            Use these for verified, live warnings and instructions. This app shows sample
            scenarios only and never generates government alerts. Emergency: call{' '}
            <a href="tel:112" className="inline-flex items-center gap-0.5 font-bold text-coral-600 hover:text-coral-500 dark:text-coral-300">
              <Phone className="h-3 w-3" /> 112
            </a>.
          </p>
        </div>
      )}

      <p className="mt-8 text-center text-xs leading-relaxed text-ink-400 dark:text-ink-500">
        PatchUp provides general guidance, not professional advice. Recovery-plan progress is saved
        locally on this device only; assessment answers are not saved or shared. Emergency contacts are
        India-specific; availability and routing can vary by service and location. When a situation
        involves danger to health, safety, or legal standing, contact the appropriate real-world service.
      </p>
    </main>
  );
}
