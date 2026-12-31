/** The mark: a code bracket (^) and a cursor that together read as "A". Its colours follow the theme; public/logo-mark.svg is the green original. */
export default function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={`shrink-0 ${className}`} fill="none" aria-hidden="true">
      <rect width="64" height="64" rx="13" fill="hsl(var(--logo))" />
      <path d="M14 48 32 15l18 33" stroke="#fff" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M26.5 47.5h11" stroke="hsl(var(--logo-accent))" strokeWidth="7.5" strokeLinecap="round" />
    </svg>
  );
}
