"use client";

import { motion } from "framer-motion";
import {
  GraduationCap,
  Briefcase,
  Award,
  MapPin,
  CircleDot,
} from "lucide-react";
import { SectionHeader } from "@/components/ui-custom/section-header";
import { Reveal } from "@/components/ui-custom/reveal";
import { academicTimeline } from "@/data/education";
import { cn } from "@/lib/utils";

const typeIcons = {
  education: GraduationCap,
  position: Briefcase,
  award: Award,
  milestone: CircleDot,
};

const typeColors = {
  education: "text-scientific bg-scientific-muted border-scientific/30",
  position: "text-chart-2 bg-chart-2/10 border-chart-2/30",
  award: "text-maroon bg-maroon/10 border-maroon/30",
  milestone: "text-chart-4 bg-chart-4/10 border-chart-4/30",
};

export function AcademicTimeline() {
  return (
    <section
      className="relative border-t border-line py-20 sm:py-28"
      aria-labelledby="timeline-heading"
    >
      <div className="container-editorial">
        <SectionHeader
          eyebrow="Academic Journey"
          title="From Dhaka to Doha — a doctoral path through Nottingham."
          description="A chronological account of education, academic appointments, and recognition milestones. Each entry is verified from the professor's official academic record."
        />

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Timeline rail */}
          <div className="lg:col-span-9">
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-4 top-2 bottom-2 w-px bg-line sm:left-6" />

              <ol className="space-y-8">
                {academicTimeline.map((entry, idx) => {
                  const Icon = typeIcons[entry.type];
                  const colorClass = typeColors[entry.type];
                  return (
                    <Reveal key={entry.id} delay={idx * 0.05}>
                      <li className="relative pl-12 sm:pl-16">
                        {/* Node */}
                        <div className="absolute left-0 top-0">
                          <div
                            className={cn(
                              "relative flex h-8 w-8 items-center justify-center rounded-full border-2 bg-background sm:h-12 sm:w-12",
                              colorClass,
                              entry.highlight && "ring-4 ring-scientific/15",
                            )}
                          >
                            <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                          </div>
                        </div>

                        {/* Content */}
                        <div className="pb-2">
                          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-scientific">
                              {entry.year}
                              {entry.endYear && entry.endYear !== entry.year
                                ? ` – ${entry.endYear}`
                                : ""}
                            </span>
                            {entry.highlight && (
                              <span className="rounded-full border border-scientific/30 bg-scientific-muted px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-scientific">
                                Highlight
                              </span>
                            )}
                          </div>
                          <h3 className="mt-1.5 text-base font-semibold leading-snug text-foreground sm:text-lg">
                            {entry.title}
                          </h3>
                          <p className="mt-0.5 text-sm text-muted-foreground">
                            {entry.subtitle}
                          </p>
                          <div className="mt-1.5 flex items-center gap-1.5 text-[12px] text-muted-foreground">
                            <MapPin className="h-3 w-3" />
                            <span>{entry.location}</span>
                          </div>
                          {entry.description && (
                            <p className="mt-2 text-[13px] leading-relaxed text-foreground/75">
                              {entry.description}
                            </p>
                          )}
                        </div>
                      </li>
                    </Reveal>
                  );
                })}
              </ol>
            </div>
          </div>

          {/* Sidebar — at-a-glance */}
          <div className="lg:col-span-3">
            <div className="sticky top-24 space-y-4">
              <Reveal delay={0.2}>
                <div className="rounded-xl border border-line bg-surface/40 p-5">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    Career Span
                  </p>
                  <p className="mt-2 text-3xl font-semibold tracking-tight text-foreground">
                    1999 – Present
                  </p>
                  <p className="mt-1 text-[12px] text-muted-foreground">
                    25+ years of academic and research activity
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.25}>
                <div className="rounded-xl border border-line bg-surface/40 p-5">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    Institutions
                  </p>
                  <ul className="mt-3 space-y-2 text-[13px] text-foreground/85">
                    <li className="flex items-start gap-2">
                      <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-scientific" />
                      Qatar University (current)
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-scientific" />
                      University of Nottingham, UK
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-scientific" />
                      University of Dhaka, Bangladesh
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-scientific" />
                      ULAB, Bangladesh
                    </li>
                  </ul>
                </div>
              </Reveal>

              <Reveal delay={0.3}>
                <div className="rounded-xl border border-line bg-surface/40 p-5">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    Countries
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {["Qatar", "United Kingdom", "Bangladesh"].map((c) => (
                      <span
                        key={c}
                        className="rounded-full border border-line bg-background px-2 py-0.5 text-[11px] text-foreground/80"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
