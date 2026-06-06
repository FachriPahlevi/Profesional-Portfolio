"use client";

import type { PortfolioResponse } from "@/types/portfolio";
import { CtaSection } from "./sections/cta-section";
import { HeroSection } from "./sections/hero-section";
import { OffersSection } from "./sections/offers-section";
import { ProcessSection } from "./sections/process-section";
import { ProjectsSection } from "./sections/projects-section";
import { TechStackStrip } from "./sections/tech-stack-strip";
import { TrustSection } from "./sections/trust-section";

export function HomePage({
  initialPortfolio,
}: {
  initialPortfolio?: PortfolioResponse;
}) {
  return (
    <>
      <HeroSection />
      <TechStackStrip />
      <OffersSection />
      <ProjectsSection initialPortfolio={initialPortfolio} />
      <ProcessSection />
      <TrustSection initialPortfolio={initialPortfolio} />
      <CtaSection />
    </>
  );
}
