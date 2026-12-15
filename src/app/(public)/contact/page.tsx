import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Connect directly with Aurora Fine Arts Press Complex at Bamunimaidam Industrial Estate, Guwahati — phone, WhatsApp, email, plant address, and commercial print inquiries.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Us | Aurora Fine Arts",
    description:
      "Connect directly with our printing press and estimating team at Bamunimaidam Industrial Estate, Guwahati, Assam.",
    url: "/contact",
    type: "website",
  },
};

export default function ContactPage() {
  return (
    <div className="min-h-screen text-black p-2 sm:p-4 md:p-6 lg:p-8 overflow-x-clip font-sans">
      <div className="max-w-[1800px] mx-auto w-full pb-12">
        {/* MAIN SPLIT LAYOUT — Keeps xl: breakpoint so 1024x768 stacks cleanly */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* LEFT PANE (xl:col-span-7): HEADER CARD + DARK INK QUOTE CONVERSION */}
          <div className="col-span-1 xl:col-span-7 flex flex-col gap-6 min-w-0">
            {/* Crisp Editorial Header Card — Immediately visible above the fold */}
            <header
              aria-label="Contact Aurora Fine Arts"
              className="border-2 border-black bg-white shadow-[6px_6px_0_#000] overflow-hidden"
            >
              {/* 4-Color CMYK Registration Accent Bar */}
              <div
                className="grid grid-cols-4 h-2.5 border-b-2 border-black"
                aria-hidden="true"
              >
                <div className="bg-[#00B7EB]" />
                <div className="bg-[#EC008C]" />
                <div className="bg-[#FFD700]" />
                <div className="bg-[#111114]" />
              </div>

              <div className="p-6 sm:p-10 md:p-12">
                <h1 className="text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tighter leading-[0.94] text-black mb-5">
                  Let&apos;s Print Something Great Together.
                </h1>

                <p className="text-base sm:text-lg font-medium text-neutral-700 max-w-2xl leading-relaxed">
                  Speak directly with our Bamunimaidam plant team for commercial
                  offset, fine bookbinding, calendars, and bulk printing
                  inquiries.
                </p>

                <div className="mt-8 pt-6 border-t border-black/15 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-[#F6F5F0] border border-black/15 p-4">
                    <span className="block font-mono text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1">
                      PLANT HOURS
                    </span>
                    <p className="text-sm sm:text-base font-bold text-black">
                      Mon – Sat, 9:30 AM – 6:30 PM
                    </p>
                  </div>

                  <div className="bg-[#F6F5F0] border border-black/15 p-4">
                    <span className="block font-mono text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1">
                      SERVICE REGION
                    </span>
                    <p className="text-sm sm:text-base font-bold text-black">
                      Guwahati &amp; Across Northeast India
                    </p>
                  </div>
                </div>
              </div>
            </header>

            {/* Dark Ink (#111114) Quote Conversion Card */}
            <ScrollReveal delay={80}>
              <section
                aria-label="Request a Print Estimate"
                data-testid="contact-estimate-card"
                className="border-2 border-black bg-[#111114] text-white shadow-[6px_6px_0_#000] overflow-hidden"
              >
                <div className="grid grid-cols-3 h-1.5" aria-hidden="true">
                  <div className="bg-[#00B7EB]" />
                  <div className="bg-[#EC008C]" />
                  <div className="bg-[#FFD700]" />
                </div>

                <div className="p-6 sm:p-8 md:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                  <div className="max-w-xl">
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight leading-none text-white">
                      Need a Print Estimate?
                    </h2>
                    <p className="mt-2.5 text-sm sm:text-base text-neutral-300 leading-relaxed">
                      Share your print item, approximate quantity, and timeline
                      — our estimating team will get back to you directly.
                    </p>
                  </div>

                  <Link
                    href="/quote"
                    data-testid="contact-request-quote-link"
                    className="min-h-12 shrink-0 inline-flex items-center justify-center gap-2 border-2 border-black bg-[#FFD700] text-black hover:bg-[#00B7EB] hover:text-black px-6 py-3 font-mono text-xs sm:text-sm font-black uppercase tracking-wider shadow-[4px_4px_0_#000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-colors whitespace-nowrap"
                  >
                    <span>REQUEST A QUOTE</span>
                    <span aria-hidden="true">&rarr;</span>
                  </Link>
                </div>
              </section>
            </ScrollReveal>
          </div>

          {/* RIGHT PANE (xl:col-span-5): VIVID RESTING CMYK CONTACT CARDS */}
          <div className="col-span-1 xl:col-span-5 flex flex-col gap-5 min-w-0">
            {/* 1. CYAN (#00B7EB) PHONE & WHATSAPP CARD */}
            <ScrollReveal delay={0}>
              <div
                data-testid="contact-card-phone"
                className="border-2 border-black bg-white shadow-[5px_5px_0_#000] overflow-hidden"
              >
                <div
                  aria-hidden="true"
                  className="h-1.5 w-full bg-[#00B7EB] border-b border-black/15"
                />

                <div className="p-5 sm:p-6">
                  <div className="flex items-center gap-4">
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
                        PHONE / WHATSAPP
                      </span>
                      <a
                        href="tel:+917002034353"
                        className="inline-flex items-center min-h-11 text-2xl sm:text-3xl xl:text-2xl 2xl:text-3xl font-black tracking-tight text-black hover:underline decoration-[3px] decoration-[#00B7EB] underline-offset-4 whitespace-nowrap"
                      >
                        +91 70020 34353
                      </a>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-black/15 grid grid-cols-2 gap-3">
                    <a
                      href="tel:+917002034353"
                      className="min-h-11 inline-flex items-center justify-center gap-2 border-2 border-black bg-white text-black hover:bg-[#111114] hover:text-white font-mono text-xs font-bold uppercase tracking-wider px-3 py-2 transition-colors"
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
                      className="min-h-11 inline-flex items-center justify-center gap-2 border-2 border-black bg-[#00B7EB] text-black hover:bg-[#111114] hover:text-white font-mono text-xs font-black uppercase tracking-wider px-3 py-2 transition-colors"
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
              </div>
            </ScrollReveal>

            {/* 2. MAGENTA (#EC008C) EMAIL CARD — Single-line safe at 1024x768 & xl+ */}
            <ScrollReveal delay={80}>
              <a
                href="mailto:aurorafinearts14@gmail.com"
                data-testid="contact-card-email"
                className="group block border-2 border-black bg-white shadow-[5px_5px_0_#000] hover:bg-[#111114] hover:text-white transition-colors overflow-hidden min-h-[88px]"
              >
                <div
                  aria-hidden="true"
                  className="h-1.5 w-full bg-[#EC008C] border-b border-black/15"
                />

                <div className="p-5 sm:p-6 flex items-center gap-4">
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
                    <p className="mt-1 text-[13px] sm:text-xl md:text-2xl xl:text-[17px] 2xl:text-xl font-black tracking-tight leading-snug break-normal whitespace-nowrap text-black group-hover:text-white">
                      aurorafinearts14@gmail.com
                    </p>
                  </div>

                  <span
                    aria-hidden="true"
                    className="hidden sm:inline-flex shrink-0 border-2 border-current px-2 py-0.5 font-mono text-xs font-black"
                  >
                    ↗
                  </span>
                </div>
              </a>
            </ScrollReveal>

            {/* 3. YELLOW (#FFD700) BAMUNIMAIDAM PLANT ADDRESS CARD */}
            <ScrollReveal delay={160}>
              <a
                href="https://maps.google.com/?q=Aurora+Fine+Arts+Press+Complex+Bamunimaidam+Guwahati"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="contact-card-address"
                className="group block border-2 border-black bg-white shadow-[5px_5px_0_#000] hover:bg-[#FFD700] hover:text-black transition-colors overflow-hidden min-h-[112px]"
              >
                <div
                  aria-hidden="true"
                  className="h-1.5 w-full bg-[#FFD700] border-b border-black/15"
                />

                <div className="p-5 sm:p-6 flex items-start gap-4">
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
                      PRINTING PLANT
                    </span>
                    <address className="mt-1 not-italic text-base sm:text-lg font-black leading-snug text-black">
                      Aurora Fine Arts Press Complex
                      <br />
                      Industrial Estate, Bamunimaidam
                      <br />
                      Guwahati, Assam 781021, India
                    </address>
                    <span className="mt-3 inline-block font-mono text-xs font-bold uppercase tracking-wider text-black underline decoration-2 underline-offset-4">
                      OPEN IN GOOGLE MAPS ↗
                    </span>
                  </div>
                </div>
              </a>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </div>
  );
}
