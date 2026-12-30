import { techIcons } from "@/lib/tech-icons";

const aliases: Record<string, string> = {
  "React.js": "React", "Nuxt.js": "Nuxt", "Vue": "Vue.js", "React Query": "TanStack Query", "Tanstack Query": "TanStack Query",
  "SCSS": "Sass", "Tailwind": "Tailwind CSS", "Motion": "Framer Motion", "Jetpack Compose": "Android", "Redux Authentication": "Redux",
};

/** Dark or very light brand marks would vanish on one of the themes, so those use the text colour. */
function readable(color: string) {
  const [r, g, b] = [1, 3, 5].map(start => parseInt(color.slice(start, start + 2), 16));
  const luminance = (r * 299 + g * 587 + b * 114) / 1000;
  return luminance > 60 && luminance < 215 ? color : "currentColor";
}

export function TechLogo({ name, className = "h-4 w-4" }: { name: string; className?: string }) {
  const icon = techIcons[aliases[name] || name];
  if (!icon) return null;
  return <svg viewBox="0 0 24 24" className={`shrink-0 ${className}`} fill={readable(icon.color)} aria-hidden="true"><path d={icon.path} /></svg>;
}

/** A skill with a large logo, for the skills section. */
export function TechTile({ name }: { name: string }) {
  const known = Boolean(techIcons[aliases[name] || name]);
  return (
    <li className="group/tile flex min-w-0 flex-col items-center gap-2 text-center">
      <span className="grid h-12 w-12 place-items-center rounded-lg border border-border bg-background transition sm:h-14 sm:w-14 duration-300 group-hover/tile:-translate-y-1 group-hover/tile:border-primary/50">
        {known ? <TechLogo name={name} className="h-6 w-6 sm:h-7 sm:w-7" /> : <span className="text-lg font-bold text-primary" aria-hidden="true">{name.charAt(0)}</span>}
      </span>
      <span className="w-full break-words text-xs font-medium leading-tight">{name}</span>
    </li>
  );
}

/** The small form, used on project cards and in the dashboard: logo plus name. */
export default function TechBadge({ name, compact = false }: { name: string; compact?: boolean }) {
  return (
    <span className={`inline-flex items-center rounded-full border border-border bg-card font-medium text-foreground ${compact ? "gap-1.5 px-2 py-0.5 text-xs" : "gap-2 px-3 py-1.5 text-[.8125rem]"}`}>
      <TechLogo name={name} className={compact ? "h-3 w-3" : "h-4 w-4"} />{name}
    </span>
  );
}
