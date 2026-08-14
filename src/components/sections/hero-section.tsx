"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, FileText, Mail, MapPin, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BioSignalCanvas } from "@/components/ui-custom/bio-signal-canvas";
import { profile } from "@/data/profile";
import { useView } from "@/lib/view-context";
import { publicationStats } from "@/data/publications";

export function HeroSection() {
  const { setView } = useView();

  return (
    <section
      className="relative overflow-hidden"
      aria-labelledby="hero-heading"
    >
      {/* Background layers */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid-faint opacity-50" />
        <div className="absolute inset-0 bg-noise-subtle" />
        <div
          className="absolute inset-x-0 top-0 h-[600px]"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 0%, hsl(var(--scientific) / 0.06), transparent 70%)",
          }}
        />
      </div>

      <div className="container-editorial">
        <div className="grid grid-cols-1 gap-12 py-16 sm:py-20 lg:grid-cols-12 lg:gap-8 lg:py-24">
          {/* LEFT — Identity */}
          <div className="lg:col-span-7 xl:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-2"
            >
              <span className="inline-flex h-1.5 w-1.5 rounded-full bg-scientific" />
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-scientific">
                {profile.university} · {profile.city}, {profile.country}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08 }}
              className="mt-6 text-balance text-4xl font-semibold tracking-tightest text-foreground sm:text-5xl md:text-6xl lg:text-[4.25rem] lg:leading-[1.05]"
            >
              <span className="text-ink-gradient">{profile.name}</span>
              <span className="mt-2 block text-base font-medium tracking-normal text-muted-foreground sm:text-lg md:text-xl">
                {profile.credentials}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.18 }}
              className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-foreground/90 sm:text-xl"
            >
              {profile.title}
              <span className="block text-base text-muted-foreground sm:text-lg">
                {profile.department}, {profile.college}
              </span>
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.26 }}
              className="mt-8 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg"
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
                className="h-11 rounded-full px-6 text-sm font-medium"
                onClick={() => setView("research")}
              >
                Explore Research
                <ArrowUpRight className="ml-1.5 h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-11 rounded-full px-6 text-sm font-medium"
                onClick={() => setView("publications")}
              >
                <FileText className="mr-1.5 h-4 w-4" />
                View Publications
              </Button>
              <Button
                size="lg"
                variant="ghost"
                className="h-11 rounded-full px-6 text-sm font-medium"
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
              className="mt-12 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-line pt-6 sm:grid-cols-4"
            >
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  Publications
                </dt>
                <dd className="mt-1 text-xl font-semibold tracking-tight text-foreground">
                  {publicationStats.journalLabel}+
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  Patents
                </dt>
                <dd className="mt-1 text-xl font-semibold tracking-tight text-foreground">
                  {publicationStats.patents}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  Students
                </dt>
                <dd className="mt-1 text-xl font-semibold tracking-tight text-foreground">
                  76+
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  Top 2%
                </dt>
                <dd className="mt-1 text-xl font-semibold tracking-tight text-foreground">
                  2022–24
                </dd>
              </div>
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
          className="flex flex-col items-start gap-4 border-t border-line py-6 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <Sparkles className="h-3.5 w-3.5 text-scientific" />
              <span>Top 2% Scientist — Stanford/Elsevier 2022, 2023, 2024</span>
            </span>
            <span className="hidden h-3 w-px bg-line sm:block" />
            <span className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-scientific" />
              <span>Doha, Qatar</span>
            </span>
          </div>
          <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
            SMIEEE · Ph.D. (UK)
          </span>
        </motion.div>
      </div>
    </section>
  );
}

function HeroVisualPanel() {
  return (
    <div className="relative">
      {/* Portrait container with scientific overlay */}
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-line bg-gradient-to-b from-surface to-background">
        {/* Abstract portrait — placeholder with initials + signal visualization */}
        <div className="absolute inset-0">
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 60% 80% at 50% 30%, hsl(var(--scientific) / 0.12), transparent 60%), linear-gradient(180deg, hsl(var(--surface-elevated)) 0%, hsl(var(--background)) 100%)",
            }}
          />

          {/* Grid background */}
          <div className="absolute inset-0 bg-grid-faint opacity-60" />

          {/* Initials mark — representing portrait */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative">
              <div className="absolute -inset-8 rounded-full bg-scientific/10 blur-2xl" />
              <div className="relative flex h-32 w-32 items-center justify-center rounded-full border border-line bg-background/80 backdrop-blur-sm sm:h-40 sm:w-40">
                <span className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
                  MC
                </span>
              </div>
              <div className="mt-4 text-center">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  Professional Portrait
                </p>
                <p className="mt-1 text-xs text-muted-foreground/70">
                  [Replace via /public/portrait.jpg]
                </p>
              </div>
            </div>
          </div>

          {/* Bio-signal overlay */}
          <div className="absolute inset-x-0 bottom-0 h-1/2">
            <BioSignalCanvas
              className="h-full w-full"
              variant="eeg"
              density={1.2}
              amplitude={1}
              speed={0.5}
            />
          </div>

          {/* Top-right metadata */}
          <div className="absolute right-4 top-4 flex flex-col items-end gap-1">
            <span className="rounded-full border border-line bg-background/70 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground backdrop-blur-sm">
              EEG · Multi-channel
            </span>
            <span className="rounded-full border border-line bg-background/70 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-scientific backdrop-blur-sm">
              256 Hz · Live
            </span>
          </div>

          {/* Bottom-left metadata */}
          <div className="absolute bottom-4 left-4 flex flex-col gap-0.5">
            <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              Signal Quality
            </span>
            <div className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-scientific" />
              <span className="font-mono text-[10px] text-foreground">99.2%</span>
            </div>
          </div>
        </div>

        {/* Hairline border accent */}
        <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-scientific/10" />
      </div>

      {/* Floating annotation */}
      <motion.div
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.7 }}
        className="absolute -left-2 top-1/2 hidden -translate-y-1/2 -translate-x-full xl:block"
      >
        <div className="flex items-center gap-2 rounded-full border border-line bg-background/80 px-3 py-1.5 backdrop-blur-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-scientific" />
          <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            Research Signature
          </span>
        </div>
      </motion.div>
    </div>
  );
}
