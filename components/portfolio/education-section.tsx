"use client";

import { GraduationCap } from "lucide-react";
import { useSiteContent } from "@/components/site-content-provider";

export default function EducationSection() {
  const { education } = useSiteContent();
  if (!education.length) return null;
  return (
    <section id="education" className="pb-12 sm:pb-16">
      <div className="shell">
        <h2 className="title mb-5">Education</h2>
        <div className="space-y-4">
          {education.map(item => (
            <article key={item.id} className="panel reveal flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:p-5">
              <span className="icon-tile"><GraduationCap /></span>
              <div className="flex-1"><h3 className="font-bold">{item.degree}</h3><p className="mt-0.5 text-sm text-muted-foreground">{item.institution}, {item.location}</p></div>
              <div className="text-sm sm:text-right"><p className="font-semibold">{item.startDate ? `${item.startDate} to ${item.endDate}` : item.endDate}</p>{item.gpa && <p className="mt-0.5 text-muted-foreground">CGPA {item.gpa}</p>}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
