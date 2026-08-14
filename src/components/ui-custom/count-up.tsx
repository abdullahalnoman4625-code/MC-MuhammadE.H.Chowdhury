"use client";

import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";

interface CountUpProps {
  to: number;
  from?: number;
  duration?: number;
  decimals?: number;
  suffix?: string;
  prefix?: string;
  className?: string;
}

export function CountUp({
  to,
  from = 0,
  duration = 2,
  decimals = 0,
  suffix = "",
  prefix = "",
  className,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const motionValue = useMotionValue(from);
  const spring = useSpring(motionValue, {
    // framer-motion's useSpring `duration` is expressed in SECONDS.
    // Multiplying by 1000 made the animation run for ~33 minutes,
    // so the counters appeared stuck at 0.
    duration,
    bounce: 0,
  });
  const display = useTransform(spring, (latest) => {
    return `${prefix}${latest.toLocaleString("en-US", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    })}${suffix}`;
  });

  useEffect(() => {
    if (inView) {
      motionValue.set(to);
    }
  }, [inView, to, motionValue]);

  return <motion.span ref={ref} className={className}>{display}</motion.span>;
}
