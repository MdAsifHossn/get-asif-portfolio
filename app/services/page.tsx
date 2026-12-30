import type { Metadata } from "next";
import PageHero from "@/components/portfolio/page-hero";
import ServicesSection from "@/components/portfolio/services-section";
import ProcessSection from "@/components/portfolio/process-section";
import SkillsSection from "@/components/portfolio/skills-section";
import { getSiteContent } from "@/lib/content-repository";

export const metadata: Metadata = { title: "Services", description: "Online shops, business websites, admin dashboards and website redesigns." };

export default async function ServicesPage() {
  const { pages: { services: page } } = await getSiteContent();
  return <main>
    <PageHero {...page} />
    <ServicesSection showHeading={false} />
    <ProcessSection />
    <SkillsSection tinted />
  </main>;
}
