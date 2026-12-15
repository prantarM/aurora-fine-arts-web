"use client";

import React, { useEffect, useRef, useState } from "react";

export default function ScrollToTop() {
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

  const handleScrollToTop = () => {
    const win = window as unknown as {
      __lenis?: { scrollTo: (target: number) => void };
    };
    if (win.__lenis && typeof win.__lenis.scrollTo === "function") {
      win.__lenis.scrollTo(0);
    } else {
      const prefersReducedMotion =
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    }
  };

  return (
    <button
      type="button"
      onClick={handleScrollToTop}
      aria-label="Scroll to top"
      aria-hidden={!isVisible}
      tabIndex={isVisible ? 0 : -1}
      data-testid="scroll-to-top-btn"
      className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-12 h-12 border-2 border-black rounded-none bg-white text-black hover:bg-[#00B7EB] hover:text-black transition-[opacity,transform,visibility,background-color,color] duration-200 flex items-center justify-center cursor-pointer shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] ${
        isVisible
          ? "opacity-100 translate-y-0 visible pointer-events-auto"
          : "opacity-0 translate-y-3 invisible pointer-events-none"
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
