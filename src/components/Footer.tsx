import React from "react";
import Link from "next/link";
import {
  BUSINESS_HOURS,
  FOUNDING_YEAR,
  GBP_MAPS_URL,
  LOCALITY,
  PHONE_NUMBERS,
  PUBLIC_EMAIL,
} from "@/lib/siteConfig";

const NAV_LINKS = [
  {
    label: "Home",
    href: "/",
    hoverClasses: "hover:bg-[#00B7EB] hover:text-black",
  },
  {
    label: "About",
    href: "/about",
    hoverClasses: "hover:bg-[#C40074] hover:text-white",
  },
  {
    label: "Services",
    href: "/services",
    hoverClasses: "hover:bg-[#FFD700] hover:text-black",
  },
  {
    label: "Machinery",
    href: "/machinery",
    hoverClasses: "hover:bg-[#00B7EB] hover:text-black",
  },
  {
    label: "Contact",
    href: "/contact",
    hoverClasses: "hover:bg-[#C40074] hover:text-white",
  },
  {
    label: "Request Quote",
    href: "/quote",
    hoverClasses: "hover:bg-[#FFD700] hover:text-black",
  },
];

export default function Footer() {
  return (
    <footer
      data-testid="global-footer"
      className="w-full border-t-2 border-black bg-[#111114] text-white font-sans rounded-none overflow-hidden"
    >
      {/* CMYK Top Accent Bar */}
      <div
        className="grid grid-cols-4 h-1.5 border-b border-neutral-800"
        aria-hidden="true"
      >
        <div className="bg-[#00B7EB]" />
        <div className="bg-[#EC008C]" />
        <div className="bg-[#FFD700]" />
        <div className="bg-black" />
      </div>

      {/* Main 3-Zone Responsive Grid */}
      <div className="max-w-[1800px] mx-auto grid grid-cols-1 md:grid-cols-12">
        {/* Zone 1: Brand & Heritage */}
        <div
          data-testid="footer-zone-brand"
          className="footer-zone md:col-span-5 border-b md:border-b-0 md:border-r border-neutral-800 p-7 sm:p-8 md:p-12 flex flex-col justify-between gap-8 min-w-0"
        >
          <div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tighter leading-[0.92] text-white mb-5">
              AURORA FINE ARTS
            </h2>
            <p className="text-base md:text-lg font-medium text-neutral-300 leading-relaxed max-w-xl">
              Northeast India&apos;s trusted commercial printing press. From
              high-volume offset books and publications to precision packaging,
              we deliver consistent quality at scale.
            </p>
          </div>

          <div className="inline-flex items-center gap-2.5 self-start border border-neutral-700 bg-[#1B1B20] px-3.5 py-2 text-xs font-mono font-bold uppercase tracking-wider text-neutral-100">
            <span
              aria-hidden="true"
              className="w-2.5 h-2.5 shrink-0 bg-[#FFD700] border border-black"
            />
            <span>EST. {FOUNDING_YEAR} &bull; GUWAHATI, ASSAM</span>
          </div>
        </div>

        {/* Zone 2: Navigation */}
        <div
          data-testid="footer-zone-nav"
          className="footer-zone md:col-span-3 border-b md:border-b-0 md:border-r border-neutral-800 p-7 sm:p-8 md:p-12 flex flex-col justify-between gap-6 min-w-0"
        >
          <div>
            <h3 className="text-xs font-mono font-bold tracking-widest uppercase text-neutral-300 mb-5">
              NAVIGATION
            </h3>
            <nav aria-label="Footer Navigation">
              <ul className="flex flex-col gap-1.5">
                {NAV_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`min-h-11 flex items-center px-3 py-2 -mx-3 text-xl lg:text-2xl font-black uppercase tracking-tight text-white rounded-none transition-colors duration-100 ${item.hoverClasses}`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        {/* Zone 3: Contact Details */}
        <div
          data-testid="footer-zone-support"
          className="footer-zone md:col-span-4 p-7 sm:p-8 md:p-12 flex flex-col justify-between gap-5 min-w-0"
        >
          <div>
            <h3 className="text-xs font-mono font-bold tracking-widest uppercase text-neutral-300 mb-5">
              CONTACT US
            </h3>

            <div className="flex flex-col gap-3.5">
              {/* Phone Numbers — Cyan Icon Badge */}
              <div className="border border-neutral-700 bg-[#1B1B20] p-3.5 min-w-0">
                <div className="flex items-center gap-3.5">
                  <div
                    aria-hidden="true"
                    className="w-11 h-11 shrink-0 bg-[#00B7EB] text-black border border-black flex items-center justify-center"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width="22"
                      height="22"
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
                    <span className="block text-[11px] font-mono font-bold uppercase tracking-wider text-neutral-300">
                      Phone / WhatsApp
                    </span>
                    <span className="block text-xs font-mono text-neutral-400">
                      Direct Plant Lines
                    </span>
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {PHONE_NUMBERS.map((phone) => (
                    <a
                      key={phone.href}
                      href={phone.href}
                      data-testid={phone.isPrimary ? "footer-phone-btn" : undefined}
                      className="inline-flex items-center gap-1.5 min-h-10 px-2.5 py-1.5 border border-neutral-700 bg-[#111114] hover:border-[#00B7EB] hover:text-[#00B7EB] text-white whitespace-nowrap tabular-nums font-mono text-xs sm:text-sm font-bold transition-colors"
                    >
                      {phone.display}
                    </a>
                  ))}
                </div>
              </div>

              {/* Email — Magenta Icon Badge */}
              <a
                href={`mailto:${PUBLIC_EMAIL}`}
                data-testid="footer-email-btn"
                className="group border border-neutral-700 bg-[#1B1B20] hover:border-[#EC008C] p-3.5 min-h-[64px] flex items-center gap-3.5 transition-colors min-w-0"
              >
                <div
                  aria-hidden="true"
                  className="w-11 h-11 shrink-0 bg-[#C40074] text-white border border-black flex items-center justify-center"
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="22"
                    height="22"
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
                  <span className="block text-[11px] font-mono font-bold uppercase tracking-wider text-neutral-300">
                    Email
                  </span>
                  <span className="block text-[13px] sm:text-sm lg:text-base font-black text-white group-hover:text-[#FFD700] transition-colors break-normal">
                    {PUBLIC_EMAIL}
                  </span>
                </div>
              </a>

              {/* Plant Address — Yellow Icon Badge */}
              <a
                href={GBP_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group border border-neutral-700 bg-[#1B1B20] hover:border-[#FFD700] p-3.5 min-h-[72px] flex items-start gap-3.5 transition-colors min-w-0"
              >
                <div
                  aria-hidden="true"
                  className="w-11 h-11 shrink-0 bg-[#FFD700] text-black border border-black flex items-center justify-center mt-0.5"
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="22"
                    height="22"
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
                  <span className="block text-[11px] font-mono font-bold uppercase tracking-wider text-neutral-300">
                    Printing Plant
                  </span>
                  <address className="not-italic text-sm font-bold text-neutral-100 group-hover:text-[#FFD700] transition-colors leading-snug mt-0.5">
                    Aurora Fine Arts Press Complex, Industrial Estate,{" "}
                    {LOCALITY}, Guwahati, Assam 781021
                  </address>
                  <span className="block mt-1.5 font-mono text-[11px] font-bold text-neutral-300">
                    {BUSINESS_HOURS}
                  </span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar (Preserving pb-20 clearance for floating controls) */}
      <div
        data-testid="footer-bottom-bar"
        className="border-t border-neutral-800 bg-black text-neutral-300"
      >
        <div className="max-w-[1800px] mx-auto flex flex-col md:flex-row justify-between items-center gap-2 px-7 sm:px-8 md:px-12 pt-5 pb-20 text-xs md:text-sm font-bold tracking-wider uppercase text-center md:text-left">
          <span>
            &copy; {new Date().getFullYear()} Aurora Fine Arts. All rights
            reserved.
          </span>
          <span>{LOCALITY}, Guwahati, Assam</span>
        </div>
      </div>
    </footer>
  );
}
