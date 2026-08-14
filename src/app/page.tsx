"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ViewProvider, useView } from "@/lib/view-context";
import { HomePage } from "@/components/sections/home-page";
import { AboutPage } from "@/components/sections/about-page";
import { ResearchPage } from "@/components/sections/research-page";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { PublicationsExplorer } from "@/components/sections/publications-explorer";
import { AcademicTimeline } from "@/components/sections/academic-timeline";
import { AwardsShowcase } from "@/components/sections/awards-showcase";
import { GrantsSection } from "@/components/sections/grants-section";
import { StudentSupervision } from "@/components/sections/student-supervision";
import { AcademicService } from "@/components/sections/academic-service";
import { CVPage } from "@/components/sections/cv-page";
import { ContactSection } from "@/components/sections/contact-section";
import { CollaborationCTA } from "@/components/sections/collaboration-cta";
import { SectionHeader } from "@/components/ui-custom/section-header";
import { Reveal } from "@/components/ui-custom/reveal";

function ViewRenderer() {
  const { view } = useView();

  return (
    <AnimatePresence mode="wait">
      <motion.main
        key={view}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="flex-1"
        id="main-content"
      >
        {view === "home" && <HomePage />}

        {view === "about" && <AboutPage />}

        {view === "research" && <ResearchPage />}

        {view === "projects" && (
          <PageWrapper
            eyebrow="Research Projects"
            title="Five translational research initiatives."
            description="Each project addresses a clinical or scientific problem through biomedical instrumentation, AI, and clinical partnership."
            bg="bg-section-ivory"
          >
            <FeaturedProjects />
          </PageWrapper>
        )}

        {view === "publications" && (
          <PageWrapper
            eyebrow="Publications"
            title="A scholarly publication database."
            description="Search, filter, and explore the professor's complete publication record."
            bg="bg-section-ivory"
          >
            <PublicationsExplorer />
          </PageWrapper>
        )}

        {view === "students" && (
          <PageWrapper
            eyebrow="Student Supervision"
            title="Mentorship across doctoral, master's, and undergraduate levels."
            description="Verified supervision record across all degree levels."
            bg="bg-section-ivory"
          >
            <StudentSupervision />
          </PageWrapper>
        )}

        {view === "awards" && (
          <>
            <PageWrapper
              eyebrow="Awards & Recognition"
              title="Fifteen verified honours and recognitions."
              description="Spanning scientific ranking, best paper, innovation, and scholarship."
              bg="bg-section-ivory"
            >
              <></>
            </PageWrapper>
            <AwardsShowcase />
            <CollaborationCTA />
          </>
        )}

        {view === "grants" && (
          <PageWrapper
            eyebrow="Grants & Funding"
            title="Twenty-nine research grants as principal investigator."
            description="QNRF, HMC, and Qatar University internal funding."
            bg="bg-section-ivory"
          >
            <GrantsSection />
          </PageWrapper>
        )}

        {view === "academic-service" && (
          <PageWrapper
            eyebrow="Academic Service"
            title="Editorial leadership and professional contributions."
            description="Seven verified editorial positions across IEEE, Elsevier, MDPI, and Frontiers."
            bg="bg-section-ivory"
          >
            <AcademicService />
          </PageWrapper>
        )}

        {view === "cv" && <CVPage />}

        {view === "contact" && (
          <PageWrapper
            eyebrow="Contact & Collaboration"
            title="Open to research collaboration and academic exchange."
            description="Verified institutional contact details and inquiry routing."
            bg="bg-section-ivory"
          >
            <ContactSection />
          </PageWrapper>
        )}

        {view === "timeline" && (
          <PageWrapper
            eyebrow="Academic Journey"
            title="Education and career timeline."
            description="A verified chronological account of academic milestones."
            bg="bg-section-ivory"
          >
            <AcademicTimeline />
          </PageWrapper>
        )}
      </motion.main>
    </AnimatePresence>
  );
}

/**
 * PageWrapper — adds a consistent section header at the top of
 * standalone views. The header sits on an ivory background; the
 * child section(s) below provide their own background rhythm.
 */
function PageWrapper({
  eyebrow,
  title,
  description,
  bg = "bg-section-ivory",
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  bg?: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <section className={`${bg} border-b border-line py-16 sm:py-20`}>
        <div className="container-editorial">
          <Reveal>
            <SectionHeader
              eyebrow={eyebrow}
              title={title}
              description={description}
            />
          </Reveal>
        </div>
      </section>
      {children}
    </>
  );
}

export default function Page() {
  return (
    <ViewProvider>
      <div className="flex min-h-screen flex-col bg-background">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-foreground focus:px-4 focus:py-2 focus:text-background"
        >
          Skip to main content
        </a>
        <Navbar />
        <ViewRenderer />
        <Footer />
      </div>
    </ViewProvider>
  );
}
