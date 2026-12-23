interface LogoProps {
  dark?: boolean;
}

/** Custom mark: two broken halves of a heart stitched back together -
 *  connection, repair, and emotional recovery.
 *  Colours are pinned to the original brand values so the mark stays
 *  visually identical regardless of the surrounding theme palette. */
export function Logo({ dark = false }: LogoProps) {
  return (
    <span className="flex items-center gap-2.5">
      <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden>
        <path
          d="M20 33 C13 27.5, 5.5 21.5, 5.5 14.2 C5.5 9.7, 9 6.5, 13 6.5 C15.8 6.5, 18.4 8, 20 10.4 C21.6 8, 24.2 6.5, 27 6.5 C31 6.5, 34.5 9.7, 34.5 14.2 C34.5 21.5, 27 27.5, 20 33 Z"
          className={dark ? 'fill-[#a99bff]' : 'fill-[#8a4670]'}
        />
        <line x1="20" y1="4" x2="17.5" y2="13" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" className="text-[#fb7a5d]" />
        <line x1="15.5" y1="15" x2="13" y2="24" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" className="text-[#fb7a5d]" />
        <line x1="24.5" y1="15" x2="27" y2="24" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" className="text-[#fb7a5d]" />
        <line x1="19" y1="17.5" x2="21" y2="17.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" className={dark ? 'text-[#33c3ab]' : 'text-[#16a891]'} />
        <line x1="17.5" y1="22" x2="22.5" y2="22" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" className={dark ? 'text-[#33c3ab]' : 'text-[#16a891]'} />
      </svg>
      <span className="font-display text-xl font-semibold tracking-tight">
        <span className={dark ? 'text-[#f7f6f4]' : 'text-[#3a362f]'}>Patch</span>
        <span className={dark ? 'text-[#a99bff]' : 'text-[#8a4670]'}>Up</span>
        <span className={`ml-2 hidden align-middle text-xs font-semibold tracking-wide sm:inline ${dark ? 'text-[#9e9889]' : 'text-[#7d7768]'}`}>
          a softer place to land
        </span>
      </span>
    </span>
  );
}
