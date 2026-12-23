"use client";

import React, { useEffect, useRef, useState } from "react";

export interface ScrollRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export default function ScrollReveal({
  children,
  delay = 0,
  className = "",
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const revealNow = () => {
      const id = window.requestAnimationFrame(() => setVisible(true));
      return () => window.cancelAnimationFrame(id);
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return revealNow();
    }

    if (typeof IntersectionObserver === "undefined") {
      return revealNow();
    }

    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight + 80) {
      return revealNow();
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { rootMargin: "0px 0px 80px 0px", threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const clampedDelay = Math.min(delay, 120);

  return (
    <div
      ref={ref}
      style={
        !visible && clampedDelay > 0
          ? { transitionDelay: `${clampedDelay}ms` }
          : undefined
      }
      className={`transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:[transform:none] ${
        visible
          ? "opacity-100 [transform:translate3d(0,0,0)]"
          : "opacity-0 [transform:translate3d(0,12px,0)]"
      } ${className}`}
    >
      {children}
    </div>
  );
}
