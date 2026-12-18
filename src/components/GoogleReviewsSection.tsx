"use client";

import React, { useEffect, useRef, useState } from "react";
import { CURATED_GOOGLE_REVIEWS, GOOGLE_RATING_SUMMARY } from "../data/reviews";

function StarIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="#FFD700"
      stroke="#111114"
      strokeWidth="1.4"
      strokeLinejoin="miter"
      aria-hidden="true"
      className={className}
    >
      <polygon points="10 1.6 12.5 6.8 18.2 7.6 14 11.6 15 17.3 10 14.5 5 17.3 6 11.6 1.8 7.6 7.5 6.8" />
    </svg>
  );
}

function GoogleGIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
    >
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

function getInitials(name: string): string {
  const cleaned = name
    .replace(/^(the|dr\.?)\s+/i, "")
    .split(/\s+/)
    .filter((word) => word.replace(/\./g, "").length > 1);

  if (cleaned.length === 0) {
    return name.slice(0, 2).toUpperCase();
  }
  if (cleaned.length === 1) {
    return cleaned[0].slice(0, 2).toUpperCase();
  }
  return `${cleaned[0][0]}${cleaned[cleaned.length - 1][0]}`.toUpperCase();
}

export default function GoogleReviewsSection() {
  const railRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const handleScroll = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
    }

    rafRef.current = requestAnimationFrame(() => {
      const rail = railRef.current;
      if (!rail) return;

      const children = Array.from(rail.children) as HTMLElement[];
      if (children.length === 0) return;

      let closestIdx = 0;
      let minDistance = Infinity;

      children.forEach((child, idx) => {
        const distance = Math.abs(child.offsetLeft - rail.scrollLeft);
        if (distance < minDistance) {
          minDistance = distance;
          closestIdx = idx;
        }
      });

      setActiveIndex(closestIdx);
    });
  };

  const scrollToIndex = (index: number) => {
    const clamped = Math.max(
      0,
      Math.min(index, CURATED_GOOGLE_REVIEWS.length - 1),
    );
    setActiveIndex(clamped);

    const rail = railRef.current;
    const target = rail?.children[clamped] as HTMLElement | undefined;
    if (rail && target) {
      rail.scrollTo({
        left: target.offsetLeft,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      aria-label="Verified Google Reviews"
      className="bg-white border-2 border-black shadow-[6px_6px_0_#000] overflow-hidden rounded-none"
    >
      {/* 4-Color CMYK Registration Top Accent Bar */}
      <div
        className="grid grid-cols-4 h-2 border-b-2 border-black"
        aria-hidden="true"
      >
        <div className="bg-[#00B7EB]" />
        <div className="bg-[#EC008C]" />
        <div className="bg-[#FFD700]" />
        <div className="bg-[#111114]" />
      </div>

      {/* Compact Header Bar */}
      <div className="p-5 sm:p-6 md:p-8 border-b-2 border-black flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        <div className="min-w-0 flex flex-col gap-2">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-2xl sm:text-3xl font-black tracking-tight text-black leading-none">
              {GOOGLE_RATING_SUMMARY.rating.toFixed(1)}
            </span>
            <div
              className="inline-flex items-center gap-0.5"
              aria-label={`${GOOGLE_RATING_SUMMARY.rating} out of 5 stars`}
            >
              {Array.from({ length: 5 }).map((_, starIdx) => (
                <StarIcon key={starIdx} className="w-4 h-4 sm:w-5 sm:h-5" />
              ))}
            </div>
            <span className="inline-flex items-center gap-1.5 bg-[#111114] text-white border border-black font-mono text-[11px] font-bold uppercase tracking-wider px-2.5 py-1">
              <GoogleGIcon className="w-3.5 h-3.5 shrink-0" />
              <span>{GOOGLE_RATING_SUMMARY.reviewCount}+ GOOGLE REVIEWS</span>
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl xl:text-4xl font-black uppercase tracking-tighter leading-[0.95] text-black">
            HIGHLY RATED ON GOOGLE
          </h2>
          <p className="text-sm sm:text-base font-medium text-neutral-700 leading-snug">
            Verified 5-star feedback from B2B partners and institutions across
            Northeast India.
          </p>
        </div>

        <div className="shrink-0">
          <a
            href={GOOGLE_RATING_SUMMARY.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-11 inline-flex items-center justify-center gap-2 border-2 border-black bg-[#FFD700] text-black hover:bg-[#00B7EB] font-mono text-xs sm:text-sm font-black uppercase tracking-wider px-5 py-2.5 shadow-[3px_3px_0_#000] transition-colors whitespace-nowrap"
          >
            <span>VIEW ALL ON GOOGLE</span>
            <span aria-hidden="true">&rarr;</span>
          </a>
        </div>
      </div>

      {/* Compact Responsive Review Layout */}
      <div className="p-4 sm:p-6">
        <div
          ref={railRef}
          onScroll={handleScroll}
          className="relative flex items-stretch overflow-x-auto snap-x snap-mandatory gap-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:grid lg:grid-cols-3 lg:gap-5 lg:overflow-visible lg:pb-0"
        >
          {CURATED_GOOGLE_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="w-[84vw] sm:w-[340px] lg:w-auto shrink-0 snap-start bg-[#F6F5F0] border-2 border-black shadow-[3px_3px_0_#000] flex flex-col justify-between overflow-hidden h-full"
            >
              <div
                aria-hidden="true"
                className="h-1.5 w-full shrink-0"
                style={{ backgroundColor: review.accentColor }}
              />

              <div className="p-4 sm:p-5 flex flex-col justify-between flex-1 gap-4">
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className="flex items-center gap-0.5"
                      aria-label={`${review.rating} out of 5 stars`}
                    >
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <StarIcon key={idx} className="w-3.5 h-3.5" />
                      ))}
                    </div>
                    <span
                      className="inline-flex items-center justify-center w-6 h-6 bg-white border border-black/15 shrink-0"
                      aria-hidden="true"
                    >
                      <GoogleGIcon className="w-3.5 h-3.5" />
                    </span>
                  </div>

                  <p className="text-sm font-medium text-neutral-800 leading-relaxed">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>

                <div className="pt-3 border-t border-black/15 flex items-center gap-3">
                  <div
                    aria-hidden="true"
                    className="w-9 h-9 shrink-0 bg-[#111114] text-white border border-black font-mono text-xs font-bold flex items-center justify-center"
                  >
                    {getInitials(review.author)}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-black uppercase tracking-tight text-black leading-tight">
                      {review.author}
                    </p>
                    <p className="font-mono text-[11px] font-bold uppercase text-neutral-600 mt-0.5">
                      {review.badge}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Mobile/Tablet Pagination Dots & Prev/Next Controls */}
        <div className="mt-4 flex items-center justify-between gap-3 lg:hidden">
          <div
            className="flex items-center gap-2"
            role="group"
            aria-label="Review slides"
          >
            {CURATED_GOOGLE_REVIEWS.map((review, idx) => {
              const isActive = activeIndex === idx;
              return (
                <button
                  key={review.id}
                  type="button"
                  onClick={() => scrollToIndex(idx)}
                  aria-label={`Go to review ${idx + 1}`}
                  aria-current={isActive ? "true" : undefined}
                  className={
                    isActive
                      ? "w-6 h-2.5 bg-[#111114] border border-black transition-all"
                      : "w-2.5 h-2.5 bg-white border border-black hover:bg-[#FFD700] transition-all"
                  }
                />
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollToIndex(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous review"
              className="w-9 h-9 inline-flex items-center justify-center border-2 border-black bg-white text-black hover:bg-[#FFD700] disabled:opacity-40 disabled:hover:bg-white transition-colors font-mono text-sm font-black"
            >
              &larr;
            </button>
            <button
              type="button"
              onClick={() => scrollToIndex(activeIndex + 1)}
              disabled={activeIndex === CURATED_GOOGLE_REVIEWS.length - 1}
              aria-label="Next review"
              className="w-9 h-9 inline-flex items-center justify-center border-2 border-black bg-white text-black hover:bg-[#FFD700] disabled:opacity-40 disabled:hover:bg-white transition-colors font-mono text-sm font-black"
            >
              &rarr;
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
