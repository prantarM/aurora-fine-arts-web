import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import ResponsiveImage from "@/components/ResponsiveImage";
import ScrollReveal from "@/components/ScrollReveal";
import {
  AboutCapabilitiesClient,
  AboutTimelineClient,
  type CapabilityCardData,
  type TimelineMilestone,
} from "@/components/AboutInteractiveClient";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Founded by Munin Misra and Uddhab Pathak in 1983, Aurora Fine Arts operates an 18,000 sq. ft. offset, web, digital, and bindery facility at Bamunimaidam Industrial Estate, Guwahati.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Us | Aurora Fine Arts",
    description:
      "Over four decades of commercial printing heritage across Northeast India — 18,000 sq. ft. pressroom and 100+ skilled personnel in Guwahati.",
    url: "/about",
    type: "website",
  },
};

const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    year: "1983",
    title: "INDUSTRY FOUNDATIONS",
    code: "BEGINNINGS",
    cmykChannel: "C",
    floodBg: "#00B7EB",
    floodText: "#000000",
    surfaceClass: "bg-[#EBF9FD]",
    detail:
      "Founders Munin Misra and Uddhab Pathak begin operations in commercial print and calendars, building supply networks across Northeast India.",
  },
  {
    year: "1989",
    title: "PARTNERSHIP & FIRST PRESS",
    code: "IN-HOUSE PRINT",
    cmykChannel: "M",
    floodBg: "#EC008C",
    floodText: "#FFFFFF",
    surfaceClass: "bg-[#FDF0F7]",
    detail:
      "Formal partnership established in Dispur, Guwahati, launching dedicated in-house commercial job printing.",
  },
  {
    year: "1993",
    title: "BAMUNIMAIDAM INDUSTRIAL ESTATE",
    code: "DEDICATED PLANT",
    cmykChannel: "Y",
    floodBg: "#FFD700",
    floodText: "#000000",
    surfaceClass: "bg-[#FFFBEB]",
    detail:
      "Commissioning of permanent industrial press premises at Bamunimaidam Industrial Estate, Guwahati.",
  },
  {
    year: "1995–1996",
    title: "OFFSET DIVISION EXPANSION",
    code: "INDUSTRIAL SCALE",
    cmykChannel: "C",
    floodBg: "#00B7EB",
    floodText: "#000000",
    surfaceClass: "bg-[#EBF9FD]",
    detail:
      "Commissioned Double Demy sheetfed offset presses backed by NSIC and SBI, scaling into full commercial manufacturing.",
  },
  {
    year: "PRESENT",
    title: "18,000 SQ. FT. MODERN PRESSROOM",
    code: "TODAY",
    cmykChannel: "K",
    floodBg: "#111114",
    floodText: "#FFFFFF",
    surfaceClass: "bg-white",
    detail:
      "Operating an 18,000 sq. ft. facility equipped with CIP4-linked Thermostar T9 CTP, Komori Lithrone GL-437 and twin Enthrone 429 presses, 4-Hi web offset, and automated Welbound/Polar bindery.",
  },
];

const CAPABILITIES: CapabilityCardData[] = [
  {
    id: "high-volume-offset",
    indexLabel: "OFFSET",
    title: "Sheetfed & Web Offset",
    description:
      "Flagship Komori Lithrone GL-437, twin Enthrone 429 4-colour presses, and 3x 4-Hi web offset lines for bulk runs.",
    channel: "CIP4 + PCC",
    accentHex: "#00B7EB",
    surfaceClass: "bg-[#EBF9FD]",
    badgeClass: "bg-[#00B7EB] text-black",
    href: "/machinery",
    ctaLabel: "EXPLORE PRESSES",
    hoverClasses: "hover:shadow-[8px_8px_0_#00B7EB]",
    badgeHoverClasses: "",
  },
  {
    id: "structural-packaging",
    indexLabel: "PRE-PRESS & DIGITAL",
    title: "CTP Pre-Press & Digital",
    description:
      "Twin Thermostar T9 thermal CTP platesetters with CIP4 ink presetting alongside Konica Minolta C1060 short-run digital.",
    channel: "THERMAL CTP",
    accentHex: "#EC008C",
    surfaceClass: "bg-[#FDF0F7]",
    badgeClass: "bg-[#EC008C] text-white",
    href: "/machinery",
    ctaLabel: "VIEW PRE-PRESS",
    hoverClasses: "hover:shadow-[8px_8px_0_#EC008C]",
    badgeHoverClasses: "",
  },
  {
    id: "fine-bindery",
    indexLabel: "BINDERY",
    title: "Automated Post-Press",
    description:
      "Twin 6-clamp Welbound binders, 3x Polar 92 EM cutters, drip-off UV coating, auto folders, and hardcover case-making.",
    channel: "6-CLAMP FINISH",
    accentHex: "#FFD700",
    surfaceClass: "bg-[#FFFBEB]",
    badgeClass: "bg-[#FFD700] text-black",
    href: "/services",
    ctaLabel: "VIEW SERVICES",
    hoverClasses: "hover:shadow-[8px_8px_0_#FFD700]",
    badgeHoverClasses: "",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen text-black p-2 sm:p-4 md:p-6 lg:p-8 overflow-x-clip font-sans">
      <div className="max-w-[1800px] mx-auto w-full flex flex-col gap-16 md:gap-20 pb-12">
        {/* SECTION 1: HERO SUMMARY — Immediately visible above the fold for instant LCP */}
        <section
          aria-label="Company Summary"
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch"
        >
          {/* Left Pane (lg:col-span-7) — Crisp Story & Conversion CTAs */}
          <div className="col-span-1 lg:col-span-7 border-2 border-black bg-white shadow-[6px_6px_0_#000] overflow-hidden flex flex-col justify-between">
            {/* Bold 4-Color CMYK Registration Top Bar */}
            <div
              className="grid grid-cols-4 h-2.5 border-b-2 border-black shrink-0"
              aria-hidden="true"
            >
              <div className="bg-[#00B7EB]" />
              <div className="bg-[#EC008C]" />
              <div className="bg-[#FFD700]" />
              <div className="bg-[#111114]" />
            </div>

            <div className="p-6 sm:p-10 md:p-12 flex flex-col justify-between flex-1 gap-8">
              <div>
                <div className="inline-flex items-center gap-2 bg-[#111114] text-white border-2 border-black px-3.5 py-1.5 mb-5 font-mono text-xs font-bold uppercase tracking-wider">
                  <span
                    aria-hidden="true"
                    className="w-2.5 h-2.5 bg-[#00B7EB] shrink-0"
                  />
                  <span>EST. 1983 &bull; 40+ YEARS IN GUWAHATI</span>
                </div>

                <h1 className="text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tighter leading-[0.94] text-black mb-5">
                  THE ENGINE BEHIND THE INK.
                </h1>

                <p className="text-base sm:text-lg md:text-xl font-medium text-neutral-800 leading-relaxed max-w-2xl">
                  Founded and led by Munin Misra and Uddhab Pathak—both trained
                  in Printing Technology and Economics—Aurora Fine Arts operates
                  an 18,000 sq. ft. plant in Bamunimaidam with 100+ skilled
                  specialists serving every North Eastern state.
                </p>

                {/* Primary & Secondary Conversion CTAs */}
                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <Link
                    href="/quote"
                    className="min-h-12 inline-flex items-center justify-center gap-2 border-2 border-black bg-[#FFD700] text-black hover:bg-[#00B7EB] hover:text-black px-6 py-3 font-mono text-xs sm:text-sm font-black uppercase tracking-wider shadow-[4px_4px_0_#000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-colors whitespace-nowrap"
                  >
                    <span>REQUEST A QUOTE</span>
                    <span aria-hidden="true">&rarr;</span>
                  </Link>
                  <Link
                    href="/contact"
                    className="min-h-12 inline-flex items-center justify-center border-2 border-black bg-white text-black hover:bg-[#111114] hover:text-white px-6 py-3 font-mono text-xs sm:text-sm font-bold uppercase tracking-wider shadow-[4px_4px_0_#000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-colors whitespace-nowrap"
                  >
                    CONTACT US
                  </Link>
                </div>
              </div>

              {/* Scannable CMYK-Accented Metrics Strip */}
              <div className="pt-6 border-t border-black/15 grid grid-cols-3 gap-3 sm:gap-4">
                <div className="bg-[#EBF9FD] border border-black/20 border-t-4 border-t-[#00B7EB] p-3 sm:p-4">
                  <span className="block font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-neutral-700">
                    LEGACY
                  </span>
                  <span className="text-lg sm:text-2xl font-black uppercase tracking-tight text-black">
                    40+ YRS
                  </span>
                </div>
                <div className="bg-[#FDF0F7] border border-black/20 border-t-4 border-t-[#EC008C] p-3 sm:p-4">
                  <span className="block font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-neutral-700">
                    PLANT AREA
                  </span>
                  <span className="text-lg sm:text-2xl font-black uppercase tracking-tight text-black">
                    18,000 SF
                  </span>
                </div>
                <div className="bg-[#FFFBEB] border border-black/20 border-t-4 border-t-[#FFD700] p-3 sm:p-4">
                  <span className="block font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-neutral-700">
                    WORKFORCE
                  </span>
                  <span className="text-lg sm:text-2xl font-black uppercase tracking-tight text-black">
                    100+ TEAM
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Pane (lg:col-span-5) — Bold #111114 / #00B7EB Framed Komori Press Hero */}
          <div
            data-testid="about-image-placeholder"
            className="col-span-1 lg:col-span-5 border-2 border-black bg-[#111114] shadow-[6px_6px_0_#00B7EB] relative min-h-[380px] sm:min-h-[460px] lg:min-h-full overflow-hidden [contain:content] flex flex-col justify-between p-5 sm:p-7 group"
          >
            {/* Komori Flagship Press Photography (ONLY priority image on page) */}
            <div className="absolute inset-0 w-full h-full smooth-gpu-zoom">
              <ResponsiveImage
                basePath="/images/machinery/10-offset-press-komori-lithrone-gl-437"
                has1200
                alt="Komori Lithrone GL-437 Flagship 4-Colour Offset Press at Aurora Fine Arts"
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="w-full h-full object-cover object-center smooth-gpu-filter"
              />
            </div>

            {/* Top Pressroom Pill */}
            <div className="relative z-10 flex items-center justify-between gap-2">
              <span className="border-2 border-black bg-[#00B7EB] text-black px-3 py-1 font-mono text-xs font-black uppercase tracking-wider shadow-[3px_3px_0_#000]">
                KOMORI GL-437 PRESSROOM
              </span>
              <span className="border-2 border-black bg-[#111114] text-white px-2.5 py-1 font-mono text-xs font-bold uppercase tracking-wider">
                4-COLOUR A1+
              </span>
            </div>

            {/* Bottom Caption Box (bg-white/95, zero backdrop-blur) */}
            <div className="relative z-10 mt-auto border-2 border-black bg-white/95 p-4 shadow-[5px_5px_0_#000]">
              <div
                className="grid grid-cols-3 h-1 mb-2.5"
                aria-hidden="true"
              >
                <div className="bg-[#00B7EB]" />
                <div className="bg-[#EC008C]" />
                <div className="bg-[#FFD700]" />
              </div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-neutral-700 mb-0.5">
                BAMUNIMAIDAM INDUSTRIAL ESTATE, GUWAHATI
              </p>
              <p className="text-sm sm:text-base font-black uppercase tracking-tight text-black">
                18,000 SQ. FT. OFFSET, WEB, DIGITAL &amp; BINDERY PLANT
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 2: HISTORY & ANIMATED CHRONOLOGY */}
        <section
          aria-label="History and Animated Chronology"
          className="foundation-section flex flex-col lg:flex-row items-start gap-10 lg:gap-12"
        >
          {/* Left Side (Sticky Narrative Card wrapped in ScrollReveal) */}
          <ScrollReveal className="w-full lg:w-5/12 static lg:sticky lg:top-28 self-start">
            <div className="border-2 border-black bg-white shadow-[5px_5px_0_#000] overflow-hidden">
              <div
                className="grid grid-cols-4 h-1.5 border-b border-black/15"
                aria-hidden="true"
              >
                <div className="bg-[#00B7EB]" />
                <div className="bg-[#EC008C]" />
                <div className="bg-[#FFD700]" />
                <div className="bg-[#111114]" />
              </div>

              <div className="p-6 sm:p-8 md:p-10">
                <div className="inline-block border-2 border-black px-3 py-1 mb-5 bg-[#FFD700] text-black font-mono text-xs font-black uppercase tracking-wider">
                  1983 — PRESENT
                </div>

                <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tighter leading-none text-black mb-5">
                  OUR FOUNDATION
                </h2>

                <div className="space-y-4 text-base font-medium text-neutral-800 leading-relaxed mb-7">
                  <p>
                    Over 40+ years, Aurora Fine Arts has grown from commercial
                    job printing into one of Northeast India&apos;s largest
                    end-to-end printing houses.
                  </p>
                  <p>
                    Every stage—from thermal CTP platesetting and 4-colour
                    Komori offset to reel-fed web printing and 6-clamp
                    bindery—runs under one roof in Bamunimaidam for dependable
                    quality and fast turnaround.
                  </p>
                </div>

                {/* Clean Milestone Color Key */}
                <div className="pt-5 border-t border-black/15">
                  <span className="block font-mono text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-3">
                    FOUR DECADES OF GROWTH
                  </span>
                  <div className="grid grid-cols-5 border-2 border-black overflow-hidden font-mono text-[10px] sm:text-xs font-black uppercase">
                    <div className="py-2 px-1 bg-[#00B7EB] text-black text-center border-r border-black">
                      1983
                    </div>
                    <div className="py-2 px-1 bg-[#EC008C] text-white text-center border-r border-black">
                      1989
                    </div>
                    <div className="py-2 px-1 bg-[#FFD700] text-black text-center border-r border-black">
                      1993
                    </div>
                    <div className="py-2 px-1 bg-[#00B7EB] text-black text-center border-r border-black">
                      95–96
                    </div>
                    <div className="py-2 px-1 bg-[#111114] text-white text-center">
                      NOW
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Right Side (Interactive GSAP Scroll-Linked Chronology Island) */}
          <AboutTimelineClient milestones={TIMELINE_MILESTONES} />
        </section>

        {/* SECTION 3: WHAT WE DO (MANUFACTURING CAPABILITIES) */}
        <section
          aria-label="Our Manufacturing Capabilities"
          className="capabilities-section"
        >
          <ScrollReveal className="mb-6 lg:mb-8">
            <div className="border-2 border-black bg-white shadow-[5px_5px_0_#000] overflow-hidden">
              <div
                className="grid grid-cols-4 h-1.5 border-b border-black/15"
                aria-hidden="true"
              >
                <div className="bg-[#00B7EB]" />
                <div className="bg-[#EC008C]" />
                <div className="bg-[#FFD700]" />
                <div className="bg-[#111114]" />
              </div>

              <div className="p-6 sm:p-8 flex flex-col lg:flex-row justify-between items-start lg:items-end gap-4">
                <div>
                  <span className="inline-block font-mono text-xs font-bold uppercase tracking-wider border border-black bg-[#111114] text-white px-2.5 py-1 mb-3">
                    IN-HOUSE CAPABILITIES
                  </span>
                  <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tighter leading-none text-black">
                    OUR MANUFACTURING CAPABILITIES
                  </h2>
                </div>
                <p className="text-sm sm:text-base font-medium text-neutral-700 max-w-md">
                  Pre-press, offset, digital, and automated bindery integrated
                  under one roof.
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Interactive 3-Column Tinted CMYK Bento Grid Island */}
          <AboutCapabilitiesClient capabilities={CAPABILITIES} />
        </section>
      </div>
    </div>
  );
}
