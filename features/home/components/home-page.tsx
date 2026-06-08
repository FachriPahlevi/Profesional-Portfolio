import { HeroSection } from "./sections/hero-section";
import { TrustSection } from "./sections/trust-section";
import { ServicesSection } from "./sections/services-section";
import { ProjectsSection } from "./sections/projects-section";
import { ExperienceSection } from "./sections/experience-section";
import { SkillsSection } from "./sections/skills-section";
import { ProcessSection } from "./sections/process-section";
import { AboutSection } from "./sections/about-section";
import { CtaSection } from "./sections/cta-section";
import { TechStackStrip } from "./sections/tech-stack-strip";
import { SectionDivider } from "@/components/ui/section-divider";

export function HomePage() {
  return (
    <>
      <HeroSection />
      <TechStackStrip />
      <TrustSection />
      <SectionDivider />
      <ServicesSection />
      <SectionDivider />
      <ProjectsSection />
      <SectionDivider />
      <ExperienceSection />
      <SectionDivider />
      <SkillsSection />
      <SectionDivider />
      <ProcessSection />
      <SectionDivider />
      <AboutSection />
      <SectionDivider />
      <CtaSection />
    </>
  );
}
