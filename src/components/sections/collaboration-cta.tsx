"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui-custom/reveal";
import { useView } from "@/lib/view-context";
import { profile } from "@/data/profile";

export function CollaborationCTA() {
  const { setView } = useView();

  return (
    <section
      className="bg-section-teal relative overflow-hidden border-t border-line-inverse py-20 sm:py-28"
      aria-labelledby="collaboration-heading"
    >
      <h2 id="collaboration-heading" className="sr-only">
        Research collaboration invitation
      </h2>

      {/* Decorative background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-grid-faint-inverse opacity-40" />
        <div
          className="absolute -right-32 top-0 h-[500px] w-[500px] rounded-full opacity-25 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, oklch(0.55 0.09 200 / 0.5), transparent 70%)",
          }}
        />
        <div
          className="absolute -left-32 bottom-0 h-[400px] w-[400px] rounded-full opacity-20 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, oklch(0.62 0.08 85 / 0.4), transparent 70%)",
          }}
        />
      </div>

      <div className="container-editorial relative">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <div className="flex items-center justify-center gap-2">
              <Sparkles className="h-4 w-4 text-gold" />
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold">
                Open to collaboration
              </span>
            </div>
            <h3 className="mt-5 text-balance text-3xl font-semibold tracking-tight text-ink-inverse sm:text-4xl md:text-5xl">
              Let&apos;s advance biomedical engineering together.
            </h3>
            <p className="mt-5 text-pretty text-lg leading-relaxed text-ink-inverse-muted">
              The laboratory welcomes inquiries from international researchers,
              PhD and M.Sc. candidates, industry partners, and academic
              institutions worldwide. Whether you seek supervision, partnership,
              or scholarly exchange — start a conversation.
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <Button
                size="lg"
                className="h-11 rounded-full bg-cyan px-6 text-sm font-medium text-cyan-foreground hover:bg-cyan/90"
                onClick={() => setView("contact")}
              >
                <Mail className="mr-1.5 h-4 w-4" />
                Start a conversation
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-11 rounded-full border-line-inverse bg-transparent px-6 text-sm font-medium text-ink-inverse hover:bg-white/5 hover:text-ink-inverse"
                onClick={() => setView("research")}
              >
                Explore Research
                <ArrowRight className="ml-1.5 h-4 w-4" />
              </Button>
            </div>

            {/* Quick contact line */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[12px] text-ink-inverse-muted"
            >
              <a
                href={`mailto:${profile.email}`}
                className="font-mono hover:text-ink-inverse hover:underline"
              >
                {profile.email}
              </a>
              <span className="hidden h-3 w-px bg-line-inverse sm:block" />
              <span className="font-mono">{profile.phone}</span>
              <span className="hidden h-3 w-px bg-line-inverse sm:block" />
              <span className="font-mono">
                {profile.university} · {profile.city}
              </span>
            </motion.div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
