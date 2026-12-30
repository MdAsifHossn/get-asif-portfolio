/** The mark: a code bracket (^) and a cursor that together read as "A". Keep in step with public/logo-mark.svg. */
export default function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={`shrink-0 ${className}`} fill="none" aria-hidden="true">
      <rect width="64" height="64" rx="13" fill="#186851" />
      <path d="M14 48 32 15l18 33" stroke="#fff" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M26.5 47.5h11" stroke="#8FE3BC" strokeWidth="7.5" strokeLinecap="round" />
    </svg>
  );
}
