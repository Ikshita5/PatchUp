import { useEffect, useState } from 'react';
import { Header } from '@/components/Header';
import { HomePage } from '@/pages/HomePage';
import { FindPage } from '@/pages/FindPage';
import { AssessPage } from '@/pages/AssessPage';
import { PlanPage } from '@/pages/PlanPage';
import { situations, customSituation } from '@/data/situations';
import { useTheme } from '@/hooks/useTheme';
import type { Situation, SituationAnswers } from '@/types';

type Route =
  | { page: 'home' }
  | { page: 'find' }
  | { page: 'assess'; situation: Situation }
  | { page: 'plan'; situation: Situation; answers: SituationAnswers; customNote?: string };

function parseHash(): Route {
  const hash = window.location.hash;
  const situationMatch = hash.match(/^#\/situation\/([a-z0-9-]+)/);
  if (situationMatch) {
    const situation = situations.find((s) => s.id === situationMatch[1]);
    if (situation) return { page: 'assess', situation };
  }
  if (hash.startsWith('#/find')) return { page: 'find' };
  return { page: 'home' };
}

function parseHashCategory(): string | null {
  const match = window.location.hash.match(/[?&]category=([a-z-]+)/);
  return match ? match[1] : null;
}

function parseHashQuery(): string {
  const match = window.location.hash.match(/[?&]q=([^&]+)/);
  return match ? decodeURIComponent(match[1].replace(/\+/g, ' ')) : '';
}

function App() {
  const [route, setRoute] = useState<Route>(parseHash);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onHashChange = () => setRoute(parseHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const { hash } = window.location;
    // Section anchors (#how-it-works, #resources) scroll to the section
    // instead of jumping to the top of the page.
    if (hash && !hash.startsWith('#/')) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo({ top: 0 });
  }, [route]);

  const goHome = () => {
    window.location.hash = '';
    setRoute({ page: 'home' });
  };

  const handleSelect = (situation: Situation) => setRoute({ page: 'assess', situation });

  const handleCustom = (description: string) => {
    setRoute({ page: 'plan', situation: customSituation, answers: {}, customNote: description });
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header onHome={goHome} theme={theme} onToggleTheme={toggleTheme} />
      <div className="flex-1">
        {route.page === 'home' && <HomePage />}
        {route.page === 'find' && (
          <FindPage
            key={window.location.hash}
            onSelect={handleSelect}
            onCustom={handleCustom}
            initialCategory={parseHashCategory()}
            initialQuery={parseHashQuery()}
          />
        )}
        {route.page === 'assess' && (
          <AssessPage
            situation={route.situation}
            onComplete={(answers) => setRoute({ page: 'plan', situation: route.situation, answers })}
            onBack={() => setRoute({ page: 'find' })}
          />
        )}
        {route.page === 'plan' && (
          <PlanPage
            situation={route.situation}
            answers={route.answers}
            customNote={route.customNote}
            onBack={() => setRoute({ page: 'assess', situation: route.situation })}
            onRestart={() => {
              window.location.hash = '#/find';
              setRoute({ page: 'find' });
            }}
          />
        )}
      </div>
      <footer className="border-t border-ink-200/70 bg-white/70 dark:border-ink-800 dark:bg-ink-950/70">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-8 text-sm text-ink-500 sm:flex-row sm:px-6">
          <p>
            <span className="font-bold text-ink-800 dark:text-ink-100">PatchUp</span> - PatchUp - a prototype providing sample guidance. Recovery-plan progress is saved locally on this device only; assessment answers are not saved or shared. Emergency contacts are India-specific.
          </p>
          <p>In an emergency, call 112 or your local emergency services.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
