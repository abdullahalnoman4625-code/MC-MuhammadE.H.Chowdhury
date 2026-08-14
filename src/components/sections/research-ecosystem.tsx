"use client";

import { useState, useMemo, createElement } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeader } from "@/components/ui-custom/section-header";
import { Reveal } from "@/components/ui-custom/reveal";
import {
  researchAreas,
  researchCategories,
  ResearchArea,
} from "@/data/research";
import * as LucideIcons from "lucide-react";
import { cn } from "@/lib/utils";

function getIcon(name: string) {
  const Icon = (LucideIcons as unknown as Record<string, React.ComponentType<{ className?: string }>>)[name];
  return Icon || LucideIcons.Circle;
}

const categoryColors: Record<string, string> = {
  biomedical: "text-chart-4",
  ai: "text-scientific",
  signal: "text-chart-2",
  imaging: "text-chart-5",
  hardware: "text-maroon",
  modelling: "text-chart-3",
};

const categoryBg: Record<string, string> = {
  biomedical: "bg-chart-4/10 border-chart-4/30",
  ai: "bg-scientific-muted border-scientific/30",
  signal: "bg-chart-2/10 border-chart-2/30",
  imaging: "bg-chart-5/10 border-chart-5/30",
  hardware: "bg-maroon/10 border-maroon/30",
  modelling: "bg-chart-3/10 border-chart-3/30",
};

export function ResearchEcosystem() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [hoveredArea, setHoveredArea] = useState<ResearchArea | null>(null);

  const filteredAreas = useMemo(() => {
    if (activeCategory === "all") return researchAreas;
    return researchAreas.filter((a) => a.category === activeCategory);
  }, [activeCategory]);

  return (
    <section
      className="relative border-t border-line py-20 sm:py-28"
      aria-labelledby="research-ecosystem-heading"
    >
      <div className="container-editorial">
        <SectionHeader
          eyebrow="Research Ecosystem"
          title="An interconnected programme spanning biomedical, AI, and engineering."
          description="Explore the twelve research domains that compose the laboratory's intellectual footprint. Each area feeds into and is reinforced by the others — biology informs algorithms, hardware constrains methods, and clinical need directs engineering."
        />

        {/* Category filter */}
        <Reveal delay={0.1}>
          <div className="no-scrollbar mt-10 flex gap-2 overflow-x-auto pb-2">
            <CategoryChip
              label="All Areas"
              count={researchAreas.length}
              active={activeCategory === "all"}
              onClick={() => setActiveCategory("all")}
            />
            {researchCategories.map((cat) => (
              <CategoryChip
                key={cat.id}
                label={cat.label}
                count={researchAreas.filter((a) => a.category === cat.id).length}
                active={activeCategory === cat.id}
                onClick={() => setActiveCategory(cat.id)}
              />
            ))}
          </div>
        </Reveal>

        {/* Node graph */}
        <Reveal delay={0.15}>
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Node map */}
            <div className="lg:col-span-8">
              <div className="relative overflow-hidden rounded-2xl border border-line bg-surface/40 p-6 sm:p-8">
                <div className="absolute inset-0 bg-grid-faint opacity-40" />

                <div className="relative">
                  {/* Central hub */}
                  <div className="mb-8 flex items-center justify-center">
                    <div className="relative">
                      <div className="absolute -inset-3 rounded-full bg-scientific/10 blur-xl" />
                      <div className="relative flex h-24 w-24 flex-col items-center justify-center rounded-full border border-scientific/30 bg-background">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                          Research
                        </span>
                        <span className="mt-0.5 text-xs font-semibold text-scientific">
                          Core
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Node grid */}
                  <motion.div
                    layout
                    className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4"
                  >
                    <AnimatePresence mode="popLayout">
                      {filteredAreas.map((area, idx) => {
                        return (
                          <motion.button
                            key={area.id}
                            layout
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{
                              duration: 0.3,
                              delay: idx * 0.03,
                            }}
                            onMouseEnter={() => setHoveredArea(area)}
                            onMouseLeave={() => setHoveredArea(null)}
                            onFocus={() => setHoveredArea(area)}
                            onBlur={() => setHoveredArea(null)}
                            className={cn(
                              "group relative flex flex-col items-start gap-3 rounded-xl border bg-background p-4 text-left transition-all hover:shadow-sm",
                              categoryBg[area.category],
                              hoveredArea?.id === area.id && "ring-2 ring-scientific/40",
                            )}
                          >
                            <div
                              className={cn(
                                "flex h-9 w-9 items-center justify-center rounded-lg bg-background/60",
                                categoryColors[area.category],
                              )}
                            >
                              <AreaIcon iconName={area.icon} className="h-4 w-4" />
                            </div>
                            <div>
                              <p className="text-[12px] font-semibold leading-tight text-foreground">
                                {area.shortLabel}
                              </p>
                              <p className="mt-1 text-[10px] uppercase tracking-wider text-muted-foreground">
                                {researchCategories.find((c) => c.id === area.category)?.label}
                              </p>
                            </div>
                          </motion.button>
                        );
                      })}
                    </AnimatePresence>
                  </motion.div>
                </div>
              </div>
            </div>

            {/* Detail panel */}
            <div className="lg:col-span-4">
              <div className="sticky top-24 overflow-hidden rounded-2xl border border-line bg-background">
                <AnimatePresence mode="wait">
                  {hoveredArea ? (
                    <motion.div
                      key={hoveredArea.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                      className="p-6"
                    >
                      <div
                        className={cn(
                          "mb-4 flex h-10 w-10 items-center justify-center rounded-lg border",
                          categoryBg[hoveredArea.category],
                        )}
                      >
                        <AreaIcon
                          iconName={hoveredArea.icon}
                          className={cn("h-4 w-4", categoryColors[hoveredArea.category])}
                        />
                      </div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                        {researchCategories.find((c) => c.id === hoveredArea.category)?.label}
                      </p>
                      <h3 className="mt-1 text-lg font-semibold tracking-tight text-foreground">
                        {hoveredArea.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                        {hoveredArea.description}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {hoveredArea.keywords.map((kw) => (
                          <span
                            key={kw}
                            className="rounded-full border border-line bg-muted/40 px-2 py-0.5 font-mono text-[10px] text-muted-foreground"
                          >
                            {kw}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="default"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="p-6"
                    >
                      <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                        Research Detail
                      </p>
                      <h3 className="mt-2 text-lg font-semibold tracking-tight text-foreground">
                        Hover any node to inspect
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                        Each research area connects to publications, projects, and student supervision across the site. Use the filters above to focus on a particular domain.
                      </p>
                      <div className="mt-6 grid grid-cols-2 gap-3 border-t border-line pt-6">
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                            Total Areas
                          </p>
                          <p className="mt-1 text-2xl font-semibold tracking-tight text-foreground">
                            {researchAreas.length}
                          </p>
                        </div>
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                            Domains
                          </p>
                          <p className="mt-1 text-2xl font-semibold tracking-tight text-foreground">
                            {researchCategories.length}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function CategoryChip({
  label,
  count,
  active,
  onClick,
}: {
  label: string;
  count: number;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-all",
        active
          ? "border-foreground bg-foreground text-background"
          : "border-line bg-background text-muted-foreground hover:border-line-strong hover:text-foreground",
      )}
    >
      <span>{label}</span>
      <span
        className={cn(
          "rounded-full px-1.5 py-0.5 font-mono text-[10px]",
          active ? "bg-background/20" : "bg-muted text-muted-foreground",
        )}
      >
        {count}
      </span>
    </button>
  );
}

/**
 * AreaIcon — stable component that resolves a lucide icon by name.
 * Uses createElement to avoid creating a component during render.
 */
function AreaIcon({
  iconName,
  className,
}: {
  iconName: string;
  className?: string;
}) {
  return createElement(getIcon(iconName), { className });
}

