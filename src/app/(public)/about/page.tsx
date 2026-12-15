import type { Metadata } from "next";
import React from "react";
import ResponsiveImage from "@/components/ResponsiveImage";
import MagneticButton from "@/components/MagneticButton";
import { Button } from "@/components/ui/Button";
import {
  AboutCapabilitiesClient,
  AboutTimelineClient,
  type CapabilityCardData,
  type TimelineMilestone,
} from "@/components/AboutInteractiveClient";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Founded by Munin Misra and Uddhab Pathak, Aurora Fine Arts operates an 18,000 sq. ft. offset, web, digital, and bindery facility at Bamunimaidam Industrial Estate, Guwahati.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Us | Aurora Fine Arts",
    description:
      "Over three decades of B2B industrial printing heritage across Northeast India — 18,000 sq. ft. pressroom, 100+ skilled personnel in Guwahati.",
    url: "/about",
    type: "website",
  },
};

const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    year: "1983",
    title: "INDUSTRY FOUNDATIONS",
    code: "NODE // 01 — CYAN",
    cmykChannel: "C",
    floodBg: "#00B7EB",
    floodText: "#000000",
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
    floodText: "#000000",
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
      "group-hover:bg-[#00B7EB] group-hover:text-black group-hover:border-black",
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
  return (
    <div className="min-h-screen bg-white text-black p-2 sm:p-4 md:p-6 lg:p-8 overflow-x-clip font-sans">
      <div className="max-w-[1800px] mx-auto w-full flex flex-col">
        <div className="flex flex-col">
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

            {/* Right Pane (lg:col-span-5) — Large Pressroom Image (Bento Box) */}
            <div
              data-testid="about-image-placeholder"
              className="summary-reveal col-span-1 lg:col-span-5 border-2 border-black rounded-none bg-[#EDEDEA] relative min-h-[380px] sm:min-h-[460px] lg:min-h-full overflow-hidden [contain:content] flex flex-col justify-between p-6 sm:p-8 group"
            >
              {/* Industrial Pressroom Photography */}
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
            {/* Left Side (Static Narrative RSC) */}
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
                  <div className="p-2 bg-[#00B7EB] text-black text-center border-r-2 border-black">
                    1983 // C
                  </div>
                  <div className="p-2 bg-[#E30066] text-white text-center border-r-2 border-black">
                    1989 // M
                  </div>
                  <div className="p-2 bg-[#FFD700] text-black text-center border-r-2 border-black">
                    1993 // Y
                  </div>
                  <div className="p-2 bg-[#00B7EB] text-black text-center border-r-2 border-black">
                    95–96 // C
                  </div>
                  <div className="p-2 bg-black text-white text-center">
                    NOW // K
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side (Interactive GSAP Scroll-Linked Chronology Island) */}
            <AboutTimelineClient milestones={TIMELINE_MILESTONES} />
          </section>

          {/* ================================================================= */}
          {/* SECTION 3: WHAT WE DO (MANUFACTURING CAPABILITIES)                */}
          {/* ================================================================= */}
          <section
            aria-label="Our Manufacturing Capabilities"
            className="capabilities-section mt-24"
          >
            {/* Section Header Bento Bar (Static RSC) */}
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

            {/* Interactive 3-Column Bento Grid Island */}
            <AboutCapabilitiesClient capabilities={CAPABILITIES} />
          </section>

          {/* ================================================================= */}
          {/* BOTTOM CTA BENTO BLOCK (Static RSC)                               */}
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
        </div>
      </div>
    </div>
  );
}
