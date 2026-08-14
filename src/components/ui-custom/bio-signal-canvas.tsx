"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";

interface BioSignalCanvasProps {
  className?: string;
  density?: number;
  amplitude?: number;
  speed?: number;
  color?: string;
  variant?: "eeg" | "ecg" | "neural";
}

/**
 * BioSignalCanvas — subtle animated biomedical waveform.
 *
 * Renders a multi-channel signal trace inspired by EEG/ECG recordings.
 * Animation respects prefers-reduced-motion.
 */
export function BioSignalCanvas({
  className = "",
  density = 1,
  amplitude = 1,
  speed = 1,
  color,
  variant = "eeg",
}: BioSignalCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();
  const animationRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let width = 0;
    let height = 0;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, width * dpr);
      canvas.height = Math.max(1, height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const resizeObs = new ResizeObserver(resize);
    resizeObs.observe(canvas);

    // Determine color
    const isDark = resolvedTheme === "dark";
    const strokeColor =
      color ||
      (isDark ? "rgba(125, 175, 240, 0.5)" : "rgba(40, 90, 200, 0.4)");

    // Channel configurations
    const channels =
      variant === "ecg"
        ? [
            { y: 0.5, amp: 0.7, freq: 1.2, phase: 0, type: "ecg" as const },
          ]
        : variant === "neural"
          ? [
              { y: 0.3, amp: 0.4, freq: 2.5, phase: 0, type: "neural" as const },
              { y: 0.5, amp: 0.3, freq: 1.8, phase: 1.2, type: "neural" as const },
              { y: 0.7, amp: 0.5, freq: 3.1, phase: 2.4, type: "neural" as const },
            ]
          : [
              { y: 0.25, amp: 0.35, freq: 1.4, phase: 0, type: "eeg" as const },
              { y: 0.5, amp: 0.4, freq: 2.1, phase: 1.5, type: "eeg" as const },
              { y: 0.75, amp: 0.3, freq: 1.7, phase: 3.0, type: "eeg" as const },
            ];

    let time = 0;
    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      // Subtle grid lines
      ctx.strokeStyle = isDark
        ? "rgba(125, 175, 240, 0.05)"
        : "rgba(40, 90, 200, 0.04)";
      ctx.lineWidth = 1;
      const gridSize = 32;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw each channel
      channels.forEach((ch, idx) => {
        ctx.strokeStyle = strokeColor;
        ctx.lineWidth = 1.2;
        ctx.globalAlpha = 0.6 - idx * 0.1;
        ctx.beginPath();

        const cy = ch.y * height;
        const ampPx = ch.amp * amplitude * height * 0.18;
        const step = 1.5;

        for (let x = 0; x <= width; x += step) {
          const t = (x / width) * Math.PI * 2 * ch.freq * density + ch.phase + time;
          let y = cy;

          if (ch.type === "eeg") {
            // Multi-frequency EEG-like signal
            y =
              cy +
              ampPx *
                (Math.sin(t * 1.3) * 0.5 +
                  Math.sin(t * 2.7) * 0.25 +
                  Math.sin(t * 4.1) * 0.15 +
                  Math.sin(t * 6.3) * 0.08 +
                  (Math.random() - 0.5) * 0.04 * ampPx);
          } else if (ch.type === "ecg") {
            // ECG-like — periodic QRS complex
            const cycle = ((t % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
            const beat = Math.sin(cycle * 1);
            const qrs =
              cycle < 0.5
                ? Math.sin(cycle * Math.PI / 0.5) * 2.5
                : cycle < 1.0
                  ? -Math.sin((cycle - 0.5) * Math.PI / 0.5) * 0.5
                  : 0;
            y = cy + ampPx * (beat * 0.15 + qrs * 0.85);
          } else {
            // Neural — spike trains
            const spike = Math.sin(t * 3) > 0.92 ? Math.sin(t * 30) * 1.2 : 0;
            y =
              cy +
              ampPx *
                (Math.sin(t * 1.5) * 0.2 + spike + (Math.random() - 0.5) * 0.06);
          }

          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      });

      ctx.globalAlpha = 1;
      if (!reduceMotion) {
        time += 0.012 * speed;
        animationRef.current = requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      cancelAnimationFrame(animationRef.current);
      resizeObs.disconnect();
    };
  }, [resolvedTheme, density, amplitude, speed, color, variant]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      aria-hidden="true"
      role="presentation"
    />
  );
}
