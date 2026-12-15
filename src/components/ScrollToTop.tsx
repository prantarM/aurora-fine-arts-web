"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export default function ScrollToTop() {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const isVisibleRef = useRef(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const crossedThreshold = window.scrollY > 500;
      if (crossedThreshold !== isVisibleRef.current) {
        isVisibleRef.current = crossedThreshold;
        setIsVisible(crossedThreshold);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useGSAP(
    () => {
      if (!buttonRef.current) return;

      if (isVisible) {
        gsap.to(buttonRef.current, {
          opacity: 1,
          y: 0,
          duration: 0.35,
          ease: "power3.out",
          overwrite: "auto",
        });
      } else {
        gsap.to(buttonRef.current, {
          opacity: 0,
          y: 20,
          duration: 0.3,
          ease: "power3.in",
          overwrite: "auto",
        });
      }
    },
    { dependencies: [isVisible] }
  );

  const handleScrollToTop = () => {
    const win = window as unknown as {
      __lenis?: { scrollTo: (target: number) => void };
    };
    if (win.__lenis && typeof win.__lenis.scrollTo === "function") {
      win.__lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={handleScrollToTop}
      aria-label="Scroll to top"
      aria-hidden={!isVisible}
      tabIndex={isVisible ? 0 : -1}
      data-testid="scroll-to-top-btn"
      style={{ opacity: 0, transform: "translateY(20px)" }}
      className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-12 h-12 border-2 border-black rounded-none bg-white text-black hover:bg-[#00B7EB] hover:text-black transition-colors duration-200 flex items-center justify-center cursor-pointer shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] ${
        isVisible
          ? "visible pointer-events-auto"
          : "invisible pointer-events-none"
      }`}
    >
      <svg
        viewBox="0 0 24 24"
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="square"
        strokeLinejoin="miter"
        aria-hidden="true"
      >
        <path d="M12 19V5" />
        <path d="M5 12L12 5L19 12" />
      </svg>
    </button>
  );
}
