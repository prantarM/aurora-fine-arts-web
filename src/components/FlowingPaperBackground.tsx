"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface PaperSheetConfig {
  id: string;
  top: string;
  right: string;
  width: number;
  height: number;
  initialRotation: number;
  targetRotation: number;
  scrub: number;
  accent: string;
}

const PAPER_SHEETS: PaperSheetConfig[] = [
  {
    id: "sheet-01",
    top: "-8%",
    right: "-5%",
    width: 340,
    height: 460,
    initialRotation: 14,
    targetRotation: -12,
    scrub: 0.35,
    accent: "#00B7EB",
  },
  {
    id: "sheet-02",
    top: "6%",
    right: "12%",
    width: 280,
    height: 380,
    initialRotation: -8,
    targetRotation: 16,
    scrub: 0.55,
    accent: "#E30066",
  },
  {
    id: "sheet-03",
    top: "18%",
    right: "-10%",
    width: 380,
    height: 500,
    initialRotation: 18,
    targetRotation: -15,
    scrub: 0.75,
    accent: "#FFD700",
  },
  {
    id: "sheet-04",
    top: "32%",
    right: "8%",
    width: 300,
    height: 420,
    initialRotation: -12,
    targetRotation: 10,
    scrub: 0.45,
    accent: "#00B7EB",
  },
  {
    id: "sheet-05",
    top: "46%",
    right: "-6%",
    width: 360,
    height: 480,
    initialRotation: 10,
    targetRotation: -18,
    scrub: 0.9,
    accent: "#E30066",
  },
  {
    id: "sheet-06",
    top: "60%",
    right: "15%",
    width: 260,
    height: 360,
    initialRotation: 16,
    targetRotation: -10,
    scrub: 0.65,
    accent: "#FFD700",
  },
  {
    id: "sheet-07",
    top: "74%",
    right: "-4%",
    width: 320,
    height: 440,
    initialRotation: -14,
    targetRotation: 14,
    scrub: 0.5,
    accent: "#00B7EB",
  },
  {
    id: "sheet-08",
    top: "86%",
    right: "10%",
    width: 350,
    height: 470,
    initialRotation: 12,
    targetRotation: -14,
    scrub: 0.8,
    accent: "#E30066",
  },
];

export default function FlowingPaperBackground() {
  const bgRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const sheets = gsap.utils.toArray<SVGSVGElement>(".paper-sheet-svg");
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        sheets.forEach((sheet, i) => {
          const cfg = PAPER_SHEETS[i] || PAPER_SHEETS[0];

          gsap.fromTo(
            sheet,
            {
              x: "25vw",
              y: "-15vh",
              rotation: cfg.initialRotation,
            },
            {
              x: "-100vw",
              y: "100vh",
              rotation: cfg.targetRotation,
              ease: "none",
              force3D: true,
              scrollTrigger: {
                trigger: bgRef.current?.parentElement || document.documentElement,
                start: "top top",
                end: "bottom bottom",
                scrub: cfg.scrub,
              },
            }
          );
        });
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        sheets.forEach((sheet, i) => {
          const cfg = PAPER_SHEETS[i] || PAPER_SHEETS[0];
          gsap.set(sheet, {
            x: 0,
            y: 0,
            rotation: cfg.initialRotation,
          });
        });
      });

      return () => mm.revert();
    },
    { scope: bgRef }
  );

  return (
    <div
      ref={bgRef}
      aria-hidden="true"
      style={{ zIndex: -10 }}
      className="absolute inset-0 -z-10 pointer-events-none overflow-hidden select-none"
    >
      {PAPER_SHEETS.map((sheet) => (
        <svg
          key={sheet.id}
          width={sheet.width}
          height={sheet.height}
          viewBox={`0 0 ${sheet.width} ${sheet.height}`}
          style={{
            top: sheet.top,
            right: sheet.right,
          }}
          className="paper-sheet-svg absolute opacity-25 md:opacity-35"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Drop Offset Registration Shadow Rectangle */}
          <rect
            x="8"
            y="8"
            width={sheet.width - 12}
            height={sheet.height - 12}
            fill="none"
            stroke="#000000"
            strokeWidth="2"
            strokeDasharray="6 6"
          />
          {/* Primary Stark Paper Sheet Rectangle */}
          <rect
            x="2"
            y="2"
            width={sheet.width - 12}
            height={sheet.height - 12}
            fill="#FFFFFF"
            stroke="#000000"
            strokeWidth="2"
          />
          {/* Inner Print Trim / Bleed Guide Rectangle */}
          <rect
            x="20"
            y="20"
            width={sheet.width - 48}
            height={sheet.height - 48}
            fill="none"
            stroke="#000000"
            strokeWidth="1.5"
          />
          {/* CMYK Registration Color Bar */}
          <rect
            x="20"
            y="20"
            width="48"
            height="10"
            fill={sheet.accent}
            stroke="#000000"
            strokeWidth="1.5"
          />
          <rect
            x="74"
            y="20"
            width="24"
            height="10"
            fill="#000000"
          />
        </svg>
      ))}
    </div>
  );
}
