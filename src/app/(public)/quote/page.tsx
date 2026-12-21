import type { Metadata } from "next";
import QuoteClient from "@/components/QuoteClient";
import {
  FOUNDING_YEAR,
  GBP_MAPS_URL,
  LEGACY_YEARS_LABEL,
  PUBLIC_EMAIL,
} from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Request a Quote",
  description:
    "Request a commercial printing quote from Aurora Fine Arts, Bamunimaidam, Guwahati. Share your print requirements directly with our estimating desk.",
  alternates: {
    canonical: "/quote",
  },
  openGraph: {
    title: "Request a Quote | Aurora Fine Arts",
    description:
      "Tell us what you need printed. Connect directly with the Aurora Fine Arts estimating team in Bamunimaidam, Guwahati.",
    url: "/quote",
    type: "website",
  },
};

export default function QuotePage() {
  return (
    <div className="min-h-screen text-black p-2 sm:p-4 md:p-6 lg:p-8 overflow-x-clip font-sans">
      <div className="max-w-[1800px] mx-auto w-full pb-12">
        {/* COMPACT CMYK PAGE HEADER */}
        <header
          aria-label="Request a Quote Header"
          data-testid="page-orientation-header"
          className="border-2 border-black bg-white shadow-[5px_5px_0_#000] mb-6 xl:mb-8"
        >
          {/* 4-Color CMYK Registration Bar */}
          <div
            className="grid grid-cols-4 h-2.5 border-b-2 border-black"
            aria-hidden="true"
          >
            <div className="bg-[#00B7EB]" />
            <div className="bg-[#EC008C]" />
            <div className="bg-[#FFD700]" />
            <div className="bg-[#111114]" />
          </div>

          <div className="px-5 py-5 sm:px-8 sm:py-6">
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-black uppercase tracking-tighter leading-none text-black">
              REQUEST A QUOTE
            </h1>
            <p className="mt-2 text-sm sm:text-base md:text-lg font-medium text-neutral-700 max-w-3xl leading-snug">
              Tell us what you need printed. Our Bamunimaidam team will get back
              to you directly.
            </p>
          </div>
        </header>

        {/* 2-COLUMN ASYMMETRIC GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 xl:gap-8 items-start">
          {/* LEFT COLUMN: SINGLE QUOTE FORM / SCOPED IN-PLACE CONFIRMATION */}
          <div className="col-span-1 lg:col-span-7 xl:col-span-8 w-full min-w-0">
            <QuoteClient />
          </div>

          {/* RIGHT COLUMN: STICKY CMYK DIRECT CONTACT PANEL */}
          <aside
            aria-label="Direct Contact Information"
            data-testid="direct-contact-panel"
            className="col-span-1 lg:col-span-5 xl:col-span-4 w-full min-w-0 lg:sticky lg:top-28 flex flex-col gap-4"
          >
            {/* 1. CYAN PHONE / WHATSAPP CARD */}
            <div className="border-2 border-black bg-white p-4 sm:p-5 shadow-[5px_5px_0_#000]">
              <div className="flex items-center gap-3.5">
                <div
                  aria-hidden="true"
                  className="w-12 h-12 shrink-0 border-2 border-black bg-[#00B7EB] text-black flex items-center justify-center"
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="24"
                    height="24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="square"
                    strokeLinejoin="miter"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>

                <div className="min-w-0 flex-1">
                  <span className="block font-mono text-[11px] font-bold uppercase tracking-widest text-neutral-600">
                    CALL / WHATSAPP
                  </span>
                  <a
                    href="tel:+917002034353"
                    className="inline-flex items-center min-h-11 text-lg sm:text-xl font-black tracking-tight text-black hover:underline decoration-[3px] decoration-[#00B7EB] underline-offset-4 transition-colors whitespace-nowrap"
                  >
                    +91 70020 34353
                  </a>
                </div>
              </div>

              <div className="mt-3 pt-3 border-t-2 border-black grid grid-cols-2 gap-2.5">
                <a
                  href="tel:+917002034353"
                  data-testid="contact-phone-link"
                  className="min-h-11 inline-flex items-center justify-center gap-2 border-2 border-black bg-white text-black hover:bg-[#00B7EB] hover:text-black font-mono text-xs font-bold uppercase tracking-wider px-3 py-2 transition-colors"
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="16"
                    height="16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="square"
                    strokeLinejoin="miter"
                    aria-hidden="true"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  <span>CALL NOW</span>
                </a>

                <a
                  href="https://wa.me/917002034353"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="contact-whatsapp-link"
                  className="min-h-11 inline-flex items-center justify-center gap-2 border-2 border-black bg-[#00B7EB] text-black hover:bg-[#111114] hover:text-white font-mono text-xs font-bold uppercase tracking-wider px-3 py-2 transition-colors"
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="16"
                    height="16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="square"
                    strokeLinejoin="miter"
                    aria-hidden="true"
                  >
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                  </svg>
                  <span>WHATSAPP</span>
                </a>
              </div>
            </div>

            {/* 2. MAGENTA EMAIL CARD */}
            <a
              href={`mailto:${PUBLIC_EMAIL}`}
              data-testid="contact-email-link"
              className="group flex items-center gap-3.5 border-2 border-black bg-white p-4 sm:p-5 shadow-[5px_5px_0_#000] hover:bg-[#111114] hover:text-white transition-colors min-h-[76px]"
            >
              <div
                aria-hidden="true"
                className="w-12 h-12 shrink-0 border-2 border-black bg-[#EC008C] text-white flex items-center justify-center"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="24"
                  height="24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="square"
                  strokeLinejoin="miter"
                >
                  <rect x="2" y="4" width="20" height="16" />
                  <path d="m22 7-10 6L2 7" />
                </svg>
              </div>

              <div className="min-w-0 flex-1">
                <span className="block font-mono text-[11px] font-bold uppercase tracking-widest text-neutral-600 group-hover:text-neutral-300">
                  EMAIL US
                </span>
                <span
                  data-testid="contact-email-text"
                  className="mt-0.5 block text-[13px] sm:text-[15px] xl:text-base font-black tracking-tight break-normal text-black group-hover:text-white"
                >
                  {PUBLIC_EMAIL}
                </span>
              </div>

              <span
                aria-hidden="true"
                className="hidden sm:inline-flex shrink-0 border-2 border-current px-1.5 py-0.5 font-mono text-xs font-black"
              >
                ↗
              </span>
            </a>

            {/* 3. YELLOW PLANT ADDRESS CARD */}
            <a
              href={GBP_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="contact-address-link"
              className="group flex items-start gap-3.5 border-2 border-black bg-white p-4 sm:p-5 shadow-[5px_5px_0_#000] hover:bg-[#FFD700] hover:text-black transition-colors min-h-[88px]"
            >
              <div
                aria-hidden="true"
                className="w-12 h-12 shrink-0 border-2 border-black bg-[#FFD700] text-black group-hover:bg-black group-hover:text-[#FFD700] flex items-center justify-center transition-colors"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="24"
                  height="24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="square"
                  strokeLinejoin="miter"
                >
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>

              <div className="min-w-0 flex-1">
                <span className="block font-mono text-[11px] font-bold uppercase tracking-widest text-neutral-600 group-hover:text-black">
                  VISIT OUR PLANT
                </span>
                <address className="mt-1 not-italic text-sm font-bold leading-snug text-black">
                  Aurora Fine Arts Press Complex
                  <br />
                  Industrial Estate, Bamunimaidam
                  <br />
                  Guwahati, Assam 781021, India
                </address>
                <span className="mt-2 inline-block font-mono text-[11px] font-bold uppercase tracking-wider text-black underline decoration-2 underline-offset-4">
                  OPEN IN GOOGLE MAPS ↗
                </span>
              </div>
            </a>

            {/* 4. COMPACT DARK INK CREDENTIALS BADGE */}
            <div
              data-testid="plant-credentials-strip"
              className="border-2 border-black bg-[#111114] text-white shadow-[5px_5px_0_#000]"
            >
              <div className="grid grid-cols-3 h-1.5" aria-hidden="true">
                <div className="bg-[#00B7EB]" />
                <div className="bg-[#EC008C]" />
                <div className="bg-[#FFD700]" />
              </div>

              <div className="px-4 py-3.5 sm:px-5 flex items-center gap-3">
                <svg
                  viewBox="0 0 24 24"
                  width="20"
                  height="20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="square"
                  strokeLinejoin="miter"
                  aria-hidden="true"
                  className="shrink-0 text-[#FFD700]"
                >
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <path d="m9 11 3 3L22 4" />
                </svg>
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-white">
                  EST. {FOUNDING_YEAR} &bull; {LEGACY_YEARS_LABEL} YEARS &bull; BAMUNIMAIDAM
                </span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
