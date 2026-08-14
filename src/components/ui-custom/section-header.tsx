"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  inverse?: boolean;
  children?: ReactNode;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  inverse = false,
  children,
}: SectionHeaderProps) {
  const isCenter = align === "center";
  return (
    <div
      className={`flex flex-col gap-4 ${
        isCenter ? "items-center text-center" : "items-start text-left"
      }`}
    >
      {eyebrow && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.4 }}
          className="flex items-center gap-2"
        >
          <span
            className={`h-px w-6 ${
              inverse ? "bg-gold" : "bg-teal"
            }`}
          />
          <span
            className={`font-mono text-[11px] font-medium uppercase tracking-[0.18em] ${
              inverse ? "text-gold" : "text-teal"
            }`}
          >
            {eyebrow}
          </span>
        </motion.div>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5, delay: 0.05 }}
        className={`max-w-3xl text-balance text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl lg:text-[2.75rem] lg:leading-[1.1] ${
          inverse ? "text-ink-inverse" : "text-foreground"
        }`}
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.12 }}
          className={`max-w-2xl text-pretty text-base leading-relaxed sm:text-lg ${
            isCenter ? "mx-auto" : ""
          } ${inverse ? "text-ink-inverse-muted" : "text-muted-foreground"}`}
        >
          {description}
        </motion.p>
      )}
      {children}
    </div>
  );
}
