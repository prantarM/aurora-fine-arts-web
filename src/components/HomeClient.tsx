import React from "react";
import Link from "next/link";
import ResponsiveImage from "./ResponsiveImage";
import MagneticButton from "./MagneticButton";
import WhyChooseUs from "./WhyChooseUs";
import HeroManufacturingConveyor from "./HeroManufacturingConveyor";
import { Button } from "./ui/Button";

export interface HomeHeroData {
  headline: string;
  subheadline: string;
  backgroundMediaUrl?: string;
}

export interface HomeServiceItem {
  _id?: string;
  title: string;
  description: string;
  icon?: string;
  badge?: string;
  image?: string;
  hoverImageUrl?: string;
  has1200?: boolean;
  accentColor?: string;
  href?: string;
}

export interface HomeMachineryItem {
  _id?: string;
  pressName?: string;
  machineName?: string;
  alt?: string;
  capacity?: string;
  technicalSpecs?: string[];
  imageUrl?: string;
  placeholderImageUrl?: string;
  has1200?: boolean;
}

export interface HomeProductItem {
  _id?: string;
  title: string;
  alt?: string;
  shortDescription?: string;
  imageUrl: string;
  has1200?: boolean;
  accentColor?: string;
}

const TICKER_CONTENT =
  "/// HIGH-VOLUME OFFSET /// LARGE-FORMAT OFFSET /// FINE BINDERY /// PRE-PRESS ENGINEERING /// END-TO-END CTP TO BINDERY ";

const CORE_CAPABILITY_FALLBACKS: HomeServiceItem[] = [
  {
    title: "OFFSET PRINTING",
    badge: "O/P",
    description: "High-volume, impeccable color fidelity. The industrial standard.",
    image: "/images/home/01-offset-printing",
    has1200: true,
    accentColor: "#00B7EB",
    href: "/services",
  },
  {
    title: "COMMERCIAL & BULK PRINT",
    badge: "C/P",
    description: "High-volume calendars, brochures, periodicals, and promotional displays.",
    image: "/images/home/02-commercial-bulk-print",
    has1200: false,
    accentColor: "#E30066",
    href: "/services",
  },
  {
    title: "FINE BINDING",
    badge: "F/B",
    description: "Smyth sewing, perfect binding, and foil stamping.",
    image: "/images/home/03-fine-binding",
    has1200: false,
    accentColor: "#FFD700",
    href: "/services",
  },
];

export default function HomeClient({
  hero,
  services,
  machinery,
  products,
}: {
  hero: HomeHeroData;
  services: HomeServiceItem[];
  machinery: HomeMachineryItem[];
  products: HomeProductItem[];
}) {
  return (
    <div className="min-h-screen bg-white text-black p-2 sm:p-4 md:p-6 lg:p-8 overflow-x-clip">
      {/* Container - Rigid Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-12 gap-4 md:gap-6 lg:gap-8 max-w-[1800px] mx-auto">
        {/* HERO SECTION */}
        <section className="col-span-1 md:col-span-2 xl:col-span-12 relative w-full overflow-hidden border-2 border-black bg-white shadow-[6px_6px_0px_0px_#000] p-6 sm:p-10 md:p-14 lg:p-16 min-h-[460px] sm:min-h-[520px] lg:min-h-[580px] flex flex-col justify-between [contain:content]">
          {/* Auto-Transitioning Minimalist Background Illustration (z-0) */}
          <HeroManufacturingConveyor />

          {/* Foreground Hero Typography & CTAs (z-10) */}
          <div className="relative z-10 max-w-4xl my-auto">
            <div className="hero-text inline-block bg-black text-white font-mono text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] px-3 py-1.5 mb-6">
              {"/// 100% IN-HOUSE PRINT MANUFACTURING"}
            </div>
            <h1 className="hero-text text-5xl sm:text-7xl md:text-8xl lg:text-[6.25rem] font-black uppercase tracking-tighter leading-[0.92] text-black mb-6">
              {hero.headline}
            </h1>
            <p className="hero-text max-w-2xl text-base sm:text-lg md:text-xl text-neutral-800 font-medium leading-relaxed mb-8 sm:mb-10">
              A 30-year legacy of industrial printing. We don&apos;t just offer services; we are the heavy-iron manufacturer behind them. From high-volume commercial offset to precision packaging, if it requires ink, paper, and scale, we engineer and produce it entirely in-house.
            </p>
            <div className="hero-text flex flex-wrap items-center gap-4">
              <Link
                href="/quote"
                className="inline-flex items-center justify-center bg-black text-white border-2 border-black px-6 sm:px-8 py-3.5 sm:py-4 font-mono text-xs sm:text-sm font-bold uppercase tracking-wider shadow-[4px_4px_0px_0px_#00B7EB] hover:translate-x-[-1px] hover:translate-y-[-1px] transition-transform"
              >
                GET AN INSTANT QUOTE
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center justify-center bg-white text-black border-2 border-black px-6 sm:px-8 py-3.5 sm:py-4 font-mono text-xs sm:text-sm font-bold uppercase tracking-wider shadow-[4px_4px_0px_0px_#000] hover:bg-neutral-100 transition-colors"
              >
                OUR STORY
              </Link>
            </div>
          </div>
        </section>

        {/* INDUSTRIAL SEO TICKER (THE BRIDGE) — Pure GPU CSS Marquee */}
        <div
          aria-label="Industrial Manufacturing Capabilities"
          className="col-span-1 md:col-span-2 xl:col-span-12 w-full border-y-2 border-black bg-black text-white overflow-hidden py-3 lg:py-4 flex items-center"
        >
          <div className="seo-ticker-track animate-seo-ticker flex w-max shrink-0 text-xl md:text-3xl font-black uppercase tracking-widest whitespace-nowrap">
            <span className="shrink-0 whitespace-pre">{TICKER_CONTENT}</span>
            <span className="shrink-0 whitespace-pre" aria-hidden="true">
              {TICKER_CONTENT}
            </span>
          </div>
        </div>

        {/* GLIMPSE SECTION (OUR PRINTING SERVICES) */}
        <section className="bento-item col-span-1 md:col-span-2 xl:col-span-12 border-2 border-black rounded-none grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 bg-black gap-[2px]">
          <div className="bg-white p-6 md:p-10 flex flex-col justify-center items-start min-w-0">
            <h2 className="bento-content text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-black uppercase tracking-tighter mb-4 leading-none break-words">
              OUR PRINTING SERVICES
            </h2>
            <p className="bento-content text-base sm:text-lg md:text-xl font-medium mb-8">
              Our core manufacturing capabilities, executed with meticulous precision and uncompromising industrial quality.
            </p>
            <Button href="/services" className="bento-content">
              EXPLORE OUR SERVICES
            </Button>
          </div>
          {products.slice(0, 3).map((product, idx) => {
            const cmykOverlayColors = ["#00B7EB", "#E30066", "#FFD700"];
            const overlayColor =
              product.accentColor || cmykOverlayColors[idx % cmykOverlayColors.length];
            const isMagenta = overlayColor === "#E30066";
            const isYellow = overlayColor === "#FFD700";
            const indexLabel = `0${idx + 1}`;
            const badgeBgClass = isMagenta
              ? "bg-[#E30066] text-white"
              : isYellow
                ? "bg-[#FFD700] text-black"
                : "bg-[#00B7EB] text-black";
            const labelHoverClasses = isMagenta
              ? "group-hover:bg-[#E30066] group-hover:text-white"
              : isYellow
                ? "group-hover:bg-[#FFD700] group-hover:text-black"
                : "group-hover:bg-[#00B7EB] group-hover:text-black";

            return (
              <div
                key={product._id || idx}
                className="bg-[#EDEDEA] p-4 sm:p-6 flex flex-col justify-end min-h-[280px] sm:min-h-[340px] lg:min-h-[420px] relative overflow-hidden [contain:content] group hover-cmyk min-w-0"
              >
                {/* Layer 1 (z-0): Product Photography */}
                <div className="absolute inset-0 z-0 w-full h-full overflow-hidden bg-[#EDEDEA]">
                  <div className="absolute inset-0 w-full h-full smooth-gpu-zoom">
                    <ResponsiveImage
                      basePath={product.imageUrl}
                      has1200={Boolean(product.has1200)}
                      alt={product.alt || product.title}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="w-full h-full object-cover object-center smooth-gpu-filter"
                    />
                  </div>
                </div>

                {/* Layer 2 (z-10): CMYK Color Hover Glaze Overlay */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-10 opacity-0 group-hover:opacity-25 group-hover:mix-blend-multiply transition-opacity duration-300 ease-out"
                  style={{ backgroundColor: overlayColor }}
                />

                {/* Layer 3 (z-20): Floating Bottom-Left Brutalist Label Pill */}
                <div
                  className={`relative z-20 flex items-stretch text-xs sm:text-sm font-black uppercase tracking-tight border-2 border-black bg-white text-black self-start max-w-[calc(100%-1rem)] break-words transition-all duration-300 ${labelHoverClasses} group-hover:shadow-[4px_4px_0px_0px_#000] group-hover:translate-x-[-1px] group-hover:translate-y-[-1px]`}
                >
                  <div
                    aria-hidden="true"
                    className="w-1.5 shrink-0 border-r-2 border-black"
                    style={{ backgroundColor: overlayColor }}
                  />
                  <div className="px-3 py-2 sm:px-4 sm:py-2.5 flex items-center gap-2.5 min-w-0">
                    <span
                      className={`shrink-0 border border-black px-1.5 py-0.5 text-[10px] font-mono font-bold leading-none ${badgeBgClass} group-hover:bg-black group-hover:text-white transition-colors duration-300`}
                    >
                      {indexLabel}
                    </span>
                    <h3 className="bento-content text-base sm:text-xl md:text-2xl font-bold uppercase leading-tight">
                      {product.title}
                    </h3>
                  </div>
                </div>
              </div>
            );
          })}
        </section>

        {/* CORE CAPABILITIES (3-CARD MACHINERY ACTION BENTO ROW) */}
        <section
          aria-label="Core Manufacturing Capabilities"
          className="col-span-1 md:col-span-2 xl:col-span-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {(services?.length ? services.slice(0, 3) : CORE_CAPABILITY_FALLBACKS).map(
            (service, index) => {
              const fallback =
                CORE_CAPABILITY_FALLBACKS[index % CORE_CAPABILITY_FALLBACKS.length];
              const card = {
                _id: service._id || `capability-${index + 1}`,
                title: service.title || fallback.title,
                badge: service.badge || service.icon || fallback.badge || "",
                description: service.description || fallback.description,
                image: service.image || fallback.image || "",
                has1200: service.has1200 ?? Boolean(fallback.has1200),
                accentColor: service.accentColor || fallback.accentColor || "#00B7EB",
                href: service.href || fallback.href || "/services",
              };

              const isMagenta = card.accentColor === "#E30066";
              const isYellow = card.accentColor === "#FFD700";
              const accentHoverClasses = isMagenta
                ? "group-hover:bg-[#E30066] group-hover:text-white"
                : isYellow
                  ? "group-hover:bg-[#FFD700] group-hover:text-black"
                  : "group-hover:bg-[#00B7EB] group-hover:text-black";

              const responsiveColSpan =
                index === 2
                  ? "md:col-span-2 lg:col-span-1"
                  : "md:col-span-1 lg:col-span-1";

              return (
                <article
                  key={card._id}
                  className={`bento-item ${responsiveColSpan} group relative overflow-hidden [contain:content] border-2 border-black bg-[#EDEDEA] min-h-[380px] sm:min-h-[420px] lg:min-h-[460px] flex flex-col justify-between p-4 sm:p-6 rounded-none`}
                >
                  {/* Full-Bleed Machinery Action Image */}
                  <div className="absolute inset-0 z-0 overflow-hidden bg-[#EDEDEA]">
                    <div className="relative w-full h-full smooth-gpu-zoom">
                      <ResponsiveImage
                        basePath={card.image}
                        has1200={card.has1200}
                        alt={card.title}
                        sizes={
                          index === 2
                            ? "(max-width: 1024px) 100vw, 33vw"
                            : "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        }
                        className="w-full h-full object-cover object-center smooth-gpu-filter"
                      />
                    </div>
                    {/* Subtle 25% CMYK Duotone Hover Glaze */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 opacity-0 group-hover:opacity-25 group-hover:mix-blend-multiply transition-opacity duration-300 ease-out pointer-events-none"
                      style={{ backgroundColor: card.accentColor }}
                    />
                  </div>

                  {/* Top Header Plate (z-10) */}
                  <div className="relative z-10 border-2 border-black bg-white p-4 sm:p-5 shadow-[4px_4px_0px_0px_#000] transition-transform duration-300 group-hover:-translate-y-0.5 flex items-start justify-between gap-3">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 left-0 right-0 h-[4px]"
                      style={{ backgroundColor: card.accentColor }}
                    />
                    <h3 className="bento-content text-lg sm:text-xl font-black uppercase tracking-tight leading-none">
                      {card.title}
                    </h3>
                    <span
                      className={`bento-content shrink-0 border-2 border-black bg-white text-black px-2 py-1 text-xs font-mono font-bold transition-colors duration-300 ${accentHoverClasses}`}
                    >
                      {card.badge}
                    </span>
                  </div>

                  {/* Bottom Spec & CTA Plate (z-10) */}
                  <div className="relative z-10 border-2 border-black bg-white p-4 sm:p-5 shadow-[4px_4px_0px_0px_#000] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <p className="bento-content text-xs sm:text-sm font-medium text-neutral-800 leading-snug max-w-xs">
                      {card.description}
                    </p>
                    <Link
                      href={card.href}
                      className={`bento-content self-start sm:self-auto inline-flex items-center justify-center min-h-11 border-2 border-black bg-white text-black px-4 py-2 text-xs font-mono font-bold uppercase tracking-wider whitespace-nowrap shadow-[3px_3px_0px_0px_#000] transition-all duration-300 group-hover:translate-x-[-1px] group-hover:translate-y-[-1px] group-hover:shadow-[5px_5px_0px_0px_#000] ${accentHoverClasses}`}
                    >
                      VIEW SPECS
                    </Link>
                  </div>
                </article>
              );
            }
          )}
        </section>

        {/* WHY CHOOSE US SECTION */}
        <WhyChooseUs className="col-span-1 md:col-span-2 xl:col-span-12" />

        {/* MACHINERY SECTION */}
        <section className="bento-item col-span-1 md:col-span-2 xl:col-span-12 border-2 border-black rounded-none">
          <div className="p-6 md:p-10 border-b-2 border-black flex flex-col xl:flex-row xl:items-center justify-between gap-4 xl:gap-8">
            <div className="flex flex-col md:flex-row md:items-center gap-3 md:gap-6 min-w-0 flex-1">
              <h2 className="bento-content shrink-0 text-3xl sm:text-4xl xl:text-5xl 2xl:text-6xl font-black uppercase tracking-tighter">
                Industrial Capacity
              </h2>
              <p className="bento-content text-xs sm:text-sm font-mono text-neutral-700 leading-snug max-w-xl md:border-l-2 md:border-black md:pl-5">
                1 No. Komori Lithrone GL-437 (37&quot; A1+) and 2 Nos. Komori Enthrone 429 4-colour presses—backed by 2 Nos. Thermostar T9 CTP, 3x 4-Hi web offset, and 2x 6-clamp Welbound lines.
              </p>
            </div>
            <MagneticButton
              href="/machinery"
              className="bento-content shrink-0 self-start xl:self-auto hover:bg-black hover:text-white"
            >
              Explore Machinery
            </MagneticButton>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {machinery.map((mach, index) => {
              const machAccentColor = index % 2 === 0 ? "#00B7EB" : "#E30066";
              const isMagenta = index % 2 !== 0;
              const pillHoverClasses = isMagenta
                ? "group-hover:bg-[#E30066] group-hover:text-white"
                : "group-hover:bg-[#00B7EB] group-hover:text-black";
              const boxShadowHover = isMagenta
                ? "group-hover:shadow-[6px_6px_0px_0px_#E30066]"
                : "group-hover:shadow-[6px_6px_0px_0px_#00B7EB]";

              return (
                <div
                  key={mach._id || index}
                  className={`p-4 sm:p-6 md:p-10 flex flex-col justify-between min-h-[320px] sm:min-h-[380px] lg:min-h-[440px] relative overflow-hidden [contain:content] group ${
                    index % 2 === 0
                      ? "lg:border-r-2 lg:border-black border-b-2 lg:border-b-0 border-black"
                      : ""
                  }`}
                >
                  <div className="absolute inset-0 z-0 overflow-hidden bg-[#EDEDEA]">
                    <div className="absolute inset-0 w-full h-full smooth-gpu-zoom">
                      <ResponsiveImage
                        basePath={mach.imageUrl || mach.placeholderImageUrl || ""}
                        has1200={Boolean(mach.has1200)}
                        alt={
                          mach.alt ||
                          mach.machineName ||
                          mach.pressName ||
                          "Industrial Press"
                        }
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="w-full h-full object-cover object-center smooth-gpu-filter"
                      />
                    </div>
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-10 opacity-0 group-hover:opacity-25 group-hover:mix-blend-multiply transition-opacity duration-300 ease-out"
                      style={{ backgroundColor: machAccentColor }}
                    />
                  </div>
                  <div
                    className={`relative z-10 bg-white border-2 border-black self-start max-w-full sm:max-w-md shadow-[4px_4px_0px_0px_#000] ${boxShadowHover} group-hover:translate-x-[-1px] group-hover:translate-y-[-1px] transition-all duration-300`}
                  >
                    <div
                      aria-hidden="true"
                      className="h-1.5 w-full border-b-2 border-black"
                      style={{ backgroundColor: machAccentColor }}
                    />
                    <div className="p-4 sm:p-6">
                      <h3 className="bento-content text-xl sm:text-2xl md:text-3xl font-black uppercase tracking-tight leading-tight mb-2 break-words">
                        {mach.machineName || mach.pressName}
                      </h3>
                      <p className="bento-content text-sm sm:text-base md:text-lg font-bold mb-4">
                        {mach.capacity}
                      </p>
                      <ul className="bento-content flex flex-wrap gap-1.5 sm:gap-2">
                        {mach.technicalSpecs?.map((spec, i) => (
                          <li
                            key={i}
                            className={`text-[10px] sm:text-xs font-mono font-bold border border-black px-2 py-1 uppercase bg-white text-black transition-colors duration-300 ${pillHoverClasses}`}
                          >
                            {spec}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
