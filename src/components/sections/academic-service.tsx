"use client";

import { motion } from "framer-motion";
import { BookOpen, FileCheck, Globe2, ShieldCheck } from "lucide-react";
import { SectionHeader } from "@/components/ui-custom/section-header";
import { Reveal } from "@/components/ui-custom/reveal";
import { CountUp } from "@/components/ui-custom/count-up";
import {
  editorialPositions,
  editorialRoleLabels,
  professionalMemberships,
  academicServiceStats,
} from "@/data/academic-service";
import { collaboratorStats } from "@/data/collaborators";
import { cn } from "@/lib/utils";

const roleColors: Record<string, string> = {
  "associate-editor": "text-scientific border-scientific/30 bg-scientific-muted",
  "guest-associate-editor": "text-chart-2 border-chart-2/30 bg-chart-2/10",
  "guest-editor": "text-maroon border-maroon/30 bg-maroon/10",
  "review-editor": "text-chart-4 border-chart-4/30 bg-chart-4/10",
};

export function AcademicService() {
  return (
    <section
      className="relative border-t border-line py-20 sm:py-28"
      aria-labelledby="service-heading"
    >
      <div className="container-editorial">
        <SectionHeader
          eyebrow="Academic Service"
          title="Editorial leadership across IEEE, Elsevier, MDPI, and Frontiers."
          description="The professor contributes to the international scholarly community as Associate Editor, Guest Editor, and Review Editor across seven journal positions, supporting the peer-review process for some of the world's leading engineering and AI venues."
        />

        {/* Stats summary */}
        <Reveal delay={0.1}>
          <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-4">
            <ServiceStat
              icon={FileCheck}
              label="Editorial Positions"
              value={academicServiceStats.editorialPositions}
              description="Active editorial roles"
            />
            <ServiceStat
              icon={BookOpen}
              label="Journals Served"
              value={academicServiceStats.journals}
              description="Distinct journal venues"
            />
            <ServiceStat
              icon={Globe2}
              label="Publishers"
              value={academicServiceStats.publishers}
              description="IEEE, Elsevier, MDPI, Frontiers"
            />
            <ServiceStat
              icon={ShieldCheck}
              label="Memberships"
              value={professionalMemberships.length}
              description="Professional bodies"
            />
          </div>
        </Reveal>

        {/* Editorial positions — detailed grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
          {editorialPositions.map((pos, idx) => (
            <Reveal key={pos.id} delay={idx * 0.06}>
              <motion.div
                whileHover={{ y: -2 }}
                className="group relative h-full overflow-hidden rounded-xl border border-line bg-background p-5 transition-shadow hover:shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <span
                      className={cn(
                        "inline-flex items-center rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider",
                        roleColors[pos.role],
                      )}
                    >
                      {editorialRoleLabels[pos.role]}
                    </span>
                    <h3 className="mt-2.5 text-base font-semibold leading-snug text-foreground">
                      {pos.journal}
                    </h3>
                    {pos.publisher && (
                      <p className="mt-0.5 text-[12px] text-muted-foreground">
                        {pos.publisher}
                      </p>
                    )}
                  </div>
                  {pos.current && (
                    <span className="flex shrink-0 items-center gap-1 rounded-full border border-scientific/30 bg-scientific-muted px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-scientific">
                      <span className="h-1 w-1 rounded-full bg-scientific" />
                      Active
                    </span>
                  )}
                </div>
                <div className="mt-3 border-t border-line pt-3">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    Field
                  </p>
                  <p className="mt-1 text-[13px] text-foreground/85">{pos.field}</p>
                </div>
                {pos.scope && (
                  <p className="mt-3 text-[12px] leading-relaxed text-muted-foreground">
                    {pos.scope}
                  </p>
                )}
              </motion.div>
            </Reveal>
          ))}
        </div>

        {/* Professional memberships + Collaborator network */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Reveal delay={0.3}>
            <div className="h-full rounded-2xl border border-line bg-surface/40 p-6">
              <h3 className="text-sm font-semibold text-foreground">
                Professional Membership
              </h3>
              <ul className="mt-4 space-y-3">
                {professionalMemberships.map((m) => (
                  <li
                    key={m.id}
                    className="flex items-start gap-3 rounded-lg border border-line bg-background p-4"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-scientific/30 bg-scientific-muted">
                      <ShieldCheck className="h-4 w-4 text-scientific" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {m.grade}
                      </p>
                      <p className="mt-0.5 text-[12px] text-muted-foreground">
                        {m.organization}
                      </p>
                      <p className="mt-0.5 text-[11px] text-muted-foreground/80">
                        {m.field}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.35}>
            <div className="h-full rounded-2xl border border-line bg-surface/40 p-6">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-foreground">
                  Collaborator Network
                </h3>
                <span className="font-mono text-2xl font-semibold tracking-tight text-foreground">
                  <CountUp to={collaboratorStats.total} duration={1.5} />
                </span>
              </div>
              <p className="mt-2 text-[12px] text-muted-foreground">
                Verified academic collaborators across six regions
              </p>
              <ul className="mt-4 space-y-2">
                {collaboratorStats.byRegion.map((r) => (
                  <li
                    key={r.region}
                    className="flex items-center justify-between rounded-lg border border-line bg-background px-3 py-2"
                  >
                    <span className="text-[13px] text-foreground/85">{r.label}</span>
                    <span className="font-mono text-xs font-medium text-scientific">
                      {r.count}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ServiceStat({
  icon: Icon,
  label,
  value,
  description,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: number;
  description: string;
}) {
  return (
    <div className="flex flex-col gap-3 bg-background p-5 sm:p-6">
      <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-scientific/30 bg-scientific-muted">
        <Icon className="h-4 w-4 text-scientific" />
      </div>
      <div>
        <p className="text-3xl font-semibold tracking-tight text-foreground">
          <CountUp to={value} duration={1.5} />
        </p>
        <p className="mt-1 text-sm font-medium text-foreground">{label}</p>
        <p className="mt-0.5 text-[12px] leading-relaxed text-muted-foreground">
          {description}
        </p>
      </div>
    </div>
  );
}
