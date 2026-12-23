"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import ResponsiveImage from "./ResponsiveImage";
import type { HomeProductItem } from "./HomeClient";

interface ResolvedShowcaseItem {
  id: string;
  title: string;
  category: string;
  alt: string;
  shortDescription: string;
  imageUrl: string;
  has1200: boolean;
  accentColor: string;
  href: string;
}

const SET_0_FALLBACKS: readonly ResolvedShowcaseItem[] = [
  {
    id: "p1",
    title: "Premium Calendars",
    category: "LARGE FORMAT",
    alt: "Corporate wall calendars printed with large-format offset and UV coating at Aurora Fine Arts in Guwahati",
    shortDescription: "Large-format offset printing with crisp UV coating.",
    imageUrl: "/images/services/01-premium-calendars",
    has1200: false,
    accentColor: "#00B7EB",
    href: "/services/commercial-calendar-brochure-printing",
  },
  {
    id: "p2",
    title: "Greeting Cards",
    category: "FOIL & DIE-CUT",
    alt: "Die-cut folded greeting cards with foil stamping manufactured at Aurora Fine Arts in Guwahati",
    shortDescription: "Die-cut folded cards with precision foil stamping.",
    imageUrl: "/images/services/02-greeting-cards",
    has1200: false,
    accentColor: "#EC008C",
    href: "/services/commercial-calendar-brochure-printing",
  },
  {
    id: "p3",
    title: "Fine Books",
    category: "HARDCOVER",
    alt: "Hardcover Smyth-sewn books printed and bound in-house at Aurora Fine Arts in Guwahati",
    shortDescription: "Hardcover editions with durable Smyth-sewn binding.",
    imageUrl: "/images/services/03-fine-books",
    has1200: false,
    accentColor: "#FFD700",
    href: "/services/book-printing-binding",
  },
];

const SET_1_ITEMS: readonly ResolvedShowcaseItem[] = [
  {
    id: "p4",
    title: "Posters & POS Displays",
    category: '37" A1+ FORMAT',
    alt: "Large-format A1+ posters, banners and point-of-sale displays printed on the Komori GL-437 in Guwahati",
    shortDescription:
      "Large-format A1+ posters, wall charts, and heavy-board retail displays.",
    imageUrl: "/images/services/04-posters-pos-displays",
    has1200: false,
    accentColor: "#00B7EB",
    href: "/services/offset-printing-guwahati",
  },
  {
    id: "p5",
    title: "Business Stationery",
    category: "CORPORATE PRINT",
    alt: "Corporate letterheads, NCR invoice books and custom folders printed at Aurora Fine Arts in Guwahati",
    shortDescription:
      "Executive letterheads, NCR invoice books, and custom presentation folders.",
    imageUrl: "/images/services/05-business-stationery",
    has1200: false,
    accentColor: "#EC008C",
    href: "/services/commercial-calendar-brochure-printing",
  },
  {
    id: "p6",
    title: "Textbooks & Bulk Runs",
    category: "BULK PUBLICATIONS",
    alt: "High-volume textbooks, magazines and government tender publications printed at Aurora Fine Arts in Guwahati",
    shortDescription:
      "High-volume textbooks, periodicals, and government tender print runs.",
    imageUrl: "/images/services/06-institutional-periodicals",
    has1200: true,
    accentColor: "#FFD700",
    href: "/services/government-institutional-printing",
  },
];

const SHOWCASE_TABS: ReadonlyArray<{ index: 0 | 1; label: string }> = [
  { index: 0, label: "01 CALENDARS & BOOKS" },
  { index: 1, label: "02 POS, STATIONERY & BULK" },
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

export default function PrintShowcaseRail({
  initialProducts,
}: {
  initialProducts: HomeProductItem[];
}) {
  const [activeSet, setActiveSet] = useState<0 | 1>(0);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const sets = useMemo<
    readonly [readonly ResolvedShowcaseItem[], readonly ResolvedShowcaseItem[]]
  >(() => {
    const firstSet = SET_0_FALLBACKS.map((fallback, idx) => {
      const product = initialProducts[idx];
      if (!product) return fallback;
      return {
        id: product._id || fallback.id,
        title: product.title || fallback.title,
        category: product.category || fallback.category,
        alt: product.alt || product.title || fallback.alt,
        shortDescription: product.shortDescription || fallback.shortDescription,
        imageUrl: product.imageUrl || fallback.imageUrl,
        has1200: Boolean(product.has1200 ?? fallback.has1200),
        accentColor: product.accentColor || fallback.accentColor,
        href: product.href || fallback.href,
      };
    });
    return [firstSet, SET_1_ITEMS];
  }, [initialProducts]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPreference = () => setPrefersReducedMotion(mq.matches);
    syncPreference();
    mq.addEventListener("change", syncPreference);
    return () => mq.removeEventListener("change", syncPreference);
  }, []);

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveSet((prev) => (prev === 0 ? 1 : 0));
    }, 5500);
    return () => window.clearInterval(timer);
  }, [isPaused, prefersReducedMotion, activeSet]);

  const handleBlurCapture = (e: React.FocusEvent<HTMLDivElement>) => {
    const nextFocused = e.relatedTarget as Node | null;
    if (!containerRef.current || !nextFocused || !containerRef.current.contains(nextFocused)) {
      setIsPaused(false);
    }
  };

  return (
    <div
      ref={containerRef}
      onPointerEnter={() => setIsPaused(true)}
      onPointerLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={handleBlurCapture}
      onTouchStart={() => setIsPaused(true)}
      className="flex flex-col h-full min-w-0"
    >
      {/* Controls & Mobile Swipe Cue */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span className="md:hidden font-mono text-[11px] font-bold uppercase tracking-wider text-neutral-700">
          SWIPE TO EXPLORE -&gt;
        </span>
        <span className="hidden md:inline-block font-mono text-[11px] font-bold uppercase tracking-wider text-neutral-600">
          SHOWCASE {activeSet + 1} OF 2
        </span>

        <div
          role="group"
          aria-label="Print showcase catalog sets"
          className="flex flex-wrap items-center gap-2"
        >
          {SHOWCASE_TABS.map((tab) => {
            const isActive = activeSet === tab.index;
            return (
              <button
                key={tab.index}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveSet(tab.index)}
                className={`min-h-9 px-3 py-1 border-2 border-black font-mono text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[#111114] text-white"
                    : "bg-white text-black hover:bg-[#FFD700]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Zero-CLS Crossfade Slots in Mobile Snap Rail / Desktop 3-Col Grid */}
      <div className="flex md:grid md:grid-cols-3 overflow-x-auto md:overflow-visible snap-x snap-mandatory gap-4 pb-3 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden flex-1 items-stretch">
        {[0, 1, 2].map((slotIdx) => (
          <div
            key={slotIdx}
            className="w-[82vw] max-w-[320px] shrink-0 snap-center md:w-auto md:max-w-none grid"
          >
            {([0, 1] as const).map((setIdx) => {
              const product = sets[setIdx][slotIdx];
              const isActive = activeSet === setIdx;
              const pillClass = getAccentBadgeClass(product.accentColor);

              return (
                <Link
                  key={`${setIdx}-${product.id}`}
                  href={product.href}
                  aria-hidden={!isActive ? true : undefined}
                  tabIndex={isActive ? undefined : -1}
                  className={`col-start-1 row-start-1 w-full h-full bg-white border-2 border-black shadow-[5px_5px_0_#000] flex flex-col overflow-hidden group hover-cmyk min-w-0 transition-opacity duration-500 ease-out motion-reduce:transition-none ${
                    isActive
                      ? "opacity-100 z-10 pointer-events-auto"
                      : "opacity-0 z-0 pointer-events-none"
                  }`}
                >
                  {/* Solid 6px Resting CMYK Top Bar */}
                  <div
                    aria-hidden="true"
                    className="h-1.5 w-full shrink-0"
                    style={{ backgroundColor: product.accentColor }}
                  />

                  {/* Fixed Aspect-Ratio Product Photo */}
                  <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-[#EDEDEA] border-b border-black/15 [contain:content]">
                    <div className="w-full h-full smooth-gpu-zoom">
                      <ResponsiveImage
                        basePath={product.imageUrl}
                        has1200={product.has1200}
                        alt={product.alt}
                        sizes="(max-width: 768px) 82vw, 25vw"
                        className="w-full h-full object-cover object-center smooth-gpu-filter"
                      />
                    </div>
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-20 group-hover:mix-blend-multiply transition-opacity duration-300 ease-out"
                      style={{ backgroundColor: product.accentColor }}
                    />
                  </div>

                  {/* Crisp White Card Body */}
                  <div className="p-5 flex flex-col justify-between flex-1 gap-4 min-h-[164px]">
                    <div>
                      <span
                        className={`inline-block border border-black font-mono text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 mb-3 ${pillClass}`}
                      >
                        {product.category}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight leading-tight text-black mb-1.5">
                        {product.title}
                      </h3>
                      <p className="text-sm font-medium text-neutral-700 leading-snug">
                        {product.shortDescription}
                      </p>
                    </div>

                    <div className="pt-3.5 border-t border-black/15 flex items-center justify-between">
                      <span className="font-mono text-xs font-black uppercase tracking-wider text-black group-hover:underline decoration-2 underline-offset-4">
                        EXPLORE -&gt;
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
