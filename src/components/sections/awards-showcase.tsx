"use client";

import { motion } from "framer-motion";
import { Award as AwardIcon, Trophy, Star } from "lucide-react";
import { SectionHeader } from "@/components/ui-custom/section-header";
import { Reveal } from "@/components/ui-custom/reveal";
import {
  awards,
  awardCategoryLabels,
  AwardCategory,
} from "@/data/awards";
import { cn } from "@/lib/utils";

const categoryColors: Record<AwardCategory, string> = {
  "scientific-ranking": "text-scientific border-scientific/30 bg-scientific-muted",
  "best-paper": "text-chart-2 border-chart-2/30 bg-chart-2/10",
  "best-poster": "text-chart-4 border-chart-4/30 bg-chart-4/10",
  competition: "text-chart-5 border-chart-5/30 bg-chart-5/10",
  innovation: "text-maroon border-maroon/30 bg-maroon/10",
  scholarship: "text-chart-3 border-chart-3/30 bg-chart-3/10",
};

export function AwardsShowcase() {
  // Sort by year desc
  const sorted = [...awards].sort((a, b) => b.year - a.year);
  const highlights = sorted.filter((a) => a.highlight);
  const regular = sorted.filter((a) => !a.highlight);

  return (
    <section
      className="relative border-t border-line bg-surface/30 py-20 sm:py-28"
      aria-labelledby="awards-heading"
    >
      <div className="container-editorial">
        <SectionHeader
          eyebrow="Awards & Recognition"
          title="Fifteen verified honours across scientific ranking, best paper, and innovation."
          description="Each entry below is sourced from the professor's official academic record. The collection spans three consecutive years of Stanford-Elsevier Top 2% Scientist recognition, multiple best paper awards, and prestigious scholarships."
        />

        {/* Highlights — featured recognition */}
        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
          {highlights.slice(0, 3).map((award, idx) => (
            <Reveal key={award.id} delay={idx * 0.08}>
              <div className="group relative h-full overflow-hidden rounded-2xl border border-line bg-background p-6 transition-all hover:shadow-md">
                <div className="absolute right-0 top-0 h-32 w-32 translate-x-8 -translate-y-8 rounded-full bg-scientific/5 blur-2xl transition-all group-hover:bg-scientific/10" />
                <div className="relative">
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-scientific/30 bg-scientific-muted">
                      <Trophy className="h-4 w-4 text-scientific" />
                    </div>
                    <span className="font-mono text-2xl font-semibold tracking-tight text-foreground">
                      {award.year}
                    </span>
                  </div>
                  <p className="mt-4 font-mono text-[10px] uppercase tracking-wider text-scientific">
                    {awardCategoryLabels[award.category]}
                  </p>
                  <h3 className="mt-1.5 text-base font-semibold leading-snug text-foreground">
                    {award.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
                    {award.description}
                  </p>
                  {award.issuer && (
                    <p className="mt-3 text-[11px] font-medium text-foreground/70">
                      Issued by {award.issuer}
                    </p>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Regular awards — editorial list */}
        <Reveal delay={0.2}>
          <div className="mt-10 overflow-hidden rounded-2xl border border-line bg-background">
            <div className="flex items-center justify-between border-b border-line bg-surface/40 px-6 py-4">
              <div className="flex items-center gap-2">
                <AwardIcon className="h-4 w-4 text-scientific" />
                <h3 className="text-sm font-semibold text-foreground">
                  Complete Recognition Record
                </h3>
              </div>
              <span className="font-mono text-[11px] text-muted-foreground">
                {awards.length} entries · sorted by year
              </span>
            </div>

            <ul className="divide-y divide-line">
              {sorted.map((award, idx) => (
                <motion.li
                  key={award.id}
                  initial={{ opacity: 0, y: 6 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.3, delay: Math.min(idx * 0.03, 0.4) }}
                  className="group flex items-start gap-4 px-6 py-4 transition-colors hover:bg-surface/40"
                >
                  <div className="flex w-12 shrink-0 flex-col items-center">
                    <span className="font-mono text-sm font-semibold text-foreground">
                      {award.year}
                    </span>
                    {award.highlight && (
                      <Star className="mt-0.5 h-3 w-3 text-scientific" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="text-sm font-medium leading-snug text-foreground">
                      {award.title}
                    </h4>
                    <p className="mt-0.5 text-[12px] text-muted-foreground">
                      {award.description}
                    </p>
                    {award.issuer && (
                      <p className="mt-1 text-[11px] text-muted-foreground/80">
                        {award.issuer}
                      </p>
                    )}
                  </div>
                  <span
                    className={cn(
                      "hidden shrink-0 rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider sm:inline-block",
                      categoryColors[award.category],
                    )}
                  >
                    {awardCategoryLabels[award.category]}
                  </span>
                </motion.li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
