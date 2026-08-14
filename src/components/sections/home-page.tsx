"use client";

import { HeroSection } from "./hero-section";
import { ImpactStats } from "./impact-stats";
import { ResearchEcosystem } from "./research-ecosystem";
import { ResearchPhilosophy } from "./research-philosophy";
import { FeaturedProjects } from "./featured-projects";
import { PublicationsExplorer } from "./publications-explorer";
import { AcademicTimeline } from "./academic-timeline";
import { AwardsShowcase } from "./awards-showcase";
import { StudentSupervision } from "./student-supervision";

/**
 * HomePage — composes all homepage sections in the optimal editorial order.
 *
 * The order reflects progressive disclosure:
 * 1. Identity (Hero)
 * 2. Quantified impact (Stats)
 * 3. Research narrative (Ecosystem + Philosophy)
 * 4. Evidence (Projects + Publications)
 * 5. Journey (Timeline)
 * 6. Recognition (Awards)
 * 7. Mentorship (Students)
 *
 * Grants, Academic Service, CV, and Contact live on their own views
 * accessible via navigation.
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
      <StudentSupervision />
    </>
  );
}
