"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, ArrowUpRight, Globe2 } from "lucide-react";
import { profile, academicProfiles, socialLinks } from "@/data/profile";
import { useView, viewNavigation, ViewName } from "@/lib/view-context";

export function Footer() {
  const { setView } = useView();
  const year = new Date().getFullYear();

  return (
    <footer
      className="relative mt-auto border-t border-line bg-surface/40"
      aria-labelledby="footer-heading"
    >
      <h2 id="footer-heading" className="sr-only">
        Site footer
      </h2>

      <div className="container-editorial py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-md bg-primary font-mono text-xs font-semibold text-primary-foreground">
                MC
              </span>
              <div className="flex flex-col leading-none">
                <span className="text-sm font-semibold tracking-tight text-foreground">
                  {profile.name}
                </span>
                <span className="mt-0.5 text-[11px] uppercase tracking-wider text-muted-foreground">
                  {profile.university}
                </span>
              </div>
            </div>
            <p className="mt-5 max-w-md text-[13px] leading-relaxed text-muted-foreground">
              {profile.researchStatement}
            </p>

            <div className="mt-6 space-y-2 text-[12px] text-muted-foreground">
              <p className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-scientific" />
                {profile.addressLine}
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-scientific" />
                <a
                  href={`mailto:${profile.email}`}
                  className="hover:text-foreground hover:underline"
                >
                  {profile.email}
                </a>
              </p>
            </div>

            {/* Academic profile network */}
            <div className="mt-6">
              <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                Academic Profiles
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {academicProfiles.map((p) => (
                  <a
                    key={p.platform}
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 rounded-full border border-line bg-background px-3 py-1 text-[11px] font-medium text-foreground/85 transition-all hover:border-scientific/40 hover:bg-scientific-muted hover:text-scientific"
                  >
                    <span className="h-1 w-1 rounded-full bg-scientific" />
                    {p.label}
                    <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Navigation columns */}
          <div className="lg:col-span-4">
            <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              Navigation
            </p>
            <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2">
              {viewNavigation.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setView(item.id as ViewName)}
                  className="group flex items-center gap-1 text-left text-[13px] text-muted-foreground transition-colors hover:text-foreground"
                >
                  <span className="h-px w-3 bg-line transition-all group-hover:w-4 group-hover:bg-scientific" />
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Recognition column */}
          <div className="lg:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              Recognition
            </p>
            <div className="mt-4 space-y-3">
              <div className="rounded-lg border border-line bg-background p-3">
                <p className="text-[11px] font-medium text-foreground">
                  Top 2% Scientist
                </p>
                <p className="mt-0.5 text-[10px] text-muted-foreground">
                  Stanford / Elsevier — 2022, 2023, 2024
                </p>
              </div>
              <div className="rounded-lg border border-line bg-background p-3">
                <p className="text-[11px] font-medium text-foreground">
                  Commonwealth PhD Scholar
                </p>
                <p className="mt-0.5 text-[10px] text-muted-foreground">
                  UK — 2010
                </p>
              </div>
              <div className="rounded-lg border border-line bg-background p-3">
                <p className="text-[11px] font-medium text-foreground">
                  SMIEEE · Ph.D. (UK)
                </p>
                <p className="mt-0.5 text-[10px] text-muted-foreground">
                  Senior Member, IEEE
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Social row */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <Globe2 className="h-3.5 w-3.5 text-muted-foreground" />
            <span className="font-mono text-[11px] text-muted-foreground">
              Social presence
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {socialLinks.map((s) => (
              <a
                key={s.platform}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-line bg-background px-2.5 py-1 text-[11px] font-medium text-muted-foreground transition-all hover:border-scientific/40 hover:text-scientific"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-line pt-6 text-[11px] text-muted-foreground sm:flex-row sm:items-center">
          <p>
            © {year} {profile.honorific} {profile.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            <span className="font-mono">
              {profile.university} · {profile.city}, {profile.country}
            </span>
            <span className="h-3 w-px bg-line" />
            <span className="font-mono">
              Built with Next.js · {new Date().getFullYear()}
            </span>
          </div>
        </div>
      </div>

      {/* Bio-signal signature at bottom */}
      <div className="h-8 overflow-hidden border-t border-line opacity-30">
        <BioSignalBar />
      </div>
    </footer>
  );
}

function BioSignalBar() {
  // Simple SVG waveform — avoids extra canvas in footer
  return (
    <svg
      width="100%"
      height="32"
      viewBox="0 0 1200 32"
      preserveAspectRatio="none"
      className="text-scientific"
      aria-hidden="true"
    >
      <motion.path
        d="M 0 16 L 80 16 L 100 8 L 120 24 L 140 4 L 160 28 L 180 16 L 280 16 L 300 12 L 320 20 L 340 16 L 460 16 L 480 6 L 500 26 L 520 10 L 540 22 L 560 16 L 680 16 L 700 14 L 720 18 L 740 16 L 860 16 L 880 8 L 900 24 L 920 4 L 940 28 L 960 16 L 1080 16 L 1100 12 L 1120 20 L 1140 16 L 1200 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 0.4 }}
        viewport={{ once: true }}
        transition={{ duration: 2, ease: "easeInOut" }}
      />
    </svg>
  );
}
