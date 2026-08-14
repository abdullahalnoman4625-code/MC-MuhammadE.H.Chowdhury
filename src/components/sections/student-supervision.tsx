"use client";

import { motion } from "framer-motion";
import { GraduationCap, UserCheck, Users, Info } from "lucide-react";
import { SectionHeader } from "@/components/ui-custom/section-header";
import { Reveal } from "@/components/ui-custom/reveal";
import { CountUp } from "@/components/ui-custom/count-up";
import { supervisionStats } from "@/data/students";
import { cn } from "@/lib/utils";

const degreeConfig = [
  {
    key: "phd" as const,
    icon: GraduationCap,
    color: "text-scientific border-scientific/30 bg-scientific-muted",
  },
  {
    key: "ms" as const,
    icon: UserCheck,
    color: "text-chart-2 border-chart-2/30 bg-chart-2/10",
  },
  {
    key: "undergraduate" as const,
    icon: Users,
    color: "text-chart-4 border-chart-4/30 bg-chart-4/10",
  },
];

export function StudentSupervision() {
  return (
    <section
      className="relative border-t border-line bg-surface/30 py-20 sm:py-28"
      aria-labelledby="students-heading"
    >
      <div className="container-editorial">
        <SectionHeader
          eyebrow="Student Supervision"
          title="Seventy-six researchers mentored across doctoral, master's, and undergraduate levels."
          description="Mentorship is a core dimension of the laboratory's academic contribution. The verified totals below reflect the cumulative supervision record across all degree levels."
        />

        {/* Supervision totals */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {degreeConfig.map((cfg, idx) => {
            const stat = supervisionStats[cfg.key];
            return (
              <Reveal key={cfg.key} delay={idx * 0.1}>
                <div className="group relative h-full overflow-hidden rounded-2xl border border-line bg-background p-6 transition-all hover:shadow-md">
                  <div className="absolute right-0 top-0 h-24 w-24 translate-x-6 -translate-y-6 rounded-full bg-scientific/5 blur-2xl transition-all group-hover:bg-scientific/10" />
                  <div className="relative">
                    <div className="flex items-start justify-between">
                      <div
                        className={cn(
                          "flex h-12 w-12 items-center justify-center rounded-xl border",
                          cfg.color,
                        )}
                      >
                        <cfg.icon className="h-5 w-5" />
                      </div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                        Verified
                      </span>
                    </div>
                    <div className="mt-6">
                      <p className="text-5xl font-semibold tracking-tightest text-foreground">
                        <CountUp to={stat.count} duration={1.8} />
                      </p>
                      <p className="mt-2 text-base font-semibold text-foreground">
                        {stat.label}
                      </p>
                      <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">
                        {stat.description}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Aggregate */}
        <Reveal delay={0.4}>
          <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-line bg-background p-6 sm:flex-row sm:items-center sm:p-8">
            <div className="flex items-center gap-5">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-foreground">
                <Users className="h-6 w-6 text-background" />
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  Total Supervised
                </p>
                <p className="mt-1 text-3xl font-semibold tracking-tight text-foreground">
                  <CountUp to={supervisionStats.total} duration={2} suffix="+" />
                </p>
              </div>
            </div>
            <div className="max-w-md text-[13px] leading-relaxed text-muted-foreground">
              The aggregate reflects 8 doctoral, 15 master's, and 53 undergraduate researchers supervised across the professor's career at Qatar University and previously at the University of Dhaka.
            </div>
          </div>
        </Reveal>

        {/* Note on individual records */}
        <Reveal delay={0.5}>
          <div className="mt-8 flex items-start gap-3 rounded-xl border border-dashed border-line bg-surface/40 p-5">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-scientific" />
            <div>
              <p className="text-sm font-medium text-foreground">
                Individual student profiles
              </p>
              <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">
                Individual student names, theses, and graduation years were not
                extractable from the source site's protected sub-pages. The
                architecture supports structured profiles — these can be added by
                linking to the professor's institutional supervision records or by
                syncing with the university's research management system.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
