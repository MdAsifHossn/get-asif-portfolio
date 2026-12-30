"use client";

import { MapPin } from "lucide-react";
import { useSiteContent } from "@/components/site-content-provider";
import TechBadge from "@/components/portfolio/tech-badge";

export default function ExperienceSection() {
  const { experiences } = useSiteContent();
  return (
    <section id="experience" className="section">
      <div className="shell">
        <p className="eyebrow">Experience</p>
        <h2 className="title mb-6 mt-1">Where I have worked</h2>
        <ol className="space-y-4">
          {experiences.map(experience => (
            <li key={experience.id} className="panel reveal grid gap-x-8 gap-y-3 p-4 sm:p-5 md:grid-cols-[220px_1fr]">
              <div>
                <h3 className="font-bold">{experience.company}</h3>
                <p className="mt-0.5 text-[.8125rem] font-semibold text-primary">{experience.startDate} to {experience.endDate}</p>
                <p className="mt-1 flex items-center gap-1.5 text-[.8125rem] text-muted-foreground"><MapPin className="h-3.5 w-3.5" />{experience.location}</p>
              </div>
              <div>
                <p className="text-[.9375rem] font-semibold">{experience.role}</p>
                <ul className="mt-1.5 max-w-2xl list-disc space-y-1 pl-4 text-sm leading-relaxed text-muted-foreground marker:text-primary">{experience.description.map(line => <li key={line}>{line}</li>)}</ul>
                <div className="mt-3 flex flex-wrap gap-1.5">{experience.technologies.map(name => <TechBadge key={name} name={name} compact />)}</div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
