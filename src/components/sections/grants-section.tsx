"use client";

import { motion } from "framer-motion";
import { Landmark, Coins, Users, FileText } from "lucide-react";
import { SectionHeader } from "@/components/ui-custom/section-header";
import { Reveal } from "@/components/ui-custom/reveal";
import { CountUp } from "@/components/ui-custom/count-up";
import {
  grantSummary,
  grantTotals,
  representativeGrants,
  grantTypeLabels,
  grantRoleLabels,
} from "@/data/grants";
import { cn } from "@/lib/utils";

export function GrantsSection() {
  return (
    <section
      className="relative border-t border-line py-20 sm:py-28"
      aria-labelledby="grants-heading"
    >
      <div className="container-editorial">
        <SectionHeader
          eyebrow="Grants & Funding"
          title="Twenty-nine research grants as principal investigator across QNRF, HMC, and Qatar University."
          description="The laboratory has built a sustained funding record through nationally competitive QNRF programmes, clinical partnership with Hamad Medical Corporation, and Qatar University's internal research ecosystem. The breakdown below reflects verified grant counts and roles."
        />

        {/* Aggregate totals */}
        <Reveal delay={0.1}>
          <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-4">
            <GrantTotalCard
              icon={Landmark}
              label="QNRF Grants"
              count={grantTotals.qnrf}
              description="Qatar National Research Fund programmes (NPRP, ARG, PPM, UREP)"
            />
            <GrantTotalCard
              icon={Coins}
              label="HMC Grants"
              count={grantTotals.hmc}
              description="Hamad Medical Corporation innovation partnership"
            />
            <GrantTotalCard
              icon={FileText}
              label="QU Internal Grants"
              count={grantTotals.quInternal}
              description="Post-Doc, IRCC, HIG, Collaborative, and ERG programmes"
            />
            <GrantTotalCard
              icon={Users}
              label="Student Grants"
              count={grantTotals.student}
              description="Several student-led research grants supervised"
            />
          </div>
        </Reveal>

        {/* Funding body breakdown */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {[
            grantSummary.qnrf,
            grantSummary.hmc,
            grantSummary.internal,
          ].map((body, idx) => (
            <Reveal key={body.label} delay={0.15 + idx * 0.08}>
              <div className="h-full rounded-2xl border border-line bg-background p-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-foreground">
                    {body.label}
                  </h3>
                  <span className="font-mono text-2xl font-semibold tracking-tight text-foreground">
                    <CountUp to={body.total} duration={1.5} />
                  </span>
                </div>
                <div className="mt-4 h-px bg-line" />
                <ul className="mt-4 space-y-2">
                  {body.grants.map((g) => (
                    <li
                      key={`${g.type}-${g.role}`}
                      className="flex items-center justify-between text-[13px]"
                    >
                      <span className="text-foreground/85">
                        {grantTypeLabels[g.type].split(" — ")[0]} as{" "}
                        <span className="font-medium text-foreground">
                          {g.role}
                        </span>
                      </span>
                      <span className="font-mono text-xs text-muted-foreground">
                        × {g.count}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Representative grants — detailed list */}
        <Reveal delay={0.4}>
          <div className="mt-10 overflow-hidden rounded-2xl border border-line bg-surface/30">
            <div className="flex items-center justify-between border-b border-line bg-background px-6 py-4">
              <h3 className="text-sm font-semibold text-foreground">
                Representative Grants
              </h3>
              <span className="font-mono text-[11px] text-muted-foreground">
                Roles verified · project codes pending
              </span>
            </div>
            <ul className="divide-y divide-line">
              {representativeGrants.map((grant, idx) => (
                <motion.li
                  key={grant.id}
                  initial={{ opacity: 0, y: 6 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.3, delay: Math.min(idx * 0.04, 0.4) }}
                  className="grid grid-cols-1 gap-2 px-6 py-4 sm:grid-cols-12 sm:gap-4 sm:px-6"
                >
                  <div className="sm:col-span-3">
                    <span
                      className={cn(
                        "inline-flex items-center rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider",
                        "border-scientific/30 bg-scientific-muted text-scientific",
                      )}
                    >
                      {grantRoleLabels[grant.role]}
                    </span>
                  </div>
                  <div className="sm:col-span-6">
                    <h4 className="text-sm font-medium leading-snug text-foreground">
                      {grant.name}
                    </h4>
                    <p className="mt-0.5 text-[12px] text-muted-foreground">
                      {grant.description}
                    </p>
                  </div>
                  <div className="text-[12px] text-muted-foreground sm:col-span-3 sm:text-right">
                    {grant.fundingBody}
                  </div>
                </motion.li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.5}>
          <p className="mt-6 text-[12px] italic text-muted-foreground">
            Note: Specific grant project codes, awarded amounts, and active periods
            were not extractable from the source site. Detailed grant records can be
            added by linking to Qatar University's research office or QNRF's project
            registry.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function GrantTotalCard({
  icon: Icon,
  label,
  count,
  description,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  count: number;
  description: string;
}) {
  return (
    <div className="flex flex-col gap-3 bg-background p-5 sm:p-6">
      <div className="flex items-center justify-between">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-scientific/30 bg-scientific-muted">
          <Icon className="h-4 w-4 text-scientific" />
        </div>
      </div>
      <div>
        <p className="text-3xl font-semibold tracking-tight text-foreground">
          <CountUp to={count} duration={1.5} />
        </p>
        <p className="mt-1 text-sm font-medium text-foreground">{label}</p>
        <p className="mt-1 text-[12px] leading-relaxed text-muted-foreground">
          {description}
        </p>
      </div>
    </div>
  );
}
