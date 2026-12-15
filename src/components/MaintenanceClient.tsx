"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import MagneticButton from "./MagneticButton";
import { Button } from "@/components/ui/Button";

gsap.registerPlugin(useGSAP);

export default function MaintenanceClient() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Compositor-only transform + opacity entrance (no clipPath or continuous color repaint loops)
        gsap.fromTo(
          ".reveal-text",
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            stagger: 0.12,
            ease: "power3.out",
          }
        );

        gsap.fromTo(
          ".bento-box",
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            delay: 0.2,
            ease: "power3.out",
          }
        );
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set([".reveal-text", ".bento-box"], {
          opacity: 1,
          y: 0,
          clearProps: "transform",
        });
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-white text-black p-4 md:p-8 flex flex-col justify-between overflow-hidden"
    >
      {/* Header Bento */}
      <header className="border-2 border-black p-4 md:p-8 bg-white mb-8 max-w-[1200px] mx-auto w-full reveal-text flex items-center justify-between gap-2 md:gap-4">
        <div className="flex flex-col min-w-0">
          <h1 className="text-xl sm:text-3xl md:text-5xl font-black uppercase tracking-tighter truncate">
            Aurora Fine Arts
          </h1>
          <p className="text-xs sm:text-lg md:text-2xl font-bold uppercase mt-1 md:mt-2 text-neutral-500 truncate">
            Here for all your printing needs.
          </p>
        </div>
        <Button
          href="https://aurora-e-reader-jade.vercel.app/"
          className="shrink-0 text-[10px] md:text-sm !px-3 !py-2 md:!px-8 md:!py-4 whitespace-nowrap"
        >
          E-READER →
        </Button>
      </header>

      {/* Main Status Text */}
      <main className="flex-1 flex flex-col items-center justify-center gap-6 border-2 border-black max-w-[1200px] mx-auto w-full p-6 md:p-10 overflow-hidden mb-8 bg-neutral-50 reveal-text">
        <h2 className="maintenance-text text-[12vw] md:text-[10vw] font-black uppercase tracking-tighter text-center leading-none select-none text-black">
          Under
          <br />
          Maintenance
        </h2>
        <div
          aria-hidden="true"
          className="flex items-center border-2 border-black h-3 w-48 sm:w-64"
        >
          <span className="flex-1 h-full bg-[#00B7EB] border-r-2 border-black" />
          <span className="flex-1 h-full bg-[#E30066] border-r-2 border-black" />
          <span className="flex-1 h-full bg-[#FFD700] border-r-2 border-black" />
          <span className="flex-1 h-full bg-black" />
        </div>
      </main>

      {/* Contact Bento */}
      <footer className="bento-box border-2 border-black p-8 md:p-12 max-w-[1200px] mx-auto w-full flex flex-col md:flex-row justify-between items-center gap-8 bg-white">
        <div className="flex-1">
          <h3 className="text-2xl font-bold uppercase mb-2">Contact Us</h3>
          <p className="text-lg font-medium text-neutral-600 uppercase">
            We are upgrading our systems. Please reach out directly.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          <MagneticButton
            href="mailto:aurorafinearts14@gmail.com"
            className="w-full sm:w-auto hover:bg-[var(--color-print-cyan)] hover:text-black"
          >
            aurorafinearts14@gmail.com
          </MagneticButton>
          <MagneticButton
            href="tel:+917002034353"
            className="w-full sm:w-auto hover:bg-[var(--color-print-magenta)]"
          >
            +91 70020 34353
          </MagneticButton>
        </div>
      </footer>
    </div>
  );
}
