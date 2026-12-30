"use client";

import { Blocks, Database, Gauge, Palette, Workflow } from "lucide-react";
import { useSiteContent } from "@/components/site-content-provider";
import { TechTile } from "@/components/portfolio/tech-badge";

const icons = { palette: Palette, blocks: Blocks, gauge: Gauge, database: Database, workflow: Workflow };

export default function SkillsSection({ tinted = false }: { tinted?: boolean }) {
  const { home: { skills } } = useSiteContent();
  return (
    <section id="skills" className={`section ${tinted ? "section-tint" : ""}`}>
      <div className="shell">
        <div className="mb-5 max-w-xl">
          <p className="eyebrow">{skills.eyebrow}</p>
          <h2 className="title mt-1">{skills.title}</h2>
          <p className="lede mt-2">{skills.description}</p>
        </div>
        <div className="panel divide-y divide-border">
          {skills.capabilities.map((group, index) => {
            const Icon = icons[group.icon as keyof typeof icons] || Blocks;
            return (
              <article key={index} className="reveal grid items-center gap-5 p-4 sm:p-6 lg:grid-cols-[250px_1fr] lg:gap-8">
                <div className="flex items-center gap-3">
                  <span className="icon-tile"><Icon /></span>
                  <div><h3 className="font-bold leading-snug">{group.title}</h3><p className="text-[.8125rem] text-muted-foreground">{group.text}</p></div>
                </div>
                <ul className="grid grid-cols-4 gap-x-2 gap-y-4 sm:grid-cols-7">{group.tech.map(name => <TechTile key={name} name={name} />)}</ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
