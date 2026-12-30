"use client";

import { Code2, LayoutTemplate, MessageSquare, Rocket } from "lucide-react";
import { useSiteContent } from "@/components/site-content-provider";

const icons = { message: MessageSquare, layout: LayoutTemplate, code: Code2, rocket: Rocket };

export default function ProcessSection() {
  const { home: { process } } = useSiteContent();
  return (
    <section id="process" className="pb-12 sm:pb-16">
      <div className="shell">
        <p className="eyebrow">{process.eyebrow}</p>
        <h2 className="title mb-5 mt-1">{process.title}</h2>
        <ol className="panel reveal grid overflow-hidden sm:grid-cols-2 lg:grid-cols-4">
          {process.steps.map((step, index) => {
            const Icon = icons[step.icon as keyof typeof icons] || MessageSquare;
            return (
              <li key={index} className="-ml-px -mt-px flex gap-3 border-l border-t border-border p-4">
                <span className="icon-tile h-9 w-9"><Icon /></span>
                <div><h3 className="text-[.9375rem] font-bold">{step.title}</h3><p className="mt-0.5 text-[.8125rem] leading-relaxed text-muted-foreground">{step.text}</p></div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
