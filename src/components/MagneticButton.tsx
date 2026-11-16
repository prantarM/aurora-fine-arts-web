"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import Link from "next/link";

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
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!buttonRef.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = buttonRef.current.getBoundingClientRect();
    const x = (clientX - (left + width / 2)) * 0.3;
    const y = (clientY - (top + height / 2)) * 0.3;

    gsap.to(buttonRef.current, {
      x,
      y,
      duration: 1,
      ease: "power3.out",
    });
  };

  const handleMouseLeave = () => {
    if (!buttonRef.current) return;
    gsap.to(buttonRef.current, {
      x: 0,
      y: 0,
      duration: 1,
      ease: "elastic.out(1, 0.3)",
    });
  };

  const buttonElement = (
    <button
      ref={buttonRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={`relative inline-flex items-center justify-center px-6 py-3 border-2 border-black font-bold uppercase transition-colors duration-300 bg-white text-black hover:text-white cursor-pointer ${className}`}
    >
      <span className="relative z-10">{children}</span>
    </button>
  );

  if (href) {
    return (
      <Link
        href={href}
        className={className.includes("w-full") ? "block w-full" : "inline-block"}
      >
        {buttonElement}
      </Link>
    );
  }

  return buttonElement;
}
