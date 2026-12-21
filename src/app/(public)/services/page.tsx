import type { Metadata } from "next";
import Link from "next/link";
import ResponsiveImage from "@/components/ResponsiveImage";
import ScrollReveal from "@/components/ScrollReveal";
import { SITE_URL } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Manufacturing Services",
  description:
    "Commercial offset, web, digital, and automated bindery printing services manufactured in-house at Aurora Fine Arts, Bamunimaidam, Guwahati.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "Manufacturing Services | Aurora Fine Arts",
    description:
      "High-volume offset, web, digital, and automated bindery manufacturing services in Bamunimaidam, Guwahati.",
    url: "/services",
    type: "website",
  },
};

export interface ServiceCardItem {
  _id: string;
  code: string;
  label: string;
  title: string;
  alt?: string;
  description: string;
  specs: string[];
  image: string;
  imageUrl: string;
  has1200?: boolean;
  accentColor: string;
  badgeClass: string;
  gridSpan: string;
  priority: boolean;
  sizes: string;
  inquireHref: string;
}

export const CORE_MANUFACTURING_SERVICES: ServiceCardItem[] = [
  {
    _id: "service-01",
    code: "01",
    label: "CALENDARS & PLANNERS",
    title: "PREMIUM CALENDARS",
    description:
      "Multi-sheet wall calendars, wire-o desk planners, and corporate datebooks with crisp offset color.",
    specs: ["SPOT UV", "WIRE-O & WALL", "BULK RUNS"],
    image: "/images/services/01-premium-calendars",
    imageUrl: "/images/services/01-premium-calendars",
    has1200: false,
    accentColor: "#00B7EB",
    badgeClass: "bg-[#00B7EB] text-black",
    gridSpan: "col-span-1",
    priority: true,
    sizes: "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw",
    inquireHref: `/quote?service=${encodeURIComponent("PREMIUM CALENDARS")}`,
  },
  {
    _id: "service-02",
    code: "02",
    label: "MARKETING & CARDS",
    title: "BROCHURES, LEAFLETS & CARDS",
    description:
      "Corporate brochures, multi-fold leaflets, lookbooks, and foil-stamped greeting suites.",
    specs: ["MULTI-FOLD", "FOIL STAMPING", "ART PAPER"],
    image: "/images/services/02-greeting-cards",
    imageUrl: "/images/services/02-greeting-cards",
    has1200: false,
    accentColor: "#EC008C",
    badgeClass: "bg-[#EC008C] text-white",
    gridSpan: "col-span-1",
    priority: false,
    sizes: "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw",
    inquireHref: `/quote?service=${encodeURIComponent("BROCHURES, LEAFLETS & CARDS")}`,
  },
  {
    _id: "service-03",
    code: "03",
    label: "BOOK PUBLISHING",
    title: "FINE BOOKS & MONOGRAPHS",
    description:
      "Hardcover case-bound volumes, Smyth-sewn archival editions, and perfect-bound trade books.",
    specs: ["SMYTH-SEWN", "HARDCOVER", "6-CLAMP BIND"],
    image: "/images/services/03-fine-books",
    imageUrl: "/images/services/03-fine-books",
    has1200: false,
    accentColor: "#FFD700",
    badgeClass: "bg-[#FFD700] text-black",
    gridSpan: "col-span-1",
    priority: false,
    sizes: "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw",
    inquireHref: `/quote?service=${encodeURIComponent("FINE BOOKS & MONOGRAPHS")}`,
  },
  {
    _id: "service-04",
    code: "04",
    label: "LARGE FORMAT & POS",
    title: "POSTERS, BANNERS & POS DISPLAYS",
    alt: "Large-Format A1+ Posters, Promotional Banners and Point-of-Sale Displays at Aurora Fine Arts",
    description:
      "37-inch A1+ posters, wall charts, retail danglers, and heavy-board point-of-sale displays.",
    specs: ['37" A1+ FORMAT', "HEAVY BOARD", "SPOT UV"],
    image: "/images/services/04-posters-pos-displays",
    imageUrl: "/images/services/04-posters-pos-displays",
    has1200: false,
    accentColor: "#111114",
    badgeClass: "bg-[#111114] text-white",
    gridSpan: "col-span-1",
    priority: false,
    sizes: "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw",
    inquireHref: `/quote?service=${encodeURIComponent("POSTERS, BANNERS & POS DISPLAYS")}`,
  },
  {
    _id: "service-05",
    code: "05",
    label: "CORPORATE PRINT",
    title: "BUSINESS STATIONERY",
    description:
      "Executive letterheads, custom envelopes, multi-part NCR invoice books, and presentation folders.",
    specs: ["LETTERHEADS", "NCR BOOKS", "CUSTOM FOLDERS"],
    image: "/images/services/05-business-stationery",
    imageUrl: "/images/services/05-business-stationery",
    has1200: false,
    accentColor: "#00B7EB",
    badgeClass: "bg-[#00B7EB] text-black",
    gridSpan: "col-span-1 xl:col-span-2",
    priority: false,
    sizes: "(max-width: 768px) 100vw, 50vw",
    inquireHref: `/quote?service=${encodeURIComponent("BUSINESS STATIONERY")}`,
  },
  {
    _id: "service-06",
    code: "06",
    label: "BULK PUBLICATIONS",
    title: "MAGAZINES, TEXTBOOKS & BULK RUNS",
    description:
      "High-circulation magazines, academic textbooks, annual reports, and government tender printing.",
    specs: ["4-HI WEB OFFSET", '37" SHEETFED', "HIGH VOLUME"],
    image: "/images/services/06-institutional-periodicals",
    imageUrl: "/images/services/06-institutional-periodicals",
    has1200: true,
    accentColor: "#EC008C",
    badgeClass: "bg-[#EC008C] text-white",
    gridSpan: "col-span-1 xl:col-span-2",
    priority: false,
    sizes: "(max-width: 768px) 100vw, 50vw",
    inquireHref: `/quote?service=${encodeURIComponent("MAGAZINES, TEXTBOOKS & BULK PUBLICATIONS")}`,
  },
];

export interface ExtendedCapabilitySpec {
  code: string;
  accentColor: string;
  badgeClass: string;
  title: string;
  description: string;
  pills: string[];
}

export const EXTENDED_CAPABILITIES: ExtendedCapabilitySpec[] = [
  {
    code: "RETAIL POS",
    accentColor: "#00B7EB",
    badgeClass: "bg-[#00B7EB] text-black",
    title: "RETAIL POS & MARKETING COLLATERAL",
    description:
      "Countertop display stands, danglers, wobblers, shelf talkers, tent cards, and die-cut tags.",
    pills: ["A1+ POSTERS", "DIE-CUT DISPLAYS", "RETAIL TAGS"],
  },
  {
    code: "LABELS & TAGS",
    accentColor: "#EC008C",
    badgeClass: "bg-[#EC008C] text-white",
    title: "LABELS, STICKERS & VOUCHERS",
    description:
      "Chromo art stickers, product labels, event badges, certificates, and numbered security vouchers.",
    pills: ["CHROMO STICKERS", "SECURITY VOUCHERS", "DIE-CUT TAGS"],
  },
  {
    code: "INSTITUTIONAL",
    accentColor: "#FFD700",
    badgeClass: "bg-[#FFD700] text-black",
    title: "INSTITUTIONAL & REGULATORY PRINT",
    description:
      "Annual reports, academic prospectuses, medical and banking forms, and high-volume tender books.",
    pills: ["ANNUAL REPORTS", "BANKING & MEDICAL", "TENDER RUNS"],
  },
  {
    code: "FINISHING",
    accentColor: "#111114",
    badgeClass: "bg-[#111114] text-white",
    title: "BESPOKE SURFACE FINISHING",
    description:
      "Drip-off textured UV, spot gloss UV, thermal matte or gloss lamination, hot foil, and embossing.",
    pills: ["DRIP-OFF & SPOT UV", "THERMAL LAMINATION", "EMBOSS & FOIL"],
  },
];

function ServiceCard({ service }: { service: ServiceCardItem }) {
  return (
    <article className="product-card w-full bg-white border-2 border-black shadow-[5px_5px_0_#000] flex flex-col overflow-hidden group hover-cmyk min-w-0">
      {/* Solid 6px Resting CMYK Top Bar */}
      <div
        aria-hidden="true"
        className="h-1.5 w-full shrink-0"
        style={{ backgroundColor: service.accentColor }}
      />

      {/* Crisp Product Photography */}
      <div className="relative h-52 sm:h-56 overflow-hidden bg-[#EDEDEA] border-b border-black/15 [contain:content]">
        <div className="relative w-full h-full smooth-gpu-zoom">
          <ResponsiveImage
            basePath={service.image}
            has1200={service.has1200}
            alt={service.alt || service.title}
            priority={service.priority}
            sizes={service.sizes}
            className="w-full h-full object-cover object-center smooth-gpu-filter"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-0 group-hover:opacity-20 group-hover:mix-blend-multiply transition-opacity duration-300 ease-out pointer-events-none"
          style={{ backgroundColor: service.accentColor }}
        />
      </div>

      {/* Crisp White Editorial Card Body */}
      <div className="p-5 flex flex-col justify-between flex-1 gap-4">
        <div>
          <span
            className={`inline-block border border-black px-2.5 py-0.5 text-[11px] font-mono font-bold uppercase tracking-wider mb-3 ${service.badgeClass}`}
          >
            {service.label}
          </span>
          <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight leading-tight text-black mb-2 break-words">
            {service.title}
          </h2>
          <p className="text-sm font-medium text-neutral-700 leading-snug mb-3.5">
            {service.description}
          </p>

          <ul className="flex flex-wrap gap-1.5">
            {service.specs.map((spec) => (
              <li
                key={spec}
                className="border border-black/20 bg-[#F6F5F0] px-2 py-0.5 text-[10px] font-mono font-bold uppercase text-black"
              >
                {spec}
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-4 border-t border-black/15 mt-auto">
          <Link
            href={service.inquireHref}
            className="min-h-11 w-full inline-flex items-center justify-center gap-2 border-2 border-black bg-[#FFD700] text-black hover:bg-[#111114] hover:text-white font-mono text-xs font-black uppercase tracking-wider px-4 py-2.5 shadow-[3px_3px_0_#000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-colors"
          >
            <span>GET A QUOTE</span>
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function ServicesPage() {
  const servicesJsonLd = {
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
            name: "Manufacturing Services",
            item: `${SITE_URL}/services`,
          },
        ],
      },
      {
        "@type": "Service",
        name: "Commercial Offset, Web, Digital Printing & Fine Bookbinding",
        serviceType: "Commercial Print Manufacturing",
        url: `${SITE_URL}/services`,
        provider: {
          "@id": `${SITE_URL}/#organization`,
        },
        areaServed: ["Guwahati", "Assam", "Northeast India"],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Core Manufacturing Services",
          itemListElement: CORE_MANUFACTURING_SERVICES.map((s) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: s.title,
              description: s.description,
            },
          })),
        },
      },
    ],
  };

  return (
    <div className="min-h-screen text-black p-2 sm:p-4 md:p-6 lg:p-8 overflow-x-clip font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }}
      />
      <div className="max-w-[1800px] mx-auto pb-12">
        {/* Compact 4-Color CMYK Page Header */}
        <header className="products-header border-2 border-black bg-white shadow-[5px_5px_0_#000] mb-6 lg:mb-8 overflow-hidden">
          <div
            className="grid grid-cols-4 h-2.5 border-b-2 border-black"
            aria-hidden="true"
          >
            <div className="bg-[#00B7EB]" />
            <div className="bg-[#EC008C]" />
            <div className="bg-[#FFD700]" />
            <div className="bg-[#111114]" />
          </div>

          <div className="p-5 sm:p-8 md:p-10 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-5">
            <div>
              <h1 className="text-3xl sm:text-5xl md:text-6xl font-black uppercase tracking-tighter leading-none text-black mb-2">
                MANUFACTURING SERVICES
              </h1>
              <p className="text-sm sm:text-base md:text-lg font-medium text-neutral-700 max-w-2xl leading-snug">
                Commercial offset, web, digital, and fine binding—produced
                completely in-house at our Bamunimaidam plant.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/quote"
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
        </header>

        {/* Balanced 6-Card Core Services Grid (md:grid-cols-2 xl:grid-cols-4, zero row-span-2 distortion) */}
        <section
          aria-label="Core Manufacturing Services"
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 lg:gap-6 items-stretch"
        >
          {CORE_MANUFACTURING_SERVICES.map((service, index) =>
            index === 0 ? (
              <div key={service._id} className={`${service.gridSpan} flex`}>
                <ServiceCard service={service} />
              </div>
            ) : (
              <ScrollReveal
                key={service._id}
                delay={(index % 4) * 80}
                className={`${service.gridSpan} flex`}
              >
                <ServiceCard service={service} />
              </ScrollReveal>
            )
          )}
        </section>

        {/* Extended Commercial & Custom Finishing Capabilities */}
        <ScrollReveal className="mt-8 sm:mt-10">
          <section
            aria-label="Extended Manufacturing Capabilities"
            className="border-2 border-black bg-white shadow-[5px_5px_0_#000] overflow-hidden"
          >
            <div className="border-b-2 border-black p-5 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-black">
                  CUSTOM &amp; SPECIALTY PRINT PRODUCTION
                </h2>
                <p className="text-sm font-medium text-neutral-700 mt-1 max-w-2xl">
                  Need a custom sheet size, board thickness, or specialty finish?
                  Our Bamunimaidam plant handles bespoke commercial specs in-house.
                </p>
              </div>

              <Link
                href="/quote"
                className="min-h-11 self-start lg:self-auto inline-flex items-center justify-center gap-2 border-2 border-black bg-[#FFD700] hover:bg-[#111114] hover:text-white text-black px-5 py-2.5 text-xs font-mono font-black uppercase tracking-wider shadow-[3px_3px_0_#000] transition-colors whitespace-nowrap"
              >
                <span>REQUEST CUSTOM SPEC</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:gap-[1px] bg-black/15">
              {EXTENDED_CAPABILITIES.map((spec) => (
                <article
                  key={spec.code}
                  className="bg-white flex flex-col justify-between h-full min-w-0"
                >
                  <div
                    aria-hidden="true"
                    className="h-1.5 w-full shrink-0"
                    style={{ backgroundColor: spec.accentColor }}
                  />
                  <div className="p-5 sm:p-6 flex flex-col justify-between flex-1">
                    <div>
                      <span
                        className={`inline-block border border-black px-2 py-0.5 text-[10px] font-mono font-bold uppercase mb-3 ${spec.badgeClass}`}
                      >
                        {spec.code}
                      </span>
                      <h3 className="text-base font-black uppercase tracking-tight text-black mb-1.5">
                        {spec.title}
                      </h3>
                      <p className="text-xs sm:text-sm font-medium text-neutral-700 leading-relaxed mb-4">
                        {spec.description}
                      </p>
                    </div>

                    <ul className="flex flex-wrap gap-1.5 mt-auto">
                      {spec.pills.map((pill) => (
                        <li
                          key={pill}
                          className="border border-black/20 bg-[#F6F5F0] px-2 py-0.5 text-[10px] font-mono font-bold uppercase text-black"
                        >
                          {pill}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </ScrollReveal>
      </div>
    </div>
  );
}
