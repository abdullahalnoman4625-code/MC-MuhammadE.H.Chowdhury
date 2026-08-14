"use client";

import { HeroSection } from "./hero-section";
import { ImpactStats } from "./impact-stats";
import { ResearchEcosystem } from "./research-ecosystem";
import { ResearchPhilosophy } from "./research-philosophy";
import { FeaturedProjects } from "./featured-projects";
import { PublicationsExplorer } from "./publications-explorer";
import { AcademicTimeline } from "./academic-timeline";
import { AwardsShowcase } from "./awards-showcase";
import { CollaborationCTA } from "./collaboration-cta";

/**
 * HomePage — curated editorial order.
 *
 * Progressive disclosure:
 * 1. Identity (Hero)         — Navy
 * 2. Quantified impact        — Ivory
 * 3. Research narrative       — Gray + Teal
 * 4. Evidence (Projects)      — Ivory with alternating dark project cards
 * 5. Publications             — Ivory
 * 6. Journey (Timeline)       — Gray
 * 7. Recognition (Awards)     — Navy
 * 8. Collaboration CTA        — Teal/Navy
 *
 * Secondary sections (Students, Grants, Academic Service, CV, Contact)
 * live on their own views, accessible via the "More" mega-menu.
 */
export function HomePage() {
  return (
    <>
      <HeroSection />
      <ImpactStats />
      <ResearchEcosystem />
      <ResearchPhilosophy />
      <FeaturedProjects />
      <PublicationsExplorer />
      <AcademicTimeline />
      <AwardsShowcase />
      <CollaborationCTA />
    </>
  );
}
