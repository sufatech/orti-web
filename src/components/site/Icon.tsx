/** An icon from the sprite below, sized and coloured by its container's CSS. */
export function Icon({ id }: { id: string }) {
  return (
    <svg aria-hidden="true">
      <use href={`#i-${id}`} />
    </svg>
  );
}

/** The icon sprite, rendered once per page by the marketing layout. */
export function Sprite() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <symbol id="i-pro" viewBox="0 0 24 24" fill="currentColor">
        <path d="M9,4Q10.44,11.56 18,13Q10.44,14.44 9,22Q7.56,14.44 0,13Q7.56,11.56 9,4Z" />
        <path d="M19,0.5Q19.72,4.28 23.5,5Q19.72,5.72 19,9.5Q18.28,5.72 14.5,5Q18.28,4.28 19,0.5Z" />
        <path d="M19,15.5Q19.56,18.44 22.5,19Q19.56,19.56 19,22.5Q18.44,19.56 15.5,19Q18.44,18.44 19,15.5Z" />
      </symbol>
      <symbol id="i-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12.5l4.5 4.5L19 7.5" />
      </symbol>
      <symbol id="i-x" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
        <path d="M6 6l12 12M18 6L6 18" />
      </symbol>
      <symbol id="i-signal" viewBox="0 0 24 24" fill="currentColor">
        <rect x="2" y="15" width="4" height="6" rx="1" />
        <rect x="8" y="11" width="4" height="10" rx="1" />
        <rect x="14" y="7" width="4" height="14" rx="1" />
        <rect x="20" y="3" width="4" height="18" rx="1" />
      </symbol>
      <symbol id="i-wifi" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round">
        <path d="M2.5 9.5a14 14 0 0 1 19 0M6 13.5a9 9 0 0 1 12 0M9.5 17.3a4 4 0 0 1 5 0" />
        <circle cx="12" cy="20.5" r="1" fill="currentColor" />
      </symbol>
      <symbol id="i-wifi-off" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
        <path d="M2.5 9.5a14 14 0 0 1 19 0M6 13.5a9 9 0 0 1 12 0M9.5 17.3a4 4 0 0 1 5 0M4 3l16 19" />
      </symbol>
      <symbol id="i-battery" viewBox="0 0 30 24" fill="none" stroke="currentColor">
        <rect x="1" y="6.5" width="24" height="11" rx="3.5" strokeWidth="1.4" opacity=".5" />
        <rect x="3" y="8.5" width="20" height="7" rx="2" fill="currentColor" stroke="none" />
        <path d="M27.5 10.5v3" strokeWidth="2" strokeLinecap="round" opacity=".5" />
      </symbol>
      <symbol id="i-plane" viewBox="0 0 24 24" fill="currentColor">
        <path d="M21.5 15.2v-2l-7.8-4.9V4.2a1.7 1.7 0 0 0-3.4 0v4.1l-7.8 4.9v2l7.8-2.5v4.6L8 18.9v1.6l4-1.1 4 1.1v-1.6l-2.3-1.6v-4.6z" />
      </symbol>
      <symbol id="i-food" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 3v6a2.5 2.5 0 0 0 5 0V3M8.5 3v18M17 21V3c-2 1.5-3 4.5-3 9h3" />
      </symbol>
      <symbol id="i-basket" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3.5 10h17l-1.7 9.5H5.2zM8 10l4-6 4 6" />
      </symbol>
      <symbol id="i-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 12h15M13.5 6.5L19 12l-5.5 5.5" />
      </symbol>
      <symbol id="i-apple" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />
      </symbol>
      <symbol id="i-play" viewBox="0 0 24 24" fill="currentColor">
        <path d="M4.5 3.2v17.6c0 .8.86 1.3 1.55.9l15-8.8c.68-.4.68-1.4 0-1.8l-15-8.8c-.69-.4-1.55.1-1.55.9z" />
      </symbol>
    </svg>
  );
}
