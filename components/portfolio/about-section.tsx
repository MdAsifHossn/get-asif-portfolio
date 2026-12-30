"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Code2, Compass, Facebook, Github, Layers3, Linkedin } from "lucide-react";
import { useSiteContent } from "@/components/site-content-provider";

const icons = { compass: Compass, layers: Layers3, code: Code2 };

export function ValuesGrid() {
  const { home: { about } } = useSiteContent();
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {about.values.map((item, index) => {
        const Icon = icons[item.icon as keyof typeof icons] || Compass;
        return (
          <article key={index} className="panel reveal lift flex gap-3 p-4">
            <span className="icon-tile h-9 w-9"><Icon /></span>
            <div><h3 className="text-[.9375rem] font-bold">{item.title}</h3><p className="mt-0.5 text-[.8125rem] leading-relaxed text-muted-foreground">{item.text}</p></div>
          </article>
        );
      })}
    </div>
  );
}

export default function AboutSection() {
  const { site, home: { about, hero } } = useSiteContent();
  return (
    <section id="about" className="section section-tint">
      <div className="shell grid items-center gap-7 md:grid-cols-[280px_1fr] md:gap-12">
        <div className="relative aspect-[4/3] overflow-hidden rounded-lg md:aspect-[4/5]"><Image src={hero.image} alt={`Portrait of ${site.name}`} fill sizes="(max-width: 768px) 94vw, 280px" className="object-cover object-[50%_30%]" /></div>
        <div className="max-w-2xl">
          <p className="eyebrow">{about.eyebrow}</p>
          <h2 className="title mt-1">{about.title} {about.accent}</h2>
          <p className="lede mt-3">{about.paragraph1}</p>
          <p className="lede mt-3">{about.paragraph2}</p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <Link href="/about" className="btn btn-primary">More about me<ArrowRight /></Link>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-outline"><Linkedin />LinkedIn</a>
            <a href={site.github} target="_blank" rel="noopener noreferrer" className="btn btn-outline"><Github />GitHub</a>
            {site.facebook && <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="btn btn-outline"><Facebook />Facebook</a>}
          </div>
        </div>
      </div>
    </section>
  );
}
