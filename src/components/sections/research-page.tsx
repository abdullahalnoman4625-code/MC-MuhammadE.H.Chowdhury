"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/ui-custom/section-header";
import { Reveal } from "@/components/ui-custom/reveal";
import { BioSignalCanvas } from "@/components/ui-custom/bio-signal-canvas";
import { ResearchEcosystem } from "./research-ecosystem";
import { ResearchPhilosophy } from "./research-philosophy";
import { researchAreas, researchCategories } from "@/data/research";
import { useView } from "@/lib/view-context";
import * as LucideIcons from "lucide-react";
import { cn } from "@/lib/utils";

function getIcon(name: string) {
  const Icon = (LucideIcons as unknown as Record<string, React.ComponentType<{ className?: string }>>)[name];
  return Icon || LucideIcons.Circle;
}

const categoryColors: Record<string, string> = {
  biomedical: "text-chart-4 border-chart-4/30 bg-chart-4/10",
  ai: "text-scientific border-scientific/30 bg-scientific-muted",
  signal: "text-chart-2 border-chart-2/30 bg-chart-2/10",
  imaging: "text-chart-5 border-chart-5/30 bg-chart-5/10",
  hardware: "text-maroon border-maroon/30 bg-maroon/10",
  modelling: "text-chart-3 border-chart-3/30 bg-chart-3/10",
};

export function ResearchPage() {
  const { setView } = useView();

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line py-16 sm:py-20">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-grid-faint opacity-50" />
          <div
            className="absolute inset-x-0 top-0 h-[400px]"
            style={{
              background:
                "radial-gradient(ellipse 80% 60% at 50% 0%, hsl(var(--scientific) / 0.08), transparent 70%)",
            }}
          />
        </div>
        <div className="container-editorial">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Reveal>
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-scientific">
                  Research · Programme Overview
                </span>
              </Reveal>
              <Reveal delay={0.05}>
                <h1 className="mt-4 text-balance text-4xl font-semibold tracking-tightest text-foreground sm:text-5xl lg:text-6xl">
                  Engineering at the convergence of{" "}
                  <span className="text-ink-gradient">
                    biomedicine, intelligence, and signal.
                  </span>
                </h1>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
                  The laboratory operates on twelve verified research domains,
                  organised across six disciplinary categories. Each domain feeds
                  into publications, projects, and supervision — and each
                  contributes to a translational pipeline running from engineering
                  foundation to healthcare impact.
                </p>
              </Reveal>
              <Reveal delay={0.18}>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button
                    onClick={() => setView("projects")}
                    className="h-10 rounded-full"
                  >
                    View Projects
                    <ArrowRight className="ml-1.5 h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setView("publications")}
                    className="h-10 rounded-full"
                  >
                    Publications
                  </Button>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.2}>
              <div className="lg:col-span-5">
                <div className="relative overflow-hidden rounded-2xl border border-line bg-surface/40 p-6">
                  <div className="absolute inset-x-0 top-0 h-32">
                    <BioSignalCanvas
                      className="h-full w-full"
                      variant="neural"
                      density={1.5}
                      amplitude={0.8}
                      speed={0.5}
                    />
                  </div>
                  <div className="relative mt-28 space-y-3">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      At a glance
                    </p>
                    <div className="grid grid-cols-3 gap-3">
                      <Stat label="Domains" value="12" />
                      <Stat label="Categories" value="6" />
                      <Stat label="Projects" value="5" />
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Full research area listing by category */}
      <section className="border-b border-line py-20">
        <div className="container-editorial">
          <SectionHeader
            eyebrow="Research Areas"
            title="Twelve domains across six categories."
            description="A structured, category-organised view of every verified research domain, with descriptions and associated keywords."
          />
          <div className="mt-10 space-y-8">
            {researchCategories.map((cat, catIdx) => {
              const areas = researchAreas.filter((a) => a.category === cat.id);
              return (
                <Reveal key={cat.id} delay={catIdx * 0.05}>
                  <div className="rounded-2xl border border-line bg-background p-6 sm:p-8">
                    <div className="flex items-baseline justify-between">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-wider text-scientific">
                          Category · {String(catIdx + 1).padStart(2, "0")}
                        </p>
                        <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-foreground">
                          {cat.label}
                        </h3>
                        <p className="mt-1 text-[13px] text-muted-foreground">
                          {cat.description}
                        </p>
                      </div>
                      <span className="font-mono text-2xl font-semibold tracking-tight text-foreground">
                        {areas.length}
                      </span>
                    </div>
                    <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {areas.map((area) => {
                        const Icon = getIcon(area.icon);
                        return (
                          <div
                            key={area.id}
                            className="group rounded-xl border border-line bg-surface/40 p-4 transition-all hover:border-line-strong hover:shadow-sm"
                          >
                            <div className="flex items-start gap-3">
                              <div
                                className={cn(
                                  "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border",
                                  categoryColors[area.category],
                                )}
                              >
                                <Icon className="h-4 w-4" />
                              </div>
                              <div className="min-w-0">
                                <h4 className="text-sm font-semibold text-foreground">
                                  {area.shortLabel}
                                </h4>
                                <p className="mt-1 text-[12px] leading-relaxed text-muted-foreground">
                                  {area.description}
                                </p>
                              </div>
                            </div>
                            <div className="mt-3 flex flex-wrap gap-1">
                              {area.keywords.slice(0, 3).map((kw) => (
                                <span
                                  key={kw}
                                  className="rounded-full border border-line bg-background px-1.5 py-0.5 font-mono text-[9px] text-muted-foreground"
                                >
                                  {kw}
                                </span>
                              ))}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Reuse the interactive ecosystem and philosophy */}
      <ResearchEcosystem />
      <ResearchPhilosophy />

      {/* CTA */}
      <section className="border-t border-line py-20">
        <div className="container-editorial">
          <Reveal>
            <div className="relative overflow-hidden rounded-2xl border border-line bg-foreground p-8 text-background sm:p-12">
              <div className="absolute inset-0 bg-grid-faint opacity-20" />
              <div className="relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
                <div className="max-w-2xl">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-scientific" />
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-scientific">
                      Open to collaboration
                    </span>
                  </div>
                  <h3 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
                    Interested in research collaboration or supervision?
                  </h3>
                  <p className="mt-3 text-base text-background/80">
                    The laboratory welcomes inquiries from researchers, PhD and
                    M.Sc. candidates, industry partners, and academic institutions
                    worldwide.
                  </p>
                </div>
                <Button
                  size="lg"
                  variant="secondary"
                  onClick={() => setView("contact")}
                  className="h-11 shrink-0 rounded-full"
                >
                  Start a conversation
                  <ArrowRight className="ml-1.5 h-4 w-4" />
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-line bg-background px-3 py-2 text-center">
      <p className="text-2xl font-semibold tracking-tight text-foreground">
        {value}
      </p>
      <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
        {label}
      </p>
    </div>
  );
}
