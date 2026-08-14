"use client";

import { motion } from "framer-motion";
import {
  Download,
  Printer,
  GraduationCap,
  Briefcase,
  Award,
  BookOpen,
  Users,
  Coins,
  FileText,
  ShieldCheck,
  MapPin,
  Mail,
  Phone,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/ui-custom/section-header";
import { Reveal } from "@/components/ui-custom/reveal";
import { profile } from "@/data/profile";
import { education, experience } from "@/data/education";
import { awards, awardCategoryLabels } from "@/data/awards";
import { publicationStats } from "@/data/publications";
import { supervisionStats } from "@/data/students";
import { grantTotals, representativeGrants, grantTypeLabels, grantRoleLabels } from "@/data/grants";
import { editorialPositions, editorialRoleLabels, professionalMemberships } from "@/data/academic-service";
import { researchAreas } from "@/data/research";

export function CVPage() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <section
      className="relative border-t border-line py-20 sm:py-24 print:py-0"
      aria-labelledby="cv-heading"
    >
      <div className="container-editorial print:max-w-none print:px-0">
        {/* CV header */}
        <Reveal>
          <div className="no-print mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <SectionHeader
              eyebrow="Curriculum Vitae"
              title="Complete academic CV"
              description="Online and print-ready. Use the buttons below to download or print."
            />
            <div className="flex shrink-0 gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handlePrint}
                className="h-9 rounded-full"
              >
                <Printer className="mr-1.5 h-3.5 w-3.5" />
                Print
              </Button>
              <Button
                size="sm"
                onClick={handlePrint}
                className="h-9 rounded-full"
              >
                <Download className="mr-1.5 h-3.5 w-3.5" />
                Download PDF
              </Button>
            </div>
          </div>
        </Reveal>

        {/* CV document */}
        <div className="rounded-2xl border border-line bg-background p-6 sm:p-10 lg:p-12 print:rounded-none print:border-0 print:p-0">
          {/* Identity block */}
          <div className="border-b border-line pb-8">
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row">
              <div>
                <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                  {profile.honorific} {profile.name}
                </h1>
                <p className="mt-1 text-sm font-medium text-scientific">
                  {profile.credentials}
                </p>
                <p className="mt-3 text-base text-foreground">
                  {profile.title}
                </p>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  {profile.department}
                </p>
                <p className="text-sm text-muted-foreground">
                  {profile.college}, {profile.university}
                </p>
              </div>
              <div className="text-[13px] text-muted-foreground sm:text-right">
                <p className="flex items-center gap-2 sm:justify-end">
                  <MapPin className="h-3.5 w-3.5" />
                  {profile.addressLine}
                </p>
                <p className="mt-1.5 flex items-center gap-2 sm:justify-end">
                  <Phone className="h-3.5 w-3.5" />
                  {profile.phone}
                </p>
                <p className="mt-1.5 flex items-center gap-2 sm:justify-end">
                  <Mail className="h-3.5 w-3.5" />
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-scientific hover:underline"
                  >
                    {profile.email}
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* Research statement */}
          <CVSection title="Research Statement" icon={FileText}>
            <p className="text-[14px] leading-relaxed text-foreground/85">
              {profile.researchStatementLong}
            </p>
          </CVSection>

          {/* Education */}
          <CVSection title="Education" icon={GraduationCap}>
            <div className="space-y-4">
              {education.map((ed) => (
                <div
                  key={ed.id}
                  className="grid grid-cols-1 gap-1 sm:grid-cols-12 sm:gap-4"
                >
                  <div className="sm:col-span-3">
                    <p className="font-mono text-[12px] font-semibold text-scientific">
                      {ed.period}
                    </p>
                  </div>
                  <div className="sm:col-span-9">
                    <p className="text-[14px] font-semibold text-foreground">
                      {ed.degree}
                    </p>
                    <p className="text-[13px] text-muted-foreground">
                      {ed.institution}
                    </p>
                    <p className="text-[12px] text-muted-foreground">
                      {ed.location}, {ed.country}
                    </p>
                    {ed.classification && (
                      <p className="mt-0.5 text-[12px] italic text-foreground/75">
                        Classification: {ed.classification}
                      </p>
                    )}
                    {ed.thesisTitle && (
                      <p className="mt-0.5 text-[12px] text-foreground/80">
                        Thesis: &ldquo;{ed.thesisTitle}&rdquo;
                      </p>
                    )}
                    {ed.projectTitle && (
                      <p className="mt-0.5 text-[12px] text-foreground/80">
                        Project: &ldquo;{ed.projectTitle}&rdquo;
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CVSection>

          {/* Academic Experience */}
          <CVSection title="Academic Experience" icon={Briefcase}>
            <div className="space-y-4">
              {experience.map((exp) => (
                <div
                  key={exp.id}
                  className="grid grid-cols-1 gap-1 sm:grid-cols-12 sm:gap-4"
                >
                  <div className="sm:col-span-3">
                    <p className="font-mono text-[12px] font-semibold text-scientific">
                      {exp.period}
                    </p>
                    {exp.current && (
                      <span className="mt-0.5 inline-block rounded-full border border-scientific/30 bg-scientific-muted px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-scientific">
                        Current
                      </span>
                    )}
                  </div>
                  <div className="sm:col-span-9">
                    <p className="text-[14px] font-semibold text-foreground">
                      {exp.position}
                    </p>
                    <p className="text-[13px] text-muted-foreground">
                      {exp.institution}
                    </p>
                    <p className="text-[12px] text-muted-foreground">
                      {exp.location}, {exp.country}
                    </p>
                    <ul className="mt-1.5 space-y-0.5">
                      {exp.responsibilities.map((r) => (
                        <li
                          key={r}
                          className="flex items-start gap-1.5 text-[12px] text-foreground/75"
                        >
                          <span className="mt-1 h-0.5 w-0.5 shrink-0 rounded-full bg-scientific" />
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </CVSection>

          {/* Research Areas */}
          <CVSection title="Research Areas" icon={BookOpen}>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {researchAreas.map((area) => (
                <div
                  key={area.id}
                  className="rounded-lg border border-line bg-surface/40 px-3 py-2"
                >
                  <p className="text-[13px] font-medium text-foreground">
                    {area.title}
                  </p>
                </div>
              ))}
            </div>
          </CVSection>

          {/* Publications Summary */}
          <CVSection title="Publications" icon={FileText}>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
              <CVStat
                label="Journal"
                value={`${publicationStats.journal}+`}
              />
              <CVStat
                label="Conference"
                value={`${publicationStats.conference}+`}
              />
              <CVStat label="Books" value={String(publicationStats.books)} />
              <CVStat
                label="Book Chapters"
                value={String(publicationStats.bookChapters)}
              />
              <CVStat label="Patents" value={String(publicationStats.patents)} />
            </div>
          </CVSection>

          {/* Grants */}
          <CVSection title="Grants & Funding" icon={Coins}>
            <div className="mb-3 text-[13px] text-foreground/85">
              Total verified grants: <span className="font-semibold">{grantTotals.total}</span> —
              QNRF ({grantTotals.qnrf}), HMC ({grantTotals.hmc}), QU Internal ({grantTotals.quInternal}), Student ({grantTotals.student}).
            </div>
            <ul className="space-y-2">
              {representativeGrants.slice(0, 6).map((g) => (
                <li
                  key={g.id}
                  className="flex items-start justify-between gap-3 border-b border-line/50 pb-2 text-[13px]"
                >
                  <div>
                    <p className="font-medium text-foreground">{g.name}</p>
                    <p className="text-[12px] text-muted-foreground">
                      {g.fundingBody} · {grantRoleLabels[g.role]}
                    </p>
                  </div>
                  <span className="font-mono text-[11px] text-scientific">
                    {g.type.toUpperCase()}
                  </span>
                </li>
              ))}
            </ul>
          </CVSection>

          {/* Awards */}
          <CVSection title="Awards & Recognition" icon={Award}>
            <ul className="space-y-2">
              {[...awards]
                .sort((a, b) => b.year - a.year)
                .slice(0, 10)
                .map((aw) => (
                  <li
                    key={aw.id}
                    className="flex items-start justify-between gap-3 border-b border-line/50 pb-2 text-[13px]"
                  >
                    <div>
                      <p className="font-medium text-foreground">{aw.title}</p>
                      {aw.issuer && (
                        <p className="text-[12px] text-muted-foreground">
                          {aw.issuer} · {awardCategoryLabels[aw.category]}
                        </p>
                      )}
                    </div>
                    <span className="font-mono text-[11px] text-scientific">
                      {aw.year}
                    </span>
                  </li>
                ))}
            </ul>
          </CVSection>

          {/* Supervision */}
          <CVSection title="Student Supervision" icon={Users}>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <CVStat label="Ph.D." value={String(supervisionStats.phd.count)} />
              <CVStat label="M.Sc." value={String(supervisionStats.ms.count)} />
              <CVStat
                label="Undergraduate"
                value={String(supervisionStats.undergraduate.count)}
              />
              <CVStat
                label="Total"
                value={`${supervisionStats.total}+`}
              />
            </div>
          </CVSection>

          {/* Academic Service */}
          <CVSection title="Academic Service" icon={ShieldCheck}>
            <ul className="space-y-2">
              {editorialPositions.map((pos) => (
                <li
                  key={pos.id}
                  className="flex items-start justify-between gap-3 border-b border-line/50 pb-2 text-[13px]"
                >
                  <div>
                    <p className="font-medium text-foreground">
                      {editorialRoleLabels[pos.role]} — {pos.journal}
                    </p>
                    <p className="text-[12px] text-muted-foreground">
                      {pos.publisher} · {pos.field}
                    </p>
                  </div>
                  {pos.current && (
                    <span className="font-mono text-[10px] uppercase tracking-wider text-scientific">
                      Active
                    </span>
                  )}
                </li>
              ))}
            </ul>
            <div className="mt-4">
              <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                Professional Memberships
              </p>
              <ul className="mt-2 space-y-1">
                {professionalMemberships.map((m) => (
                  <li key={m.id} className="text-[13px] text-foreground/85">
                    {m.grade} — {m.organization}
                  </li>
                ))}
              </ul>
            </div>
          </CVSection>
        </div>
      </div>
    </section>
  );
}

function CVSection({
  title,
  icon: Icon,
  children,
}: {
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  children: React.ReactNode;
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4 }}
      className="border-b border-line py-8 last:border-b-0 last:pb-0 print:border-b-0 print:py-4"
    >
      <div className="mb-4 flex items-center gap-2">
        <Icon className="h-4 w-4 text-scientific" />
        <h2 className="text-sm font-semibold uppercase tracking-wider text-foreground">
          {title}
        </h2>
      </div>
      {children}
    </motion.section>
  );
}

function CVStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-line bg-surface/40 px-3 py-2 text-center">
      <p className="text-2xl font-semibold tracking-tight text-foreground">
        {value}
      </p>
      <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
        {label}
      </p>
    </div>
  );
}
