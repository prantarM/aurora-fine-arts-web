"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export interface NavbarProps {
  className?: string;
}

interface NavItem {
  label: string;
  href: string;
  hoverTextClass: string;
  activeUnderlineClass: string;
  dotClass: string;
  mobileHoverClass: string;
  mobileActiveClass: string;
}

const PRIMARY_NAV_ITEMS: NavItem[] = [
  {
    label: "ABOUT",
    href: "/about",
    hoverTextClass: "hover:text-[#00B7EB]",
    activeUnderlineClass:
      "underline decoration-[3px] underline-offset-8 decoration-[#00B7EB]",
    dotClass: "bg-[#00B7EB]",
    mobileHoverClass:
      "hover:bg-[#00B7EB] active:bg-[#00B7EB] hover:text-white active:text-white",
    mobileActiveClass: "bg-[#00B7EB]/15 text-black",
  },
  {
    label: "SERVICES",
    href: "/services",
    hoverTextClass: "hover:text-[#E30066]",
    activeUnderlineClass:
      "underline decoration-[3px] underline-offset-8 decoration-[#E30066]",
    dotClass: "bg-[#E30066]",
    mobileHoverClass:
      "hover:bg-[#E30066] active:bg-[#E30066] hover:text-white active:text-white",
    mobileActiveClass: "bg-[#E30066]/15 text-black",
  },
  {
    label: "MACHINERY",
    href: "/machinery",
    hoverTextClass: "hover:text-[#FFD700]",
    activeUnderlineClass:
      "underline decoration-[3px] underline-offset-8 decoration-[#FFD700]",
    dotClass: "bg-[#FFD700]",
    mobileHoverClass:
      "hover:bg-[#FFD700] active:bg-[#FFD700] hover:text-black active:text-black",
    mobileActiveClass: "bg-[#FFD700]/25 text-black",
  },
];

const MOBILE_DRAWER_ITEMS = [
  ...PRIMARY_NAV_ITEMS,
  {
    label: "CONTACT",
    href: "/quote",
    hoverTextClass: "hover:text-[#00B7EB]",
    activeUnderlineClass:
      "underline decoration-[3px] underline-offset-8 decoration-[#00B7EB]",
    dotClass: "bg-[#00B7EB]",
    mobileHoverClass:
      "hover:bg-[#00B7EB] active:bg-[#00B7EB] hover:text-white active:text-white",
    mobileActiveClass: "bg-[#00B7EB]/15 text-black",
  },
  {
    label: "GET A QUOTE",
    href: "/quote",
    hoverTextClass: "hover:text-[#E30066]",
    activeUnderlineClass:
      "underline decoration-[3px] underline-offset-8 decoration-[#E30066]",
    dotClass: "bg-[#E30066]",
    mobileHoverClass:
      "hover:bg-[#E30066] active:bg-[#E30066] hover:text-white active:text-white",
    mobileActiveClass: "bg-[#E30066]/15 text-black",
  },
];

function isPathActive(pathname: string | null, href: string): boolean {
  if (!pathname) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar({ className = "" }: NavbarProps) {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [headerHeight, setHeaderHeight] = useState<number>(0);

  const isScrolledRef = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  // Instant route scroll reset on page change
  useEffect(() => {
    setIsOpen(false);
    const win = window as unknown as {
      __lenis?: { scrollTo: (target: number, options?: { immediate?: boolean }) => void };
    };
    if (win.__lenis && typeof win.__lenis.scrollTo === "function") {
      win.__lenis.scrollTo(0, { immediate: true });
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  // Measure height and track scroll for floating header without layout shift
  useEffect(() => {
    const measureHeight = () => {
      if (headerRef.current && window.scrollY <= 50) {
        setHeaderHeight(headerRef.current.offsetHeight);
      }
    };

    const handleScroll = () => {
      const scrolled = window.scrollY > 50;
      if (scrolled !== isScrolledRef.current) {
        if (!isScrolledRef.current && scrolled && headerRef.current) {
          setHeaderHeight(headerRef.current.offsetHeight);
        }
        isScrolledRef.current = scrolled;
        setIsScrolled(scrolled);
      }
    };

    measureHeight();
    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", measureHeight, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", measureHeight);
    };
  }, []);

  // Close mobile drawer on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const isContactActive =
    isPathActive(pathname, "/contact") || isPathActive(pathname, "/quote");

  return (
    <div
      ref={containerRef}
      className={`relative z-[110] ${className}`}
      style={{
        minHeight:
          isScrolled && headerHeight > 0 ? `${headerHeight}px` : undefined,
      }}
    >
      <header
        ref={headerRef}
        data-testid="global-header"
        data-scrolled={isScrolled ? "true" : "false"}
        className={
          isScrolled
            ? "fixed top-4 left-1/2 -translate-x-1/2 w-[95%] max-w-[1800px] z-[110] border-2 border-black bg-white px-4 py-3 md:px-6 md:py-4 shadow-[4px_4px_0px_0px_#000] md:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all duration-300 flex items-center justify-between gap-3 sm:gap-4 rounded-none"
            : "relative z-[110] w-full border-2 border-black bg-white px-4 py-3 md:px-6 md:py-4 shadow-[4px_4px_0px_0px_#000] transition-all duration-300 flex items-center justify-between gap-3 sm:gap-4 rounded-none"
        }
      >
        {/* BRAND LOGO + WORDMARK */}
        <Link
          href="/"
          scroll={true}
          onClick={() => setIsOpen(false)}
          aria-current={pathname === "/" ? "page" : undefined}
          className="flex items-center gap-2.5 sm:gap-3 group min-w-0 shrink-0"
        >
          <div className="relative w-7 h-7 sm:w-10 sm:h-10 flex-shrink-0 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo.svg"
              alt="Aurora Fine Arts"
              width={40}
              height={24}
              decoding="async"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-black text-sm sm:text-lg md:text-xl lg:text-2xl uppercase tracking-tight leading-none text-black group-hover:text-[#00B7EB] transition-colors truncate">
              AURORA FINE ARTS
            </span>
            <span className="font-mono text-[10px] sm:text-xs text-neutral-600 tracking-wider uppercase leading-tight mt-0.5 truncate">
              BAMUNIMAIDAM, GUWAHATI
            </span>
          </div>
        </Link>

        {/* DESKTOP NAVIGATION (md: & lg:) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center"
        >
          <ul className="flex items-center gap-6 lg:gap-8 text-sm lg:text-base font-bold uppercase tracking-wider">
            {PRIMARY_NAV_ITEMS.map((item) => {
              const active = isPathActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    scroll={true}
                    aria-current={active ? "page" : undefined}
                    className={`inline-flex items-center gap-2 py-1 transition-colors cursor-pointer ${
                      item.hoverTextClass
                    } ${active ? `${item.activeUnderlineClass} font-black` : ""}`}
                  >
                    {active && (
                      <span
                        aria-hidden="true"
                        className={`inline-block w-2 h-2 border border-black ${item.dotClass}`}
                      />
                    )}
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
            <li>
              <Link
                href="/quote"
                scroll={true}
                aria-current={isContactActive ? "page" : undefined}
                className={`inline-flex items-center gap-2 border-2 border-black px-4 py-2 font-mono text-xs lg:text-sm font-bold uppercase tracking-wider rounded-none shadow-[2px_2px_0px_0px_#000] transition-colors duration-200 ${
                  isContactActive
                    ? "bg-[#00B7EB] text-white"
                    : "bg-white text-black hover:bg-[#00B7EB] hover:text-white"
                }`}
              >
                {isContactActive && (
                  <span
                    aria-hidden="true"
                    className="inline-block w-2 h-2 border border-black bg-white"
                  />
                )}
                <span>CONTACT</span>
              </Link>
            </li>
          </ul>
        </nav>

        {/* MOBILE MENU TOGGLE BUTTON (< 768px) */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-brutalist-sidebar"
          data-testid="mobile-menu-toggle"
          className="md:hidden border-2 border-black px-2.5 py-1 text-xs font-mono font-bold uppercase bg-white text-black hover:bg-black hover:text-white transition-colors duration-200 inline-flex items-center justify-center gap-1.5 shrink-0 cursor-pointer rounded-none shadow-[2px_2px_0px_0px_#000]"
        >
          <span>{isOpen ? "CLOSE" : "MENU"}</span>
          <span aria-hidden="true" className="text-xs leading-none">
            {isOpen ? "×" : "≡"}
          </span>
        </button>
      </header>

      {/* BRUTALIST MOBILE DROPDOWN DRAWER (< 768px) */}
      {isOpen && (
        <aside
          id="mobile-brutalist-sidebar"
          aria-label="Mobile Navigation Drawer"
          data-testid="mobile-sidebar"
          className={
            isScrolled
              ? "md:hidden fixed top-[68px] left-1/2 -translate-x-1/2 w-[95%] max-w-[1800px] z-[109] border-2 border-black bg-white shadow-[4px_4px_0px_0px_#000] flex flex-col overflow-hidden"
              : "md:hidden w-full border-2 border-t-0 border-black bg-white shadow-[4px_4px_0px_0px_#000] flex flex-col overflow-hidden"
          }
        >
          <div className="border-b-2 border-black bg-neutral-100 px-4 py-2 flex items-center justify-between">
            <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-neutral-600">
              INDEX // NAVIGATION
            </span>
            <span className="font-mono text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 border border-black bg-white">
              CMYK
            </span>
          </div>

          <nav aria-label="Mobile Navigation Links" className="flex flex-col">
            {MOBILE_DRAWER_ITEMS.map((item) => {
              const active = isPathActive(pathname, item.href);
              return (
                <Link
                  key={`${item.label}-${item.href}`}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setIsOpen(false)}
                  className={`mobile-nav-link w-full border-b-2 last:border-b-0 border-black px-4 py-3.5 font-mono text-xs sm:text-sm font-bold uppercase tracking-wider flex items-center justify-between transition-colors duration-200 rounded-none ${
                    active
                      ? `${item.mobileActiveClass} font-black`
                      : `bg-white text-black ${item.mobileHoverClass}`
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <span
                      aria-hidden="true"
                      className={`inline-block w-2.5 h-2.5 shrink-0 border border-black ${item.dotClass}`}
                    />
                    <span
                      className={`truncate ${
                        active ? "underline decoration-2 underline-offset-4" : ""
                      }`}
                    >
                      {item.label}
                    </span>
                  </span>
                  <span aria-hidden="true" className="font-mono text-xs font-bold shrink-0">
                    &rarr;
                  </span>
                </Link>
              );
            })}
          </nav>
        </aside>
      )}
    </div>
  );
}

export default Navbar;
