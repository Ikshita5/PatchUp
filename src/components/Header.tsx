import { Moon, Sun } from 'lucide-react';
import { Link } from './Link';
import { Logo } from './Logo';
import type { Theme } from '@/hooks/useTheme';

interface HeaderProps {
  onHome: () => void;
  theme: Theme;
  onToggleTheme: () => void;
}

const navItems = [
  { label: 'Find Your Situation', href: '#/find' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Resources', href: '#resources' },
];

export function Header({ onHome, theme, onToggleTheme }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-ink-200/70 bg-ink-50/80 backdrop-blur-md dark:border-ink-800 dark:bg-ink-950/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="" onClick={onHome} className="transition-opacity hover:opacity-80">
          <Logo dark={theme === 'dark'} />
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-ink-600 transition-colors hover:bg-plum-500/10 hover:text-plum-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-plum-400 dark:text-ink-300 dark:hover:bg-plum-400/10 dark:hover:text-plum-300"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-200 bg-white text-ink-600 transition-all hover:border-plum-400 hover:text-plum-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-plum-400 dark:border-ink-700 dark:bg-ink-900 dark:text-ink-300 dark:hover:border-plum-500 dark:hover:text-plum-300"
          >
            {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      <nav
        className="border-t border-ink-200/70 px-4 py-2 dark:border-ink-800 md:hidden"
        aria-label="Mobile navigation"
      >
        <div className="flex items-center gap-1 overflow-x-auto">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-medium text-ink-600 transition-colors hover:bg-plum-500/10 hover:text-plum-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-plum-400 dark:text-ink-300 dark:hover:bg-plum-400/10 dark:hover:text-plum-300"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
