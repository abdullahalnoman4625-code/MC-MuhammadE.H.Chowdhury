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
  biomedical: "text-teal border-teal/30 bg-teal/10",
  ai: "text-cyan border-cyan/30 bg-cyan/10",
  signal: "text-navy border-navy/25 bg-navy/8",
  imaging: "text-gold border-gold/30 bg-gold/10",
  hardware: "text-maroon border-maroon/30 bg-maroon/10",
  modelling: "text-teal border-teal/30 bg-teal/10",
};

export function ResearchPage() {
  const { setView } = useView();

  return (
    <>
      {/* Hero */}
      <section className="bg-section-navy relative overflow-hidden border-b border-line-inverse py-16 sm:py-20">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-grid-faint-inverse opacity-50" />
          <div
            className="absolute -right-32 top-0 h-[500px] w-[500px] rounded-full opacity-25 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, oklch(0.42 0.05 185 / 0.5), transparent 70%)",
            }}
          />
        </div>
        <div className="container-editorial relative">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Reveal>
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold">
                  Research · Programme Overview
                </span>
              </Reveal>
              <Reveal delay={0.05}>
                <h1 className="mt-4 text-balance text-4xl font-semibold tracking-tightest text-ink-inverse sm:text-5xl lg:text-6xl">
                  Engineering at the convergence of{" "}
                  <span className="text-light-gradient">
                    biomedicine, intelligence, and signal.
                  </span>
                </h1>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-ink-inverse-muted">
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
                    className="h-10 rounded-full bg-cyan text-cyan-foreground hover:bg-cyan/90"
                  >
                    View Projects
                    <ArrowRight className="ml-1.5 h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setView("publications")}
                    className="h-10 rounded-full border-line-inverse bg-transparent text-ink-inverse hover:bg-white/5 hover:text-ink-inverse"
                  >
                    Publications
                  </Button>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.2}>
              <div className="lg:col-span-5">
                <div className="relative overflow-hidden rounded-2xl border border-line-inverse bg-navy-deep/40 p-6 backdrop-blur-sm">
                  <div className="absolute inset-x-0 top-0 h-32">
                    <BioSignalCanvas
                      className="h-full w-full"
                      variant="neural"
                      density={1.5}
                      amplitude={0.8}
                      speed={0.5}
                      inverse
                    />
                  </div>
                  <div className="relative mt-28 space-y-3">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-ink-inverse-muted/70">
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
      <section className="bg-section-ivory border-b border-line py-20">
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
                  <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
                    <div className="flex items-baseline justify-between">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-wider text-teal">
                          Category · {String(catIdx + 1).padStart(2, "0")}
                        </p>
                        <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-navy">
                          {cat.label}
                        </h3>
                        <p className="mt-1 text-[13px] text-muted-foreground">
                          {cat.description}
                        </p>
                      </div>
                      <span className="font-numeric font-mono text-2xl font-semibold tracking-tight text-navy">
                        {areas.length}
                      </span>
                    </div>
                    <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {areas.map((area) => {
                        const Icon = getIcon(area.icon);
                        return (
                          <div
                            key={area.id}
                            className="group rounded-xl border border-line bg-surface/60 p-4 transition-all hover:border-line-strong hover:shadow-sm"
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
                                  className="rounded-full border border-line bg-surface px-1.5 py-0.5 font-mono text-[9px] text-muted-foreground"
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
      <section className="bg-section-ivory border-t border-line py-20">
        <div className="container-editorial">
          <Reveal>
            <div className="relative overflow-hidden rounded-2xl border border-line-inverse bg-section-navy p-8 text-ink-inverse sm:p-12">
              <div className="absolute inset-0 bg-grid-faint-inverse opacity-30" />
              <div className="relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
                <div className="max-w-2xl">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-gold" />
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold">
                      Open to collaboration
                    </span>
                  </div>
                  <h3 className="mt-4 text-2xl font-semibold tracking-tight text-ink-inverse sm:text-3xl">
                    Interested in research collaboration or supervision?
                  </h3>
                  <p className="mt-3 text-base text-ink-inverse-muted">
                    The laboratory welcomes inquiries from researchers, PhD and
                    M.Sc. candidates, industry partners, and academic institutions
                    worldwide.
                  </p>
                </div>
                <Button
                  size="lg"
                  className="h-11 shrink-0 rounded-full bg-cyan text-cyan-foreground hover:bg-cyan/90"
                  onClick={() => setView("contact")}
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
    <div className="rounded-lg border border-line-inverse bg-navy-deep/40 px-3 py-2 text-center">
      <p className="font-numeric text-2xl font-semibold tracking-tight text-ink-inverse">
        {value}
      </p>
      <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-ink-inverse-muted">
        {label}
      </p>
    </div>
  );
}
