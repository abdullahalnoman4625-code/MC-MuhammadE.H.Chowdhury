"use client";

import { motion } from "framer-motion";
import { CountUp } from "@/components/ui-custom/count-up";
import { SectionHeader } from "@/components/ui-custom/section-header";
import { Reveal } from "@/components/ui-custom/reveal";
import { publicationStats } from "@/data/publications";
import { supervisionStats } from "@/data/students";
import { profile } from "@/data/profile";

interface ImpactStat {
  value: number;
  suffix?: string;
  label: string;
  description: string;
  category: string;
}

const impactStats: ImpactStat[] = [
  {
    value: publicationStats.journal,
    suffix: "+",
    label: "Journal Publications",
    description:
      "Peer-reviewed articles across IEEE, Elsevier, MDPI, Frontiers, and Springer venues.",
    category: "Publications",
  },
  {
    value: publicationStats.conference,
    suffix: "+",
    label: "Conference Articles",
    description:
      "Proceedings papers at IEEE EMBC, ISMRM, and international engineering conferences.",
    category: "Publications",
  },
  {
    value: publicationStats.patents,
    label: "Patents",
    description:
      "Granted and filed patents in biomedical instrumentation and AI-driven diagnostics.",
    category: "Innovation",
  },
  {
    value: publicationStats.books,
    label: "Edited Books",
    description:
      "Edited volumes on biomedical engineering, AI, and computer vision for medical imaging.",
    category: "Publications",
  },
  {
    value: publicationStats.bookChapters,
    label: "Book Chapters",
    description:
      "Contributed chapters across smart implants, signal processing, and biomedical AI.",
    category: "Publications",
  },
  {
    value:
      supervisionStats.phd.count +
      supervisionStats.ms.count +
      supervisionStats.undergraduate.count,
    suffix: "+",
    label: "Students Supervised",
    description: `${supervisionStats.phd.count} Ph.D., ${supervisionStats.ms.count} M.Sc., and ${supervisionStats.undergraduate.count} undergraduate researchers.`,
    category: "Mentorship",
  },
];

export function ImpactStats() {
  return (
    <section
      className="bg-section-ivory relative border-b border-line py-20 sm:py-28"
      aria-labelledby="impact-heading"
    >
      <div className="container-editorial">
        <SectionHeader
          eyebrow="Academic Impact"
          title="A measurable research footprint, built over thirteen years."
          description={`${profile.yearsOfTeaching}. The metrics below are verified from the professor's official academic record and reflect the cumulative output of an internationally collaborative research programme.`}
        />

        {/* Editorial statistics — large, premium grid */}
        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {impactStats.map((stat, idx) => (
            <Reveal key={stat.label} delay={idx * 0.06}>
              <div className="group relative flex h-full flex-col justify-between bg-surface p-7 transition-colors hover:bg-surface-elevated sm:p-8">
                <div className="flex items-start justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-teal">
                    {stat.category}
                  </span>
                  <span className="h-1 w-1 rounded-full bg-gold opacity-70 transition-opacity group-hover:opacity-100" />
                </div>
                <div className="mt-8">
                  <div className="flex items-baseline gap-0.5">
                    <span className="font-numeric text-5xl font-semibold tracking-tightest text-navy sm:text-6xl lg:text-[3.5rem] lg:leading-none">
                      <CountUp
                        to={stat.value}
                        suffix={stat.suffix || ""}
                        duration={2}
                      />
                    </span>
                  </div>
                  <p className="mt-3 text-base font-medium text-foreground">
                    {stat.label}
                  </p>
                  <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
                    {stat.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Top 2% recognition bar */}
        <Reveal delay={0.2}>
          <div className="mt-6 flex flex-col items-start justify-between gap-6 rounded-2xl border border-line bg-surface p-6 sm:flex-row sm:items-center sm:p-8">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-gold/15">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="text-gold"
                  aria-hidden="true"
                >
                  <path
                    d="M12 2L13.09 8.26L20 9L15 14L16.18 21L12 17.77L7.82 21L9 14L4 9L10.91 8.26L12 2Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-gold">
                  {profile.topRecognition}
                </p>
                <p className="mt-1 text-lg font-semibold tracking-tight text-foreground">
                  Stanford / Elsevier Top 2% Scientists —{" "}
                  <span className="text-teal">
                    {profile.topRecognitionYears.join(", ")}
                  </span>
                </p>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  Three consecutive years of recognition in the Stanford-Elsevier
                  composite citation index of the world&apos;s most-cited scientists.
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              {[2022, 2023, 2024].map((year) => (
                <motion.span
                  key={year}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3 }}
                  className="rounded-full border border-gold/40 bg-gold/10 px-3 py-1 font-mono text-xs font-medium text-gold"
                >
                  {year}
                </motion.span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
