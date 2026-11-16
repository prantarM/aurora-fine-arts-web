"use client";

import React, { useEffect, useRef } from "react";

interface MetricBlockConfig {
  id: string;
  code: string;
  targetNumber: number;
  hasPlus: boolean;
  label: string;
  accentHex: string;
  accentBorderClass: string;
  hoverAccentClass: string;
  dotColorClass: string;
  spanClass: string;
}

const METRIC_BLOCKS: MetricBlockConfig[] = [
  {
    id: "metric-legacy",
    code: "01 // C-100",
    targetNumber: 30,
    hasPlus: true,
    label: "YEARS OF LEGACY",
    accentHex: "#00B7EB",
    accentBorderClass: "border-b-8 border-[#00B7EB] !border-b-[#00B7EB]",
    hoverAccentClass: "hover:bg-[#00B7EB]/10 hover:shadow-[6px_6px_0px_0px_#00B7EB]",
    dotColorClass: "bg-[#00B7EB]",
    spanClass: "col-span-1",
  },
  {
    id: "metric-production",
    code: "02 // M-100",
    targetNumber: 50,
    hasPlus: true,
    label: "DAILY PRODUCTION RUNS",
    accentHex: "#E30066",
    accentBorderClass: "border-b-8 border-[#E30066] !border-b-[#E30066]",
    hoverAccentClass: "hover:bg-[#E30066]/10 hover:shadow-[6px_6px_0px_0px_#E30066]",
    dotColorClass: "bg-[#E30066]",
    spanClass: "col-span-1",
  },
  {
    id: "metric-accuracy",
    code: "03 // Y-100",
    targetNumber: 18000,
    hasPlus: false,
    label: "SQ. FT. INDUSTRIAL FOOTPRINT",
    accentHex: "#FFD700",
    accentBorderClass: "border-b-8 border-[#FFD700] !border-b-[#FFD700]",
    hoverAccentClass: "hover:bg-[#FFD700]/15 hover:shadow-[6px_6px_0px_0px_#FFD700]",
    dotColorClass: "bg-[#FFD700]",
    spanClass: "col-span-1 md:col-span-2 lg:col-span-2",
  },
];

function formatCounterValue(val: number, hasPlus: boolean): string {
  const rounded = Math.round(val);
  const formatted =
    rounded >= 1000 ? rounded.toLocaleString("en-US") : String(rounded);
  return formatted + (hasPlus ? "+" : "");
}

function AnimatedStatCounter({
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

    if (typeof IntersectionObserver === "undefined") {
      el.textContent = formatCounterValue(targetNumber, hasPlus);
      return;
    }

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

interface WhyChooseUsProps {
  className?: string;
}

export function WhyChooseUs({ className = "" }: WhyChooseUsProps) {
  return (
    <section
      id="why-choose-us"
      aria-label="Why Choose Aurora Fine Arts"
      data-testid="why-choose-us-section"
      className={`scroll-mt-28 md:scroll-mt-32 ${className}`}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
        {/* THE HERO BLOCK (Spans 2 columns on lg) */}
        <div
          data-testid="why-choose-hero-block"
          className="why-choose-bento col-span-1 md:col-span-2 lg:col-span-2 lg:row-span-2 bg-white border-2 border-black rounded-none p-8 md:p-12 flex flex-col justify-between gap-8"
        >
          <div>
            <div className="inline-flex items-center gap-2 border-2 border-black px-3 py-1 mb-6 bg-neutral-100 text-xs font-black uppercase tracking-widest rounded-none">
              <span>REGIONAL TELEMETRY // NORTHEAST INDIA</span>
              <span className="inline-block w-2 h-2 bg-[#00B7EB]" />
              <span className="inline-block w-2 h-2 bg-[#E30066]" />
              <span className="inline-block w-2 h-2 bg-[#FFD700]" />
              <span className="inline-block w-2 h-2 bg-black" />
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tighter leading-[0.95] mb-6">
              THE BENCHMARK FOR NORTHEAST INDIA
            </h2>

            <p className="text-base sm:text-lg md:text-xl font-medium text-neutral-900 leading-relaxed">
              As the most advanced industrial printing facility in the region,
              Aurora Fine Arts delivers uncompromising precision, absolute color
              fidelity, and high-volume scalability. We don&apos;t just print; we
              engineer output. We are the trusted manufacturing partner for
              publishers, agencies, and top-tier brands across the North-East.
            </p>
          </div>

          <div className="pt-6 border-t-2 border-black flex flex-wrap items-center justify-between gap-4 text-xs font-black uppercase tracking-widest text-neutral-700">
            <span>GUWAHATI INDUSTRIAL HUB // ASSAM</span>
            <span className="border-2 border-black px-2.5 py-1 bg-black text-white">
              EST. 1996 // BAMUNIMAIDAM
            </span>
          </div>
        </div>

        {/* THE METRIC BLOCKS (3 separate bento boxes) */}
        {METRIC_BLOCKS.map((metric) => (
          <div
            key={metric.id}
            data-testid={metric.id}
            className={`why-choose-bento ${metric.spanClass} bg-white border-2 border-black ${metric.accentBorderClass} ${metric.hoverAccentClass} rounded-none p-8 md:p-10 lg:p-12 min-h-[220px] md:min-h-[240px] flex flex-col items-center justify-center text-center transition-all duration-200 relative group`}
          >
            <div className="w-full flex items-center justify-between text-[11px] font-black uppercase tracking-widest text-neutral-500 mb-6">
              <span>{metric.code}</span>
              <span
                aria-hidden="true"
                className={`inline-block w-3 h-3 border border-black ${metric.dotColorClass}`}
              />
            </div>

            <div className="my-auto flex flex-col items-center justify-center">
              <AnimatedStatCounter
                id={metric.id}
                targetNumber={metric.targetNumber}
                hasPlus={metric.hasPlus}
              />

              <span className="text-xs sm:text-sm font-black tracking-widest uppercase text-neutral-900">
                {metric.label}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WhyChooseUs;
