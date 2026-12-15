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
      "hover:bg-[#00B7EB] active:bg-[#00B7EB] hover:text-black active:text-black",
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
  {
    label: "CONTACT",
    href: "/contact",
    hoverTextClass: "hover:text-[#00B7EB]",
    activeUnderlineClass:
      "underline decoration-[3px] underline-offset-8 decoration-[#00B7EB]",
    dotClass: "bg-[#00B7EB]",
    mobileHoverClass:
      "hover:bg-[#00B7EB] active:bg-[#00B7EB] hover:text-black active:text-black",
    mobileActiveClass: "bg-[#00B7EB]/15 text-black",
  },
];

const MOBILE_DRAWER_ITEMS: NavItem[] = [
  ...PRIMARY_NAV_ITEMS,
  {
    label: "GET A QUOTE",
    href: "/quote",
    hoverTextClass: "hover:text-black",
    activeUnderlineClass:
      "underline decoration-[3px] underline-offset-8 decoration-black",
    dotClass: "bg-black",
    mobileHoverClass:
      "hover:bg-[#00B7EB] active:bg-[#00B7EB] hover:text-black active:text-black",
    mobileActiveClass: "bg-[#FFD700] text-black",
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
  const [openPathname, setOpenPathname] = useState<string | null>(null);
  const isScrolledRef = useRef(false);

  // Automatically closes mobile drawer whenever pathname changes
  const isOpen = openPathname !== null && openPathname === pathname;

  const setIsOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    setOpenPathname((prev) => {
      const currentlyOpen = prev !== null && prev === pathname;
      const target = typeof next === "function" ? next(currentlyOpen) : next;
      return target ? pathname ?? "/" : null;
    });
  };

  // Instant route scroll reset on page change
  useEffect(() => {
    const win = window as unknown as {
      __lenis?: {
        scrollTo: (target: number, options?: { immediate?: boolean }) => void;
      };
    };
    if (win.__lenis && typeof win.__lenis.scrollTo === "function") {
      win.__lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }, [pathname]);

  // Track scroll state (paint-only visual elevation, zero geometry/position switch)
  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 50;
      if (scrolled !== isScrolledRef.current) {
        isScrolledRef.current = scrolled;
        setIsScrolled(scrolled);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Lock body & Lenis scrolling while mobile drawer is open, and close on Escape
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    const win = window as unknown as {
      __lenis?: { stop?: () => void; start?: () => void };
    };

    document.body.style.overflow = "hidden";
    win.__lenis?.stop?.();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenPathname(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      win.__lenis?.start?.();
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const isQuoteActive = isPathActive(pathname, "/quote");

  return (
    <div
      className={`fixed top-0 inset-x-0 z-[110] px-2 sm:px-4 md:px-6 lg:px-8 pt-2 sm:pt-3 md:pt-4 pointer-events-none ${className}`}
    >
      <div className="max-w-[1800px] mx-auto w-full pointer-events-auto">
        <header
          data-testid="global-header"
          data-scrolled={isScrolled ? "true" : "false"}
          className={`w-full border-2 border-black bg-white px-3 sm:px-4 lg:px-6 py-2 md:py-2.5 lg:py-3 transition-[background-color,box-shadow,transform] duration-200 flex items-center justify-between gap-2 sm:gap-4 rounded-none ${
            isScrolled
              ? "shadow-[6px_6px_0px_0px_#000] md:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"
              : "shadow-[4px_4px_0px_0px_#000]"
          }`}
        >
          {/* BRAND LOGO + WORDMARK */}
          <Link
            href="/"
            scroll={true}
            onClick={() => setIsOpen(false)}
            aria-current={pathname === "/" ? "page" : undefined}
            className="flex items-center gap-2 sm:gap-3 group min-w-0 flex-1 md:flex-initial min-h-11"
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
              <span className="font-black text-sm sm:text-base lg:text-xl xl:text-2xl uppercase tracking-tight leading-none text-black group-hover:text-[#00B7EB] transition-colors truncate">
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
            className="hidden md:flex items-center shrink-0"
          >
            <ul className="flex items-center gap-3 lg:gap-5 xl:gap-7 text-xs lg:text-sm xl:text-base font-bold uppercase tracking-wider">
              {PRIMARY_NAV_ITEMS.map((item) => {
                const active = isPathActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      scroll={true}
                      aria-current={active ? "page" : undefined}
                      className={`inline-flex items-center gap-1.5 min-h-11 px-1 transition-colors cursor-pointer whitespace-nowrap ${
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
                  aria-current={isQuoteActive ? "page" : undefined}
                  className="inline-flex items-center justify-center gap-2 min-h-11 border-2 border-black bg-[#FFD700] text-black hover:bg-[#00B7EB] hover:text-black px-3.5 lg:px-4 py-2 font-mono text-xs lg:text-sm font-black uppercase tracking-wider rounded-none shadow-[3px_3px_0_#000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-colors duration-200 whitespace-nowrap"
                >
                  {isQuoteActive && (
                    <span
                      aria-hidden="true"
                      className="inline-block w-2 h-2 border border-black bg-black"
                    />
                  )}
                  <span>GET A QUOTE</span>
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
            className="md:hidden min-h-11 min-w-11 border-2 border-black px-3 py-2 text-xs font-mono font-bold uppercase bg-white text-black hover:bg-black hover:text-white transition-colors duration-200 inline-flex items-center justify-center gap-1.5 shrink-0 cursor-pointer rounded-none shadow-[2px_2px_0px_0px_#000]"
          >
            <span>{isOpen ? "CLOSE" : "MENU"}</span>
            <span aria-hidden="true" className="text-xs leading-none">
              {isOpen ? "×" : "≡"}
            </span>
          </button>
        </header>

        {/* BRUTALIST MOBILE DROPDOWN DRAWER (< 768px) — Anchored directly beneath fixed header */}
        {isOpen && (
          <aside
            id="mobile-brutalist-sidebar"
            aria-label="Mobile Navigation Drawer"
            data-testid="mobile-sidebar"
            className="md:hidden mt-2 w-full border-2 border-black bg-white shadow-[4px_4px_0px_0px_#000] flex flex-col overflow-y-auto max-h-[calc(100dvh-6rem)]"
          >
            <div className="border-b-2 border-black bg-[#F6F5F0] px-4 py-2 flex items-center justify-between shrink-0">
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-neutral-700">
                NAVIGATION
              </span>
              <span className="inline-flex items-center gap-1" aria-hidden="true">
                <span className="w-2 h-2 border border-black bg-[#00B7EB]" />
                <span className="w-2 h-2 border border-black bg-[#EC008C]" />
                <span className="w-2 h-2 border border-black bg-[#FFD700]" />
                <span className="w-2 h-2 border border-black bg-black" />
              </span>
            </div>

            <nav aria-label="Mobile Navigation Links" className="flex flex-col">
              {MOBILE_DRAWER_ITEMS.map((item) => {
                const active = isPathActive(pathname, item.href);
                const isQuoteLink = item.href === "/quote";
                return (
                  <Link
                    key={`${item.label}-${item.href}`}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setIsOpen(false)}
                    className={`mobile-nav-link w-full min-h-11 border-b-2 last:border-b-0 border-black px-4 py-3.5 font-mono text-xs sm:text-sm uppercase tracking-wider flex items-center justify-between transition-colors duration-200 rounded-none ${
                      isQuoteLink
                        ? "bg-[#FFD700] text-black font-black hover:bg-[#00B7EB] active:bg-[#00B7EB] hover:text-black"
                        : active
                          ? `${item.mobileActiveClass} font-black`
                          : `bg-white text-black font-bold ${item.mobileHoverClass}`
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
    </div>
  );
}

export default Navbar;
