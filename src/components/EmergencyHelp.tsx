import { Siren, Phone, ExternalLink, ShieldAlert, Info } from 'lucide-react';

interface EmergencyHelpProps {
  variant?: 'banner' | 'panel';
}

const helplines = [
  { number: '112', service: 'Integrated Emergency Response', primary: true },
  { number: '101', service: 'Fire and Rescue' },
  { number: '102', service: 'National Ambulance Service' },
  { number: '100', service: 'Police' },
  { number: '1930', service: 'Cyber Financial Fraud' },
  { number: '1906', service: 'LPG Gas Leakage' },
  { number: '1098', service: 'Child Helpline' },
  { number: '181', service: 'Women Helpline' },
  { number: '1070', service: 'Relief Commissioner for Natural Calamities' },
];

const officialLinks = [
  { url: 'https://www.india.gov.in/directory/helpline', label: 'India.gov.in helpline directory' },
  { url: 'https://sachet.ndma.gov.in/HelpDesk', label: 'NDMA SACHET help desk' },
];

export function EmergencyHelp({ variant = 'panel' }: EmergencyHelpProps) {
  if (variant === 'banner') {
    return (
      <div
        role="alert"
        className="rounded-2xl border border-coral-300/70 bg-coral-50/80 p-5 dark:border-coral-500/40 dark:bg-coral-500/10"
      >
        <div className="flex items-start gap-4">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-coral-400 text-white shadow-md shadow-coral-400/30">
            <Siren className="h-6 w-6" />
          </span>
          <div className="flex-1">
            <p className="font-bold leading-snug text-coral-800 dark:text-coral-200">
              In immediate danger? Contact emergency services. Do not wait for an online recovery plan.
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-coral-700/90 dark:text-coral-200/80">
              Call <a href="tel:112" className="font-bold underline decoration-coral-300 underline-offset-2 hover:text-coral-500 dark:text-coral-300">112</a> (India&apos;s integrated emergency number) or your local emergency services right away.
            </p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-xs">
              <a
                href="https://www.india.gov.in/directory/helpline"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-plum-700 hover:text-coral-500 dark:text-ink-300 dark:hover:text-coral-300"
              >
                Official helpline directory <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href="https://sachet.ndma.gov.in/HelpDesk"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-plum-700 hover:text-coral-500 dark:text-ink-300 dark:hover:text-coral-300"
              >
                NDMA SACHET (disaster contacts) <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <section
      aria-labelledby="emergency-heading"
      className="overflow-hidden rounded-2xl border border-coral-300/70 bg-white/90 shadow-lg shadow-coral-400/10 dark:border-coral-500/40 dark:bg-ink-900/85"
    >
      <div className="bg-gradient-to-r from-coral-500 to-coral-400 px-6 py-5 sm:px-8">
        <div className="flex items-start gap-4">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/20 text-white">
            <Siren className="h-6 w-6" />
          </span>
          <div>
            <h2 id="emergency-heading" className="font-display text-xl font-semibold text-white sm:text-2xl">
              In immediate danger? Contact emergency services. Do not wait for an online recovery plan.
            </h2>
            <a
              href="tel:112"
              className="mt-3 inline-flex items-center gap-3 rounded-xl bg-white px-5 py-3 font-bold text-coral-600 shadow-md transition-transform hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <Phone className="h-5 w-5" />
              <span>
                Call <span className="text-2xl tracking-wide">112</span>
                <span className="ml-2 text-xs font-semibold uppercase tracking-wide text-coral-400">
                  India · Integrated Emergency Response
                </span>
              </span>
            </a>
          </div>
        </div>
      </div>

      <div className="px-6 py-6 sm:px-8">
        <h3 className="text-sm font-bold uppercase tracking-wide text-ink-700 dark:text-ink-300">
          Other Emergency Helplines in India
        </h3>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {helplines
            .filter((h) => !h.primary)
            .map((h) => (
              <li key={h.number}>
                <a
                  href={`tel:${h.number}`}
                  className="group flex items-center gap-3 rounded-xl border border-ink-200/80 bg-mint-100/50 px-4 py-3 transition-all hover:border-coral-300 hover:bg-coral-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-coral-400 dark:border-ink-700 dark:bg-ink-950/40"
                >
                  <span className="w-12 shrink-0 text-lg font-bold tracking-wide text-coral-600 dark:text-coral-300">
                    {h.number}
                  </span>
                  <span className="text-sm font-medium leading-snug text-ink-800 dark:text-ink-200">{h.service}</span>
                  <Phone className="ml-auto h-3.5 w-3.5 shrink-0 text-ink-300 transition-colors group-hover:text-coral-500 dark:text-ink-600" />
                </a>
              </li>
            ))}
        </ul>

        <div className="mt-6 rounded-xl border border-coral-200 bg-coral-50/60 px-4 py-3 dark:border-coral-500/30 dark:bg-coral-500/10">
          <p className="flex items-start gap-2 text-xs leading-relaxed text-coral-800 dark:text-coral-200">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-coral-500 dark:text-coral-300" />
            Availability and routing can vary by service and location. For state and district
            disaster contacts, refer to the official NDMA SACHET directory. This list does not
            cover every local emergency contact in India - verify locally where possible.
          </p>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-ink-500 dark:text-ink-400">
            <ShieldAlert className="h-4 w-4 text-plum-600 dark:text-plum-300" /> Official resources
          </span>
          {officialLinks.map((l) => (
            <a
              key={l.url}
              href={l.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-plum-700 hover:text-coral-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-coral-400 dark:text-ink-300 dark:hover:text-coral-300"
            >
              {l.label} <ExternalLink className="h-3.5 w-3.5" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
