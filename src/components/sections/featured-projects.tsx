"use client";

import { useState, createElement } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Calendar,
  FlaskConical,
  CheckCircle2,
} from "lucide-react";
import { SectionHeader } from "@/components/ui-custom/section-header";
import { Reveal } from "@/components/ui-custom/reveal";
import { projects, ResearchProject } from "@/data/projects";
import * as LucideIcons from "lucide-react";
import { useView } from "@/lib/view-context";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function getIcon(name: string) {
  const Icon = (LucideIcons as unknown as Record<string, React.ComponentType<{ className?: string }>>)[name];
  return Icon || LucideIcons.Circle;
}

const accentColors: Record<string, { text: string; bg: string; border: string }> = {
  cyan: { text: "text-cyan", bg: "bg-cyan/10", border: "border-cyan/30" },
  teal: { text: "text-teal", bg: "bg-teal/10", border: "border-teal/30" },
  gold: { text: "text-gold", bg: "bg-gold/10", border: "border-gold/30" },
  maroon: { text: "text-maroon", bg: "bg-maroon/10", border: "border-maroon/30" },
  navy: { text: "text-navy", bg: "bg-navy/8", border: "border-navy/25" },
};

export function FeaturedProjects() {
  const { setView } = useView();

  return (
    <section
      className="bg-section-ivory relative border-b border-line py-20 sm:py-28"
      aria-labelledby="projects-heading"
    >
      <div className="container-editorial">
        <SectionHeader
          eyebrow="Featured Projects"
          title="Five research initiatives defining the laboratory's translational output."
          description="Each project addresses a clinical or scientific problem through a unique combination of biomedical instrumentation, AI, and clinical partnership. Project names are verified from the source site; detailed methodology and outcomes will be added as verified documentation becomes available."
        />

        {/* Editorial project list — alternating treatments */}
        <div className="mt-14 space-y-6">
          {projects.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 0.08}>
              <ProjectEditorialCard project={project} index={idx} />
            </Reveal>
          ))}
        </div>

        {/* Closing CTA */}
        <Reveal delay={0.3}>
          <div className="mt-12 flex flex-col items-center justify-between gap-4 rounded-2xl border border-line bg-surface p-6 sm:flex-row sm:p-8">
            <div>
              <p className="text-base font-semibold text-foreground">
                Looking for a specific project or publication?
              </p>
              <p className="mt-1 text-[13px] text-muted-foreground">
                The full publication database links every project to its associated scholarly output.
              </p>
            </div>
            <Button
              variant="outline"
              onClick={() => setView("publications")}
              className="h-10 shrink-0 rounded-full"
            >
              View Publications
              <ArrowUpRight className="ml-1.5 h-4 w-4" />
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ProjectEditorialCard({
  project,
  index,
}: {
  project: ResearchProject;
  index: number;
}) {
  const isDark = index % 2 === 1; // alternate dark/light
  const accent = accentColors[project.accentColor] || accentColors.cyan;

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5 }}
      className={cn(
        "relative overflow-hidden rounded-2xl border p-6 sm:p-8 lg:p-10",
        isDark
          ? "bg-section-navy border-line-inverse"
          : "bg-surface border-line",
      )}
    >
      {/* Grid background */}
      <div
        className={cn(
          "absolute inset-0",
          isDark ? "bg-grid-faint-inverse opacity-40" : "bg-grid-faint opacity-30",
        )}
      />

      {/* Accent radial */}
      <div
        className="absolute -right-20 -top-20 h-64 w-64 rounded-full opacity-20 blur-3xl"
        style={{
          background: `radial-gradient(circle, oklch(0.55 0.09 200 / 0.4), transparent 70%)`,
        }}
      />

      <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left — index + icon + meta */}
        <div className="lg:col-span-3">
          <div className="flex items-start gap-4">
            <div
              className={cn(
                "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border",
                isDark
                  ? "border-line-inverse bg-navy-deep/40"
                  : cn(accent.bg, accent.border),
              )}
            >
              {createElement(getIcon(project.icon), {
                className: cn("h-5 w-5", isDark ? "text-cyan" : accent.text),
              })}
            </div>
            <div>
              <p
                className={cn(
                  "font-mono text-[10px] uppercase tracking-[0.18em]",
                  isDark ? "text-gold" : "text-teal",
                )}
              >
                Project · {String(index + 1).padStart(2, "0")}
              </p>
              <p
                className={cn(
                  "mt-1 text-[12px]",
                  isDark ? "text-ink-inverse-muted" : "text-muted-foreground",
                )}
              >
                {project.status}
                {project.yearStarted && ` · Since ${project.yearStarted}`}
              </p>
            </div>
          </div>

          {/* Project meta */}
          <div className="mt-6 space-y-3">
            <div
              className={cn(
                "flex items-center gap-2 text-[12px]",
                isDark ? "text-ink-inverse-muted" : "text-muted-foreground",
              )}
            >
              <Calendar className="h-3.5 w-3.5" />
              <span>{project.status}</span>
            </div>
            <div
              className={cn(
                "flex items-center gap-2 text-[12px]",
                isDark ? "text-ink-inverse-muted" : "text-muted-foreground",
              )}
            >
              <FlaskConical className="h-3.5 w-3.5" />
              <span>Active research</span>
            </div>
          </div>

          {/* Technologies */}
          <div className="mt-6">
            <p
              className={cn(
                "font-mono text-[10px] uppercase tracking-wider",
                isDark ? "text-ink-inverse-muted/70" : "text-muted-foreground",
              )}
            >
              Technologies
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {project.technologies.map((t) => (
                <span
                  key={t}
                  className={cn(
                    "rounded-full border px-2 py-0.5 font-mono text-[10px]",
                    isDark
                      ? "border-line-inverse bg-navy-deep/40 text-ink-inverse-muted"
                      : "border-line bg-muted/40 text-muted-foreground",
                  )}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right — title + summary + scope */}
        <div className="lg:col-span-9">
          <h3
            className={cn(
              "text-balance text-2xl font-semibold tracking-tight sm:text-3xl",
              isDark ? "text-ink-inverse" : "text-foreground",
            )}
          >
            {project.fullName}
          </h3>
          <p
            className={cn(
              "mt-1.5 text-sm font-medium",
              isDark ? "text-cyan" : "text-teal",
            )}
          >
            {project.tagline}
          </p>

          <p
            className={cn(
              "mt-5 max-w-3xl text-pretty text-[15px] leading-relaxed",
              isDark ? "text-ink-inverse-muted" : "text-foreground/85",
            )}
          >
            {project.summary}
          </p>

          {/* Scope */}
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div
              className={cn(
                "rounded-xl border p-4",
                isDark
                  ? "border-line-inverse bg-navy-deep/30"
                  : "border-line bg-muted/30",
              )}
            >
              <p
                className={cn(
                  "font-mono text-[10px] uppercase tracking-wider",
                  isDark ? "text-ink-inverse-muted/70" : "text-muted-foreground",
                )}
              >
                Scope
              </p>
              <p
                className={cn(
                  "mt-1.5 text-[13px] leading-relaxed",
                  isDark ? "text-ink-inverse/85" : "text-foreground/85",
                )}
              >
                {project.scope}
              </p>
            </div>
            <div
              className={cn(
                "rounded-xl border p-4",
                isDark
                  ? "border-line-inverse bg-navy-deep/30"
                  : "border-line bg-muted/30",
              )}
            >
              <p
                className={cn(
                  "font-mono text-[10px] uppercase tracking-wider",
                  isDark ? "text-ink-inverse-muted/70" : "text-muted-foreground",
                )}
              >
                Research Areas
              </p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {project.researchAreas.map((ra) => (
                  <span
                    key={ra}
                    className={cn(
                      "rounded-full border px-2 py-0.5 font-mono text-[10px]",
                      isDark
                        ? "border-cyan/30 bg-cyan/10 text-cyan"
                        : "border-teal/30 bg-teal/10 text-teal",
                    )}
                  >
                    {ra}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
