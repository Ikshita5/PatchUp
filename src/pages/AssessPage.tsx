import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, AlertTriangle, ExternalLink, Check } from 'lucide-react';
import type { Situation, SituationAnswers, AssessmentQuestion } from '@/types';
import { getCategory } from '@/data/categories';
import { UrgentBanner } from '@/components/UrgentBanner';

interface AssessPageProps {
  situation: Situation;
  onComplete: (answers: SituationAnswers) => void;
  onBack: () => void;
}

export function AssessPage({ situation, onComplete, onBack }: AssessPageProps) {
  const [answers, setAnswers] = useState<SituationAnswers>({});
  const [stepIndex, setStepIndex] = useState(0);
  const [showUrgent, setShowUrgent] = useState(true);
  const cat = getCategory(situation.categoryId);

  const questions = situation.questions;
  const current = questions[stepIndex];
  const isLast = stepIndex === questions.length - 1;
  const answered = current ? Boolean(answers[current.id]?.trim()) : false;

  const answeredCount = useMemo(
    () => questions.filter((q) => answers[q.id]?.trim()).length,
    [questions, answers],
  );
  const progress = Math.round((answeredCount / questions.length) * 100);

  const setAnswer = (id: string, value: string) =>
    setAnswers((a) => ({ ...a, [id]: value }));

  const goNext = () => {
    if (!answered) return;
    if (isLast) {
      const allDone = questions.every((q) => answers[q.id]?.trim());
      if (allDone) onComplete(answers);
      return;
    }
    setStepIndex((i) => Math.min(i + 1, questions.length - 1));
  };

  const optionClass = (selected: boolean) =>
    `rounded-xl border px-4 py-3 transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-plum-400 ${
      selected
        ? 'border-plum-500 bg-plum-500/10 text-plum-800 ring-1 ring-plum-500 dark:border-lavender-400 dark:bg-lavender-500/15 dark:text-lavender-200 dark:ring-lavender-400'
        : 'border-ink-200 bg-white text-ink-600 hover:border-plum-400 hover:text-ink-900 dark:border-ink-700 dark:bg-ink-900 dark:text-ink-300 dark:hover:border-plum-500 dark:hover:text-ink-100'
    }`;

  const answerButton = (q: AssessmentQuestion, opt: string, compact = false) => (
    <button
      key={opt}
      type="button"
      onClick={() => setAnswer(q.id, opt)}
      aria-pressed={answers[q.id] === opt}
      className={`${optionClass(answers[q.id] === opt)} ${compact ? 'flex-1 text-sm font-semibold' : 'text-left text-sm font-medium'}`}
    >
      {opt}
    </button>
  );

  return (
    <main className="mx-auto max-w-2xl animate-fade-in px-4 py-10 sm:px-6 sm:py-14">
      <button
        onClick={onBack}
        className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-500 transition-colors hover:text-plum-600 dark:text-ink-400 dark:hover:text-plum-300"
      >
        <ArrowLeft className="h-4 w-4" /> All situations
      </button>

      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-plum-500/15 text-plum-600 dark:bg-plum-500/20 dark:text-plum-300">
          <cat.icon className="h-5 w-5" />
        </span>
        <span className="text-sm font-semibold uppercase tracking-wide text-ink-500 dark:text-ink-400">{cat.name}</span>
      </div>

      <h1 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight text-ink-950 dark:text-ink-50 sm:text-4xl">
        {situation.title}
      </h1>
      <p className="mt-3 text-lg leading-relaxed text-ink-600 dark:text-ink-300">{situation.blurb}</p>

      {situation.urgentNote && showUrgent && (
        <div className="mt-6">
          <UrgentBanner message={situation.urgentNote} onDismiss={() => setShowUrgent(false)} />
        </div>
      )}

      {situation.officialSources && situation.officialSources.length > 0 && (
        <div className="mt-6 rounded-2xl border border-lavender-500/30 bg-lavender-500/5 p-5 dark:border-lavender-500/25 dark:bg-lavender-500/10">
          <p className="text-xs font-bold uppercase tracking-wide text-lavender-800 dark:text-lavender-300">
            Official sources for this situation
          </p>
          <ul className="mt-2 space-y-1.5">
            {situation.officialSources.map((src) => (
              <li key={src.url}>
                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-lavender-800 hover:text-plum-800 dark:text-lavender-200 dark:hover:text-plum-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-plum-400"
                >
                  <ExternalLink className="h-3.5 w-3.5" /> {src.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-xs text-ink-500 dark:text-ink-400">
            These pages carry verified, live government information. This app shows sample
            scenarios only and never generates alerts.
          </p>
        </div>
      )}

      <div className="card mt-8 p-6 sm:p-8">
        {/* Progress */}
        <div className="mb-8">
          <div className="mb-2 flex items-center justify-between text-xs font-semibold uppercase tracking-wide text-ink-500 dark:text-ink-400">
            <span>
              Question {stepIndex + 1} of {questions.length}
            </span>
            <span>{answeredCount} of {questions.length} answered</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-ink-200/70 dark:bg-ink-800" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
            <div
              className="h-full rounded-full bg-gradient-to-r from-plum-500 to-lavender-400 transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="mt-3 flex gap-1.5">
            {questions.map((q, i) => {
              const state = answers[q.id]?.trim() ? 'done' : i === stepIndex ? 'current' : 'upcoming';
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setStepIndex(i)}
                  aria-label={`Go to question ${i + 1}`}
                  className={`h-1.5 flex-1 rounded-full transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-plum-400 ${
                    state === 'done'
                      ? 'bg-sage-400'
                      : state === 'current'
                        ? 'bg-plum-500'
                        : 'bg-ink-200 dark:bg-ink-700'
                  }`}
                />
              );
            })}
          </div>
        </div>

        {current && (
          <fieldset key={current.id} className="animate-fade-in">
            <legend className="mb-4 flex items-baseline gap-2 text-lg font-semibold text-ink-900 dark:text-ink-100">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-plum-500/15 text-xs font-bold text-plum-700 dark:bg-plum-500/20 dark:text-plum-300">
                {stepIndex + 1}
              </span>
              {current.label}
            </legend>

            {current.type === 'yesno' && (
              <div className="flex gap-2">
                {['Yes', 'No'].map((opt) => answerButton(current, opt, true))}
              </div>
            )}

            {current.type === 'choice' && (
              <div className="grid gap-2 sm:grid-cols-2">
                {current.options?.map((opt) => answerButton(current, opt))}
              </div>
            )}

            {current.type === 'text' && (
              <textarea
                rows={3}
                value={answers[current.id] ?? ''}
                onChange={(e) => setAnswer(current.id, e.target.value)}
                placeholder="A sentence or two is plenty..."
                className="w-full rounded-xl border border-ink-200 bg-white p-4 text-sm outline-none transition-all focus:border-plum-400 focus:ring-4 focus:ring-plum-500/15 dark:border-ink-700 dark:bg-ink-900 dark:text-ink-100 dark:placeholder:text-ink-500 dark:focus:border-plum-500 dark:focus:ring-plum-500/20"
              />
            )}
          </fieldset>
        )}

        <div className="mt-8 flex items-center justify-between gap-4 border-t border-ink-200/70 pt-6 dark:border-ink-800">
          <button
            type="button"
            onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
            disabled={stepIndex === 0}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-500 transition-colors hover:text-plum-600 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:text-ink-500 dark:text-ink-400 dark:hover:text-plum-300"
          >
            <ArrowLeft className="h-4 w-4" /> Back
          </button>
          <div className="flex items-center gap-3">
            <p className="hidden items-center gap-1.5 text-xs text-ink-400 dark:text-ink-500 sm:flex">
              <AlertTriangle className="h-3.5 w-3.5" />
              Nothing is stored or sent anywhere.
            </p>
            <button
              type="button"
              onClick={goNext}
              disabled={!answered}
              className="btn-primary !px-6 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 disabled:hover:bg-plum-600 disabled:hover:shadow-sm"
            >
              {isLast ? (
                <>
                  Build my plan <Check className="h-5 w-5" />
                </>
              ) : (
                <>
                  Continue <ArrowRight className="h-5 w-5" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
