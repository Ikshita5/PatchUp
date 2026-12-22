import { useState } from 'react';
import { ArrowLeft, ArrowRight, ListChecks, AlertTriangle, ExternalLink } from 'lucide-react';
import type { Situation, SituationAnswers } from '@/types';
import { getCategory } from '@/data/categories';
import { UrgentBanner } from '@/components/UrgentBanner';

interface AssessPageProps {
  situation: Situation;
  onComplete: (answers: SituationAnswers) => void;
  onBack: () => void;
}

export function AssessPage({ situation, onComplete, onBack }: AssessPageProps) {
  const [answers, setAnswers] = useState<SituationAnswers>({});
  const [showUrgent, setShowUrgent] = useState(true);
  const cat = getCategory(situation.categoryId);

  const answeredAll = situation.questions.every((q) => answers[q.id]?.trim());

  const optionClass = (selected: boolean) =>
    `rounded-xl border px-4 py-3 transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-plum-500 ${
      selected
        ? 'border-plum-500 bg-plum-50 text-plum-800 ring-1 ring-plum-500 dark:bg-plum-950 dark:text-plum-200'
        : 'border-ink-200 bg-white text-ink-600 hover:border-plum-300 hover:text-ink-900 dark:border-ink-700 dark:bg-ink-900 dark:text-ink-300 dark:hover:border-plum-600 dark:hover:text-ink-100'
    }`;

  return (
    <main className="mx-auto max-w-2xl animate-fade-in px-4 py-10 sm:px-6 sm:py-14">
      <button
        onClick={onBack}
        className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-500 transition-colors hover:text-plum-700 dark:text-ink-400 dark:hover:text-plum-300"
      >
        <ArrowLeft className="h-4 w-4" /> All situations
      </button>

      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-plum-50 text-plum-600 dark:bg-plum-950 dark:text-plum-300">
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
        <div className="mt-6 rounded-2xl border border-lavender-200 bg-lavender-50/70 p-5 dark:border-lavender-900 dark:bg-lavender-950/40">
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
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-lavender-800 hover:text-plum-800 dark:text-lavender-200 dark:hover:text-plum-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-plum-500"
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
        <div className="mb-6 flex items-center gap-2.5">
          <ListChecks className="h-5 w-5 text-sage-600 dark:text-sage-300" />
          <h2 className="text-lg font-bold text-ink-900 dark:text-ink-100">Three quick questions</h2>
        </div>

        <form
          className="space-y-7"
          onSubmit={(e) => {
            e.preventDefault();
            if (answeredAll) onComplete(answers);
          }}
        >
          {situation.questions.map((q, qi) => (
            <fieldset key={q.id}>
              <legend className="mb-3 flex items-baseline gap-2 text-base font-semibold text-ink-900 dark:text-ink-100">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-plum-50 text-xs font-bold text-plum-700 dark:bg-plum-950 dark:text-plum-300">
                  {qi + 1}
                </span>
                {q.label}
              </legend>

              {q.type === 'yesno' && (
                <div className="flex gap-2">
                  {['Yes', 'No'].map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setAnswers((a) => ({ ...a, [q.id]: opt }))}
                      aria-pressed={answers[q.id] === opt}
                      className={`flex-1 ${optionClass(answers[q.id] === opt)} text-sm font-semibold`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              )}

              {q.type === 'choice' && (
                <div className="grid gap-2 sm:grid-cols-2">
                  {q.options?.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setAnswers((a) => ({ ...a, [q.id]: opt }))}
                      aria-pressed={answers[q.id] === opt}
                      className={`${optionClass(answers[q.id] === opt)} text-left text-sm font-medium`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              )}

              {q.type === 'text' && (
                <textarea
                  rows={3}
                  value={answers[q.id] ?? ''}
                  onChange={(e) => setAnswers((a) => ({ ...a, [q.id]: e.target.value }))}
                  placeholder="A sentence or two is plenty..."
                  className="w-full rounded-xl border border-ink-200 bg-white p-4 text-sm outline-none transition-all focus:border-plum-400 focus:ring-4 focus:ring-plum-100 dark:border-ink-700 dark:bg-ink-900 dark:text-ink-100 dark:placeholder:text-ink-500 dark:focus:border-plum-500 dark:focus:ring-plum-900"
                />
              )}
            </fieldset>
          ))}

          <div className="flex items-center justify-between gap-4 border-t border-ink-100 pt-6 dark:border-ink-800">
            <p className="flex items-center gap-1.5 text-xs text-ink-400 dark:text-ink-500">
              <AlertTriangle className="h-3.5 w-3.5" />
              Nothing is stored or sent anywhere.
            </p>
            <button
              type="submit"
              disabled={!answeredAll}
              className="btn-primary !px-6 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 disabled:hover:bg-plum-600 disabled:hover:shadow-sm"
            >
              Build my plan
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
