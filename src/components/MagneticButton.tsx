"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import Link from "next/link";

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

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!elementRef.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } =
      elementRef.current.getBoundingClientRect();
    const x = (clientX - (left + width / 2)) * 0.3;
    const y = (clientY - (top + height / 2)) * 0.3;

    gsap.to(elementRef.current, {
      x,
      y,
      duration: 1,
      ease: "power3.out",
    });
  };

  const handleMouseLeave = () => {
    if (!elementRef.current) return;
    gsap.to(elementRef.current, {
      x: 0,
      y: 0,
      duration: 1,
      ease: "elastic.out(1, 0.3)",
    });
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
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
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
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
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
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={sharedClasses}
    >
      <span className="relative z-10">{children}</span>
    </button>
  );
}
