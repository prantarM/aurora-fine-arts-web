"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Link from "next/link";

gsap.registerPlugin(useGSAP);

const EXTERNAL_HREF_RE = /^(?:https?:|mailto:|tel:)/i;

export default function MagneticButton({
  children,
  className = "",
  onClick,
  href,
}: {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
}) {
  const elementRef = useRef<HTMLElement | null>(null);
  const cachedCenterRef = useRef<{ centerX: number; centerY: number } | null>(
    null
  );
  const quickXRef = useRef<gsap.QuickToFunc | null>(null);
  const quickYRef = useRef<gsap.QuickToFunc | null>(null);
  const returnTweenRef = useRef<gsap.core.Tween | null>(null);
  const enabledRef = useRef(false);

  const { contextSafe } = useGSAP(
    () => {
      const el = elementRef.current;
      if (!el) return;

      const mm = gsap.matchMedia();

      mm.add(
        "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
        () => {
          enabledRef.current = true;
          quickXRef.current = gsap.quickTo(el, "x", {
            duration: 0.4,
            ease: "power3.out",
          });
          quickYRef.current = gsap.quickTo(el, "y", {
            duration: 0.4,
            ease: "power3.out",
          });

          return () => {
            enabledRef.current = false;
            returnTweenRef.current?.kill();
            returnTweenRef.current = null;
            quickXRef.current = null;
            quickYRef.current = null;
            cachedCenterRef.current = null;
          };
        }
      );

      mm.add("(hover: none), (prefers-reduced-motion: reduce)", () => {
        enabledRef.current = false;
        returnTweenRef.current?.kill();
        returnTweenRef.current = null;
        quickXRef.current = null;
        quickYRef.current = null;
        cachedCenterRef.current = null;
        gsap.set(el, { clearProps: "x,y,transform" });
      });

      return () => mm.revert();
    },
    { scope: elementRef }
  );

  const cacheUntransformedCenter = () => {
    const el = elementRef.current;
    if (!el) return null;
    const rect = el.getBoundingClientRect();
    const currentX = Number(gsap.getProperty(el, "x")) || 0;
    const currentY = Number(gsap.getProperty(el, "y")) || 0;
    const center = {
      centerX: rect.left - currentX + rect.width / 2,
      centerY: rect.top - currentY + rect.height / 2,
    };
    cachedCenterRef.current = center;
    return center;
  };

  const handlePointerEnter = (e: React.PointerEvent) => {
    if (!enabledRef.current || e.pointerType === "touch") return;

    if (returnTweenRef.current) {
      returnTweenRef.current.kill();
      returnTweenRef.current = null;
      quickXRef.current?.tween.invalidate();
      quickYRef.current?.tween.invalidate();
    }

    cacheUntransformedCenter();
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!enabledRef.current || e.pointerType === "touch") return;

    const cached = cachedCenterRef.current ?? cacheUntransformedCenter();
    if (!cached) return;

    const x = (e.clientX - cached.centerX) * 0.3;
    const y = (e.clientY - cached.centerY) * 0.3;

    quickXRef.current?.(x);
    quickYRef.current?.(y);
  };

  const handlePointerLeave = () => {
    cachedCenterRef.current = null;
    if (!enabledRef.current || !elementRef.current) return;

    const el = elementRef.current;
    quickXRef.current?.tween.pause();
    quickYRef.current?.tween.pause();
    returnTweenRef.current?.kill();
    contextSafe(() => {
      returnTweenRef.current = gsap.to(el, {
        x: 0,
        y: 0,
        duration: 0.7,
        ease: "elastic.out(1, 0.3)",
      });
    })();
  };

  const sharedClasses = `relative inline-flex items-center justify-center min-h-[44px] min-w-[44px] px-6 py-3 border-2 border-black font-bold uppercase transition-colors duration-300 bg-white text-black hover:text-white cursor-pointer ${className}`;

  if (href) {
    if (EXTERNAL_HREF_RE.test(href)) {
      return (
        <a
          ref={(el) => {
            elementRef.current = el;
          }}
          href={href}
          onPointerEnter={handlePointerEnter}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          onClick={onClick}
          className={sharedClasses}
        >
          <span className="relative z-10">{children}</span>
        </a>
      );
    }

    return (
      <Link
        ref={(el) => {
          elementRef.current = el;
        }}
        href={href}
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onClick={onClick}
        className={sharedClasses}
      >
        <span className="relative z-10">{children}</span>
      </Link>
    );
  }

  return (
    <button
      ref={(el) => {
        elementRef.current = el;
      }}
      type="button"
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={onClick}
      className={sharedClasses}
    >
      <span className="relative z-10">{children}</span>
    </button>
  );
}
