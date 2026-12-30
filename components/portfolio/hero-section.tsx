"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { ArrowUpRight, Check, FileText, LayoutGrid } from "lucide-react";
import { useSiteContent } from "@/components/site-content-provider";

/** Opens the project's own site, or the Work page when it has no public link. */
function SlideLink({ url, label, className, hidden, children }: { url?: string; label: string; className: string; hidden?: boolean; children: ReactNode }) {
  const shared = { className, draggable: false, "aria-label": label, tabIndex: hidden ? -1 : undefined };
  return /^https?:\/\//.test(url || "")
    ? <a href={url} target="_blank" rel="noopener noreferrer" {...shared}>{children}</a>
    : <Link href="/work" {...shared}>{children}</Link>;
}

function Showcase() {
  const { projects } = useSiteContent();
  const featured = projects.filter(project => project.featured && project.imageUrl);
  const slides = (featured.length ? featured : projects).slice(0, 6);
  const count = slides.length;
  // direction is the way the last change moved: 1 forward, -1 back, 0 stayed.
  const [{ active, direction }, setPosition] = useState({ active: 0, direction: 1 });
  const [paused, setPaused] = useState(false);
  const [drag, setDrag] = useState<number | null>(null);
  const touch = useRef({ x: 0, down: false, moved: false });

  const step = (by: number) => setPosition(now => ({ active: (now.active + by + count) % count, direction: by }));

  useEffect(() => {
    if (paused || drag !== null || count < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => setPosition(now => ({ active: (now.active + 1) % count, direction: 1 })), 4500);
    return () => clearTimeout(timer);
  }, [paused, drag, active, count]);

  function onPointerDown(event: PointerEvent) {
    touch.current = { x: event.clientX, down: event.pointerType !== "mouse" && event.isPrimary && count > 1, moved: false };
  }
  function onPointerMove(event: PointerEvent) {
    if (!touch.current.down) return;
    const distance = event.clientX - touch.current.x;
    if (Math.abs(distance) > 8) touch.current.moved = true;
    if (touch.current.moved) setDrag(distance);
  }
  function endDrag(event: PointerEvent) {
    if (!touch.current.down) return;
    touch.current.down = false;
    const distance = event.clientX - touch.current.x;
    const swiped = event.type === "pointerup" && touch.current.moved && Math.abs(distance) > 40;
    step(swiped ? (distance < 0 ? 1 : -1) : 0);
    setDrag(null);
  }

  const current = slides[active];
  if (!current) return null;
  const host = (current.status === "Live" && current.type !== "Mobile app" && !/chatgpt\.site/.test(current.liveUrl) && /^https?:\/\/(?:www\.)?([^/]+)/.exec(current.liveUrl || "")?.[1]) || current.title;

  return (
    <div className="panel select-none overflow-hidden shadow-[0_18px_40px_-24px_hsl(var(--foreground)/.45)]" 
      // The browser keeps vertical scrolling; sideways movement comes here.
      style={{ touchAction: "pan-y" }}
      onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={endDrag} onPointerCancel={endDrag}
      onClickCapture={event => { if (touch.current.moved) { event.preventDefault(); event.stopPropagation(); touch.current.moved = false; } }}
      onPointerEnter={event => { if (event.pointerType === "mouse") setPaused(true); }} onPointerLeave={event => { if (event.pointerType === "mouse") setPaused(false); }}
      onFocus={event => { if (event.target.matches(":focus-visible")) setPaused(true); }} onBlur={() => setPaused(false)}>
      <div className="flex h-9 items-center gap-3 border-b border-border px-3">
        <span className="flex gap-1.5" aria-hidden="true">{[0, 1, 2].map(dot => <span key={dot} className="h-2 w-2 rounded-full bg-border" />)}</span>
        <span className="min-w-0 flex-1 truncate rounded bg-muted px-3 py-0.5 text-center text-xs text-muted-foreground">{host}</span>
      </div>
      <SlideLink url={current.liveUrl} label={`Open ${current.title}`} className="focus-ring relative block aspect-[16/10] overflow-hidden bg-muted">
        {slides.map((project, index) => {
          // Slides sit in a ring: 0 is showing, -1 is to its left, 1 to its right.
          let offset = (index - active + count) % count;
          if (offset > count / 2) offset -= count;
          const near = Math.abs(offset) <= 1;
          // The slide that just joined the far side must not fly across the picture.
          const animated = drag === null && near && !(direction !== 0 && offset === direction);
          return (
            <span key={project.id} className={`absolute inset-0 ${animated ? "transition-transform duration-500 ease-out" : ""} ${near ? "" : "invisible"}`} style={{ transform: `translateX(calc(${offset * 100}% + ${drag ?? 0}px))` }}>
              <Image src={project.imageUrl} alt={offset === 0 ? `${project.title} website` : ""} fill priority={index === 0} loading={index === 0 ? undefined : near ? "eager" : "lazy"} draggable={false} sizes="(max-width: 1024px) 94vw, 600px" className="object-cover object-top" />
            </span>
          );
        })}
      </SlideLink>
      <div className="flex items-center justify-between gap-3 border-t border-border px-4 py-3">
        <SlideLink url={current.liveUrl} label={`Open ${current.title}`} hidden className="min-w-0 flex-1">
          <span className="flex items-center gap-1 text-sm font-bold"><span className="truncate">{current.title}</span><ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-primary" /></span>
          <span className="block truncate text-xs text-muted-foreground">{current.type}</span>
        </SlideLink>
        <div className="flex items-center">
          {slides.map((project, index) => (
            <button key={project.id} type="button" onClick={() => setPosition({ active: index, direction: index < active ? -1 : 1 })} aria-label={`Show ${project.title}`} aria-current={index === active} className="focus-ring grid h-6 place-items-center rounded px-[3px]">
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
