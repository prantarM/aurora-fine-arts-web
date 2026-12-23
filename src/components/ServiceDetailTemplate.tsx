import React from "react";
import Link from "next/link";
import ResponsiveImage from "@/components/ResponsiveImage";
import BuyerQaAccordion from "@/components/BuyerQaAccordion";
import {
  DEDICATED_SERVICE_LINKS,
  NORTHEAST_AREA_SERVED,
  type QaItem,
} from "@/data/geoAndServices";
import {
  BUSINESS_HOURS,
  FOUNDING_YEAR,
  LOCALITY,
  PHONE_NUMBERS,
  PRIMARY_WHATSAPP_URL,
  PUBLIC_EMAIL,
  SITE_URL,
} from "@/lib/siteConfig";

export interface ServiceSpecRow {
  parameter: string;
  specification: string;
  notes: string;
}

export interface ServiceDetailConfig {
  slug: string;
  canonicalPath: string;
  breadcrumbName: string;
  serviceType: string;
  badge: string;
  accentColor: string;
  badgeClass: string;
  h1: string;
  subtitle: string;
  quoteServiceParam: string;
  heroImage: {
    basePath: string;
    has1200?: boolean;
    alt: string;
  };
  geoOverview: string;
  specTableHeading: string;
  specRows: ServiceSpecRow[];
  productionCapabilities: string[];
  finishingAndStocks: string[];
  regionalDeliveryNote: string;
  buyerQuestions: QaItem[];
}

function normalizeBadgeContrast(badgeClass: string): string {
  return badgeClass
    .replace(/bg-\[#EC008C\]/gi, "bg-[#C40074]")
    .replace(/bg-\[#00B7EB\]\s+text-white/gi, "bg-[#00B7EB] text-[#111114]");
}

export default function ServiceDetailTemplate({
  config,
}: {
  config: ServiceDetailConfig;
}) {
  const siblingServices = DEDICATED_SERVICE_LINKS.filter(
    (item) => item.slug !== config.slug
  );

  const quoteHref = `/quote?service=${encodeURIComponent(config.quoteServiceParam)}`;

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${SITE_URL}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Services",
            item: `${SITE_URL}/services`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: config.breadcrumbName,
            item: `${SITE_URL}${config.canonicalPath}`,
          },
        ],
      },
      {
        "@type": "Service",
        name: config.h1,
        serviceType: config.serviceType,
        description: config.geoOverview,
        url: `${SITE_URL}${config.canonicalPath}`,
        provider: {
          "@id": `${SITE_URL}/#organization`,
        },
        areaServed: [...NORTHEAST_AREA_SERVED],
      },
    ],
  };

  return (
    <div className="min-h-screen text-black p-2 sm:p-4 md:p-6 lg:p-8 overflow-x-clip font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

      <div className="max-w-[1800px] mx-auto pb-12 flex flex-col gap-6 lg:gap-8">
        {/* Header Card with 4-Color CMYK Registration Top Bar */}
        <header className="border-2 border-black bg-white shadow-[6px_6px_0_#000] overflow-hidden">
          <div
            className="grid grid-cols-4 h-2.5 border-b-2 border-black"
            aria-hidden="true"
          >
            <div className="bg-[#00B7EB]" />
            <div className="bg-[#EC008C]" />
            <div className="bg-[#FFD700]" />
            <div className="bg-[#111114]" />
          </div>

          <div className="p-5 sm:p-8 md:p-10 flex flex-col gap-5">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-neutral-600">
                <li>
                  <Link
                    href="/"
                    className="hover:text-black underline decoration-1 underline-offset-4"
                  >
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link
                    href="/services"
                    className="hover:text-black underline decoration-1 underline-offset-4"
                  >
                    Services
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-black" aria-current="page">
                  {config.breadcrumbName}
                </li>
              </ol>
            </nav>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-4xl">
                <span
                  className={`inline-block border border-black font-mono text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 mb-3 ${normalizeBadgeContrast(config.badgeClass)}`}
                >
                  {config.badge}
                </span>
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tighter leading-[0.95] text-black mb-3">
                  {config.h1}
                </h1>
                <p className="text-sm sm:text-base md:text-lg font-medium text-neutral-700 leading-snug max-w-3xl">
                  {config.subtitle}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link
                  href={quoteHref}
                  className="min-h-11 inline-flex items-center justify-center gap-2 border-2 border-black bg-[#FFD700] text-black hover:bg-[#00B7EB] hover:text-black px-5 py-2.5 font-mono text-xs sm:text-sm font-black uppercase tracking-wider shadow-[3px_3px_0_#000] transition-colors whitespace-nowrap"
                >
                  <span>GET A QUOTE</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
                <Link
                  href="/machinery"
                  className="min-h-11 inline-flex items-center justify-center border-2 border-black bg-white text-black hover:bg-[#111114] hover:text-white px-5 py-2.5 font-mono text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors whitespace-nowrap"
                >
                  VIEW MACHINERY
                </Link>
              </div>
            </div>
          </div>
        </header>

        {/* Split GEO Overview & Priority Hero Image */}
        <section
          aria-label="Service Overview"
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
        >
          <div className="lg:col-span-7 border-2 border-black bg-white shadow-[5px_5px_0_#000] flex flex-col justify-between overflow-hidden">
            <div
              aria-hidden="true"
              className="h-1.5 w-full shrink-0"
              style={{ backgroundColor: config.accentColor }}
            />
            <div className="p-6 sm:p-8 flex flex-col justify-between flex-1 gap-6">
              <div>
                <span className="inline-block border border-black bg-[#111114] text-white font-mono text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 mb-3">
                  PRODUCTION OVERVIEW
                </span>
                <p className="text-base sm:text-lg font-medium text-neutral-800 leading-relaxed">
                  {config.geoOverview}
                </p>
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-5 border-t border-black/15">
                <div className="border-2 border-black bg-[#EBF9FD] p-3">
                  <dt className="font-mono text-[10px] font-bold uppercase tracking-wider text-neutral-700">
                    ESTABLISHED
                  </dt>
                  <dd className="text-base font-black uppercase text-black mt-0.5">
                    {FOUNDING_YEAR} (30+ Yrs)
                  </dd>
                </div>
                <div className="border-2 border-black bg-[#FDF0F7] p-3">
                  <dt className="font-mono text-[10px] font-bold uppercase tracking-wider text-neutral-700">
                    PLANT LOCATION
                  </dt>
                  <dd className="text-base font-black uppercase text-black mt-0.5">
                    {LOCALITY}, Guwahati
                  </dd>
                </div>
                <div className="border-2 border-black bg-[#FFFBEB] p-3">
                  <dt className="font-mono text-[10px] font-bold uppercase tracking-wider text-neutral-700">
                    WORKFLOW
                  </dt>
                  <dd className="text-base font-black uppercase text-black mt-0.5">
                    100% In-House
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="lg:col-span-5 border-2 border-black bg-[#111114] shadow-[5px_5px_0_#000] overflow-hidden flex flex-col">
            <div
              aria-hidden="true"
              className="h-1.5 w-full shrink-0"
              style={{ backgroundColor: config.accentColor }}
            />
            <div className="relative flex-1 min-h-[260px] sm:min-h-[320px] bg-[#EDEDEA] [contain:content]">
              <ResponsiveImage
                basePath={config.heroImage.basePath}
                has1200={Boolean(config.heroImage.has1200)}
                alt={config.heroImage.alt}
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </section>

        {/* Technical Specifications HTML Table */}
        <section
          aria-label="Technical Specifications"
          className="border-2 border-black bg-white shadow-[5px_5px_0_#000] overflow-hidden"
        >
          <div className="p-5 sm:p-6 border-b-2 border-black flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-black">
              {config.specTableHeading}
            </h2>
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider border border-black bg-[#F6F5F0] px-2.5 py-1 text-black">
              VERIFIED PLANT SPECS
            </span>
          </div>

          <div className="p-4 sm:p-6">
            <div className="overflow-x-auto border-2 border-black bg-white">
              <table className="w-full min-w-[620px] border-collapse text-left">
                <thead className="bg-[#111114] text-white font-mono text-xs uppercase tracking-wider">
                  <tr>
                    <th scope="col" className="p-3.5 border-r border-neutral-700 font-bold">
                      Specification
                    </th>
                    <th scope="col" className="p-3.5 border-r border-neutral-700 font-bold">
                      Plant Capability
                    </th>
                    <th scope="col" className="p-3.5 font-bold">
                      Production Notes
                    </th>
                  </tr>
                </thead>
                <tbody className="text-xs sm:text-sm text-neutral-900">
                  {config.specRows.map((row) => (
                    <tr
                      key={row.parameter}
                      className="border-t border-black/20 odd:bg-white even:bg-[#F6F5F0]"
                    >
                      <th
                        scope="row"
                        className="p-3.5 border-r border-black/15 font-black text-black align-top whitespace-nowrap"
                      >
                        {row.parameter}
                      </th>
                      <td className="p-3.5 border-r border-black/15 font-medium align-top leading-snug">
                        {row.specification}
                      </td>
                      <td className="p-3.5 font-medium align-top leading-snug">
                        {row.notes}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Capabilities & Finishing Checklist */}
        <section
          aria-label="Capabilities and Finishing Checklist"
          className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch"
        >
          <div className="border-2 border-black bg-white shadow-[5px_5px_0_#000] overflow-hidden flex flex-col">
            <div className="h-1.5 w-full bg-[#00B7EB]" aria-hidden="true" />
            <div className="p-5 sm:p-7 flex-1">
              <span className="inline-block border border-black bg-[#00B7EB] text-black font-mono text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 mb-3">
                PRODUCTION
              </span>
              <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-black mb-4">
                PRESS &amp; PRODUCTION CAPABILITIES
              </h2>
              <ul className="flex flex-col gap-3">
                {config.productionCapabilities.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm sm:text-base font-medium text-neutral-800 leading-snug"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1.5 w-2.5 h-2.5 shrink-0 border border-black bg-[#00B7EB]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-2 border-black bg-white shadow-[5px_5px_0_#000] overflow-hidden flex flex-col">
            <div className="h-1.5 w-full bg-[#EC008C]" aria-hidden="true" />
            <div className="p-5 sm:p-7 flex-1">
              <span className="inline-block border border-black bg-[#C40074] text-white font-mono text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 mb-3">
                SUBSTRATES &amp; POST-PRESS
              </span>
              <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-black mb-4">
                PAPER STOCKS &amp; IN-HOUSE FINISHING
              </h2>
              <ul className="flex flex-col gap-3">
                {config.finishingAndStocks.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm sm:text-base font-medium text-neutral-800 leading-snug"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1.5 w-2.5 h-2.5 shrink-0 border border-black bg-[#EC008C]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Regional Northeast India Delivery Note */}
        <section
          aria-label="Northeast India Dispatch Coverage"
          className="border-2 border-black bg-[#FFFBEB] shadow-[5px_5px_0_#000] overflow-hidden"
        >
          <div className="h-1.5 w-full bg-[#FFD700] border-b border-black/15" aria-hidden="true" />
          <div className="p-5 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="max-w-3xl">
              <span className="inline-block border border-black bg-[#FFD700] text-black font-mono text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 mb-2.5">
                REGIONAL DISPATCH
              </span>
              <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-black mb-2">
                GUWAHATI, ASSAM &amp; NORTHEAST INDIA DELIVERY
              </h2>
              <p className="text-sm sm:text-base font-medium text-neutral-800 leading-relaxed">
                {config.regionalDeliveryNote}
              </p>
            </div>
            <ul className="flex flex-wrap gap-1.5 lg:max-w-sm shrink-0">
              {NORTHEAST_AREA_SERVED.map((place) => (
                <li
                  key={place}
                  className="border border-black bg-white px-2.5 py-1 font-mono text-[11px] font-bold uppercase text-black"
                >
                  {place}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Visible 3-Question B2B Q&A (Semantic HTML Only, No FAQPage Schema) */}
        <section
          aria-label="Buyer Questions"
          className="border-2 border-black bg-white shadow-[5px_5px_0_#000] p-5 sm:p-7 md:p-8"
        >
          <span className="inline-block border border-black bg-[#111114] text-white font-mono text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 mb-3">
            COMMON SPECIFICATIONS
          </span>
          <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-black mb-5">
            B2B BUYER QUESTIONS
          </h2>

          <BuyerQaAccordion items={config.buyerQuestions} />
        </section>

        {/* Sibling Service Internal Links */}
        <section
          aria-label="Related Printing Services"
          className="border-2 border-black bg-white shadow-[5px_5px_0_#000] p-5 sm:p-7"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-black">
              OTHER MANUFACTURING LINES
            </h2>
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs font-bold uppercase tracking-wider">
              <Link
                href="/services"
                className="underline decoration-2 underline-offset-4 hover:text-[#00B7EB]"
              >
                ALL SERVICES &rarr;
              </Link>
              <Link
                href="/machinery"
                className="underline decoration-2 underline-offset-4 hover:text-[#EC008C]"
              >
                MACHINERY &rarr;
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {siblingServices.map((sibling) => (
              <Link
                key={sibling.slug}
                href={sibling.href}
                className="group border-2 border-black bg-[#F6F5F0] hover:bg-white shadow-[3px_3px_0_#000] flex flex-col overflow-hidden transition-colors"
              >
                <div
                  aria-hidden="true"
                  className="h-1.5 w-full shrink-0"
                  style={{ backgroundColor: sibling.accentColor }}
                />
                <div className="p-4 flex flex-col justify-between flex-1 gap-3">
                  <div>
                    <span
                      className={`inline-block border border-black px-2 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider mb-2 ${normalizeBadgeContrast(sibling.badgeClass)}`}
                    >
                      {sibling.badge}
                    </span>
                    <h3 className="text-sm sm:text-base font-black uppercase tracking-tight text-black leading-tight mb-1.5 group-hover:underline decoration-2 underline-offset-2">
                      {sibling.title}
                    </h3>
                    <p className="text-xs font-medium text-neutral-700 leading-snug">
                      {sibling.shortDesc}
                    </p>
                  </div>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-black">
                    VIEW PAGE &rarr;
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Bottom Conversion & Multi-Phone Direct Plant Contact Card */}
        <section
          aria-label="Request a Print Quote"
          className="border-2 border-black bg-[#111114] text-white shadow-[6px_6px_0_#000] overflow-hidden"
        >
          <div className="grid grid-cols-4 h-2" aria-hidden="true">
            <div className="bg-[#00B7EB]" />
            <div className="bg-[#EC008C]" />
            <div className="bg-[#FFD700]" />
            <div className="bg-black" />
          </div>

          <div className="p-6 sm:p-8 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-6 flex flex-col gap-4">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight leading-none text-white">
                REQUEST A SPEC-BASED QUOTE
              </h2>
              <p className="text-sm sm:text-base text-neutral-300 leading-relaxed max-w-xl">
                Send your trim size, quantity, stock GSM, finishing notes, and
                delivery city. Our Bamunimaidam estimating desk quotes commercial
                bulk runs and custom run sizes directly.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href={quoteHref}
                  className="min-h-12 inline-flex items-center justify-center gap-2 border-2 border-black bg-[#FFD700] text-black hover:bg-white font-mono text-xs sm:text-sm font-black uppercase tracking-wider px-6 py-3 shadow-[4px_4px_0_#000] transition-colors whitespace-nowrap"
                >
                  <span>START QUOTE FOR THIS LINE</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
                <a
                  href={PRIMARY_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-12 inline-flex items-center justify-center gap-2 border-2 border-black bg-[#00B7EB] text-black hover:bg-white font-mono text-xs sm:text-sm font-black uppercase tracking-wider px-6 py-3 shadow-[4px_4px_0_#000] transition-colors whitespace-nowrap"
                >
                  <span>WHATSAPP</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 border border-neutral-700 bg-[#1B1B20] p-4 sm:p-5 flex flex-col gap-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-neutral-700">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-neutral-200">
                  DIRECT PLANT DESK ({LOCALITY}, GUWAHATI)
                </span>
                <span className="font-mono text-[11px] text-neutral-400">
                  {BUSINESS_HOURS}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {PHONE_NUMBERS.map((phone) => (
                  <a
                    key={phone.href}
                    href={phone.href}
                    className="min-h-11 px-3 py-2 border border-neutral-600 bg-[#111114] hover:border-[#00B7EB] hover:text-[#00B7EB] text-white font-mono text-xs sm:text-sm font-bold tabular-nums whitespace-nowrap flex items-center justify-between transition-colors"
                  >
                    <span>{phone.display}</span>
                    <span aria-hidden="true" className="text-xs">
                      ↗
                    </span>
                  </a>
                ))}
              </div>

              <a
                href={`mailto:${PUBLIC_EMAIL}`}
                className="font-mono text-xs sm:text-sm font-bold text-neutral-200 hover:text-[#FFD700] underline decoration-1 underline-offset-4 break-normal"
              >
                {PUBLIC_EMAIL}
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
