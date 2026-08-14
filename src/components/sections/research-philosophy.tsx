"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SectionHeader } from "@/components/ui-custom/section-header";
import { Reveal } from "@/components/ui-custom/reveal";
import { researchPhilosophy } from "@/data/research";
import * as LucideIcons from "lucide-react";

function getIcon(name: string) {
  const Icon = (LucideIcons as unknown as Record<string, React.ComponentType<{ className?: string }>>)[name];
  return Icon || LucideIcons.Circle;
}

export function ResearchPhilosophy() {
  return (
    <section
      className="bg-section-teal relative overflow-hidden border-y border-line-inverse py-20 sm:py-28"
      aria-labelledby="philosophy-heading"
    >
      {/* Decorative grid + accents */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-grid-faint-inverse opacity-40" />
        <div
          className="absolute -right-32 top-1/4 h-[400px] w-[400px] rounded-full opacity-30 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, oklch(0.55 0.09 200 / 0.5), transparent 70%)",
          }}
        />
      </div>

      <div className="container-editorial relative">
        <SectionHeader
          eyebrow="Research Philosophy"
          title="From engineering foundation to healthcare impact."
          description="The laboratory operates on a translational pipeline: rigorous electrical engineering underpins every methodology, biomedical data provides the empirical substrate, machine learning extracts the actionable signal, integrated systems deliver it in the field, and measurable healthcare impact closes the loop."
          inverse
        />

        <div className="mt-14">
          {/* Pipeline visualization */}
          <div className="relative">
            {/* Connecting line */}
            <div className="absolute left-0 right-0 top-12 hidden h-px bg-gradient-to-r from-transparent via-cyan/40 to-transparent lg:block" />

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-5 lg:gap-4">
              {researchPhilosophy.map((stage, idx) => {
                const Icon = getIcon(stage.icon);
                return (
                  <Reveal key={stage.id} delay={idx * 0.08}>
                    <div className="group relative flex flex-col items-start">
                      {/* Node */}
                      <div className="relative z-10 mb-5 flex h-24 w-full items-center justify-start lg:justify-center">
                        <div className="relative">
                          <div className="absolute -inset-3 rounded-full bg-cyan/15 opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100" />
                          <div className="relative flex h-16 w-16 flex-col items-center justify-center rounded-full border border-line-inverse bg-navy-deep/40 backdrop-blur-sm transition-all duration-300 group-hover:border-cyan/50 group-hover:shadow-lg">
                            <Icon className="h-5 w-5 text-cyan" />
                          </div>
                          <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-gold font-mono text-[10px] font-semibold text-gold-foreground">
                            {idx + 1}
                          </span>
                        </div>

                        {/* Arrow on desktop */}
                        {idx < researchPhilosophy.length - 1 && (
                          <ArrowRight className="ml-3 hidden h-4 w-4 text-cyan/50 lg:block" />
                        )}
                      </div>

                      {/* Content */}
                      <div className="lg:text-center">
                        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-gold">
                          {stage.label}
                        </p>
                        <h3 className="mt-1.5 text-base font-semibold tracking-tight text-ink-inverse">
                          {stage.title}
                        </h3>
                        <p className="mt-2 text-[13px] leading-relaxed text-ink-inverse-muted">
                          {stage.description}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>

        {/* Closing statement */}
        <Reveal delay={0.3}>
          <div className="mt-16 flex flex-col items-start gap-6 border-t border-line-inverse pt-10 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-lg font-medium leading-relaxed text-ink-inverse">
                &ldquo;The endpoint is translational: earlier diagnosis, safer monitoring, lower-cost intervention, and measurable improvement in patient outcomes.&rdquo;
              </p>
              <p className="mt-2 font-mono text-xs uppercase tracking-wider text-ink-inverse-muted">
                — Research direction statement
              </p>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="flex shrink-0 items-center gap-3 rounded-full border border-line-inverse bg-navy-deep/40 px-4 py-2 backdrop-blur-sm"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
              <span className="font-mono text-[11px] uppercase tracking-wider text-ink-inverse-muted">
                5-stage translational pipeline
              </span>
            </motion.div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
