/**
 * The page container, shared by the header and every page section, so all
 * edges line up. Change the width or side padding here only.
 * (max-w-4xl = 896px including the padding; long text blocks inside it are
 * capped with max-w-prose where needed.)
 */
export const container = 'mx-auto w-full max-w-4xl px-6 md:px-12';

/**
 * Card surface shared by the Projects and Certificates cards (radius, border,
 * background, hover shadow), so the two sections always match.
 * cardLift adds the 2px hover lift for clickable cards (off with reduced motion).
 */
export const cardSurface =
  'rounded-2xl border border-line bg-surface transition duration-200 ease-out dark:border-white/10 dark:bg-white/[0.03]';
export const cardHover = 'hover:shadow-lg hover:shadow-black/10 dark:hover:border-white/20 dark:hover:shadow-black/40';
export const cardLift = 'motion-safe:hover:-translate-y-0.5';

/**
 * Navbar controls (section links, theme toggle, language trigger): one
 * system, so hover / active / focus look the same everywhere. The rest state
 * has a transparent background and the weight never changes, so nothing
 * shifts. Active (aria-current) is a soft primary tint; hovering it only
 * brightens the tint.
 */
export const navItem = [
  'inline-flex h-9 cursor-pointer items-center rounded-lg text-sm font-medium text-fg-2 transition-[color,background-color,transform] duration-150',
  'hover:bg-black/5 hover:text-fg dark:hover:bg-white/5',
  'aria-[current=true]:bg-primary/10 aria-[current=true]:text-link aria-[current=true]:hover:bg-primary/15',
  'focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:outline-none',
  'motion-safe:active:scale-[0.97]',
].join(' ');

/** The navbar's translucent, blurred surface (also used by its dropdowns). */
export const navSurface = 'bg-header backdrop-blur-md dark:backdrop-blur-lg';
