"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Check, FileText, LayoutGrid } from "lucide-react";
import { useSiteContent } from "@/components/site-content-provider";

function Showcase() {
  const { projects } = useSiteContent();
  const featured = projects.filter(project => project.featured && project.imageUrl);
  const slides = (featured.length ? featured : projects).slice(0, 6);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || slides.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setActive(index => (index + 1) % slides.length), 4500);
    return () => clearInterval(timer);
  }, [paused, slides.length]);

  const current = slides[active];
  if (!current) return null;
  const host = (current.status === "Live" && current.type !== "Mobile app" && !/chatgpt\.site/.test(current.liveUrl) && /^https?:\/\/(?:www\.)?([^/]+)/.exec(current.liveUrl || "")?.[1]) || current.title;

  return (
    <div className="panel overflow-hidden shadow-[0_18px_40px_-24px_hsl(var(--foreground)/.45)]" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <div className="flex h-9 items-center gap-3 border-b border-border px-3">
        <span className="flex gap-1.5" aria-hidden="true">{[0, 1, 2].map(dot => <span key={dot} className="h-2 w-2 rounded-full bg-border" />)}</span>
        <span className="min-w-0 flex-1 truncate rounded bg-muted px-3 py-0.5 text-center text-xs text-muted-foreground">{host}</span>
      </div>
      <div className="relative aspect-[16/10] bg-muted">
        {slides.map((project, index) => (
          <Image key={project.id} src={project.imageUrl} alt={index === active ? `${project.title} website` : ""} fill priority={index === 0} sizes="(max-width: 1024px) 94vw, 600px" className={`object-cover object-top transition-opacity duration-700 ${index === active ? "opacity-100" : "opacity-0"}`} />
        ))}
      </div>
      <div className="flex items-center justify-between gap-3 border-t border-border px-4 py-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-bold">{current.title}</p>
          <p className="truncate text-xs text-muted-foreground">{current.type}</p>
        </div>
        <div className="flex items-center">
          {slides.map((project, index) => (
            <button key={project.id} type="button" onClick={() => setActive(index)} aria-label={`Show ${project.title}`} aria-current={index === active} className="focus-ring grid h-6 place-items-center rounded px-[3px]">
              <span className={`h-1.5 rounded-full transition-all ${index === active ? "w-5 bg-primary" : "w-1.5 bg-muted-foreground/40"}`} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Shows the words one after another. They share one grid cell, so the heading never changes size. */
function RotatingWords({ words }: { words: string[] }) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    if (words.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setActive(index => (index + 1) % words.length), 2600);
    return () => clearInterval(timer);
  }, [words.length]);
  return (
    <span className="-mb-[.12em] inline-grid overflow-hidden pb-[.12em] align-baseline text-primary">
      {words.map((word, index) => {
        const state = index === active ? "" : index === (active - 1 + words.length) % words.length ? "-translate-y-full opacity-0" : "translate-y-full opacity-0";
        return <span key={word} className={`col-start-1 row-start-1 transition duration-500 ease-out ${state}`}>{word}</span>;
      })}
    </span>
  );
}

export default function HeroSection() {
  const { home: { hero } } = useSiteContent();
  const words = hero.rotatingWords.filter(Boolean);
  return (
    <section className="hero-glow">
      <div className="shell grid items-center gap-8 py-8 sm:py-12 lg:grid-cols-[1fr_1.12fr] lg:gap-12">
        <div>
          <p className="rise inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-[.8125rem] font-semibold text-primary"><span className="pulse-dot" aria-hidden="true" />{hero.eyebrow}</p>
          <h1 className="rise rise-1 mt-3 text-[1.75rem] font-bold leading-[1.18] tracking-tight sm:text-4xl" style={{ textWrap: "balance" } as React.CSSProperties}>
            {words.length ? <>
              {/* Search engines and screen readers get one steady sentence. */}
              <span className="sr-only">{hero.title} {hero.accent}</span>
              <span aria-hidden="true"><span className="block">{hero.rotatingStart} <RotatingWords words={words} /></span>{hero.accent}</span>
            </> : <>{hero.title} <span className="text-primary">{hero.accent}</span></>}
          </h1>
          <p className="rise rise-2 lede mt-4 max-w-md sm:text-base">{hero.description}</p>
          <div className="rise rise-3 mt-6 flex flex-wrap gap-2.5">
            <Link href="/work" className="btn btn-primary"><LayoutGrid />{hero.primaryButton}</Link>
            {hero.resumeUrl.startsWith("/")
              ? <Link href={hero.resumeUrl} className="btn btn-outline"><FileText />{hero.secondaryButton}</Link>
              : <a href={hero.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline"><FileText />{hero.secondaryButton}</a>}
          </div>
          <ul className="rise rise-4 mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
            {hero.highlights.map(item => <li key={item} className="flex items-center gap-1.5"><Check className="h-4 w-4 text-primary" />{item}</li>)}
          </ul>
        </div>
        <div className="rise rise-2"><Showcase /></div>
      </div>
    </section>
  );
}
