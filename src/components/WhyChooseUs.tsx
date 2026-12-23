import React from "react";
import Link from "next/link";
import AnimatedStatCounter from "./AnimatedStatCounter";
import ScrollReveal from "./ScrollReveal";
import {
  DEDICATED_SERVICE_LINKS,
  GEO_PLANT_SUMMARY,
} from "@/data/geoAndServices";

interface MetricBlockConfig {
  id: string;
  targetNumber: number;
  hasPlus: boolean;
  label: string;
  sublabel: string;
  surfaceClass: string;
  topBarHex: string;
  spanClass: string;
  delay: number;
}

const METRIC_BLOCKS: MetricBlockConfig[] = [
  {
    id: "metric-legacy",
    targetNumber: 30,
    hasPlus: true,
    label: "YEARS OF LEGACY",
    sublabel: "Serving Northeast India since 1992",
    surfaceClass: "bg-[#EBF9FD]",
    topBarHex: "#00B7EB",
    spanClass: "col-span-1",
    delay: 80,
  },
  {
    id: "metric-production",
    targetNumber: 50,
    hasPlus: true,
    label: "DAILY PRODUCTION RUNS",
    sublabel: "Offset, digital, and bindery shifts",
    surfaceClass: "bg-[#FDF0F7]",
    topBarHex: "#EC008C",
    spanClass: "col-span-1",
    delay: 160,
  },
  {
    id: "metric-accuracy",
    targetNumber: 18000,
    hasPlus: false,
    label: "SQ. FT. PLANT FOOTPRINT",
    sublabel: "Bamunimaidam Industrial Estate, Guwahati",
    surfaceClass: "bg-[#FFFBEB]",
    topBarHex: "#FFD700",
    spanClass: "col-span-1 md:col-span-2 lg:col-span-2",
    delay: 160,
  },
];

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
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 items-stretch">
        {/* THE BENCHMARK HERO BLOCK (Spans 2x2 on lg) */}
        <ScrollReveal className="col-span-1 md:col-span-2 lg:col-span-2 lg:row-span-2 flex">
          <div
            data-testid="why-choose-hero-block"
            className="why-choose-bento w-full bg-white border-2 border-black shadow-[5px_5px_0_#000] rounded-none flex flex-col justify-between overflow-hidden"
          >
            {/* 4-Color CMYK Top Bar */}
            <div
              className="grid grid-cols-4 h-1.5 border-b border-black/15 shrink-0"
              aria-hidden="true"
            >
              <div className="bg-[#00B7EB]" />
              <div className="bg-[#EC008C]" />
              <div className="bg-[#FFD700]" />
              <div className="bg-[#111114]" />
            </div>

            <div className="p-7 sm:p-8 md:p-10 lg:p-12 flex flex-col justify-between flex-1 gap-8">
              <div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tighter leading-[0.95] text-black mb-5">
                  THE BENCHMARK FOR NORTHEAST INDIA
                </h2>

                <p className="text-base sm:text-lg font-medium text-neutral-800 leading-relaxed">
                  {GEO_PLANT_SUMMARY}
                </p>

                <div className="mt-6 pt-5 border-t border-black/15">
                  <span className="block font-mono text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-2.5">
                    5 DEDICATED SERVICE LINES
                  </span>
                  <nav
                    aria-label="Dedicated Printing Service Lines"
                    className="flex flex-wrap gap-2"
                  >
                    {DEDICATED_SERVICE_LINKS.map((item) => (
                      <Link
                        key={item.slug}
                        href={item.href}
                        className="inline-flex items-center gap-1.5 border-2 border-black bg-[#F6F5F0] hover:bg-[#FFD700] text-black px-2.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider transition-colors"
                      >
                        <span
                          aria-hidden="true"
                          className="w-2 h-2 shrink-0 border border-black/40"
                          style={{ backgroundColor: item.accentColor }}
                        />
                        <span>{item.title}</span>
                        <span aria-hidden="true">-&gt;</span>
                      </Link>
                    ))}
                  </nav>
                </div>
              </div>

              <div className="pt-5 border-t border-black/15 flex flex-wrap items-center justify-between gap-4">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-neutral-700">
                  100% IN-HOUSE OFFSET &amp; BINDERY
                </span>
                <Link
                  href="/about"
                  className="min-h-11 inline-flex items-center justify-center gap-2 border-2 border-black bg-[#111114] text-white hover:bg-[#FFD700] hover:text-black px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  <span>OUR STORY</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* THE 3 TINTED CMYK STAT CARDS */}
        {METRIC_BLOCKS.map((metric) => (
          <ScrollReveal
            key={metric.id}
            delay={metric.delay}
            className={`${metric.spanClass} flex`}
          >
            <div
              data-testid={metric.id}
              className={`why-choose-bento w-full ${metric.surfaceClass} border-2 border-black shadow-[5px_5px_0_#000] rounded-none flex flex-col overflow-hidden min-h-[210px] md:min-h-[230px]`}
            >
              {/* Bold Resting Colored Top Bar */}
              <div
                aria-hidden="true"
                className="h-2 w-full border-b-2 border-black shrink-0"
                style={{ backgroundColor: metric.topBarHex }}
              />

              <div className="p-6 sm:p-8 flex-1 flex flex-col items-center justify-center text-center text-black">
                <AnimatedStatCounter
                  id={metric.id}
                  targetNumber={metric.targetNumber}
                  hasPlus={metric.hasPlus}
                />

                <span className="mt-1 text-xs sm:text-sm font-black tracking-wider uppercase text-black">
                  {metric.label}
                </span>
                <span className="mt-1.5 text-xs font-medium text-neutral-700">
                  {metric.sublabel}
                </span>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}

export default WhyChooseUs;
