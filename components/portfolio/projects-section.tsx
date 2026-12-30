"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { AppWindow, ArrowRight, ArrowUpRight, Building2, Eye, Gamepad2, GraduationCap, LayoutGrid, LockKeyhole, Smartphone, Store, type LucideIcon } from "lucide-react";
import { useSiteContent } from "@/components/site-content-provider";
import TechBadge from "@/components/portfolio/tech-badge";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import type { Project } from "@/lib/types";

const typeIcons: Record<string, LucideIcon> = { "E-commerce": Store, Marketplace: Store, Education: GraduationCap, Business: Building2, "Web app": AppWindow, "Mobile app": Smartphone, Game: Gamepad2 };
const iconFor = (type: string) => typeIcons[type] || LayoutGrid;
const linkLabel = (project: Project) => project.type === "Game" ? "Play the game" : project.type === "Mobile app" ? "Get the app" : "Visit website";
const isLive = (project: Project) => /^https?:\/\//.test(project.liveUrl || "");

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const Icon = iconFor(project.type);
  const tech = project.technologies || [];
  return (
    <article className="panel reveal lift group flex flex-col overflow-hidden transition-colors hover:border-primary/50">
      <button type="button" onClick={onOpen} aria-label={`${project.title} details`} className="focus-ring relative block aspect-[16/10] w-full overflow-hidden rounded-t-lg bg-muted">
        {project.imageUrl && <Image src={project.imageUrl} alt="" fill sizes="(max-width: 640px) 48vw, (max-width: 1024px) 46vw, 280px" className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]" />}
        <span className="absolute left-2 top-2 hidden items-center sm:inline-flex gap-1.5 rounded-full bg-card/95 px-2.5 py-1 text-xs font-medium"><Icon className="h-3 w-3" />{project.type || "Website"}</span>
        {project.status && <span className={`absolute bottom-1.5 right-1.5 rounded px-1.5 py-0.5 text-[.6875rem] sm:bottom-2 sm:right-2 sm:px-2 sm:py-1 sm:text-xs font-semibold ${project.status === "Live" ? "bg-primary text-primary-foreground" : "bg-card/95 text-foreground"}`}>{project.status}</span>}
      </button>
      <div className="flex flex-1 flex-col p-2.5 sm:p-3.5">
        <h3 className="text-sm font-bold leading-snug sm:text-base">{project.title}</h3>
        <p className="mb-2.5 mt-0.5 flex items-center gap-1 text-xs text-muted-foreground sm:hidden"><Icon className="h-3 w-3 shrink-0" />{project.type || "Website"}</p>
        <p className="mt-1 hidden text-[.8125rem] leading-relaxed text-muted-foreground sm:block">{project.description}</p>
        <div className="mb-3.5 mt-3 hidden flex-wrap gap-1.5 sm:flex">
          {tech.slice(0, 3).map(name => <TechBadge key={name} name={name} compact />)}
          {tech.length > 3 && <span className="px-1 py-0.5 text-xs font-medium text-muted-foreground" title={tech.slice(3).join(", ")}>+{tech.length - 3}</span>}
        </div>
        {isLive(project)
          ? <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-auto h-9 w-full gap-1.5 px-2 text-[.8125rem] sm:text-sm">{linkLabel(project)}<ArrowUpRight /></a>
          : <button type="button" onClick={onOpen} className="btn btn-outline mt-auto h-9 w-full gap-1.5 px-2 text-[.8125rem] sm:text-sm"><Eye />View details</button>}
      </div>
    </article>
  );
}

export default function ProjectsSection({ showHeading = true }: { showHeading?: boolean }) {
  const { projects, home: { work } } = useSiteContent();
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState<Project | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const types = useMemo(() => ["All", ...Array.from(new Set(projects.map(project => project.type).filter(Boolean)))], [projects]);
  const matching = filter === "All" ? projects : projects.filter(project => project.type === filter);
  // The home page keeps to featured work; every filter and the Work page show everything.
  const visible = showHeading && filter === "All" ? projects.filter(project => project.featured).slice(0, 12) : matching;

  function show(project: Project) { setOpen(project); setDialogOpen(true); }

  return (
    <section id="work" className="section">
      <div className="shell">
        {showHeading && <div className="mb-5 flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
          <div><p className="eyebrow">{work.eyebrow}</p><h2 className="title mt-1">{work.title}</h2></div>
          <p className="text-sm text-muted-foreground">{work.description}</p>
        </div>}

        <div className="-mx-4 mb-5 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label="Filter projects">
          {types.map(type => {
            const Icon = iconFor(type);
            return <button key={type} type="button" aria-pressed={filter === type} onClick={() => setFilter(type)} className={`btn h-9 px-3 ${filter === type ? "btn-primary" : "btn-outline font-medium"}`}><Icon />{type}</button>;
          })}
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {visible.map(project => <ProjectCard key={project.id} project={project} onOpen={() => show(project)} />)}
        </div>

        {showHeading && <div className="mt-6 flex justify-center"><Link href="/work" className="btn btn-outline">See all {projects.length} projects<ArrowRight /></Link></div>}
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        {/* Only the middle part scrolls, so the close button and the links stay in reach. On phones it is a bottom sheet. */}
        <DialogContent className="flex max-h-[88dvh] w-[calc(100%-2rem)] max-w-2xl flex-col gap-0 overflow-hidden rounded-lg bg-card p-0 max-sm:bottom-0 max-sm:left-0 max-sm:top-auto max-sm:w-full max-sm:max-w-none max-sm:translate-x-0 max-sm:translate-y-0 max-sm:rounded-b-none max-sm:rounded-t-2xl max-sm:border-x-0 max-sm:border-b-0 max-sm:data-[state=closed]:slide-out-to-bottom max-sm:data-[state=closed]:slide-out-to-left-0 max-sm:data-[state=open]:slide-in-from-bottom max-sm:data-[state=open]:slide-in-from-left-0 [&>button]:right-3 [&>button]:top-3 [&>button]:grid [&>button]:h-10 [&>button]:w-10 [&>button]:place-items-center [&>button]:rounded-lg [&>button]:border [&>button]:border-border [&>button]:bg-card [&>button]:opacity-100">
          {open && <>
            <div className="shrink-0 border-b border-border py-3 pl-4 pr-16 sm:pl-6">
              <p className="text-xs font-semibold text-primary">{[open.type, open.status].filter(Boolean).join(" · ")}</p>
              <DialogTitle className="mt-0.5 text-lg font-bold leading-snug">{open.title}</DialogTitle>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
              <div className="relative aspect-[16/10] border-b border-border bg-muted">{open.imageUrl && <Image src={open.imageUrl} alt={`${open.title} website`} fill sizes="672px" className="object-cover object-top" />}</div>
              <div className="p-4 sm:p-6">
                <DialogDescription className="text-[.9375rem] leading-relaxed text-muted-foreground">{open.longDescription || open.description}</DialogDescription>
                <div className="mt-4 flex flex-wrap gap-2">{(open.technologies || []).map(name => <TechBadge key={name} name={name} />)}</div>
              </div>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2.5 border-t border-border p-3 pb-[max(.75rem,env(safe-area-inset-bottom))] sm:px-6">
              {isLive(open)
                ? <a href={open.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary flex-1 sm:flex-none">{linkLabel(open)}<ArrowUpRight /></a>
                : open.status === "Private" && <span className="inline-flex h-10 items-center gap-2 text-sm text-muted-foreground"><LockKeyhole className="h-4 w-4" />Private client platform</span>}
              <Link href="/contact" className="btn btn-outline flex-1 sm:flex-none">I want this too</Link>
            </div>
          </>}
        </DialogContent>
      </Dialog>
    </section>
  );
}
