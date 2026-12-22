import { Moon, Sun } from 'lucide-react';
import { Link } from './Link';
import { Logo } from './Logo';
import type { Theme } from '@/hooks/useTheme';

interface HeaderProps {
  onHome: () => void;
  theme: Theme;
  onToggleTheme: () => void;
}

export function Header({ onHome, theme, onToggleTheme }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-ink-100 bg-lavender-50/80 backdrop-blur-md dark:border-ink-800 dark:bg-ink-950/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="" onClick={onHome} className="transition-opacity hover:opacity-80">
          <Logo dark={theme === 'dark'} />
        </Link>
        <button
          onClick={onToggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-200 bg-white text-ink-600 transition-all hover:border-plum-300 hover:text-plum-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-plum-500 dark:border-ink-700 dark:bg-ink-900 dark:text-ink-300 dark:hover:border-plum-600 dark:hover:text-plum-300"
        >
          {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </button>
      </div>
    </header>
  );
}
