import React from "react";
import Link from "next/link";
import ResponsiveImage from "./ResponsiveImage";
import MagneticButton from "./MagneticButton";
import WhyChooseUs from "./WhyChooseUs";
import HeroVideo from "./HeroVideo";
import ScrollReveal from "./ScrollReveal";
import GoogleReviewsSection from "./GoogleReviewsSection";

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
  category?: string;
  alt?: string;
  shortDescription?: string;
  imageUrl: string;
  has1200?: boolean;
  accentColor?: string;
}

const TICKER_ITEMS = [
  "HIGH-VOLUME OFFSET",
  "COMMERCIAL & BULK PRINTING",
  "FINE BINDERY",
  "IN-HOUSE CTP PRE-PRESS",
  "PACKAGING & FINISHING",
] as const;

const CORE_CAPABILITY_FALLBACKS: HomeServiceItem[] = [
  {
    title: "OFFSET PRINTING",
    badge: "OFFSET",
    description:
      "High-volume sheetfed and web offset with crisp color fidelity at industrial scale.",
    image: "/images/home/01-offset-printing",
    has1200: true,
    accentColor: "#00B7EB",
    href: "/services",
  },
  {
    title: "COMMERCIAL & BULK PRINT",
    badge: "COMMERCIAL",
    description:
      "Calendars, brochures, periodicals, catalogs, and institutional print runs.",
    image: "/images/home/02-commercial-bulk-print",
    has1200: false,
    accentColor: "#EC008C",
    href: "/services",
  },
  {
    title: "FINE BINDING",
    badge: "BINDERY",
    description:
      "Smyth sewing, automated perfect binding, foil stamping, and hardcover finishing.",
    image: "/images/home/03-fine-binding",
    has1200: false,
    accentColor: "#FFD700",
    href: "/services",
  },
];

function getAccentBadgeClass(hex: string): string {
  if (hex === "#EC008C" || hex === "#E30066") {
    return "bg-[#EC008C] text-white";
  }
  if (hex === "#FFD700") {
    return "bg-[#FFD700] text-black";
  }
  return "bg-[#00B7EB] text-black";
}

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
  const capabilityList = services?.length
    ? services.slice(0, 3)
    : CORE_CAPABILITY_FALLBACKS;

  return (
    <div className="min-h-screen text-black p-2 sm:p-4 md:p-6 lg:p-8 overflow-x-clip">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-12 gap-5 md:gap-6 lg:gap-8 max-w-[1800px] mx-auto pb-8">
        {/* HERO SECTION — Immediately visible above the fold for instant LCP */}
        <section className="col-span-1 md:col-span-2 xl:col-span-12 relative w-full min-w-0 overflow-hidden border-2 border-black bg-[#111114] shadow-[6px_6px_0_#000] flex flex-col [contain:content]">
          {/* 4-Color CMYK Registration Top Accent Bar */}
          <div
            className="grid grid-cols-4 h-2.5 border-b-2 border-black relative z-20"
            aria-hidden="true"
          >
            <div className="bg-[#00B7EB]" />
            <div className="bg-[#EC008C]" />
            <div className="bg-[#FFD700]" />
            <div className="bg-[#111114]" />
          </div>

          <div className="relative w-full min-w-0 flex flex-col overflow-hidden bg-[#111114] md:min-h-[520px] lg:min-h-[600px] xl:min-h-[680px] md:justify-center">
            {/* 16:9 Looping Press Video (stacked on mobile, full-bleed on md+) */}
            <div className="relative aspect-video w-full shrink-0 overflow-hidden bg-[#111114] border-b-2 border-black md:border-b-0 md:aspect-auto md:absolute md:inset-0 md:h-full md:z-0">
              <HeroVideo />
              <div
                aria-hidden="true"
                className="hidden md:block pointer-events-none absolute inset-0 bg-gradient-to-r from-[#111114]/92 via-[#111114]/65 to-[#111114]/20"
              />
            </div>

            {/* Foreground Hero Typography & Conversion CTAs (z-10) */}
            <div className="relative z-10 p-6 sm:p-8 md:p-10 lg:p-14 xl:p-16 max-w-3xl lg:max-w-4xl">
              <div className="inline-flex items-center gap-2.5 bg-[#111114]/90 border border-white/20 text-white font-mono text-[11px] sm:text-xs font-bold uppercase tracking-widest px-3.5 py-1.5 mb-4 md:mb-5">
                <span aria-hidden="true" className="inline-flex items-center gap-1 shrink-0">
                  <span className="w-2 h-2 rounded-full bg-[#00B7EB]" />
                  <span className="w-2 h-2 rounded-full bg-[#EC008C]" />
                  <span className="w-2 h-2 rounded-full bg-[#FFD700]" />
                  <span className="w-2 h-2 rounded-full bg-white" />
                </span>
                <span>100% IN-HOUSE PRINT MANUFACTURING</span>
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[5.5rem] font-black uppercase tracking-tighter leading-[0.94] text-white mb-4 md:mb-5 drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]">
                {hero.headline}
              </h1>

              <p className="max-w-xl lg:max-w-2xl text-sm sm:text-base md:text-lg lg:text-xl text-white/90 font-medium leading-relaxed mb-6 md:mb-8">
                {hero.subheadline}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 sm:gap-4">
                <Link
                  href="/quote"
                  className="min-h-12 inline-flex items-center justify-center gap-2 bg-[#FFD700] text-black border-2 border-black px-6 sm:px-8 py-3.5 font-mono text-xs sm:text-sm font-black uppercase tracking-wider shadow-[4px_4px_0_#000] hover:bg-[#00B7EB] hover:text-black active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-colors"
                >
                  <span>REQUEST A QUOTE</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
                <Link
                  href="/services"
                  className="min-h-12 inline-flex items-center justify-center gap-2 bg-[#111114]/85 text-white border-2 border-white px-6 sm:px-8 py-3.5 font-mono text-xs sm:text-sm font-bold uppercase tracking-wider shadow-[4px_4px_0_#000] hover:bg-white hover:text-black active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-colors"
                >
                  <span>EXPLORE SERVICES</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* INDUSTRIAL CAPABILITIES TICKER — Pure GPU CSS Marquee */}
        <div
          aria-label="Industrial Manufacturing Capabilities"
          className="col-span-1 md:col-span-2 xl:col-span-12 w-full min-w-0 border-2 border-black bg-[#111114] text-white overflow-hidden py-3 lg:py-4 [contain:content]"
        >
          <div className="seo-ticker-track animate-seo-ticker flex w-max items-center text-lg sm:text-xl md:text-2xl font-black uppercase tracking-widest whitespace-nowrap">
            {[0, 1].map((setIndex) => (
              <div
                key={setIndex}
                aria-hidden={setIndex === 1 ? true : undefined}
                className="flex shrink-0 items-center whitespace-nowrap"
              >
                {[0, 1].map((repeatIndex) => (
                  <React.Fragment key={repeatIndex}>
                    {TICKER_ITEMS.map((item) => (
                      <span
                        key={`${setIndex}-${repeatIndex}-${item}`}
                        aria-hidden={
                          setIndex === 0 && repeatIndex > 0 ? true : undefined
                        }
                        className="inline-flex shrink-0 items-center"
                      >
                        <span className="px-4 sm:px-6">{item}</span>
                        <span aria-hidden="true" className="tracking-normal">
                          •
                        </span>
                      </span>
                    ))}
                  </React.Fragment>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* OUR PRINTING SERVICES SHOWCASE */}
        <section
          aria-label="Our Printing Services"
          className="col-span-1 md:col-span-2 xl:col-span-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 items-stretch"
        >
          {/* Intro Card */}
          <ScrollReveal className="flex">
            <div className="w-full bg-white border-2 border-black shadow-[5px_5px_0_#000] flex flex-col justify-between overflow-hidden min-w-0">
              <div
                className="grid grid-cols-4 h-1.5 border-b border-black/15 shrink-0"
                aria-hidden="true"
              >
                <div className="bg-[#00B7EB]" />
                <div className="bg-[#EC008C]" />
                <div className="bg-[#FFD700]" />
                <div className="bg-[#111114]" />
              </div>

              <div className="p-6 md:p-7 flex flex-col justify-between flex-1 gap-6">
                <div>
                  <span className="inline-block bg-[#111114] text-white font-mono text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 mb-4">
                    PRINT SHOWCASE
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tighter leading-[0.95] text-black mb-3 break-words">
                    OUR PRINTING SERVICES
                  </h2>
                  <p className="text-sm sm:text-base font-medium text-neutral-700 leading-relaxed">
                    Precision offset, packaging, and fine bookbinding produced
                    under one roof.
                  </p>
                </div>

                <div className="pt-4 border-t border-black/15 flex flex-col gap-2.5">
                  <Link
                    href="/quote"
                    className="min-h-11 w-full inline-flex items-center justify-center gap-2 border-2 border-black bg-[#FFD700] text-black hover:bg-[#00B7EB] hover:text-black font-mono text-xs font-black uppercase tracking-wider px-4 py-2.5 shadow-[3px_3px_0_#000] transition-colors"
                  >
                    <span>GET A QUOTE</span>
                    <span aria-hidden="true">&rarr;</span>
                  </Link>
                  <Link
                    href="/services"
                    className="min-h-11 w-full inline-flex items-center justify-center gap-2 border-2 border-black bg-white text-black hover:bg-[#111114] hover:text-white font-mono text-xs font-bold uppercase tracking-wider px-4 py-2.5 transition-colors"
                  >
                    <span>VIEW ALL SERVICES</span>
                  </Link>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* 3 Featured Product Cards with Resting CMYK Bars & Pills */}
          {products.slice(0, 3).map((product, idx) => {
            const cmykColors = ["#00B7EB", "#EC008C", "#FFD700"];
            const accentHex =
              product.accentColor || cmykColors[idx % cmykColors.length];
            const pillClass = getAccentBadgeClass(accentHex);
            const fallbackCategories = ["OFFSET", "FINISHING", "BINDERY"];
            const categoryLabel =
              product.category ||
              fallbackCategories[idx % fallbackCategories.length];

            return (
              <ScrollReveal
                key={product._id || idx}
                delay={idx * 80}
                className="flex"
              >
                <article className="w-full bg-white border-2 border-black shadow-[5px_5px_0_#000] flex flex-col overflow-hidden group hover-cmyk min-w-0">
                  {/* Solid 6px Resting CMYK Top Bar */}
                  <div
                    aria-hidden="true"
                    className="h-1.5 w-full shrink-0"
                    style={{ backgroundColor: accentHex }}
                  />

                  {/* Product Photo */}
                  <div className="relative h-52 sm:h-56 overflow-hidden bg-[#EDEDEA] border-b border-black/15 [contain:content]">
                    <div className="w-full h-full smooth-gpu-zoom">
                      <ResponsiveImage
                        basePath={product.imageUrl}
                        has1200={Boolean(product.has1200)}
                        alt={product.alt || product.title}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="w-full h-full object-cover object-center smooth-gpu-filter"
                      />
                    </div>
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-20 group-hover:mix-blend-multiply transition-opacity duration-300 ease-out"
                      style={{ backgroundColor: accentHex }}
                    />
                  </div>

                  {/* Crisp White Card Body */}
                  <div className="p-5 flex flex-col justify-between flex-1 gap-4">
                    <div>
                      <span
                        className={`inline-block border border-black font-mono text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 mb-3 ${pillClass}`}
                      >
                        {categoryLabel}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight leading-tight text-black mb-1.5">
                        {product.title}
                      </h3>
                      {product.shortDescription && (
                        <p className="text-sm font-medium text-neutral-700 leading-snug">
                          {product.shortDescription}
                        </p>
                      )}
                    </div>

                    <div className="pt-3.5 border-t border-black/15">
                      <Link
                        href={`/quote?service=${encodeURIComponent(product.title)}`}
                        className="min-h-11 w-full inline-flex items-center justify-center gap-2 border-2 border-black bg-white text-black hover:bg-[#FFD700] hover:text-black font-mono text-xs font-bold uppercase tracking-wider px-3 py-2 shadow-[2px_2px_0_#000] transition-colors"
                      >
                        <span>GET A QUOTE</span>
                        <span aria-hidden="true">&rarr;</span>
                      </Link>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </section>

        {/* CORE CAPABILITIES (3-CARD EDITORIAL GRID) */}
        <section
          aria-label="Core Manufacturing Capabilities"
          className="col-span-1 md:col-span-2 xl:col-span-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 items-stretch"
        >
          {capabilityList.map((service, index) => {
            const fallback =
              CORE_CAPABILITY_FALLBACKS[
                index % CORE_CAPABILITY_FALLBACKS.length
              ];
            const card = {
              _id: service._id || `capability-${index + 1}`,
              title: service.title || fallback.title,
              badge: service.badge || service.icon || fallback.badge || "",
              description: service.description || fallback.description,
              image: service.image || fallback.image || "",
              has1200: service.has1200 ?? Boolean(fallback.has1200),
              accentColor:
                service.accentColor || fallback.accentColor || "#00B7EB",
              href: service.href || fallback.href || "/services",
            };

            const pillClass = getAccentBadgeClass(card.accentColor);
            const responsiveColSpan =
              index === 2
                ? "md:col-span-2 lg:col-span-1"
                : "md:col-span-1 lg:col-span-1";

            return (
              <ScrollReveal
                key={card._id}
                delay={index * 80}
                className={`${responsiveColSpan} flex`}
              >
                <article className="w-full bg-white border-2 border-black shadow-[5px_5px_0_#000] flex flex-col overflow-hidden group min-w-0">
                  {/* Solid 6px Resting CMYK Top Bar */}
                  <div
                    aria-hidden="true"
                    className="h-1.5 w-full shrink-0"
                    style={{ backgroundColor: card.accentColor }}
                  />

                  {/* Unobstructed Machinery Action Photography */}
                  <div className="relative h-56 sm:h-64 overflow-hidden bg-[#EDEDEA] border-b border-black/15 [contain:content]">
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
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 opacity-0 group-hover:opacity-20 group-hover:mix-blend-multiply transition-opacity duration-300 ease-out pointer-events-none"
                      style={{ backgroundColor: card.accentColor }}
                    />
                  </div>

                  {/* Crisp White Card Body Lifting off Warm Paper */}
                  <div className="p-5 sm:p-6 flex flex-col justify-between flex-1 gap-5">
                    <div>
                      <span
                        className={`inline-block border border-black px-2.5 py-0.5 text-[11px] font-mono font-bold uppercase tracking-wider mb-3 ${pillClass}`}
                      >
                        {card.badge}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight leading-tight text-black mb-2">
                        {card.title}
                      </h3>
                      <p className="text-sm font-medium text-neutral-700 leading-relaxed">
                        {card.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-black/15 flex flex-wrap items-center gap-2.5">
                      <Link
                        href={`/quote?service=${encodeURIComponent(card.title)}`}
                        className="min-h-11 flex-1 inline-flex items-center justify-center border-2 border-black bg-[#FFD700] text-black hover:bg-[#00B7EB] hover:text-black px-3.5 py-2 text-xs font-mono font-black uppercase tracking-wider whitespace-nowrap shadow-[3px_3px_0_#000] transition-colors"
                      >
                        GET A QUOTE
                      </Link>
                      <Link
                        href={card.href}
                        className="min-h-11 flex-1 inline-flex items-center justify-center border-2 border-black bg-white text-black hover:bg-[#111114] hover:text-white px-3.5 py-2 text-xs font-mono font-bold uppercase tracking-wider whitespace-nowrap transition-colors"
                      >
                        VIEW SPECS
                      </Link>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </section>

        {/* WHY CHOOSE US SECTION */}
        <WhyChooseUs className="col-span-1 md:col-span-2 xl:col-span-12" />

        {/* INDUSTRIAL CAPACITY PREVIEW */}
        <ScrollReveal className="col-span-1 md:col-span-2 xl:col-span-12">
          <section
            aria-label="Industrial Capacity"
            className="bg-white border-2 border-black shadow-[6px_6px_0_#000] overflow-hidden rounded-none"
          >
            {/* Header — Keeps xl:flex-row safety for zero collision at 1024x768 */}
            <div className="p-6 md:p-8 lg:p-10 border-b-2 border-black flex flex-col xl:flex-row xl:items-center justify-between gap-4 xl:gap-8">
              <div className="flex flex-col xl:flex-row xl:items-center gap-2.5 xl:gap-6 min-w-0 flex-1">
                <h2 className="shrink-0 text-3xl sm:text-4xl xl:text-5xl font-black uppercase tracking-tighter text-black">
                  Industrial Capacity
                </h2>
                <p className="text-sm sm:text-base font-medium text-neutral-700 leading-snug max-w-xl xl:border-l xl:border-black/15 xl:pl-5">
                  In-house offset, web, digital, and automated bindery under one
                  roof.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <MagneticButton
                  href="/machinery"
                  className="shrink-0 min-h-11 hover:bg-[#111114] hover:text-white"
                >
                  Explore Machinery
                </MagneticButton>
                <Link
                  href="/quote"
                  className="min-h-11 inline-flex items-center justify-center gap-2 border-2 border-black bg-[#FFD700] text-black hover:bg-[#00B7EB] hover:text-black px-5 py-2.5 font-mono text-xs sm:text-sm font-black uppercase tracking-wider shadow-[3px_3px_0_#000] transition-colors whitespace-nowrap"
                >
                  <span>REQUEST QUOTE</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </div>

            {/* 2 Flagship Press Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2">
              {machinery.map((mach, index) => {
                const isMagenta = index % 2 !== 0;
                const machAccentColor = isMagenta ? "#EC008C" : "#00B7EB";
                const primaryPillClass = isMagenta
                  ? "bg-[#EC008C] text-white"
                  : "bg-[#00B7EB] text-black";
                const pressTitle =
                  mach.machineName || mach.pressName || "Industrial Press";

                return (
                  <article
                    key={mach._id || index}
                    className={`flex flex-col justify-between group bg-white ${
                      index % 2 === 0
                        ? "lg:border-r-2 lg:border-black border-b-2 lg:border-b-0 border-black"
                        : ""
                    }`}
                  >
                    {/* Press Photo */}
                    <div className="relative h-64 sm:h-72 lg:h-80 overflow-hidden bg-[#EDEDEA] border-b border-black/15 [contain:content]">
                      <div className="w-full h-full smooth-gpu-zoom">
                        <ResponsiveImage
                          basePath={
                            mach.imageUrl || mach.placeholderImageUrl || ""
                          }
                          has1200={Boolean(mach.has1200)}
                          alt={mach.alt || pressTitle}
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          className="w-full h-full object-cover object-center smooth-gpu-filter"
                        />
                      </div>
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-20 group-hover:mix-blend-multiply transition-opacity duration-300 ease-out"
                        style={{ backgroundColor: machAccentColor }}
                      />
                    </div>

                    {/* Resting Color Bar + Crisp Spec Content */}
                    <div className="flex flex-col flex-1">
                      <div
                        aria-hidden="true"
                        className="h-1.5 w-full"
                        style={{ backgroundColor: machAccentColor }}
                      />

                      <div className="p-5 sm:p-6 md:p-8 flex flex-col justify-between flex-1 gap-5">
                        <div>
                          <ul className="flex flex-wrap gap-2 mb-3.5">
                            {mach.technicalSpecs?.map((spec, i) => (
                              <li
                                key={i}
                                className={`text-[11px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 border border-black ${
                                  i === 0
                                    ? primaryPillClass
                                    : i === 1
                                      ? "bg-[#FFD700] text-black"
                                      : "bg-[#F6F5F0] text-black border-black/25"
                                }`}
                              >
                                {spec}
                              </li>
                            ))}
                          </ul>

                          <h3 className="text-xl sm:text-2xl md:text-3xl font-black uppercase tracking-tight leading-tight text-black mb-1.5 break-words">
                            {pressTitle}
                          </h3>
                          <p className="text-sm sm:text-base font-medium text-neutral-700">
                            {mach.capacity}
                          </p>
                        </div>

                        <div className="pt-4 border-t border-black/15 flex flex-wrap items-center gap-3">
                          <Link
                            href="/machinery"
                            className="min-h-11 inline-flex items-center justify-center gap-1.5 border-2 border-black bg-white text-black hover:bg-[#111114] hover:text-white px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider transition-colors"
                          >
                            <span>FULL FLEET</span>
                            <span aria-hidden="true">&rarr;</span>
                          </Link>
                          <Link
                            href={`/quote?machine=${encodeURIComponent(pressTitle)}`}
                            className="min-h-11 inline-flex items-center justify-center gap-1.5 border-2 border-black bg-[#FFD700] text-black hover:bg-[#00B7EB] hover:text-black px-4 py-2 font-mono text-xs font-black uppercase tracking-wider shadow-[2px_2px_0_#000] transition-colors"
                          >
                            <span>BOOK THIS PRESS</span>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        </ScrollReveal>

        {/* VERIFIED GOOGLE REVIEWS */}
        <ScrollReveal className="col-span-1 md:col-span-2 xl:col-span-12">
          <GoogleReviewsSection />
        </ScrollReveal>
      </div>
    </div>
  );
}
