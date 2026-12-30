"use client";

import Link from "next/link";
import { ArrowRight, Check, Globe, LayoutDashboard, RefreshCw, Store } from "lucide-react";
import { useSiteContent } from "@/components/site-content-provider";

const icons = { store: Store, globe: Globe, dashboard: LayoutDashboard, refresh: RefreshCw };

export default function ServicesSection({ showHeading = true }: { showHeading?: boolean }) {
  const { services, pages: { services: page } } = useSiteContent();
  return (
    <section id="services" className={`section ${showHeading ? "section-tint" : ""}`}>
      <div className="shell">
        {showHeading && <div className="mb-5 flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
          <div><p className="eyebrow">{page.eyebrow}</p><h2 className="title mt-1">{page.title} {page.accent}</h2></div>
          <Link href="/services" className="focus-ring inline-flex items-center gap-1.5 rounded text-sm font-semibold text-primary hover:underline">All services<ArrowRight className="h-4 w-4" /></Link>
        </div>}
        {/* On the home page phones swipe through the services; the Services page lists them all. */}
        <div className={`sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:p-0 lg:grid-cols-4 ${showHeading ? "-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 py-1 [scrollbar-width:none]" : "grid gap-4"}`}>
          {services.map((item, index) => {
            const Icon = icons[item.icon as keyof typeof icons] || Globe;
            return (
              <article key={index} className={`panel reveal lift group flex flex-col p-4 ${showHeading ? "w-[78%] shrink-0 snap-start sm:w-auto" : ""}`}>
                <span className="icon-tile transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110"><Icon /></span>
                <h3 className="mt-3.5 font-bold">{item.title}</h3>
                <p className="mt-1 text-[.8125rem] leading-relaxed text-muted-foreground">{item.text}</p>
                <ul className="mb-4 mt-3 space-y-1.5 border-t border-border pt-3">{item.items.map(point => <li key={point} className="flex items-start gap-2 text-[.8125rem]"><Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />{point}</li>)}</ul>
                <Link href="/contact" className="btn btn-outline mt-auto h-9 w-full">Ask about this</Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
