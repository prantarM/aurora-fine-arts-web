"use client";

import React, { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const NAV_LINKS = [
  {
    label: "Home",
    href: "/",
    hoverClasses: "hover:bg-[#00B7EB] hover:text-black",
  },
  {
    label: "About",
    href: "/about",
    hoverClasses: "hover:bg-[#E30066] hover:text-white",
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
    hoverClasses: "hover:bg-[#E30066] hover:text-white",
  },
  {
    label: "Request Quote",
    href: "/quote",
    hoverClasses: "hover:bg-[#FFD700] hover:text-black",
  },
];

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const zones = gsap.utils.toArray<HTMLElement>(".footer-zone");
      gsap.set(zones, { y: 50, opacity: 0 });

      gsap.to(zones, {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.15,
        ease: "power4.out",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 92%",
          toggleActions: "play none none none",
        },
      });
    },
    { scope: footerRef }
  );

  return (
    <footer
      ref={footerRef}
      data-testid="global-footer"
      className="w-full border-t-2 border-black bg-white text-black font-sans rounded-none overflow-hidden"
    >
      {/* Main 3-Zone Responsive Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12">
        {/* Zone 1: Brand & Legacy */}
        <div
          data-testid="footer-zone-brand"
          className="footer-zone md:col-span-5 border-b-2 md:border-b-0 md:border-r-2 border-black p-8 md:p-12 flex flex-col justify-between gap-8 min-w-0"
        >
          <div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tighter leading-[0.92] mb-6">
              AURORA FINE ARTS
            </h2>
            <p className="text-base md:text-lg font-medium text-neutral-800 leading-relaxed max-w-xl">
              Northeast India&apos;s premier B2B print manufacturer. From
              high-volume commercial offset to precision packaging, we engineer
              physical output at absolute scale.
            </p>
          </div>

          <div className="inline-block self-start border-2 border-black bg-neutral-100 px-3 py-1.5 text-xs font-black uppercase tracking-widest rounded-none">
            [ EST. 1996 // GUWAHATI, ASSAM ]
          </div>
        </div>

        {/* Zone 2: Navigation Map */}
        <div
          data-testid="footer-zone-nav"
          className="footer-zone md:col-span-3 border-b-2 md:border-b-0 md:border-r-2 border-black p-8 md:p-12 flex flex-col justify-between gap-6 min-w-0"
        >
          <div>
            <h3 className="text-xs font-black tracking-widest uppercase text-neutral-600 mb-6">
              INDEX
            </h3>
            <nav aria-label="Footer Navigation">
              <ul className="flex flex-col gap-2">
                {NAV_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`min-h-11 flex items-center px-3 py-2 -mx-3 text-xl lg:text-2xl font-black uppercase tracking-tight rounded-none transition-colors duration-75 ${item.hoverClasses}`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        {/* Zone 3: Support Desk */}
        <div
          data-testid="footer-zone-support"
          className="footer-zone md:col-span-4 p-8 md:p-12 flex flex-col justify-between gap-6 min-w-0"
        >
          <div>
            <h3 className="text-xs font-black tracking-widest uppercase text-neutral-600 mb-6">
              DIRECT DISPATCH
            </h3>

            <div className="flex flex-col gap-4">
              {/* Clickable Bento-Box Button: Email */}
              <a
                href="mailto:aurorafinearts14@gmail.com"
                data-testid="footer-email-btn"
                className="group border-2 border-black rounded-none p-4 bg-white text-black hover:bg-[#00B7EB] hover:text-white transition-colors duration-150 shadow-[4px_4px_0px_0px_#000000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none flex items-center justify-between gap-3 min-w-0"
              >
                <div className="min-w-0">
                  <span className="block text-[10px] font-black uppercase tracking-widest opacity-70 mb-1">
                    EMAIL DISPATCH
                  </span>
                  <span className="block text-sm lg:text-base font-black break-all">
                    aurorafinearts14@gmail.com
                  </span>
                </div>
                <span
                  aria-hidden="true"
                  className="shrink-0 border-2 border-current px-2 py-0.5 text-xs font-black uppercase"
                >
                  ↗
                </span>
              </a>

              {/* Clickable Bento-Box Button: Phone */}
              <a
                href="tel:+917002034353"
                data-testid="footer-phone-btn"
                className="group border-2 border-black rounded-none p-4 bg-white text-black hover:bg-[#E30066] hover:text-white transition-colors duration-150 shadow-[4px_4px_0px_0px_#000000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none flex items-center justify-between gap-3 min-w-0"
              >
                <div className="min-w-0">
                  <span className="block text-[10px] font-black uppercase tracking-widest opacity-70 mb-1">
                    PRESS DESK LINE
                  </span>
                  <span className="block text-base lg:text-lg font-black uppercase tracking-tight">
                    +91 70020 34353
                  </span>
                </div>
                <span
                  aria-hidden="true"
                  className="shrink-0 border-2 border-current px-2 py-0.5 text-xs font-black uppercase"
                >
                  ↗
                </span>
              </a>
            </div>
          </div>

          {/* Address */}
          <div className="pt-4 border-t-2 border-black">
            <span className="block text-[10px] font-black uppercase tracking-widest text-neutral-500 mb-1">
              PLANT LOCATION
            </span>
            <address className="not-italic text-sm font-bold text-neutral-900 leading-snug">
              Aurora Fine Arts Press Complex, Bamunimaidam, Guwahati, Assam 781021
            </address>
          </div>
        </div>
      </div>

      {/* Bottom Bar (Sub-Footer) */}
      <div
        data-testid="footer-bottom-bar"
        className="border-t-2 border-black flex flex-col md:flex-row justify-between items-center gap-2 px-8 md:px-12 pt-4 pb-20 bg-black text-white text-xs md:text-sm font-bold tracking-widest uppercase text-center md:text-left"
      >
        <span>
          © {new Date().getFullYear()} AURORA FINE ARTS. ALL RIGHTS RESERVED.
        </span>
        <span>ENGINEERED IN GUWAHATI.</span>
      </div>
    </footer>
  );
}
