"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/Button";

gsap.registerPlugin(useGSAP);

export default function ContactPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // Left pane reveal
      gsap.fromTo(
        ".left-pane-reveal",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: "power4.out",
          clearProps: "transform,opacity",
        }
      );

      // SVG illustration entrance reveal on load
      gsap.fromTo(
        ".svg-blueprint-panel",
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.12,
          ease: "power4.out",
          clearProps: "transform,opacity",
        }
      );

      // Staggered mechanical slide-in reveal for the right-pane bento boxes
      gsap.fromTo(
        ".contact-bento-item",
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: "power4.out",
          clearProps: "transform,opacity",
        }
      );

      // Continuous mechanical rotation for registration marks & press rollers
      gsap.to(".svg-rotate-cw", {
        rotation: 360,
        duration: 24,
        repeat: -1,
        ease: "none",
        transformOrigin: "50% 50%",
      });

      gsap.to(".svg-rotate-ccw", {
        rotation: -360,
        duration: 18,
        repeat: -1,
        ease: "none",
        transformOrigin: "50% 50%",
      });

      // Continuous mechanical pulse for CMYK halftone & registration rings
      gsap.to(".svg-pulse", {
        scale: 1.08,
        opacity: 0.8,
        duration: 1.8,
        repeat: -1,
        yoyo: true,
        stagger: 0.2,
        ease: "sine.inOut",
        transformOrigin: "50% 50%",
      });
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-white text-black p-2 sm:p-4 md:p-6 lg:p-8 overflow-x-hidden font-sans"
    >
      <div className="max-w-[1800px] mx-auto w-full flex flex-col gap-6 lg:gap-8">
        {/* GLOBAL HOVERING CTA HEADER (No redundant badge) */}
        <Navbar />

        {/* MAIN SPLIT-PANE BENTO ARCHITECTURE (grid-cols-1 lg:grid-cols-12) */}
        <main className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* ================================================================= */}
          {/* LEFT PANE: VISUALS & BRAND (lg:col-span-7)                        */}
          {/* ================================================================= */}
          <section
            aria-label="Brand & Prepress Visuals"
            className="col-span-1 lg:col-span-7 border-2 border-black rounded-none bg-white p-6 sm:p-10 md:p-14 flex flex-col justify-between gap-12 relative overflow-hidden"
          >
            {/* Top Brand Copy — Massive Headline & Subdued Secondary Paragraph */}
            <div>
              <h1 className="left-pane-reveal text-5xl sm:text-6xl md:text-7xl xl:text-8xl font-black uppercase tracking-tighter leading-[0.92] mb-6">
                Let&apos;s build something beautiful together.
              </h1>

              <p className="left-pane-reveal text-sm sm:text-base font-medium text-neutral-500 opacity-75 max-w-xl leading-relaxed">
                From high-volume commercial offset runs and Smyth-sewn fine editions
                to precision structural packaging—connect directly with our master
                press engineers and prepress specialists.
              </p>
            </div>

            {/* Quiet, Ambient Mechanical SVG Illustrations at the Bottom */}
            <div className="mt-auto pt-8 border-t-2 border-neutral-200 grid grid-cols-1 sm:grid-cols-2 gap-4 opacity-60 hover:opacity-90 transition-opacity duration-300">
              {/* SVG Panel 1: Optical Registration Mark */}
              <div className="svg-blueprint-panel border border-neutral-300 rounded-none p-4 bg-neutral-50/60 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <span className="block text-[10px] font-bold uppercase tracking-widest text-neutral-500 mb-1">
                    OPTICAL REGISTER
                  </span>
                  <span className="block text-xs font-bold uppercase tracking-wider text-neutral-600">
                    CMYK 4/4 • ±0.01 MM
                  </span>
                </div>

                <svg
                  viewBox="0 0 220 220"
                  className="w-20 h-20 sm:w-24 sm:h-24 shrink-0 overflow-visible"
                  role="img"
                  aria-label="Animated CMYK Optical Registration Target"
                >
                  <line
                    x1="110"
                    y1="8"
                    x2="110"
                    y2="212"
                    stroke="#000000"
                    strokeWidth="2"
                  />
                  <line
                    x1="8"
                    y1="110"
                    x2="212"
                    y2="110"
                    stroke="#000000"
                    strokeWidth="2"
                  />
                  <g className="svg-rotate-cw">
                    <circle
                      cx="110"
                      cy="110"
                      r="76"
                      fill="none"
                      stroke="#000000"
                      strokeWidth="2"
                      strokeDasharray="12 8"
                    />
                    <path
                      d="M 110 48 A 62 62 0 0 1 172 110 L 154 110 A 44 44 0 0 0 110 66 Z"
                      fill="#00B7EB"
                    />
                    <path
                      d="M 172 110 A 62 62 0 0 1 110 172 L 110 154 A 44 44 0 0 0 154 110 Z"
                      fill="#E30066"
                    />
                    <path
                      d="M 110 172 A 62 62 0 0 1 48 110 L 66 110 A 44 44 0 0 0 110 154 Z"
                      fill="#FFD700"
                    />
                    <path
                      d="M 48 110 A 62 62 0 0 1 110 48 L 110 66 A 44 44 0 0 0 66 110 Z"
                      fill="#000000"
                    />
                  </g>
                  <g className="svg-rotate-ccw">
                    <circle
                      cx="110"
                      cy="110"
                      r="30"
                      fill="#FFFFFF"
                      stroke="#000000"
                      strokeWidth="2"
                    />
                  </g>
                  <circle
                    cx="110"
                    cy="110"
                    r="9"
                    fill="#E30066"
                    className="svg-pulse"
                  />
                </svg>
              </div>

              {/* SVG Panel 2: Paper Feed Rollers & Halftone Screen */}
              <div className="svg-blueprint-panel border border-neutral-300 rounded-none p-4 bg-neutral-50/60 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <span className="block text-[10px] font-bold uppercase tracking-widest text-neutral-500 mb-1">
                    ROLLER &amp; HALFTONE
                  </span>
                  <span className="block text-xs font-bold uppercase tracking-wider text-neutral-600">
                    300 LPI • 16,500 S/HR
                  </span>
                </div>

                <svg
                  viewBox="0 0 240 200"
                  className="w-24 h-20 sm:w-28 sm:h-24 shrink-0 overflow-visible"
                  role="img"
                  aria-label="Animated Offset Press Rollers and Halftone Pattern"
                >
                  <path
                    d="M 12 100 C 60 100, 65 48, 105 48 C 145 48, 140 152, 180 152 L 228 152"
                    fill="none"
                    stroke="#000000"
                    strokeWidth="3.5"
                  />
                  <g className="svg-rotate-cw" style={{ transformOrigin: "82px 62px" }}>
                    <circle
                      cx="82"
                      cy="62"
                      r="30"
                      fill="#FFFFFF"
                      stroke="#000000"
                      strokeWidth="2.5"
                    />
                    <circle cx="82" cy="62" r="18" fill="#00B7EB" />
                    <line x1="82" y1="32" x2="82" y2="92" stroke="#000000" strokeWidth="2" />
                    <line x1="52" y1="62" x2="112" y2="62" stroke="#000000" strokeWidth="2" />
                  </g>
                  <g className="svg-rotate-ccw" style={{ transformOrigin: "136px 134px" }}>
                    <circle
                      cx="136"
                      cy="134"
                      r="34"
                      fill="#FFFFFF"
                      stroke="#000000"
                      strokeWidth="2.5"
                    />
                    <circle cx="136" cy="134" r="20" fill="#FFD700" />
                    <line x1="136" y1="100" x2="136" y2="168" stroke="#000000" strokeWidth="2" />
                    <line x1="102" y1="134" x2="170" y2="134" stroke="#000000" strokeWidth="2" />
                  </g>
                  <g className="svg-pulse">
                    <circle cx="190" cy="48" r="6" fill="#00B7EB" />
                    <circle cx="212" cy="48" r="4.5" fill="#E30066" />
                    <circle cx="190" cy="70" r="4.5" fill="#E30066" />
                    <circle cx="212" cy="70" r="6" fill="#FFD700" />
                  </g>
                </svg>
              </div>
            </div>
          </section>

          {/* ================================================================= */}
          {/* RIGHT PANE: CONTACT BENTO & SECONDARY CTAs (lg:col-span-5)        */}
          {/* ================================================================= */}
          <div className="col-span-1 lg:col-span-5 flex flex-col justify-between gap-6">
            {/* Interactive Contact Cards Grid — Ultra-Minimal Labels & Massive Data */}
            <div className="grid grid-cols-1 gap-6">
              {/* 1. EMAIL CARD — Floods Cyan (#00B7EB) */}
              <a
                href="mailto:aurorafinearts14@gmail.com"
                data-testid="contact-card-email"
                className="contact-bento-item group block border-2 border-black rounded-none p-6 sm:p-8 md:p-10 bg-white text-black transition-colors duration-200 hover:bg-[#00B7EB] hover:text-white"
              >
                <span className="block text-xs font-black uppercase tracking-widest opacity-60 group-hover:opacity-90 mb-3">
                  EMAIL
                </span>
                <p className="text-xl sm:text-2xl md:text-3xl xl:text-4xl font-black tracking-tighter leading-tight break-all">
                  aurorafinearts14@gmail.com
                </p>
              </a>

              {/* 2. PHONE CARD — Floods Magenta (#E30066) */}
              <a
                href="tel:+917002034353"
                data-testid="contact-card-phone"
                className="contact-bento-item group block border-2 border-black rounded-none p-6 sm:p-8 md:p-10 bg-white text-black transition-colors duration-200 hover:bg-[#E30066] hover:text-white"
              >
                <span className="block text-xs font-black uppercase tracking-widest opacity-60 group-hover:opacity-90 mb-3">
                  PHONE
                </span>
                <p className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tighter leading-none">
                  +91 70020 34353
                </p>
              </a>

              {/* 3. ADDRESS CARD — Floods Yellow (#FFD700) */}
              <a
                href="https://maps.google.com/?q=Aurora+Fine+Arts+Press+Complex+Bamunimaidam+Guwahati"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="contact-card-address"
                className="contact-bento-item group block border-2 border-black rounded-none p-6 sm:p-8 md:p-10 bg-white text-black transition-colors duration-200 hover:bg-[#FFD700] hover:text-black"
              >
                <span className="block text-xs font-black uppercase tracking-widest opacity-60 group-hover:opacity-90 mb-3">
                  VISIT US
                </span>
                <p className="text-xl sm:text-2xl md:text-3xl font-black uppercase tracking-tight leading-tight break-words">
                  Aurora Fine Arts Press Complex, Bamunimaidam, Guwahati, Assam 781021
                </p>
              </a>
            </div>

            {/* Secondary CTAs — Two Wide Bento-Box Buttons */}
            <div className="grid grid-cols-1 gap-4">
              <div className="contact-bento-item">
                <Button
                  href="/quote"
                  variant="accent-cyan"
                  className="w-full !py-5 text-base sm:text-lg tracking-wider rounded-none"
                >
                  Request an Instant Quote
                </Button>
              </div>

              <div className="contact-bento-item">
                <Button
                  href="/"
                  variant="secondary"
                  className="w-full !py-5 text-base sm:text-lg tracking-wider rounded-none"
                >
                  Return to Home
                </Button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
