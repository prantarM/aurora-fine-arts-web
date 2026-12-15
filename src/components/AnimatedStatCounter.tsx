"use client";

import React, { useEffect, useRef } from "react";

function formatCounterValue(val: number, hasPlus: boolean): string {
  const rounded = Math.round(val);
  const formatted =
    rounded >= 1000 ? rounded.toLocaleString("en-US") : String(rounded);
  return formatted + (hasPlus ? "+" : "");
}

export default function AnimatedStatCounter({
  id,
  targetNumber,
  hasPlus,
}: {
  id: string;
  targetNumber: number;
  hasPlus: boolean;
}) {
  const spanRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = spanRef.current;
    if (!el) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      el.textContent = formatCounterValue(targetNumber, hasPlus);
      return;
    }

    let rafId = 0;
    let hasAnimated = false;

    const animateToTarget = () => {
      const durationMs = 1400;
      const startTime = performance.now();

      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / durationMs, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        if (spanRef.current) {
          spanRef.current.textContent = formatCounterValue(
            targetNumber * eased,
            hasPlus
          );
        }
        if (progress < 1) {
          rafId = requestAnimationFrame(step);
        }
      };

      rafId = requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !hasAnimated) {
            hasAnimated = true;
            animateToTarget();
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [targetNumber, hasPlus]);

  return (
    <span
      ref={spanRef}
      data-testid={`${id}-number`}
      data-target={targetNumber}
      className="text-6xl sm:text-7xl md:text-8xl font-black tracking-tighter leading-none mb-4 tabular-nums"
    >
      {formatCounterValue(targetNumber, hasPlus)}
    </span>
  );
}
