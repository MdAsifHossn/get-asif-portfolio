import type { Metadata } from "next";
import PageHero from "@/components/portfolio/page-hero";
import ProjectsSection from "@/components/portfolio/projects-section";
import { getSiteContent } from "@/lib/content-repository";

export const metadata: Metadata = { title: "Work", description: "Online shops, company websites, learning platforms and web apps built by Md. Asif Hossain." };

export default async function WorkPage() {
  const { pages: { work } } = await getSiteContent();
  return <main>
    <PageHero eyebrow={work.eyebrow} title={work.title} accent={work.accent} description={work.description} />
    <ProjectsSection showHeading={false} />
    <section className="section section-tint"><div className="shell grid gap-5 lg:grid-cols-[280px_1fr] lg:gap-12">
      <div><p className="eyebrow">{work.approachEyebrow}</p><h2 className="title mt-1">{work.approachTitle}</h2></div>
      <ol className="grid gap-3 sm:grid-cols-2">{work.principles.map((item, index) => <li key={item} className="panel flex items-center gap-3 p-3.5 text-sm font-medium"><span className="icon-tile h-8 w-8 text-sm font-bold">{index + 1}</span>{item}</li>)}</ol>
    </div></section>
  </main>;
}
