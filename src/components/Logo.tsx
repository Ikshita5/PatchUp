interface LogoProps {
  dark?: boolean;
}

/** Custom mark: two broken halves of a heart stitched back together -
 *  connection, repair, and emotional recovery. */
export function Logo({ dark = false }: LogoProps) {
  return (
    <span className="flex items-center gap-2.5">
      <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden>
        <path
          d="M20 33 C13 27.5, 5.5 21.5, 5.5 14.2 C5.5 9.7, 9 6.5, 13 6.5 C15.8 6.5, 18.4 8, 20 10.4 C21.6 8, 24.2 6.5, 27 6.5 C31 6.5, 34.5 9.7, 34.5 14.2 C34.5 21.5, 27 27.5, 20 33 Z"
          className={dark ? 'fill-lavender-400' : 'fill-plum-600'}
        />
        <line x1="20" y1="4" x2="17.5" y2="13" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" className={dark ? 'text-coral-400' : 'text-coral-400'} />
        <line x1="15.5" y1="15" x2="13" y2="24" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" className="text-coral-400" />
        <line x1="24.5" y1="15" x2="27" y2="24" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" className="text-coral-400" />
        <line x1="19" y1="17.5" x2="21" y2="17.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" className={dark ? 'text-sage-400' : 'text-sage-500'} />
        <line x1="17.5" y1="22" x2="22.5" y2="22" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" className={dark ? 'text-sage-400' : 'text-sage-500'} />
      </svg>
      <span className="font-display text-xl font-semibold tracking-tight">
        <span className={dark ? 'text-ink-50' : 'text-ink-900'}>Patch</span>
        <span className={dark ? 'text-lavender-400' : 'text-plum-600'}>Up</span>
        <span className={`ml-2 hidden align-middle text-xs font-semibold tracking-wide sm:inline ${dark ? 'text-ink-400' : 'text-ink-500'}`}>
          a softer place to land
        </span>
      </span>
    </span>
  );
}
