import HeroSection from "@/components/portfolio/hero-section";
import ProjectsSection from "@/components/portfolio/projects-section";
import ProcessSection from "@/components/portfolio/process-section";
import ServicesSection from "@/components/portfolio/services-section";
import SkillsSection from "@/components/portfolio/skills-section";
import AboutSection from "@/components/portfolio/about-section";
import ContactSection from "@/components/portfolio/contact-section";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <ProjectsSection />
      <ProcessSection />
      <ServicesSection />
      <SkillsSection />
      <AboutSection />
      <ContactSection />
    </main>
  );
}
