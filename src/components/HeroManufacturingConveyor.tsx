"use client";

import React, { useEffect, useRef, useState } from "react";

type StageIndex = 0 | 1 | 2;

interface StageMeta {
  id: StageIndex;
  pillText: string;
  dotColor: string;
}

const STAGES: StageMeta[] = [
  {
    id: 0,
    pillText: "[ 01 // CTP PRE-PRESS ]",
    dotColor: "#00B7EB",
  },
  {
    id: 1,
    pillText: "[ 02 // 4-COLOR OFFSET ]",
    dotColor: "#E30066",
  },
  {
    id: 2,
    pillText: "[ 03 // AUTOMATED BINDERY ]",
    dotColor: "#FFD700",
  },
];

export default function HeroManufacturingConveyor() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState<StageIndex>(0);
  const [isInView, setIsInView] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return;
    }

    const reducedMotionMql = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPreference = () => {
      setPrefersReducedMotion(reducedMotionMql.matches);
    };

    syncPreference();

    if (typeof reducedMotionMql.addEventListener === "function") {
      reducedMotionMql.addEventListener("change", syncPreference);
    } else {
      reducedMotionMql.addListener(syncPreference);
    }

    return () => {
      if (typeof reducedMotionMql.removeEventListener === "function") {
        reducedMotionMql.removeEventListener("change", syncPreference);
      } else {
        reducedMotionMql.removeListener(syncPreference);
      }
    };
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsInView(entry.isIntersecting);
        }
      },
      { threshold: 0 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!isInView || prefersReducedMotion) return;

    const interval = window.setInterval(() => {
      if (typeof document !== "undefined" && document.hidden) return;
      setStage((prev) => ((prev + 1) % 3) as StageIndex);
    }, 4000);

    return () => window.clearInterval(interval);
  }, [isInView, prefersReducedMotion]);

  const activeStageMeta = STAGES[stage];
  const isStage0Active = isInView && !prefersReducedMotion && stage === 0;
  const isStage1Active = isInView && !prefersReducedMotion && stage === 1;
  const isStage2Active = isInView && !prefersReducedMotion && stage === 2;
  const stage0PauseClass = isStage0Active ? "" : "[animation-play-state:paused]";
  const stage1PauseClass = isStage1Active ? "" : "[animation-play-state:paused]";
  const stage2PauseClass = isStage2Active ? "" : "[animation-play-state:paused]";

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      data-testid="hero-manufacturing-conveyor"
      data-in-view={isInView ? "true" : "false"}
      className="absolute inset-0 z-0 pointer-events-none overflow-hidden select-none"
    >
      {/* Subtle Architectural Blueprint Grid Base */}
      <div
        className="absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            "linear-gradient(to right, #E2E2DC 1px, transparent 1px), linear-gradient(to bottom, #E2E2DC 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />

      {/* Right-Anchored Minimalist Vector Canvas */}
      <div className="absolute right-0 top-0 bottom-0 w-full lg:w-[68%] opacity-25 sm:opacity-45 lg:opacity-90 transition-opacity duration-500 flex items-center justify-end">
        <div className="relative w-full h-full flex items-center justify-center">
          {/* STAGE 01: MINIMALIST CYAN LASER & HALFTONE GRID (#00B7EB) */}
          <div
            data-testid="hero-stage-0"
            data-animations-paused={isStage0Active ? "false" : "true"}
            className={`absolute inset-0 flex items-center justify-center transition-[opacity,transform] duration-700 ease-in-out motion-reduce:transition-none ${
              stage === 0
                ? "opacity-100 scale-100 translate-y-0"
                : "opacity-0 scale-95 translate-y-2"
            }`}
          >
            <svg
              viewBox="0 0 640 520"
              className="w-full h-full max-w-[680px] max-h-[540px] block"
              fill="none"
            >
              {/* Outer Minimalist Geometric Flatbed Frame & Corner Crop Marks */}
              <path
                d="M 110 110 L 110 80 L 140 80 M 500 80 L 530 80 L 530 110 M 110 410 L 110 440 L 140 440 M 500 440 L 530 440 L 530 410"
                stroke="#111111"
                strokeWidth="2"
              />
              <rect
                x="136"
                y="106"
                width="368"
                height="308"
                stroke="#111111"
                strokeWidth="1.5"
                fill="#FFFFFF"
                fillOpacity="0.6"
              />

              {/* Large Translucent Cyan Optical Circle */}
              <circle
                cx="320"
                cy="260"
                r="118"
                fill="#00B7EB"
                fillOpacity="0.1"
                stroke="#00B7EB"
                strokeWidth="1.5"
              />
              <circle
                cx="320"
                cy="260"
                r="82"
                stroke="#111111"
                strokeWidth="1.5"
                strokeDasharray="6 6"
              />

              {/* Clean Geometric Halftone Dot Matrix */}
              {[200, 240, 280, 320, 360, 400, 440].map((cx) =>
                [160, 200, 240, 280, 320, 360].map((cy) => {
                  const dist = Math.hypot(cx - 320, cy - 260);
                  const r = dist < 95 ? 4.5 : dist < 145 ? 3 : 1.75;
                  const isCyan = (cx + cy) % 80 === 0;
                  return (
                    <circle
                      key={`ht-${cx}-${cy}`}
                      cx={cx}
                      cy={cy}
                      r={r}
                      fill={isCyan ? "#00B7EB" : "#111111"}
                      fillOpacity={dist < 130 ? "0.85" : "0.28"}
                    />
                  );
                })
              )}

              {/* Sweeping Cyan Laser Line & Glowing Focal Ring */}
              <g
                className={`animate-ctp-sweep ${stage0PauseClass}`}
                style={{ animationPlayState: isStage0Active ? "running" : "paused" }}
              >
                <line
                  x1="276"
                  y1="94"
                  x2="276"
                  y2="426"
                  stroke="#00B7EB"
                  strokeWidth="2"
                />
                <circle
                  cx="276"
                  cy="260"
                  r="18"
                  fill="#00B7EB"
                  fillOpacity="0.22"
                  className={`animate-ctp-pulse ${stage0PauseClass}`}
                  style={{ animationPlayState: isStage0Active ? "running" : "paused" }}
                />
                <circle
                  cx="276"
                  cy="260"
                  r="6"
                  fill="#00B7EB"
                  stroke="#111111"
                  strokeWidth="1.5"
                />
              </g>
            </svg>
          </div>

          {/* STAGE 02: MINIMALIST CMYK OFFSET ROLLERS (#00B7EB, #E30066, #FFD700, #111111) */}
          <div
            data-testid="hero-stage-1"
            data-animations-paused={isStage1Active ? "false" : "true"}
            className={`absolute inset-0 flex items-center justify-center transition-[opacity,transform] duration-700 ease-in-out motion-reduce:transition-none ${
              stage === 1
                ? "opacity-100 scale-100 translate-y-0"
                : "opacity-0 scale-95 translate-y-2"
            }`}
          >
            <svg
              viewBox="0 0 640 520"
              className="w-full h-full max-w-[680px] max-h-[540px] block"
              fill="none"
            >
              {/* Continuous Flowing Paper-Wave Curves */}
              <path
                d="M 50 260 C 140 190, 230 330, 320 260 C 410 190, 500 330, 590 260"
                stroke="#111111"
                strokeWidth="2"
              />
              <path
                d="M 50 274 C 140 204, 230 344, 320 274 C 410 204, 500 344, 590 274"
                stroke="#00B7EB"
                strokeWidth="1.5"
                strokeDasharray="8 6"
              />
              <path
                d="M 50 246 C 140 176, 230 316, 320 246 C 410 176, 500 316, 590 246"
                stroke="#E30066"
                strokeWidth="1.5"
                strokeDasharray="8 6"
              />

              {/* Four Minimalist Concentric Architectural CMYK Rollers */}
              {[
                {
                  cx: 155,
                  cy: 215,
                  color: "#00B7EB",
                  fillOp: "0.16",
                  cls: "animate-roller-cw",
                },
                {
                  cx: 265,
                  cy: 305,
                  color: "#E30066",
                  fillOp: "0.14",
                  cls: "animate-roller-ccw",
                },
                {
                  cx: 375,
                  cy: 215,
                  color: "#FFD700",
                  fillOp: "0.22",
                  cls: "animate-roller-cw",
                },
                {
                  cx: 485,
                  cy: 305,
                  color: "#111111",
                  fillOp: "0.08",
                  cls: "animate-roller-ccw",
                },
              ].map((roller, idx) => (
                <g
                  key={`cmyk-roller-${idx}`}
                  className={`${roller.cls} ${stage1PauseClass}`}
                  style={{ animationPlayState: isStage1Active ? "running" : "paused" }}
                >
                  <circle
                    cx={roller.cx}
                    cy={roller.cy}
                    r="64"
                    fill={roller.color}
                    fillOpacity={roller.fillOp}
                    stroke="#111111"
                    strokeWidth="2"
                  />
                  <circle
                    cx={roller.cx}
                    cy={roller.cy}
                    r="42"
                    stroke={roller.color}
                    strokeWidth="2"
                    strokeDasharray="12 8"
                  />
                  <line
                    x1={roller.cx - 56}
                    y1={roller.cy}
                    x2={roller.cx + 56}
                    y2={roller.cy}
                    stroke="#111111"
                    strokeWidth="1.5"
                  />
                  <line
                    x1={roller.cx}
                    y1={roller.cy - 56}
                    x2={roller.cx}
                    y2={roller.cy + 56}
                    stroke="#111111"
                    strokeWidth="1.5"
                  />
                  <circle
                    cx={roller.cx}
                    cy={roller.cy}
                    r="12"
                    fill={roller.color}
                    stroke="#111111"
                    strokeWidth="2"
                  />
                </g>
              ))}
            </svg>
          </div>

          {/* STAGE 03: MINIMALIST PRECISION REGISTRATION & FINISHED STACK (#FFD700 & #111111) */}
          <div
            data-testid="hero-stage-2"
            data-animations-paused={isStage2Active ? "false" : "true"}
            className={`absolute inset-0 flex items-center justify-center transition-[opacity,transform] duration-700 ease-in-out motion-reduce:transition-none ${
              stage === 2
                ? "opacity-100 scale-100 translate-y-0"
                : "opacity-0 scale-95 translate-y-2"
            }`}
          >
            <svg
              viewBox="0 0 640 520"
              className="w-full h-full max-w-[680px] max-h-[540px] block"
              fill="none"
            >
              {/* Swiss-Style Precision Registration Crosshair Ring */}
              <circle
                cx="320"
                cy="260"
                r="150"
                stroke="#111111"
                strokeWidth="1.5"
              />
              <circle
                cx="320"
                cy="260"
                r="116"
                fill="#FFD700"
                fillOpacity="0.16"
                stroke="#111111"
                strokeWidth="1.5"
                className={`animate-ctp-pulse ${stage2PauseClass}`}
                style={{ animationPlayState: isStage2Active ? "running" : "paused" }}
              />
              <line
                x1="130"
                y1="260"
                x2="510"
                y2="260"
                stroke="#111111"
                strokeWidth="1.5"
              />
              <line
                x1="320"
                y1="70"
                x2="320"
                y2="450"
                stroke="#111111"
                strokeWidth="1.5"
              />

              {/* Clean Isometric Stacked Book / Sheet Silhouettes */}
              <g
                className={`animate-bindery-clamp ${stage2PauseClass}`}
                style={{ animationPlayState: isStage2Active ? "running" : "paused" }}
              >
                {[0, 1, 2, 3].map((layer) => {
                  const offsetY = 300 - layer * 24;
                  const accentColors = [
                    "#111111",
                    "#FFD700",
                    "#E30066",
                    "#00B7EB",
                  ];
                  return (
                    <g key={`iso-sheet-${layer}`}>
                      <polygon
                        points={`320,${offsetY - 56} 448,${offsetY} 320,${offsetY + 56} 192,${offsetY}`}
                        fill="#FFFFFF"
                        stroke="#111111"
                        strokeWidth="2"
                      />
                      <polygon
                        points={`192,${offsetY} 320,${offsetY + 56} 320,${offsetY + 68} 192,${offsetY + 12}`}
                        fill={accentColors[layer]}
                        stroke="#111111"
                        strokeWidth="1.5"
                      />
                      <polygon
                        points={`448,${offsetY} 320,${offsetY + 56} 320,${offsetY + 68} 448,${offsetY + 12}`}
                        fill="#FFFFFF"
                        stroke="#111111"
                        strokeWidth="1.5"
                      />
                    </g>
                  );
                })}
              </g>
            </svg>
          </div>
        </div>
      </div>

      {/* Directional Fade Mask Over Left Side for 100% Crisp Text Readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-white/25 lg:from-white lg:via-white/75 lg:to-transparent" />

      {/* Subtle Bottom-Right Auto-Progress Pill (Minimal & Non-Intrusive) */}
      <div className="absolute bottom-6 right-6 sm:bottom-8 sm:right-8 lg:bottom-10 lg:right-12 hidden sm:flex items-center gap-3 z-10">
        <div
          data-testid="hero-stage-pill"
          className="border-2 border-black bg-white/90 px-3 py-1.5 font-mono text-[11px] font-bold tracking-wider uppercase flex items-center gap-2.5 shadow-[3px_3px_0px_0px_#000]"
        >
          <span
            aria-hidden="true"
            className="inline-block w-2.5 h-2.5 border border-black transition-colors duration-500"
            style={{ backgroundColor: activeStageMeta.dotColor }}
          />
          <span>{activeStageMeta.pillText}</span>
        </div>
      </div>
    </div>
  );
}
