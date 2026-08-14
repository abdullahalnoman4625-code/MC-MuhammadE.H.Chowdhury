"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  FileText,
  Mail,
  MapPin,
  Sparkles,
  GraduationCap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { BioSignalCanvas } from "@/components/ui-custom/bio-signal-canvas";
import { profile } from "@/data/profile";
import { useView } from "@/lib/view-context";
import { publicationStats } from "@/data/publications";

export function HeroSection() {
  const { setView } = useView();

  return (
    <section
      className="bg-section-navy relative overflow-hidden border-b border-line-inverse"
      aria-labelledby="hero-heading"
    >
      {/* Background layers */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-grid-faint-inverse opacity-60" />
        <div className="absolute inset-0 bg-noise-subtle" />
        {/* Teal radial accent */}
        <div
          className="absolute -left-32 top-0 h-[500px] w-[500px] rounded-full opacity-30 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, oklch(0.42 0.05 185 / 0.5), transparent 70%)",
          }}
        />
        {/* Gold radial accent — top right */}
        <div
          className="absolute right-0 top-0 h-[400px] w-[400px] rounded-full opacity-20 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, oklch(0.62 0.08 85 / 0.4), transparent 70%)",
          }}
        />
      </div>

      <div className="container-editorial relative">
        <div className="grid grid-cols-1 gap-12 py-16 sm:py-20 lg:grid-cols-12 lg:gap-8 lg:py-24">
          {/* LEFT — Identity */}
          <div className="lg:col-span-7 xl:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-2"
            >
              <span className="inline-flex h-1.5 w-1.5 rounded-full bg-gold" />
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-gold">
                {profile.university} · {profile.city}, {profile.country}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08 }}
              className="mt-6 text-balance text-4xl font-semibold tracking-tightest sm:text-5xl md:text-6xl lg:text-[4.25rem] lg:leading-[1.05]"
            >
              <span className="text-light-gradient">{profile.name}</span>
              <span className="mt-2 block text-base font-medium tracking-normal text-ink-inverse-muted sm:text-lg md:text-xl">
                {profile.credentials}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.18 }}
              className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-ink-inverse sm:text-xl"
            >
              {profile.title}
              <span className="block text-base text-ink-inverse-muted sm:text-lg">
                {profile.department}, {profile.college}
              </span>
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.26 }}
              className="mt-8 max-w-2xl text-pretty text-base leading-relaxed text-ink-inverse-muted sm:text-lg"
            >
              {profile.researchStatement}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.36 }}
              className="mt-10 flex flex-wrap items-center gap-3"
            >
              <Button
                size="lg"
                className="h-11 rounded-full bg-cyan px-6 text-sm font-medium text-cyan-foreground hover:bg-cyan/90"
                onClick={() => setView("research")}
              >
                Explore Research
                <ArrowUpRight className="ml-1.5 h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-11 rounded-full border-line-inverse bg-transparent px-6 text-sm font-medium text-ink-inverse hover:bg-white/5 hover:text-ink-inverse"
                onClick={() => setView("publications")}
              >
                <FileText className="mr-1.5 h-4 w-4" />
                View Publications
              </Button>
              <Button
                size="lg"
                variant="ghost"
                className="h-11 rounded-full px-6 text-sm font-medium text-ink-inverse-muted hover:bg-white/5 hover:text-ink-inverse"
                onClick={() => setView("contact")}
              >
                <Mail className="mr-1.5 h-4 w-4" />
                Collaborate
              </Button>
            </motion.div>

            {/* Quick facts */}
            <motion.dl
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.46 }}
              className="mt-12 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-line-inverse pt-6 sm:grid-cols-4"
            >
              <FactStat label="Publications" value={`${publicationStats.journal}+`} />
              <FactStat label="Patents" value={String(publicationStats.patents)} />
              <FactStat label="Students" value="76+" />
              <FactStat label="Top 2%" value="2022–24" />
            </motion.dl>
          </div>

          {/* RIGHT — Visual identity */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="lg:col-span-5 xl:col-span-5"
          >
            <HeroVisualPanel />
          </motion.div>
        </div>

        {/* Bottom recognition bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="flex flex-col items-start gap-4 border-t border-line-inverse py-6 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink-inverse-muted">
            <span className="flex items-center gap-2">
              <Sparkles className="h-3.5 w-3.5 text-gold" />
              <span>Top 2% Scientist — Stanford/Elsevier 2022, 2023, 2024</span>
            </span>
            <span className="hidden h-3 w-px bg-line-inverse sm:block" />
            <span className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-cyan" />
              <span>Doha, Qatar</span>
            </span>
          </div>
          <span className="font-mono text-[11px] uppercase tracking-wider text-ink-inverse-muted">
            SMIEEE · Ph.D. (UK)
          </span>
        </motion.div>
      </div>
    </section>
  );
}

function FactStat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="font-mono text-[10px] uppercase tracking-wider text-ink-inverse-muted">
        {label}
      </dt>
      <dd className="mt-1 text-xl font-semibold tracking-tight text-ink-inverse">
        {value}
      </dd>
    </div>
  );
}

function HeroVisualPanel() {
  return (
    <div className="relative">
      {/* Portrait container with decorative scientific overlay */}
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-line-inverse bg-navy-deep/60">
        {/* Subtle gradient backdrop */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 80% at 50% 30%, oklch(0.42 0.05 185 / 0.18), transparent 60%), linear-gradient(180deg, oklch(0.22 0.030 260) 0%, oklch(0.155 0.022 260) 100%)",
          }}
        />

        {/* Grid background */}
        <div className="absolute inset-0 bg-grid-faint-inverse opacity-50" />

        {/* Portrait placeholder — to be replaced with /portrait.jpg */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative flex flex-col items-center">
            <div className="absolute -inset-8 rounded-full bg-cyan/10 blur-2xl" />
            <div className="relative flex h-32 w-32 items-center justify-center rounded-full border border-line-inverse bg-white/5 backdrop-blur-sm sm:h-40 sm:w-40">
              <span className="text-4xl font-semibold tracking-tight text-ink-inverse sm:text-5xl">
                MC
              </span>
            </div>
            <div className="mt-4 text-center">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-inverse-muted">
                Professor Portrait
              </p>
              <p className="mt-1 text-[11px] text-ink-inverse-muted/60">
                Replace with /public/portrait.jpg
              </p>
            </div>
          </div>
        </div>

        {/* Decorative scientific visualization — bottom */}
        <div className="absolute inset-x-0 bottom-0 h-1/2">
          <BioSignalCanvas
            className="h-full w-full"
            variant="eeg"
            density={1.2}
            amplitude={1}
            speed={0.4}
            inverse
          />
        </div>

        {/* Top-left institutional chip */}
        <div className="absolute left-4 top-4">
          <div className="flex items-center gap-2 rounded-full border border-line-inverse bg-navy-deep/70 px-3 py-1 backdrop-blur-sm">
            <GraduationCap className="h-3 w-3 text-gold" />
            <span className="font-mono text-[10px] uppercase tracking-wider text-ink-inverse-muted">
              College of Engineering
            </span>
          </div>
        </div>

        {/* Bottom-left conceptual label — clearly decorative */}
        <div className="absolute bottom-4 left-4 flex flex-col gap-0.5">
          <span className="font-mono text-[10px] uppercase tracking-wider text-ink-inverse-muted/70">
            Conceptual Visualization
          </span>
          <span className="font-mono text-[10px] text-cyan">
            Biomedical Signal · Research Identity
          </span>
        </div>
      </div>

      {/* Hairline border accent */}
      <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-cyan/15" />

      {/* Floating annotation */}
      <motion.div
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.7 }}
        className="absolute -left-2 top-1/2 hidden -translate-y-1/2 -translate-x-full xl:block"
      >
        <div className="flex items-center gap-2 rounded-full border border-line bg-background/90 px-3 py-1.5 backdrop-blur-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
          <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            Research Signature
          </span>
        </div>
      </motion.div>
    </div>
  );
}
