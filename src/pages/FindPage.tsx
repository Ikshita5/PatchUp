import { useMemo, useState } from 'react';
import { Search, X, ChevronRight, HelpCircle, AlertTriangle, ArrowLeft } from 'lucide-react';
import { categories, getCategory } from '@/data/categories';
import { searchSituations } from '@/data/situations';
import type { Situation } from '@/types';
import { EmergencyHelp } from '@/components/EmergencyHelp';

interface FindPageProps {
  onSelect: (situation: Situation) => void;
  onCustom: (description: string) => void;
  initialCategory?: string | null;
}

const accentMap: Record<string, string> = {
  indigo: 'bg-plum-50 text-plum-700 group-hover:bg-plum-100 dark:bg-plum-950 dark:text-plum-300 dark:group-hover:bg-plum-900',
  teal: 'bg-sage-50 text-sage-700 group-hover:bg-sage-100 dark:bg-sage-950 dark:text-sage-300 dark:group-hover:bg-sage-900',
  violet: 'bg-lavender-50 text-lavender-700 group-hover:bg-lavender-100 dark:bg-lavender-950 dark:text-lavender-300 dark:group-hover:bg-lavender-900',
  lavender: 'bg-lavender-50 text-lavender-700 group-hover:bg-lavender-100 dark:bg-lavender-950 dark:text-lavender-300 dark:group-hover:bg-lavender-900',
  coral: 'bg-coral-50 text-coral-700 group-hover:bg-coral-100 dark:bg-coral-950 dark:text-coral-300 dark:group-hover:bg-coral-900',
};

export function FindPage({ onSelect, onCustom, initialCategory = null }: FindPageProps) {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string | null>(initialCategory);
  const [showCustom, setShowCustom] = useState(false);
  const [customText, setCustomText] = useState('');

  const results = useMemo(() => searchSituations(query, activeCategory), [query, activeCategory]);

  const hasFilters = query.trim() !== '' || activeCategory !== null;

  const clearAll = () => {
    setQuery('');
    setActiveCategory(null);
  };

  return (
    <main className="mx-auto max-w-6xl animate-fade-in px-4 py-10 sm:px-6 sm:py-14">
      <button
        onClick={() => (window.location.hash = '')}
        className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-500 transition-colors hover:text-plum-700 dark:text-ink-400 dark:hover:text-plum-300"
      >
        <ArrowLeft className="h-4 w-4" /> Back to home
      </button>

      <h1 className="font-display text-4xl font-semibold tracking-tight text-ink-950 dark:text-ink-50 sm:text-5xl">
        What happened?
      </h1>
      <p className="mt-3 max-w-xl text-lg text-ink-600 dark:text-ink-300">
        Search for your situation, or browse the categories. Every plan is three questions away.
      </p>

      <div className="mt-6 rounded-2xl border border-coral-200 bg-coral-50/70 px-5 py-4 dark:border-coral-900 dark:bg-coral-950/40">
        <EmergencyHelp variant="banner" />
      </div>

      <div className="mt-8 space-y-4">
        <div className="relative">
          <Search className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search: fire, tsunami, lost passport, house burning..."
            aria-label="Search situations"
            className="w-full rounded-2xl border border-ink-200 bg-white py-4 pl-14 pr-12 text-base shadow-sm outline-none transition-all focus:border-plum-400 focus:ring-4 focus:ring-plum-100 dark:border-ink-700 dark:bg-ink-900 dark:text-ink-100 dark:placeholder:text-ink-500 dark:focus:border-plum-500 dark:focus:ring-plum-900"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-ink-400 transition-colors hover:bg-ink-100 hover:text-ink-700 dark:hover:bg-ink-800 dark:hover:text-ink-200"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <FilterChip
            label="All situations"
            active={activeCategory === null}
            onClick={() => setActiveCategory(null)}
          />
          {categories.map((cat) => (
            <FilterChip
              key={cat.id}
              label={cat.name}
              active={activeCategory === cat.id}
              onClick={() => setActiveCategory(activeCategory === cat.id ? null : cat.id)}
            />
          ))}
          {hasFilters && (
            <button
              onClick={clearAll}
              className="ml-auto inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold text-ink-500 transition-colors hover:bg-ink-100 hover:text-ink-800 dark:text-ink-400 dark:hover:bg-ink-800 dark:hover:text-ink-100"
            >
              <X className="h-3.5 w-3.5" /> Clear search
            </button>
          )}
        </div>
      </div>

      {results.length > 0 ? (
        <>
          <p className="mt-8 text-sm font-medium text-ink-500 dark:text-ink-400">
            {results.length} {results.length === 1 ? 'situation' : 'situations'}
            {hasFilters ? ' found' : ''}
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((s, i) => {
              const cat = getCategory(s.categoryId);
              return (
                <button
                  key={s.id}
                  onClick={() => onSelect(s)}
                  style={{ animationDelay: `${Math.min(i, 11) * 40}ms` }}
                  className="card card-hover animate-fade-up group flex flex-col p-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-plum-500"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                        accentMap[cat.accent] ?? accentMap.indigo
                      }`}
                    >
                      <cat.icon className="h-5 w-5" />
                    </span>
                    {s.urgentNote && (
                      <span
                        className="inline-flex items-center gap-1 rounded-full bg-coral-50 px-2.5 py-1 text-xs font-semibold text-coral-700 dark:bg-coral-950 dark:text-coral-300"
                        title="This situation may need real-world professional help"
                      >
                        <AlertTriangle className="h-3 w-3" /> Urgent flag
                      </span>
                    )}
                  </div>
                  <h3 className="mt-4 font-bold leading-snug text-ink-900 transition-colors group-hover:text-plum-700 dark:text-ink-100 dark:group-hover:text-plum-300">
                    {s.title}
                  </h3>
                  <p className="mt-1.5 flex-1 text-sm leading-relaxed text-ink-500 dark:text-ink-400">{s.blurb}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-plum-600 dark:text-peach-300">
                    Start the plan
                    <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </button>
              );
            })}
          </div>
        </>
      ) : (
        <div className="card mx-auto mt-10 max-w-lg animate-fade-in p-10 text-center">
          <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-ink-50 text-ink-400 dark:bg-ink-800">
            <Search className="h-7 w-7" />
          </span>
          <h3 className="text-lg font-bold text-ink-900 dark:text-ink-100">No match - but your day still counts</h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-500 dark:text-ink-400">
            We don&apos;t have a ready-made plan for {query ? <span className="font-semibold text-ink-700 dark:text-ink-200">&ldquo;{query}&rdquo;</span> : 'that combination yet'}.
            Try a broader word, a different category, or describe it in your own words below.
          </p>
          <button onClick={clearAll} className="btn-secondary mt-5">
            Clear search & browse all
          </button>
        </div>
      )}

      <div className="mt-12 rounded-2xl border border-dashed border-ink-300 bg-white/60 p-6 text-center dark:border-ink-700 dark:bg-ink-900/60 sm:p-8">
        <span className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-lavender-100 text-lavender-700 dark:bg-lavender-950 dark:text-lavender-300">
          <HelpCircle className="h-6 w-6" />
        </span>
        <h3 className="text-lg font-bold text-ink-900 dark:text-ink-100">Can&apos;t find your situation?</h3>
        <p className="mx-auto mt-1.5 max-w-md text-sm text-ink-500 dark:text-ink-400">
          Describe what happened in your own words and we&apos;ll build you a plan from scratch.
        </p>

        {showCustom ? (
          <form
            className="mx-auto mt-5 max-w-xl space-y-3"
            onSubmit={(e) => {
              e.preventDefault();
              if (customText.trim()) onCustom(customText.trim());
            }}
          >
            <textarea
              value={customText}
              onChange={(e) => setCustomText(e.target.value)}
              rows={3}
              autoFocus
              placeholder="e.g. My car broke down on the way to a job interview and I have no roadside cover..."
              className="w-full rounded-2xl border border-ink-200 bg-white p-4 text-base outline-none transition-all focus:border-plum-400 focus:ring-4 focus:ring-plum-100 dark:border-ink-700 dark:bg-ink-900 dark:text-ink-100 dark:placeholder:text-ink-500 dark:focus:border-plum-500 dark:focus:ring-plum-900"
            />
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setShowCustom(false)} className="btn-secondary !px-5 !py-2.5 text-sm">
                Cancel
              </button>
              <button type="submit" disabled={!customText.trim()} className="btn-primary !px-5 !py-2.5 text-sm disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 disabled:hover:bg-plum-600">
                Build my plan
              </button>
            </div>
          </form>
        ) : (
          <button onClick={() => setShowCustom(true)} className="btn-secondary mt-5">
            Describe my own situation
          </button>
        )}
      </div>
    </main>
  );
}

function FilterChip({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-plum-500 ${
        active ? 'chip-active' : 'chip-inactive'
      }`}
    >
      {label}
    </button>
  );
}
