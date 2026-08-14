"use client";

import { motion } from "framer-motion";
import {
  Quote,
  GraduationCap,
  Briefcase,
  Award,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/ui-custom/section-header";
import { Reveal } from "@/components/ui-custom/reveal";
import { BioSignalCanvas } from "@/components/ui-custom/bio-signal-canvas";
import { profile } from "@/data/profile";
import { education, experience } from "@/data/education";
import { researchAreas } from "@/data/research";
import { useView } from "@/lib/view-context";

export function AboutPage() {
  const { setView } = useView();

  return (
    <>
      {/* Hero / Identity */}
      <section className="bg-section-navy relative overflow-hidden border-b border-line-inverse py-16 sm:py-20">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-grid-faint-inverse opacity-50" />
          <div
            className="absolute -right-32 top-0 h-[400px] w-[400px] rounded-full opacity-25 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, oklch(0.42 0.05 185 / 0.5), transparent 70%)",
            }}
          />
        </div>
        <div className="container-editorial relative">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <Reveal>
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold">
                  About · Academic Profile
                </span>
              </Reveal>
              <Reveal delay={0.05}>
                <h1 className="mt-4 text-balance text-4xl font-semibold tracking-tightest text-ink-inverse sm:text-5xl lg:text-6xl">
                  <span className="text-light-gradient">{profile.name}</span>
                </h1>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="mt-3 text-lg font-medium text-ink-inverse">
                  {profile.title}, {profile.university}
                </p>
              </Reveal>
              <Reveal delay={0.18}>
                <p className="mt-6 max-w-3xl text-pretty text-base leading-relaxed text-ink-inverse-muted sm:text-lg">
                  {profile.researchStatementLong}
                </p>
              </Reveal>
              <Reveal delay={0.24}>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button
                    onClick={() => setView("research")}
                    className="h-10 rounded-full bg-cyan text-cyan-foreground hover:bg-cyan/90"
                  >
                    Research Areas
                    <ArrowRight className="ml-1.5 h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setView("cv")}
                    className="h-10 rounded-full border-line-inverse bg-transparent text-ink-inverse hover:bg-white/5 hover:text-ink-inverse"
                  >
                    View Full CV
                  </Button>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.2}>
              <div className="lg:col-span-4">
                <div className="relative overflow-hidden rounded-2xl border border-line-inverse bg-navy-deep/40 p-6 backdrop-blur-sm">
                  <div className="absolute inset-x-0 top-0 h-32">
                    <BioSignalCanvas
                      className="h-full w-full"
                      variant="eeg"
                      density={1}
                      amplitude={0.6}
                      speed={0.4}
                      inverse
                    />
                  </div>
                  <div className="relative mt-24 space-y-4">
                    <IdentityRow label="Position" value={profile.title} />
                    <IdentityRow label="Department" value={profile.department} />
                    <IdentityRow label="University" value={profile.university} />
                    <IdentityRow
                      label="Location"
                      value={`${profile.city}, ${profile.country}`}
                    />
                    <IdentityRow label="Experience" value={profile.yearsOfTeaching} />
                    <IdentityRow label="Credentials" value={profile.credentials} />
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Bio narrative */}
      <section className="bg-section-gray border-b border-line py-20">
        <div className="container-editorial">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <Reveal>
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-teal">
                  Biography
                </span>
              </Reveal>
            </div>
            <div className="lg:col-span-9">
              <Reveal delay={0.05}>
                <div className="prose prose-neutral max-w-none">
                  <p className="text-lg leading-relaxed text-foreground/90">
                    {profile.honorific} {profile.name} is an{" "}
                    <strong className="font-semibold">
                      Assistant Professor and Program Coordinator of Electrical
                      Engineering
                    </strong>{" "}
                    at the College of Engineering, Qatar University, Doha. With over{" "}
                    {profile.yearsOfTeaching}, he has built an internationally
                    collaborative research programme at the convergence of
                    electrical engineering, biomedical instrumentation, artificial
                    intelligence, and translational healthcare.
                  </p>

                  <p className="mt-6 text-base leading-relaxed text-muted-foreground">
                    His research output includes{" "}
                    <strong className="font-semibold text-foreground">
                      225+ peer-reviewed journal publications
                    </strong>
                    , 30+ conference articles, 9 patents, 3 edited books, and 14
                    book chapters. He has supervised 8 Ph.D., 15 M.Sc., and 53
                    undergraduate researchers, and has been recognised among the{" "}
                    <strong className="font-semibold text-foreground">
                      Top 2% of Scientists in the World
                    </strong>{" "}
                    by the Stanford–Elsevier composite citation index in 2022,
                    2023, and 2024.
                  </p>

                  <p className="mt-6 text-base leading-relaxed text-muted-foreground">
                    {profile.honorific} Chowdhury earned his Ph.D. in Biomedical
                    Instrumentation from the{" "}
                    <strong className="font-semibold text-foreground">
                      Sir Peter Mansfield Imaging Centre
                    </strong>{" "}
                    at the University of Nottingham, UK, supported by the
                    prestigious and highly competitive Commonwealth PhD
                    Scholarship (2010). His doctoral thesis developed novel
                    methods for EEG artefact reduction in simultaneous EEG-fMRI
                    recordings. He subsequently held a Post-doctoral Research
                    Fellowship at the same centre before joining Qatar University.
                  </p>

                  <p className="mt-6 text-base leading-relaxed text-muted-foreground">
                    He currently serves as Associate Editor for{" "}
                    <em>Computers and Electrical Engineering</em> (Elsevier) and{" "}
                    <em>IEEE Access</em>, and as Review Editor for{" "}
                    <em>Frontiers in Neuroimaging &amp; Neuroscience</em>,{" "}
                    <em>Frontiers in Artificial Intelligence</em>, and{" "}
                    <em>Frontiers in Big Data</em>. His research is funded through
                    nationally competitive QNRF programmes, Hamad Medical
                    Corporation innovation grants, and Qatar University's internal
                    research ecosystem.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.2}>
                <div className="mt-10 flex items-start gap-4 rounded-2xl border border-line bg-surface/40 p-6">
                  <Quote className="h-6 w-6 shrink-0 text-teal" />
                  <div>
                    <p className="text-base italic leading-relaxed text-foreground/90">
                      Engineering rigour, biomedical data, and machine intelligence
                      are not three separate research lines — they are three lenses
                      on the same problem: how to translate physiology into
                      measurable healthcare impact.
                    </p>
                    <p className="mt-3 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                      — {profile.name}
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Education snapshot */}
      <section className="bg-section-ivory border-b border-line py-20">
        <div className="container-editorial">
          <SectionHeader
            eyebrow="Education"
            title="Three degrees, two institutions, one trajectory."
            description="A foundational education in applied physics and electronics at the University of Dhaka, culminating in a doctoral specialization in biomedical instrumentation at the University of Nottingham."
          />
          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
            {education.map((ed, idx) => (
              <Reveal key={ed.id} delay={idx * 0.1}>
                <div className="h-full rounded-2xl border border-line bg-background p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border bg-teal/10 border-teal/30">
                      <GraduationCap className="h-4 w-4 text-teal" />
                    </div>
                    <span className="font-mono text-[11px] text-muted-foreground">
                      {ed.period}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-semibold leading-snug text-foreground">
                    {ed.degree}
                  </h3>
                  <p className="mt-1 text-[13px] text-muted-foreground">
                    {ed.institutionShort}
                  </p>
                  <p className="mt-0.5 text-[12px] text-muted-foreground/80">
                    {ed.location}, {ed.country}
                  </p>
                  {ed.classification && (
                    <p className="mt-2 rounded-md border border-line bg-surface/40 px-2 py-1 text-[11px] font-medium text-foreground/80">
                      {ed.classification}
                    </p>
                  )}
                  {ed.thesisTitle && (
                    <p className="mt-3 text-[12px] leading-relaxed text-muted-foreground">
                      <span className="font-mono text-[10px] uppercase tracking-wider">
                        Thesis
                      </span>
                      <br />
                      &ldquo;{ed.thesisTitle}&rdquo;
                    </p>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Career snapshot */}
      <section className="bg-section-gray border-b border-line py-20">
        <div className="container-editorial">
          <SectionHeader
            eyebrow="Career"
            title="From Dhaka lecturer to Qatar University programme coordinator."
            description="Five verified academic appointments spanning Bangladesh, the United Kingdom, and Qatar."
          />
          <div className="mt-10 overflow-hidden rounded-2xl border border-line bg-background">
            <ul className="divide-y divide-line">
              {experience.map((exp, idx) => (
                <Reveal key={exp.id} delay={idx * 0.05}>
                  <li className="grid grid-cols-1 gap-2 px-6 py-5 sm:grid-cols-12 sm:gap-4">
                    <div className="sm:col-span-3">
                      <p className="font-mono text-[12px] font-semibold text-teal">
                        {exp.period}
                      </p>
                      {exp.current && (
                        <span className="mt-1 inline-block rounded-full border bg-teal/10 border-teal/30 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-teal">
                          Current
                        </span>
                      )}
                    </div>
                    <div className="sm:col-span-9">
                      <div className="flex items-start gap-2">
                        <Briefcase className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                        <div>
                          <h4 className="text-sm font-semibold text-foreground">
                            {exp.position}
                          </h4>
                          <p className="mt-0.5 text-[13px] text-muted-foreground">
                            {exp.institution}
                          </p>
                          <p className="text-[12px] text-muted-foreground/80">
                            {exp.location}, {exp.country}
                          </p>
                        </div>
                      </div>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Research areas summary */}
      <section className="py-20">
        <div className="container-editorial">
          <SectionHeader
            eyebrow="Research Areas"
            title="Twelve verified domains of expertise."
            description="Each area represents an active line of investigation with linked publications, projects, and supervision."
          />
          <Reveal delay={0.1}>
            <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {researchAreas.map((area) => (
                <div
                  key={area.id}
                  className="group rounded-xl border border-line bg-background p-4 transition-all hover:border-line-strong hover:shadow-sm"
                >
                  <div className="flex items-start gap-2">
                    <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal" />
                    <div>
                      <h4 className="text-sm font-semibold text-foreground">
                        {area.shortLabel}
                      </h4>
                      <p className="mt-1 text-[12px] leading-relaxed text-muted-foreground">
                        {area.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-8 flex justify-center">
              <Button
                variant="outline"
                onClick={() => setView("research")}
                className="h-10 rounded-full"
              >
                Explore the Research Ecosystem
                <ArrowRight className="ml-1.5 h-4 w-4" />
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function IdentityRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-3 border-b border-line-inverse pb-3 last:border-b-0 last:pb-0">
      <span className="font-mono text-[10px] uppercase tracking-wider text-ink-inverse-muted/70">
        {label}
      </span>
      <span className="max-w-[60%] text-right text-[12px] font-medium text-ink-inverse">
        {value}
      </span>
    </div>
  );
}
