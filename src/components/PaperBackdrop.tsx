"use client";

import { useEffect, useRef } from "react";

export default function PaperBackdrop() {
  const blobRef = useRef<HTMLDivElement | null>(null);
  const cyanRef = useRef<HTMLDivElement | null>(null);
  const yellowRef = useRef<HTMLDivElement | null>(null);
  const magentaRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const noReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: no-preference)"
    );

    if (!finePointer.matches || !noReducedMotion.matches) {
      return;
    }

    let rafId = 0;
    let pointerX = 0;
    let pointerY = 0;
    let hasMoved = false;

    const renderFrame = () => {
      rafId = 0;
      const blob = blobRef.current;
      const cyan = cyanRef.current;
      const yellow = yellowRef.current;
      const magenta = magentaRef.current;
      if (!blob || !cyan || !yellow || !magenta) return;

      blob.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0)`;

      if (!hasMoved) {
        hasMoved = true;
        blob.style.opacity = "1";
      }

      const width = window.innerWidth || 1;
      const t = Math.min(1, Math.max(0, pointerX / width));

      let cOpacity = 0;
      let yOpacity = 0;
      let mOpacity = 0;

      if (t <= 0.5) {
        const u = t * 2;
        cOpacity = (1 - u) * 0.055;
        yOpacity = u * 0.06;
      } else {
        const u = (t - 0.5) * 2;
        yOpacity = (1 - u) * 0.06;
        mOpacity = u * 0.045;
      }

      cyan.style.opacity = cOpacity.toFixed(4);
      yellow.style.opacity = yOpacity.toFixed(4);
      magenta.style.opacity = mOpacity.toFixed(4);
    };

    const handlePointerMove = (event: PointerEvent) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (!rafId) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 pointer-events-none overflow-hidden"
    >
      <div
        ref={blobRef}
        className="absolute -top-[340px] -left-[340px] h-[680px] w-[680px] opacity-0 transition-opacity duration-500 ease-out will-change-transform"
      >
        <div
          ref={cyanRef}
          className="absolute inset-0 opacity-0"
          style={{
            background:
              "radial-gradient(circle, rgba(0, 183, 235, 1) 0%, rgba(0, 183, 235, 0) 68%)",
          }}
        />
        <div
          ref={yellowRef}
          className="absolute inset-0 opacity-0"
          style={{
            background:
              "radial-gradient(circle, rgba(255, 215, 0, 1) 0%, rgba(255, 215, 0, 0) 68%)",
          }}
        />
        <div
          ref={magentaRef}
          className="absolute inset-0 opacity-0"
          style={{
            background:
              "radial-gradient(circle, rgba(236, 0, 140, 1) 0%, rgba(236, 0, 140, 0) 68%)",
          }}
        />
      </div>
    </div>
  );
}
