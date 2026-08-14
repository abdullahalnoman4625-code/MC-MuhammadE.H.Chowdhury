"use client";

import { useState, createElement } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  FlaskConical,
  Calendar,
  Users,
} from "lucide-react";
import { SectionHeader } from "@/components/ui-custom/section-header";
import { Reveal } from "@/components/ui-custom/reveal";
import { projects, ResearchProject } from "@/data/projects";
import * as LucideIcons from "lucide-react";
import { cn } from "@/lib/utils";

function getIcon(name: string) {
  const Icon = (LucideIcons as unknown as Record<string, React.ComponentType<{ className?: string }>>)[name];
  return Icon || LucideIcons.Circle;
}

export function FeaturedProjects() {
  const [activeProject, setActiveProject] = useState<ResearchProject>(projects[0]);

  return (
    <section
      className="relative border-t border-line py-20 sm:py-28"
      aria-labelledby="projects-heading"
    >
      <div className="container-editorial">
        <SectionHeader
          eyebrow="Featured Projects"
          title="Five research initiatives defining the laboratory's translational output."
          description="Each project addresses a clinical or scientific problem through a unique combination of biomedical instrumentation, AI, and clinical partnership. Click any project to inspect its methodology, technologies, and outcomes."
        />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Project selector — left rail */}
          <div className="lg:col-span-4 xl:col-span-3">
            <div className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
              {projects.map((project, idx) => {
                const isActive = activeProject.id === project.id;
                return (
                  <button
                    key={project.id}
                    onClick={() => setActiveProject(project)}
                    className={cn(
                      "group relative flex shrink-0 items-center gap-3 rounded-xl border px-4 py-3 text-left transition-all lg:shrink",
                      isActive
                        ? "border-foreground/20 bg-foreground text-background"
                        : "border-line bg-background text-foreground hover:border-line-strong",
                    )}
                  >
                    <div
                      className={cn(
                        "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border",
                        isActive
                          ? "border-background/30 bg-background/10"
                          : "border-line bg-muted/40",
                      )}
                    >
                      {createElement(getIcon(project.icon), {
                        className: cn(
                          "h-4 w-4",
                          isActive ? "text-background" : "text-scientific",
                        ),
                      })}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold tracking-tight">
                        {project.name}
                      </p>
                      <p
                        className={cn(
                          "truncate text-[11px]",
                          isActive ? "text-background/70" : "text-muted-foreground",
                        )}
                      >
                        {project.tagline}
                      </p>
                    </div>
                    <span
                      className={cn(
                        "font-mono text-[10px]",
                        isActive ? "text-background/50" : "text-muted-foreground/60",
                      )}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Project detail — right */}
          <div className="lg:col-span-8 xl:col-span-9">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden rounded-2xl border border-line bg-background"
              >
                {/* Header band */}
                <div className="relative overflow-hidden border-b border-line bg-surface/40 px-6 py-8 sm:px-8 sm:py-10">
                  <div className="absolute inset-0 bg-grid-faint opacity-40" />
                  <div className="relative flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="rounded-full border border-scientific/30 bg-scientific-muted px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-scientific">
                          Featured Project
                        </span>
                        {activeProject.yearStarted && (
                          <span className="flex items-center gap-1 font-mono text-[11px] text-muted-foreground">
                            <Calendar className="h-3 w-3" />
                            Since {activeProject.yearStarted}
                          </span>
                        )}
                        <span className="flex items-center gap-1 font-mono text-[11px] text-muted-foreground">
                          <FlaskConical className="h-3 w-3" />
                          {activeProject.status}
                        </span>
                      </div>
                      <h3 className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                        {activeProject.fullName}
                      </h3>
                      <p className="mt-1.5 text-sm text-muted-foreground sm:text-base">
                        {activeProject.tagline}
                      </p>
                    </div>
                    <div className="shrink-0">
                      <ProjectIconBox iconName={activeProject.icon} size="lg" />
                    </div>
                  </div>
                </div>

                {/* Body */}
                <div className="grid grid-cols-1 gap-6 p-6 sm:p-8 lg:grid-cols-5 lg:gap-8">
                  {/* Left column — summary & methodology */}
                  <div className="lg:col-span-3">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                        Project Summary
                      </p>
                      <p className="mt-2 text-[15px] leading-relaxed text-foreground/90">
                        {activeProject.summary}
                      </p>
                    </div>

                    <div className="mt-6">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                        Methodology
                      </p>
                      <ul className="mt-3 space-y-2">
                        {activeProject.methodology.map((m) => (
                          <li
                            key={m}
                            className="flex items-start gap-2 text-sm text-foreground/80"
                          >
                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-scientific" />
                            <span>{m}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Right column — scope, tech, outcomes */}
                  <div className="lg:col-span-2">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                        Scope
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-foreground/80">
                        {activeProject.scope}
                      </p>
                    </div>

                    <div className="mt-5">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                        Technologies
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {activeProject.technologies.map((t) => (
                          <span
                            key={t}
                            className="rounded-full border border-line bg-muted/40 px-2 py-0.5 font-mono text-[10px] text-foreground/80"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-5">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                        Outcomes
                      </p>
                      <ul className="mt-2 space-y-1.5">
                        {activeProject.outcomes.map((o) => (
                          <li
                            key={o}
                            className="flex items-start gap-2 text-[13px] text-foreground/80"
                          >
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-scientific" />
                            <span>{o}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Footer band */}
                <div className="flex flex-col items-start justify-between gap-3 border-t border-line bg-surface/40 px-6 py-4 sm:flex-row sm:items-center sm:px-8">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      Research Areas
                    </span>
                    {activeProject.researchAreas.map((ra) => (
                      <span
                        key={ra}
                        className="rounded-full border border-line bg-background px-2 py-0.5 font-mono text-[10px] text-muted-foreground"
                      >
                        {ra}
                      </span>
                    ))}
                  </div>
                  <span className="flex items-center gap-1.5 text-[11px] font-medium text-scientific">
                    View publications
                    <ArrowUpRight className="h-3 w-3" />
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * ProjectIconBox — renders a project's lucide icon in a styled container.
 * Extracted as a stable component so it isn't recreated during render.
 */
function ProjectIconBox({
  iconName,
  size = "md",
}: {
  iconName: string;
  size?: "md" | "lg";
}) {
  const dimensions =
    size === "lg"
      ? "h-14 w-14 rounded-xl border border-line bg-background"
      : "h-9 w-9 rounded-lg border border-line bg-muted/40";
  const iconSize = size === "lg" ? "h-6 w-6" : "h-4 w-4";
  return (
    <div className={cn("flex items-center justify-center", dimensions)}>
      {createElement(getIcon(iconName), {
        className: cn(iconSize, "text-scientific"),
      })}
    </div>
  );
}
