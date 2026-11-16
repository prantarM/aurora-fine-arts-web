import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import MagneticButton from "@/components/MagneticButton";
import Navbar from "@/components/Navbar";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Manufacturing Services | Aurora Fine Arts",
  description:
    "Our core manufacturing services — a comprehensive showcase of our high-volume offset, web, digital, and automated bindery capabilities.",
};

const SERVICE_IMAGE_ALIASES: Record<string, string> = {
  "01 PREMIUM CALENDARS.webp": "01  PREMIUM CALENDARS.webp",
  "02 GREETING CARDS.webp": "02  GREETING CARDS.webp",
  "03 FINE BOOKS.webp": "03  FINE BOOKS.webp",
  "01 PREMIUM CALENDARS.png": "01  PREMIUM CALENDARS.webp",
  "02 GREETING CARDS.png": "02  GREETING CARDS.webp",
  "03 FINE BOOKS.png": "03  FINE BOOKS.webp",
  "04 POSTERS & POS DISPLAYS.png": "04 POSTERS & POS DISPLAYS.webp",
  "05 BUSINESS STATIONERY.png": "05 BUSINESS STATIONERY.webp",
  "06 INSTITUTIONAL & PERIODICALS.png": "06 INSTITUTIONAL & PERIODICALS.webp",
};

const getServiceImagePath = (fileName: string) =>
  `/Aurora Services/${SERVICE_IMAGE_ALIASES[fileName] ?? fileName}`;

export interface ServiceCardItem {
  _id: string;
  code: string;
  label: string;
  title: string;
  alt?: string;
  description: string;
  image: string;
  imageUrl: string;
  accentColor: string;
  gridSpan: string;
  priority: boolean;
  sizes: string;
  inquireHref: string;
}

export const CORE_MANUFACTURING_SERVICES: ServiceCardItem[] = [
  {
    _id: "service-01",
    code: "01",
    label: "PREMIUM CALENDARS & PLANNERS",
    title: "PREMIUM CALENDARS",
    description:
      "Multi-sheet wall calendars, wire-o executive desk planners, and custom corporate datebooks with spot UV and high-chroma offset reproduction.",
    image: getServiceImagePath("01 PREMIUM CALENDARS.webp"),
    imageUrl: getServiceImagePath("01 PREMIUM CALENDARS.webp"),
    accentColor: "#00B7EB",
    gridSpan: "col-span-1 min-h-[340px] sm:min-h-[380px] lg:min-h-[400px]",
    priority: true,
    sizes: "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw",
    inquireHref: `/quote?service=${encodeURIComponent("PREMIUM CALENDARS")}`,
  },
  {
    _id: "service-02",
    code: "02",
    label: "BROCHURES, LEAFLETS & CARDS",
    title: "BROCHURES, LEAFLETS & CARDS",
    description:
      "High-impact corporate brochures, multi-fold promotional leaflets, product lookbooks, and foil-stamped greeting & invitation suites.",
    image: getServiceImagePath("02 GREETING CARDS.webp"),
    imageUrl: getServiceImagePath("02 GREETING CARDS.webp"),
    accentColor: "#E30066",
    gridSpan: "col-span-1 min-h-[340px] sm:min-h-[380px] lg:min-h-[400px]",
    priority: true,
    sizes: "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw",
    inquireHref: `/quote?service=${encodeURIComponent("BROCHURES, LEAFLETS & CARDS")}`,
  },
  {
    _id: "service-03",
    code: "03",
    label: "FINE BOOKS & MONOGRAPHS",
    title: "FINE BOOKS & MONOGRAPHS",
    description:
      "Hardcover case-bound coffee-table editions, Smyth-sewn archival volumes, and high-speed 6-clamp perfect-bound trade publications.",
    image: getServiceImagePath("03 FINE BOOKS.webp"),
    imageUrl: getServiceImagePath("03 FINE BOOKS.webp"),
    accentColor: "#FFD700",
    gridSpan: "col-span-1 min-h-[340px] sm:min-h-[380px] lg:min-h-[400px]",
    priority: true,
    sizes: "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw",
    inquireHref: `/quote?service=${encodeURIComponent("FINE BOOKS & MONOGRAPHS")}`,
  },
  {
    _id: "service-04",
    code: "04",
    label: "POSTERS, BANNERS & POS DISPLAYS",
    title: "POSTERS, BANNERS & POS DISPLAYS",
    alt: "Large-Format A1+ Posters, Promotional Banners and Point-of-Sale Displays at Aurora Fine Arts",
    description:
      "Large-format 37-inch A1+ commercial posters, promotional wall charts, retail danglers, table tent cards, and heavy-stock marketing displays printed with high-density offset and spot UV finishes.",
    image: getServiceImagePath("04 POSTERS & POS DISPLAYS.webp"),
    imageUrl: getServiceImagePath("04 POSTERS & POS DISPLAYS.webp"),
    accentColor: "#00B7EB",
    gridSpan:
      "col-span-1 md:col-span-2 lg:col-span-1 lg:row-span-2 min-h-[380px] sm:min-h-[420px] lg:min-h-full",
    priority: true,
    sizes: "(max-width: 1024px) 100vw, 25vw",
    inquireHref: `/quote?service=${encodeURIComponent("POSTERS, BANNERS & POS DISPLAYS")}`,
  },
  {
    _id: "service-05",
    code: "05",
    label: "CORPORATE & SECURITY STATIONERY",
    title: "BUSINESS STATIONERY",
    description:
      "Executive letterhead suites, custom window & board envelopes, multi-part NCR carbonless invoice books, corporate folders, and archival cotton stationery.",
    image: getServiceImagePath("05 BUSINESS STATIONERY.webp"),
    imageUrl: getServiceImagePath("05 BUSINESS STATIONERY.webp"),
    accentColor: "#E30066",
    gridSpan: "col-span-1 min-h-[340px] sm:min-h-[380px] lg:min-h-[400px]",
    priority: false,
    sizes: "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw",
    inquireHref: `/quote?service=${encodeURIComponent("BUSINESS STATIONERY")}`,
  },
  {
    _id: "service-06",
    code: "06",
    label: "MAGAZINES, CATALOGS & INSTITUTIONAL BULK RUNS",
    title: "MAGAZINES, TEXTBOOKS & BULK PUBLICATIONS",
    description:
      "Reel-fed 4-Hi web offset and flagship 37-inch sheetfed production for high-circulation magazines, academic textbooks, university syllabi, annual reports, and government tenders.",
    image: getServiceImagePath("06 INSTITUTIONAL & PERIODICALS.webp"),
    imageUrl: getServiceImagePath("06 INSTITUTIONAL & PERIODICALS.webp"),
    accentColor: "#FFD700",
    gridSpan:
      "col-span-1 md:col-span-2 lg:col-span-2 min-h-[340px] sm:min-h-[380px] lg:min-h-[400px]",
    priority: false,
    sizes: "(max-width: 1024px) 100vw, 50vw",
    inquireHref: `/quote?service=${encodeURIComponent("MAGAZINES, TEXTBOOKS & BULK PUBLICATIONS")}`,
  },
];

export interface ExtendedCapabilitySpec {
  code: string;
  badgeClass: string;
  title: string;
  description: string;
  pills: string[];
}

export const EXTENDED_CAPABILITIES: ExtendedCapabilitySpec[] = [
  {
    code: "SPEC // 01",
    badgeClass: "bg-[#00B7EB] text-black",
    title: "RETAIL POS & MARKETING COLLATERAL",
    description:
      "Countertop display stands, danglers, wobblers, large-format A1+ posters, shelf talkers, tent cards, and die-cut promotional hangtags.",
    pills: ["A1+ POSTERS", "DIE-CUT DISPLAYS", "RETAIL TAGS"],
  },
  {
    code: "SPEC // 02",
    badgeClass: "bg-[#E30066] text-white",
    title: "COMMERCIAL LABELS, STICKERS & TAGS",
    description:
      "High-volume chromo art stickers, product labels, event badges, promotional certificates, security vouchers, and custom die-cut hangtags.",
    pills: ["CHROMO & MIRRORKOTE", "SECURITY VOUCHERS", "DIE-CUT TAGS"],
  },
  {
    code: "SPEC // 03",
    badgeClass: "bg-[#FFD700] text-black",
    title: "INSTITUTIONAL & REGULATORY PRINT",
    description:
      "Annual shareholder reports, academic prospectuses, hospital & banking forms, continuous stationery, and high-volume government publications.",
    pills: ["ANNUAL REPORTS", "BANKING & MEDICAL", "TENDER PRODUCTION"],
  },
  {
    code: "SPEC // 04",
    badgeClass: "bg-[#00B7EB] text-black",
    title: "BESPOKE SURFACE FINISHING",
    description:
      "Auto drip-off textured UV, spot gloss UV, thermal matte/velvet/gloss lamination, hot foil stamping, 3D embossing, and custom creasing.",
    pills: ["DRIP-OFF & SPOT UV", "THERMAL LAMINATION", "EMBOSS & FOIL"],
  },
];

export default async function ServicesPage() {
  return (
    <div className="min-h-screen bg-white text-black p-2 sm:p-4 md:p-6 lg:p-8 overflow-x-hidden font-sans">
      <div className="max-w-[1800px] mx-auto pb-20">
        {/* Global Navigation Header */}
        <Navbar className="mb-6" />

        {/* Header */}
        <header className="products-header border-2 border-black p-6 md:p-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 rounded-none bg-white mb-6">
          <div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black uppercase tracking-tighter leading-none mb-2">
              MANUFACTURING SERVICES
            </h1>
            <p className="text-lg md:text-xl font-medium max-w-2xl">
              Our core manufacturing services — a comprehensive showcase of our
              high-volume offset, web, digital, and automated bindery
              capabilities.
            </p>
          </div>
          <Link href="/">
            <MagneticButton className="hover:bg-black hover:text-white shrink-0">
              Back to Home
            </MagneticButton>
          </Link>
        </header>

        {/* STEP 1: 6 Core Manufacturing Cards filling all 8 Bento Grid Cells (4x2 Desktop, 2x4 Tablet, 1x6 Mobile) */}
        <section
          aria-label="Core Manufacturing Services"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 grid-flow-row-dense gap-6"
        >
          {CORE_MANUFACTURING_SERVICES.map((service) => {
            const isMagenta = service.accentColor === "#E30066";
            const isYellow = service.accentColor === "#FFD700";
            const badgeColorClasses = isMagenta
              ? "bg-[#E30066] text-white"
              : isYellow
                ? "bg-[#FFD700] text-black"
                : "bg-[#00B7EB] text-black";
            const infoBoxHoverShadow = isMagenta
              ? "group-hover:shadow-[5px_5px_0px_0px_#E30066]"
              : isYellow
                ? "group-hover:shadow-[5px_5px_0px_0px_#FFD700]"
                : "group-hover:shadow-[5px_5px_0px_0px_#00B7EB]";
            const inquireHoverClasses = isMagenta
              ? "group-hover:bg-[#E30066] group-hover:text-white"
              : isYellow
                ? "group-hover:bg-[#FFD700] group-hover:text-black"
                : "group-hover:bg-[#00B7EB] group-hover:text-black";

            return (
              <article
                key={service._id}
                className={`product-card ${service.gridSpan} border-2 border-black bg-[#EDEDEA] flex flex-col justify-between gap-12 sm:gap-16 p-4 sm:p-6 relative overflow-hidden [contain:content] group hover-cmyk min-w-0`}
                style={
                  {
                    "--accent-color": service.accentColor,
                    "--accent-text-color": isMagenta ? "#FFFFFF" : "#000000",
                  } as React.CSSProperties
                }
              >
                {/* Background Image & CMYK Hover Layer */}
                <div className="absolute inset-0 overflow-hidden bg-[#EDEDEA]">
                  <div className="relative w-full h-full smooth-gpu-zoom">
                    <Image
                      src={service.image}
                      alt={service.alt || service.title}
                      fill
                      priority={service.priority}
                      decoding={service.priority ? undefined : "async"}
                      quality={82}
                      sizes={service.sizes}
                      className="object-cover object-center smooth-gpu-filter"
                    />
                  </div>
                  {/* Subtle CMYK Duotone Glaze Overlay */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 opacity-0 group-hover:opacity-25 group-hover:mix-blend-multiply transition-opacity duration-300 ease-out pointer-events-none"
                    style={{ backgroundColor: service.accentColor }}
                  />
                </div>

                {/* Floating Top-Left White Info Box */}
                <div
                  className={`relative z-10 border-2 border-black bg-white self-start max-w-[calc(100%-1.5rem)] sm:max-w-sm shadow-[4px_4px_0px_0px_#000] ${infoBoxHoverShadow} group-hover:translate-x-[-1px] group-hover:translate-y-[-1px] transition-all duration-300`}
                >
                  <div
                    aria-hidden="true"
                    className="h-1.5 w-full border-b-2 border-black"
                    style={{ backgroundColor: service.accentColor }}
                  />
                  <div className="p-4 sm:p-5">
                    <span
                      className={`inline-block border border-black px-2 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider mb-2 ${badgeColorClasses}`}
                    >
                      {service.code} // SERVICE
                    </span>
                    <h2 className="text-xl sm:text-2xl md:text-3xl font-black uppercase tracking-tighter leading-tight mb-2 break-words">
                      {service.title}
                    </h2>
                    <p className="text-xs sm:text-sm font-medium text-neutral-800 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>

                {/* Floating Bottom-Right INQUIRE Button */}
                <div className="relative z-10 mt-auto self-end">
                  <Link
                    href={service.inquireHref}
                    className={`btn-die-cut inline-block border-2 border-black bg-white px-4 py-2 text-xs font-mono font-bold uppercase tracking-wider text-black shadow-[3px_3px_0px_0px_#000] transition-all duration-300 ${inquireHoverClasses} group-hover:translate-x-[-1px] group-hover:translate-y-[-1px] group-hover:shadow-[5px_5px_0px_0px_#000]`}
                  >
                    INQUIRE
                  </Link>
                </div>
              </article>
            );
          })}
        </section>

        {/* STEP 2: Full-Width Light-Brutalist "Extended Manufacturing & Bespoke Capabilities" Bento Ledger */}
        <section
          aria-label="Extended Manufacturing Capabilities"
          className="mt-8 sm:mt-12 border-2 border-black bg-white"
        >
          {/* Top Header Bar */}
          <div className="border-b-2 border-black p-5 sm:p-6 bg-[#F8F8F6] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <span className="inline-block border-2 border-black bg-white px-2.5 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider mb-1.5">
                BEYOND STANDARD CATALOGS // CUSTOM PRODUCTION
              </span>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-black uppercase tracking-tight">
                COMPLETE COMMERCIAL &amp; INDUSTRIAL PRINT MATRIX
              </h2>
              <p className="text-xs sm:text-sm text-neutral-700 mt-1 max-w-3xl">
                Don&apos;t see your exact format above? With 37-inch sheetfed
                offset, continuous web presses, digital short-run engines, and
                full in-house die-cutting and bindery, we manufacture virtually
                any paper or board specification.
              </p>
            </div>

            <Link
              href="/quote"
              className="self-start lg:self-auto border-2 border-black bg-[#FFD700] hover:bg-black hover:text-white text-black px-5 py-3 text-xs font-mono font-bold uppercase tracking-wider transition-colors whitespace-nowrap"
            >
              REQUEST CUSTOM SPEC &rarr;
            </Link>
          </div>

          {/* 4-Column Extended Capabilities Bento Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 bg-black gap-[2px]">
            {EXTENDED_CAPABILITIES.map((spec) => (
              <article
                key={spec.code}
                className="bg-white p-5 sm:p-6 flex flex-col justify-between h-full min-w-0"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-neutral-300">
                    <span
                      className={`border border-black px-2 py-0.5 text-[10px] font-mono font-bold uppercase ${spec.badgeClass}`}
                    >
                      {spec.code}
                    </span>
                  </div>
                  <h3 className="text-sm sm:text-base font-black uppercase tracking-tight mb-1.5">
                    {spec.title}
                  </h3>
                  <p className="text-xs text-neutral-700 leading-relaxed mb-4">
                    {spec.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 mt-auto">
                  {spec.pills.map((pill) => (
                    <span
                      key={pill}
                      className="border border-black bg-[#F8F8F6] px-2 py-0.5 text-[10px] font-mono font-bold uppercase"
                    >
                      {pill}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
