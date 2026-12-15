"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ScrollReveal from "@/components/ScrollReveal";

export default function PreFooterCTA() {
  const pathname = usePathname();

  if (pathname === "/quote" || pathname?.startsWith("/quote/")) {
    return null;
  }

  return (
    <section
      aria-label="Start a Print Quote"
      data-testid="prefooter-cta"
      className="w-full bg-[#111114] text-white border-t-2 border-black overflow-hidden"
    >
      {/* 4-Color CMYK Registration Top Strip */}
      <div
        className="grid grid-cols-4 h-2 border-b-2 border-black"
        aria-hidden="true"
      >
        <div className="bg-[#00B7EB]" />
        <div className="bg-[#EC008C]" />
        <div className="bg-[#FFD700]" />
        <div className="bg-black" />
      </div>

      <ScrollReveal className="max-w-[1800px] mx-auto px-5 sm:px-8 md:px-12 py-10 sm:py-12 md:py-14">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-10">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight leading-[1.02] text-white">
              Have a Print Job Ready?
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-neutral-300 leading-relaxed">
              Share your quantity, paper, or packaging details with our
              Bamunimaidam estimating team for a direct response.
            </p>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-3 shrink-0">
            <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
              <Link
                href="/quote"
                data-testid="prefooter-quote-link"
                className="min-h-12 flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 border-2 border-black bg-[#FFD700] text-black hover:bg-white hover:text-black font-mono text-xs sm:text-sm font-black uppercase tracking-wider px-6 py-3 shadow-[4px_4px_0_#000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-colors whitespace-nowrap"
              >
                <span>REQUEST A QUOTE</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>

              <a
                href="tel:+917002034353"
                data-testid="prefooter-call-link"
                className="min-h-12 flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 border-2 border-black bg-[#00B7EB] text-black hover:bg-white hover:text-black font-mono text-xs sm:text-sm font-black uppercase tracking-wider px-6 py-3 shadow-[4px_4px_0_#000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-colors whitespace-nowrap"
              >
                <span>CALL / WHATSAPP</span>
              </a>
            </div>

            <Link
              href="/contact"
              data-testid="prefooter-contact-link"
              className="min-h-11 inline-flex items-center gap-1.5 text-sm font-bold text-neutral-200 hover:text-[#FFD700] underline decoration-2 underline-offset-4 transition-colors"
            >
              <span>Visit our Contact page</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
