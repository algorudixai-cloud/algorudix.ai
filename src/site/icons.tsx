// The few icons the interface needs (24 x 24, 2px strokes), and the Algorudix mark.
const PATHS = {
  check: 'M5 12.5l4.5 4.5L19 7',
  menu: 'M4 7h16M4 12h16M4 17h16',
  sun: 'M12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8zM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4',
  moon: 'M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z',
} as const;

export type IconName = keyof typeof PATHS;

export function Icon({ name, className = 'icon', title }: { name: IconName; className?: string; title?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={title ? undefined : true} role={title ? 'img' : undefined} aria-label={title}>
      <path d={PATHS[name]} />
    </svg>
  );
}

/** One line that draws an "A" and loops back into itself. */
export const MARK_PATH = 'M9 54 26.5 13.5Q32 3 37.5 13.5L52 46Q56 56 46.5 54.5L20 40';

export function Mark({ className = 'mark' }: { className?: string }) {
  return (
    <svg className={className} viewBox="3 3 57 57" aria-hidden="true">
      <path d={MARK_PATH} fill="none" stroke="currentColor" strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
