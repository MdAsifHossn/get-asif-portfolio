import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/portfolio/page-hero";
import { ValuesGrid } from "@/components/portfolio/about-section";
import ExperienceSection from "@/components/portfolio/experience-section";
import EducationSection from "@/components/portfolio/education-section";
import SkillsSection from "@/components/portfolio/skills-section";
import { getSiteContent } from "@/lib/content-repository";

export const metadata: Metadata = { title: "About", description: "The experience, skills and values behind Asif Hossain's work." };

export default async function AboutPage() {
  const { pages: { about } } = await getSiteContent();
  return <main>
    <PageHero eyebrow={about.eyebrow} title={about.title} accent={about.accent} description={about.description} />
    <section className="section">
      <div className="shell">
        <div className="mb-8 grid items-center gap-7 md:grid-cols-[320px_1fr] md:gap-12">
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg md:aspect-[4/5]"><Image src={about.image} alt="Asif Hossain at his desk" fill priority sizes="(max-width: 768px) 94vw, 320px" className="object-cover object-[50%_30%]" /></div>
          <div className="max-w-2xl"><h2 className="title">{about.storyTitle}</h2><p className="lede mt-3">{about.storyParagraph1}</p><p className="lede mt-3">{about.storyParagraph2}</p></div>
        </div>
        <ValuesGrid />
      </div>
    </section>
    <SkillsSection tinted />
    <ExperienceSection />
    <EducationSection />
  </main>;
}
