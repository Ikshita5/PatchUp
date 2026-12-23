import { AlertTriangle, X, Phone } from 'lucide-react';

interface UrgentBannerProps {
  message: string;
  onDismiss?: () => void;
}

export function UrgentBanner({ message, onDismiss }: UrgentBannerProps) {
  return (
    <div
      role="alert"
      className="animate-fade-in rounded-2xl border border-coral-500/30 bg-coral-500/5 p-4 text-sm leading-relaxed text-coral-800 shadow-sm dark:border-coral-500/25 dark:bg-coral-500/10 dark:text-coral-200"
    >
      <div className="flex items-start gap-3">
        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-coral-500 dark:text-coral-300" />
        <div className="flex-1">
          <span className="font-bold">Real-world help may be needed. </span>
          {message}
          <p className="mt-2 text-xs font-semibold text-coral-700 dark:text-coral-300">
            In immediate danger? Contact emergency services - call{' '}
            <a href="tel:112" className="inline-flex items-center gap-0.5 rounded bg-white px-1.5 py-0.5 font-bold text-coral-700 shadow-sm hover:text-coral-900 dark:bg-ink-900 dark:text-coral-300">
              <Phone className="h-3 w-3" /> 112
            </a>{' '}
            (India). Do not wait for an online recovery plan.
          </p>
        </div>
        {onDismiss && (
          <button
            onClick={onDismiss}
            aria-label="Dismiss"
            className="rounded-full p-1 text-coral-400 transition-colors hover:bg-coral-500/10 hover:text-coral-600 dark:hover:text-coral-300"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}
