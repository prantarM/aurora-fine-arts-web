import React from "react";
import Link from "next/link";
import {
  B2B_BUYER_QUESTIONS,
  DEDICATED_SERVICE_LINKS,
  GEO_PLANT_SUMMARY,
  PRESS_SPEC_ROWS,
} from "@/data/geoAndServices";
import { BUSINESS_HOURS, FOUNDING_YEAR, LOCALITY } from "@/lib/siteConfig";
import PressSpecTable from "./PressSpecTable";
import BuyerQaAccordion from "./BuyerQaAccordion";

export interface GeoPlantFactsPanelProps {
  variant?: "home" | "services";
  showSummary?: boolean;
  showSpecTable?: boolean;
  showServiceLinks?: boolean;
  showQa?: boolean;
  className?: string;
}

function normalizeBadgeContrast(badgeClass: string): string {
  return badgeClass
    .replace(/bg-\[#EC008C\]/gi, "bg-[#C40074]")
    .replace(/bg-\[#00B7EB\]\s+text-white/gi, "bg-[#00B7EB] text-[#111114]");
}

export default function GeoPlantFactsPanel({
  variant = "home",
  showSummary = true,
  showSpecTable = true,
  showServiceLinks = false,
  showQa = true,
  className = "",
}: GeoPlantFactsPanelProps) {
  const shadowClass =
    variant === "home" ? "shadow-[6px_6px_0_#000]" : "shadow-[5px_5px_0_#000]";

  const sectionSpacing = showSummary || showSpecTable || showServiceLinks || showQa;
  if (!sectionSpacing) return null;

  return (
    <section
      aria-label="Guwahati Plant Facts and Buyer Information"
      className={`bg-white border-2 border-black ${shadowClass} overflow-hidden rounded-none ${className}`}
    >
      {/* 4-Color CMYK Registration Top Bar */}
      <div
        className="grid grid-cols-4 h-2 border-b-2 border-black"
        aria-hidden="true"
      >
        <div className="bg-[#00B7EB]" />
        <div className="bg-[#EC008C]" />
        <div className="bg-[#FFD700]" />
        <div className="bg-[#111114]" />
      </div>

      <div className="p-5 sm:p-7 md:p-8 lg:p-10 flex flex-col gap-7 lg:gap-8">
        {/* 45 to 60 Word Plain-English GEO Summary */}
        {showSummary && (
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b-2 border-black">
            <div className="max-w-3xl">
              <span className="inline-block border border-black bg-[#111114] text-white font-mono text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 mb-3">
                PLANT FACT SHEET &bull; EST. {FOUNDING_YEAR}
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black uppercase tracking-tight leading-[1.02] text-black mb-3">
                GUWAHATI COMMERCIAL PRINT MANUFACTURING OVERVIEW
              </h2>
              <p className="text-sm sm:text-base font-medium text-neutral-800 leading-relaxed">
                {GEO_PLANT_SUMMARY}
              </p>
            </div>

            <dl className="grid grid-cols-2 sm:grid-cols-2 gap-3 shrink-0 lg:w-[340px]">
              <div className="border-2 border-black bg-[#F6F5F0] p-3">
                <dt className="font-mono text-[10px] font-bold uppercase tracking-wider text-neutral-600">
                  PLANT LOCATION
                </dt>
                <dd className="text-xs sm:text-sm font-black uppercase text-black mt-0.5 leading-snug">
                  {LOCALITY}, Guwahati, Assam
                </dd>
              </div>
              <div className="border-2 border-black bg-[#F6F5F0] p-3">
                <dt className="font-mono text-[10px] font-bold uppercase tracking-wider text-neutral-600">
                  PLANT HOURS
                </dt>
                <dd className="text-xs sm:text-sm font-black text-black mt-0.5 leading-snug">
                  {BUSINESS_HOURS}
                </dd>
              </div>
            </dl>
          </div>
        )}

        {/* Mobile-Scrollable Verified Press & Manufacturing Spec Table */}
        {showSpecTable && (
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-lg sm:text-xl font-black uppercase tracking-tight text-black">
                PRESS &amp; MANUFACTURING SPECIFICATIONS
              </h3>
              <Link
                href="/machinery"
                className="font-mono text-xs font-bold uppercase tracking-wider text-black underline decoration-2 underline-offset-4 hover:text-[#00B7EB] transition-colors"
              >
                FULL 11-UNIT FLEET &rarr;
              </Link>
            </div>

            <PressSpecTable rows={PRESS_SPEC_ROWS} />
          </div>
        )}

        {/* Dedicated Service Landing Page Links */}
        {showServiceLinks && (
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-lg sm:text-xl font-black uppercase tracking-tight text-black">
                DEDICATED SERVICE LINES
              </h3>
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-neutral-600">
                5 SPECIALIST PAGES
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {DEDICATED_SERVICE_LINKS.map((item) => (
                <Link
                  key={item.slug}
                  href={item.href}
                  className="group border-2 border-black bg-[#F6F5F0] hover:bg-white shadow-[3px_3px_0_#000] flex flex-col justify-between overflow-hidden transition-colors min-w-0"
                >
                  <div
                    aria-hidden="true"
                    className="h-1.5 w-full shrink-0"
                    style={{ backgroundColor: item.accentColor }}
                  />
                  <div className="p-4 flex flex-col justify-between flex-1 gap-3">
                    <div>
                      <span
                        className={`inline-block border border-black px-2 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider mb-2 ${normalizeBadgeContrast(item.badgeClass)}`}
                      >
                        {item.badge}
                      </span>
                      <h4 className="text-sm font-black uppercase tracking-tight text-black leading-tight mb-1.5 group-hover:underline decoration-2 underline-offset-2">
                        {item.title}
                      </h4>
                      <p className="text-xs font-medium text-neutral-700 leading-snug">
                        {item.shortDesc}
                      </p>
                    </div>
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-black">
                      VIEW SPECS &rarr;
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Visible B2B Buyer Questions (Semantic HTML Only, No FAQPage Schema) */}
        {showQa && (
          <div className={showSummary || showSpecTable || showServiceLinks ? "pt-6 border-t-2 border-black" : ""}>
            <span className="inline-block border border-black bg-[#FFD700] text-black font-mono text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 mb-3">
              PRINT PROCUREMENT FAQ
            </span>
            <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-black mb-5">
              B2B BUYER QUESTIONS
            </h2>

            <BuyerQaAccordion items={B2B_BUYER_QUESTIONS} />
          </div>
        )}
      </div>
    </section>
  );
}
