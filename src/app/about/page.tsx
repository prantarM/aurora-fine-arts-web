"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Navbar from "@/components/Navbar";
import ResponsiveImage from "@/components/ResponsiveImage";
import MagneticButton from "@/components/MagneticButton";
import { Button } from "@/components/ui/Button";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface TimelineMilestone {
  year: string;
  title: string;
  code: string;
  cmykChannel: "C" | "M" | "Y" | "K";
  floodBg: string;
  floodText: string;
  detail: string;
}

const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    year: "1983",
    title: "INDUSTRY FOUNDATIONS",
    code: "NODE // 01 — CYAN",
    cmykChannel: "C",
    floodBg: "#00B7EB",
    floodText: "#FFFFFF",
    detail:
      "Founders Munin Misra and Uddhab Pathak begin operations in the commercial print and calendar trade, building regional supply networks across Northeast India.",
  },
  {
    year: "1989",
    title: "PARTNERSHIP & INITIAL PRESS",
    code: "NODE // 02 — MAGENTA",
    cmykChannel: "M",
    floodBg: "#E30066",
    floodText: "#FFFFFF",
    detail:
      "Formal inception of the partnership in Dispur, Guwahati, launching in-house commercial job printing operations.",
  },
  {
    year: "1993",
    title: "BAMUNIMAIDAM INDUSTRIAL ESTATE",
    code: "NODE // 03 — YELLOW",
    cmykChannel: "Y",
    floodBg: "#FFD700",
    floodText: "#000000",
    detail:
      "Acquisition and commissioning of dedicated industrial premises at the Bamunimaidam Industrial Estate, Guwahati.",
  },
  {
    year: "1995–1996",
    title: "OFFSET DIVISION EXPANSION",
    code: "NODE // 04 — CYAN",
    cmykChannel: "C",
    floodBg: "#00B7EB",
    floodText: "#FFFFFF",
    detail:
      "Deployment of Double Demy sheetfed offset technology backed by NSIC and SBI, scaling into full-fledged industrial offset manufacturing.",
  },
  {
    year: "PRESENT",
    title: "18,000 SQ. FT. INDUSTRIAL FOOTPRINT",
    code: "NODE // 05 — KEY (BLACK)",
    cmykChannel: "K",
    floodBg: "#000000",
    floodText: "#FFFFFF",
    detail:
      "Operating an 18,000 sq. ft. industrial footprint at the Bamunimaidam Industrial Estate, Guwahati—equipped with CIP4-linked Thermostar T9 CTP prepress, flagship Komori Lithrone GL-437 & twin Enthrone 429 4-colour presses, 3x 4-Hi web offset lines, and automated Welbound/Polar finishing lines.",
  },
];

interface CapabilityCardData {
  id: string;
  indexLabel: string;
  title: string;
  description: string;
  channel: string;
  accentHex: string;
  hoverClasses: string;
  badgeHoverClasses: string;
}

const CAPABILITIES: CapabilityCardData[] = [
  {
    id: "high-volume-offset",
    indexLabel: "01 // C-100",
    title: "Sheetfed & Web Offset",
    description:
      "Komori Lithrone GL-437, twin Enthrone 429 4-colour presses, and 3x 4-Hi web offset lines.",
    channel: "CYAN CHANNEL // CIP4 + PCC",
    accentHex: "#00B7EB",
    hoverClasses:
      "hover:border-[#00B7EB] hover:bg-[#00B7EB]/10 hover:shadow-[8px_8px_0px_0px_#00B7EB]",
    badgeHoverClasses:
      "group-hover:bg-[#00B7EB] group-hover:text-white group-hover:border-black",
  },
  {
    id: "structural-packaging",
    indexLabel: "02 // M-100",
    title: "CTP Pre-Press & Digital",
    description:
      "Twin Thermostar T9 thermal CTP lines with CIP4 ink presetting and Konica Minolta C1060 digital press.",
    channel: "MAGENTA CHANNEL // PRE-PRESS",
    accentHex: "#E30066",
    hoverClasses:
      "hover:border-[#E30066] hover:bg-[#E30066]/10 hover:shadow-[8px_8px_0px_0px_#E30066]",
    badgeHoverClasses:
      "group-hover:bg-[#E30066] group-hover:text-white group-hover:border-black",
  },
  {
    id: "fine-bindery",
    indexLabel: "03 // Y-100",
    title: "Automated Post-Press",
    description:
      "Twin 6-clamp Welbound binders, 3x Polar 92 EM cutters, UV drip-off, auto folders, and case-making.",
    channel: "YELLOW CHANNEL // 6-CLAMP",
    accentHex: "#FFD700",
    hoverClasses:
      "hover:border-[#FFD700] hover:bg-[#FFD700]/15 hover:shadow-[8px_8px_0px_0px_#FFD700]",
    badgeHoverClasses:
      "group-hover:bg-[#FFD700] group-hover:text-black group-hover:border-black",
  },
];

export default function AboutPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const timelineWrapperRef = useRef<HTMLDivElement>(null);
  const timelineLineFillRef = useRef<HTMLDivElement>(null);
  const capabilityCardRefs = useRef<(HTMLElement | null)[]>([]);

  const { contextSafe } = useGSAP(
    () => {
      // Chronological Timeline ScrollTrigger Animation (non-blocking: all cards start at opacity: 1)
      if (timelineWrapperRef.current && timelineLineFillRef.current) {
        const nodes = gsap.utils.toArray<HTMLElement>(".timeline-node-square");
        const yearBadges = gsap.utils.toArray<HTMLElement>(".timeline-year-badge");

        gsap.set(timelineLineFillRef.current, { height: "0%" });
        gsap.set(nodes, {
          backgroundColor: "#FFFFFF",
          color: "#000000",
        });
        gsap.set(yearBadges, {
          backgroundColor: "#FFFFFF",
          color: "#000000",
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: timelineWrapperRef.current,
            start: "top 75%",
            end: "bottom 65%",
            scrub: 0.35,
          },
        });

        tl.to(
          timelineLineFillRef.current,
          {
            height: "100%",
            ease: "none",
            duration: 1,
          },
          0
        );

        const thresholds = [0.02, 0.25, 0.5, 0.75, 0.94];

        TIMELINE_MILESTONES.forEach((milestone, index) => {
          const atTime = thresholds[index];
          const nodeEl = nodes[index];
          const badgeEl = yearBadges[index];

          if (nodeEl) {
            tl.to(
              nodeEl,
              {
                backgroundColor: milestone.floodBg,
                color: milestone.floodText,
                duration: 0.08,
                ease: "power3.out",
              },
              atTime
            );
          }

          if (badgeEl) {
            tl.to(
              badgeEl,
              {
                backgroundColor: milestone.floodBg,
                color: milestone.floodText,
                duration: 0.08,
                ease: "power4.out",
              },
              atTime
            );
          }
        });
      }
    },
    { scope: containerRef }
  );

  // Magnetic Hover Physics for Section 3 Capability Cards
  const handleCardMouseMove = contextSafe(
    (e: React.MouseEvent<HTMLElement>, index: number) => {
      const card = capabilityCardRefs.current[index];
      if (!card) return;

      const rect = card.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const deltaX = (e.clientX - centerX) * 0.12;
      const deltaY = (e.clientY - centerY) * 0.12;

      gsap.to(card, {
        x: deltaX,
        y: deltaY,
        duration: 0.4,
        ease: "power3.out",
        overwrite: "auto",
      });
    }
  );

  const handleCardMouseLeave = contextSafe((index: number) => {
    const card = capabilityCardRefs.current[index];
    if (!card) return;

    gsap.to(card, {
      x: 0,
      y: 0,
      duration: 0.7,
      ease: "elastic.out(1, 0.3)",
      overwrite: "auto",
    });
  });

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-white text-black p-2 sm:p-4 md:p-6 lg:p-8 overflow-x-clip font-sans"
    >
      <div className="max-w-[1800px] mx-auto w-full flex flex-col">
        {/* GLOBAL HEADER */}
        <Navbar className="mb-6 lg:mb-8" />

        <main className="flex flex-col">
          {/* ================================================================= */}
          {/* SECTION 1: THE SUMMARY (SPLIT LAYOUT: grid-cols-1 lg:grid-cols-12) */}
          {/* ================================================================= */}
          <section
            aria-label="Company Summary"
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch"
          >
            {/* Left Pane (lg:col-span-7) — Typography */}
            <div className="col-span-1 lg:col-span-7 border-2 border-black rounded-none bg-white p-6 sm:p-10 md:p-14 flex flex-col justify-between gap-10">
              <div>
                <div className="summary-reveal inline-flex items-center gap-2 border-2 border-black px-3 py-1 mb-6 bg-neutral-100 text-xs font-black uppercase tracking-widest rounded-none">
                  <span>ABOUT // INDUSTRIAL PROFILE</span>
                  <span className="inline-block w-2 h-2 bg-[#00B7EB]" />
                  <span className="inline-block w-2 h-2 bg-[#E30066]" />
                  <span className="inline-block w-2 h-2 bg-[#FFD700]" />
                  <span className="inline-block w-2 h-2 bg-black" />
                </div>

                <h1 className="summary-reveal text-4xl sm:text-6xl md:text-7xl xl:text-8xl font-black uppercase tracking-tighter leading-[0.92] mb-8">
                  THE ENGINE BEHIND THE INK.
                </h1>

                <p className="summary-reveal text-lg sm:text-xl md:text-2xl font-medium text-neutral-900 leading-relaxed max-w-3xl">
                  Founded and managed in partnership by Munin Misra and Uddhab
                  Pathak—both holding Diplomas in Printing Technology and
                  Bachelor&apos;s Degrees in Economics—Aurora Fine Arts operates
                  an 18,000 sq. ft. industrial footprint at the Bamunimaidam
                  Industrial Estate, Guwahati, backed by 100+ skilled personnel
                  serving all North Eastern states.
                </p>
              </div>

              {/* Bottom Telemetry Strip */}
              <div className="summary-reveal pt-6 border-t-2 border-black grid grid-cols-2 sm:grid-cols-3 gap-4">
                <div>
                  <span className="block text-[11px] font-black uppercase tracking-widest text-neutral-500">
                    INDUSTRIAL FOOTPRINT
                  </span>
                  <span className="text-xl sm:text-2xl font-black uppercase tracking-tight">
                    18,000 SQ. FT.
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] font-black uppercase tracking-widest text-neutral-500">
                    HEADQUARTERS
                  </span>
                  <span className="text-xl sm:text-2xl font-black uppercase tracking-tight">
                    GUWAHATI, IN
                  </span>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <span className="block text-[11px] font-black uppercase tracking-widest text-neutral-500">
                    WORKFORCE SCALE
                  </span>
                  <span className="text-xl sm:text-2xl font-black uppercase tracking-tight">
                    100+ PERSONNEL
                  </span>
                </div>
              </div>
            </div>

            {/* Right Pane (lg:col-span-5) — Large Image Placeholder (Bento Box) */}
            <div
              data-testid="about-image-placeholder"
              className="summary-reveal col-span-1 lg:col-span-5 border-2 border-black rounded-none bg-[#EDEDEA] relative min-h-[380px] sm:min-h-[460px] lg:min-h-full overflow-hidden [contain:content] flex flex-col justify-between p-6 sm:p-8 group"
            >
              {/* Industrial Pressroom Photography + Blueprint Grid Overlay */}
              <div className="absolute inset-0 w-full h-full smooth-gpu-zoom">
                <ResponsiveImage
                  basePath="/images/machinery/10-offset-press-komori-lithrone-gl-437"
                  has1200
                  alt="Aurora Fine Arts Heavy-Iron Offset Pressroom Floor"
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="w-full h-full object-cover object-center smooth-gpu-filter"
                />
              </div>

              {/* Geometric Registration Crosshairs Overlay */}
              <div className="relative z-10 flex items-center justify-between gap-2">
                <span className="border-2 border-black bg-white px-3 py-1 text-xs font-black uppercase tracking-widest rounded-none">
                  FIG 01 // PRESS FLOOR ARCHIVE
                </span>
                <span className="border-2 border-black bg-black text-white px-3 py-1 text-xs font-black uppercase tracking-widest rounded-none">
                  CMYK 4/4
                </span>
              </div>

              {/* Center Target Reticle */}
              <div
                aria-hidden="true"
                className="relative z-10 my-auto self-center w-24 h-24 border-2 border-black bg-white/80 backdrop-blur-[2px] flex items-center justify-center rounded-none shadow-[6px_6px_0px_0px_#000000]"
              >
                <div className="w-16 h-16 border border-black flex items-center justify-center relative">
                  <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[2px] bg-black" />
                  <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[2px] bg-black" />
                  <div className="w-4 h-4 bg-[#00B7EB] border border-black" />
                </div>
              </div>

              {/* Bottom Caption Box */}
              <div className="relative z-10 border-2 border-black bg-white p-4 rounded-none shadow-[6px_6px_0px_0px_#000000]">
                <p className="text-xs font-black uppercase tracking-widest text-neutral-500 mb-1">
                  BAMUNIMAIDAM INDUSTRIAL ESTATE // GUWAHATI
                </p>
                <p className="text-sm sm:text-base font-bold uppercase tracking-tight">
                  18,000 SQ. FT. INDUSTRIAL FOOTPRINT // OFFSET, WEB &amp; BINDERY
                </p>
              </div>
            </div>
          </section>

          {/* ================================================================= */}
          {/* SECTION 2: HISTORY & ANIMATED CHRONOLOGY                          */}
          {/* ================================================================= */}
          <section
            aria-label="History and Animated Chronology"
            className="foundation-section flex flex-col lg:flex-row items-start gap-12 mt-24"
          >
            {/* Left Side (Narrative) */}
            <div className="w-full lg:w-5/12 static lg:sticky lg:top-32 self-start border-2 border-black rounded-none bg-white p-6 sm:p-10 md:p-12">
              <div className="foundation-reveal inline-block border-2 border-black px-3 py-1 mb-6 bg-[#FFD700] text-black text-xs font-black uppercase tracking-widest rounded-none">
                CHRONOLOGY // 1983 — PRESENT
              </div>

              <h2 className="foundation-reveal text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tighter leading-none mb-6">
                OUR FOUNDATION
              </h2>

              <p className="foundation-reveal text-base sm:text-lg md:text-xl font-medium text-neutral-900 leading-relaxed mb-8">
                Scaled from commercial job printing into Northeast India&apos;s
                premier B2B print manufacturing house, Aurora Fine Arts deploys
                over 100 skilled personnel under one roof in Bamunimaidam,
                Guwahati. Our integrated Pre-Press, Sheetfed Offset, Digital,
                and Post-Press lines—paired with a dedicated high-volume Web
                Offset and 6-clamp bindery division—deliver institutional and
                commercial output across every North Eastern state.
              </p>

              {/* CMYK Color Bar Key */}
              <div className="foundation-reveal pt-6 border-t-2 border-black">
                <span className="block text-xs font-black uppercase tracking-widest text-neutral-500 mb-3">
                  PROCESS SEQUENCE // TIMELINE KEY
                </span>
                <div className="grid grid-cols-5 border-2 border-black rounded-none overflow-hidden text-[10px] sm:text-xs font-black uppercase">
                  <div className="p-2 bg-[#00B7EB] text-white text-center border-r-2 border-black">
                    1983 // C
                  </div>
                  <div className="p-2 bg-[#E30066] text-white text-center border-r-2 border-black">
                    1989 // M
                  </div>
                  <div className="p-2 bg-[#FFD700] text-black text-center border-r-2 border-black">
                    1993 // Y
                  </div>
                  <div className="p-2 bg-[#00B7EB] text-white text-center border-r-2 border-black">
                    95–96 // C
                  </div>
                  <div className="p-2 bg-black text-white text-center">
                    NOW // K
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side (The Vertical Chronological Timeline) */}
            <div
              ref={timelineWrapperRef}
              data-testid="chronology-timeline"
              className="w-full lg:w-7/12 relative pl-12 sm:pl-16 md:pl-20 py-2"
            >
              {/* Vertical Track Container */}
              <div
                aria-hidden="true"
                className="absolute left-5 sm:left-6 md:left-8 top-0 bottom-0 w-1 bg-neutral-200 -translate-x-1/2"
              >
                {/* Solid Vertical Black Line that animates height from 0% to 100% */}
                <div
                  ref={timelineLineFillRef}
                  data-testid="timeline-progress-line"
                  className="w-full bg-black origin-top"
                  style={{ height: "0%" }}
                />
              </div>

              {/* 5 Chronological Nodes */}
              <div className="flex flex-col gap-10 sm:gap-12">
                {TIMELINE_MILESTONES.map((item, idx) => (
                  <div
                    key={item.year}
                    data-testid={`timeline-node-${idx}`}
                    className="relative flex items-start"
                  >
                    {/* Geometric Node Square positioned directly on the vertical line */}
                    <div
                      className="timeline-node-square absolute -left-7 sm:-left-10 md:-left-12 top-6 -translate-x-1/2 w-10 h-10 sm:w-12 sm:h-12 border-2 border-black rounded-none bg-white text-black flex items-center justify-center font-black text-xs sm:text-sm z-10 shadow-[4px_4px_0px_0px_#000000]"
                      aria-hidden="true"
                    >
                      {item.cmykChannel}
                    </div>

                    {/* Horizontal Connector Tick */}
                    <div
                      aria-hidden="true"
                      className="absolute -left-2 sm:-left-4 md:-left-6 top-11 w-2 sm:w-4 md:w-6 h-[2px] bg-black"
                    />

                    {/* Node Bento Card */}
                    <article className="timeline-node-content w-full min-w-0 border-2 border-black rounded-none bg-white p-5 sm:p-8 shadow-[6px_6px_0px_0px_#000000]">
                      <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3 mb-4 pb-3 border-b-2 border-black">
                        <span className="timeline-year-badge text-lg sm:text-2xl font-black uppercase tracking-tighter px-2.5 sm:px-3 py-1 border-2 border-black rounded-none bg-white text-black">
                          {item.year}
                        </span>
                        <span className="text-[11px] sm:text-xs font-black uppercase tracking-widest text-neutral-600">
                          {item.code}
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-3xl font-black uppercase tracking-tight leading-tight mb-3 break-words">
                        {item.title}
                      </h3>

                      <p className="text-base sm:text-lg font-medium text-neutral-800 leading-relaxed">
                        {item.detail}
                      </p>
                    </article>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ================================================================= */}
          {/* SECTION 3: WHAT WE DO (MANUFACTURING CAPABILITIES)                */}
          {/* ================================================================= */}
          <section
            aria-label="Our Manufacturing Capabilities"
            className="capabilities-section mt-24"
          >
            {/* Section Header Bento Bar */}
            <div className="border-2 border-black rounded-none bg-white p-6 sm:p-10 mb-6 lg:mb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
              <div>
                <span className="inline-block text-xs font-black uppercase tracking-widest border-2 border-black px-3 py-1 mb-4 bg-white">
                  CORE DISCIPLINES // 03 UNITS
                </span>
                <h2 className="text-3xl sm:text-5xl md:text-6xl font-black uppercase tracking-tighter leading-none">
                  OUR MANUFACTURING CAPABILITIES
                </h2>
              </div>
              <p className="text-sm sm:text-base font-bold uppercase tracking-wider text-neutral-600">
                HOVER TO INSPECT REGISTRATION CHANNELS
              </p>
            </div>

            {/* 3-Column Bento-Box Grid (grid-cols-1 md:grid-cols-3) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {CAPABILITIES.map((cap, idx) => (
                <article
                  key={cap.id}
                  ref={(el) => {
                    capabilityCardRefs.current[idx] = el;
                  }}
                  onMouseMove={(e) => handleCardMouseMove(e, idx)}
                  onMouseLeave={() => handleCardMouseLeave(idx)}
                  data-testid={`capability-card-${idx}`}
                  className={`capability-card group border-2 border-black rounded-none bg-white p-8 sm:p-10 flex flex-col justify-between min-h-[320px] sm:min-h-[360px] transition-colors duration-200 cursor-pointer will-change-transform ${cap.hoverClasses}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 pb-4 mb-6 border-b-2 border-black">
                      <span
                        className={`text-xs font-black uppercase tracking-widest px-3 py-1 border-2 border-black rounded-none bg-white text-black transition-colors duration-200 ${cap.badgeHoverClasses}`}
                      >
                        {cap.indexLabel}
                      </span>
                      <span className="text-xs font-black uppercase tracking-widest text-neutral-500 group-hover:text-black transition-colors">
                        {cap.channel}
                      </span>
                    </div>

                    <h3 className="text-3xl sm:text-4xl font-black uppercase tracking-tighter leading-none mb-4">
                      {cap.title}
                    </h3>

                    <p className="text-lg sm:text-xl font-medium text-neutral-900 leading-relaxed">
                      {cap.description}
                    </p>
                  </div>

                  <div className="pt-6 mt-8 border-t-2 border-black flex items-center justify-between">
                    <span className="text-xs font-black uppercase tracking-widest">
                      SPECIFICATION READY
                    </span>
                    <span
                      aria-hidden="true"
                      className="w-6 h-6 border-2 border-black flex items-center justify-center font-black text-xs transition-transform duration-200 group-hover:translate-x-1"
                      style={{ backgroundColor: cap.accentHex }}
                    >
                      &rarr;
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* ================================================================= */}
          {/* BOTTOM CTA BENTO BLOCK                                            */}
          {/* ================================================================= */}
          <section className="mt-24 border-2 border-black rounded-none bg-black text-white p-6 sm:p-10 flex flex-col md:flex-row justify-between items-center gap-6">
            <div>
              <p className="text-xs font-black uppercase tracking-widest text-[#00B7EB] mb-2">
                READY FOR PRODUCTION?
              </p>
              <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-tighter">
                LOCK YOUR NEXT PRESS RUN WITH AURORA.
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Button
                href="/quote"
                variant="accent-cyan"
                className="rounded-none !border-white"
              >
                Get an Instant Quote
              </Button>
              <MagneticButton
                href="/quote"
                className="!border-white !bg-black !text-white hover:!bg-white hover:!text-black rounded-none"
              >
                Contact Engineers
              </MagneticButton>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
