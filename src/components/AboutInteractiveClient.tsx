"use client";

import React, { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export interface TimelineMilestone {
  year: string;
  title: string;
  code: string;
  cmykChannel: "C" | "M" | "Y" | "K";
  floodBg: string;
  floodText: string;
  surfaceClass: string;
  detail: string;
}

export interface CapabilityCardData {
  id: string;
  indexLabel: string;
  title: string;
  description: string;
  channel: string;
  accentHex: string;
  surfaceClass: string;
  badgeClass: string;
  href: string;
  ctaLabel: string;
  hoverClasses: string;
  badgeHoverClasses: string;
}

export function AboutTimelineClient({
  milestones,
}: {
  milestones: TimelineMilestone[];
}) {
  const timelineWrapperRef = useRef<HTMLDivElement>(null);
  const timelineLineFillRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!timelineWrapperRef.current || !timelineLineFillRef.current) return;

      const lineFill = timelineLineFillRef.current;
      const nodes = gsap.utils.toArray<HTMLElement>(".timeline-node-square");
      const yearBadges = gsap.utils.toArray<HTMLElement>(
        ".timeline-year-badge"
      );

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set(lineFill, {
          scaleY: 0,
          transformOrigin: "top center",
          force3D: false,
        });
        gsap.set(nodes, {
          backgroundColor: "#FFFFFF",
          color: "#000000",
        });
        gsap.set(yearBadges, {
          backgroundColor: "#FFFFFF",
          color: "#000000",
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: timelineWrapperRef.current,
            start: "top 75%",
            end: "bottom 65%",
            scrub: 0.35,
          },
        });

        tl.to(
          lineFill,
          {
            scaleY: 1,
            ease: "none",
            duration: 1,
            force3D: false,
          },
          0
        );

        const thresholds = [0.02, 0.25, 0.5, 0.75, 0.94];

        milestones.forEach((milestone, index) => {
          const atTime =
            thresholds[index] ?? index / Math.max(milestones.length, 1);
          const nodeEl = nodes[index];
          const badgeEl = yearBadges[index];

          if (nodeEl) {
            tl.to(
              nodeEl,
              {
                backgroundColor: milestone.floodBg,
                color: milestone.floodText,
                duration: 0.08,
                ease: "power3.out",
              },
              atTime
            );
          }

          if (badgeEl) {
            tl.to(
              badgeEl,
              {
                backgroundColor: milestone.floodBg,
                color: milestone.floodText,
                duration: 0.08,
                ease: "power4.out",
              },
              atTime
            );
          }
        });
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(lineFill, {
          scaleY: 1,
          transformOrigin: "top center",
          force3D: false,
        });

        milestones.forEach((milestone, index) => {
          const nodeEl = nodes[index];
          const badgeEl = yearBadges[index];

          if (nodeEl) {
            gsap.set(nodeEl, {
              backgroundColor: milestone.floodBg,
              color: milestone.floodText,
            });
          }

          if (badgeEl) {
            gsap.set(badgeEl, {
              backgroundColor: milestone.floodBg,
              color: milestone.floodText,
            });
          }
        });
      });

      return () => mm.revert();
    },
    { scope: timelineWrapperRef, dependencies: [milestones] }
  );

  return (
    <div
      ref={timelineWrapperRef}
      data-testid="chronology-timeline"
      className="w-full lg:w-7/12 relative pl-12 sm:pl-16 md:pl-20 py-2"
    >
      {/* Vertical Track Container */}
      <div
        aria-hidden="true"
        className="absolute left-5 sm:left-6 md:left-8 top-0 bottom-0 w-1 bg-black/15 -translate-x-1/2"
      >
        {/* Solid Vertical Black Line animated via GPU-composited scaleY (0 -> 1) */}
        <div
          ref={timelineLineFillRef}
          data-testid="timeline-progress-line"
          className="w-full h-full bg-[#111114] origin-top [transform:scaleY(0)]"
        />
      </div>

      {/* 5 Chronological Nodes */}
      <div className="flex flex-col gap-8 sm:gap-10">
        {milestones.map((item, idx) => (
          <div
            key={item.year}
            data-testid={`timeline-node-${idx}`}
            className="relative flex items-start"
          >
            {/* Geometric Node Square positioned directly on the vertical line */}
            <div
              className="timeline-node-square absolute -left-7 sm:-left-10 md:-left-12 top-6 -translate-x-1/2 w-10 h-10 sm:w-12 sm:h-12 border-2 border-black rounded-none bg-white text-black flex items-center justify-center font-black text-xs sm:text-sm z-10 shadow-[4px_4px_0_#000]"
              aria-hidden="true"
            >
              {item.cmykChannel}
            </div>

            {/* Horizontal Connector Tick */}
            <div
              aria-hidden="true"
              className="absolute -left-2 sm:-left-4 md:-left-6 top-11 w-2 sm:w-4 md:w-6 h-[2px] bg-black"
            />

            {/* Milestone Card with Resting CMYK Top Bar & Subtle Tinted Surface */}
            <article
              className={`timeline-node-content w-full min-w-0 border-2 border-black rounded-none ${item.surfaceClass} shadow-[5px_5px_0_#000] overflow-hidden`}
            >
              <div
                aria-hidden="true"
                className="h-1.5 w-full border-b border-black/15"
                style={{ backgroundColor: item.floodBg }}
              />

              <div className="p-5 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3 mb-4 pb-3 border-b border-black/15">
                  <span className="timeline-year-badge text-lg sm:text-2xl font-black uppercase tracking-tight px-2.5 sm:px-3 py-1 border-2 border-black rounded-none bg-white text-black">
                    {item.year}
                  </span>
                  <span className="font-mono text-[11px] sm:text-xs font-bold uppercase tracking-wider text-neutral-700">
                    {item.code}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight leading-tight text-black mb-2.5 break-words">
                  {item.title}
                </h3>

                <p className="text-sm sm:text-base font-medium text-neutral-800 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            </article>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AboutCapabilitiesClient({
  capabilities,
}: {
  capabilities: CapabilityCardData[];
}) {
  const gridRef = useRef<HTMLDivElement>(null);
  const wrapperRefs = useRef<(HTMLDivElement | null)[]>([]);
  const capabilityCardRefs = useRef<(HTMLElement | null)[]>([]);
  const cachedCentersRef = useRef<
    Array<{ centerX: number; centerY: number } | null>
  >([]);
  const quickXRefs = useRef<Array<gsap.QuickToFunc | null>>([]);
  const quickYRefs = useRef<Array<gsap.QuickToFunc | null>>([]);
  const returnTweensRef = useRef<Array<gsap.core.Tween | null>>([]);
  const tiltEnabledRef = useRef(false);

  const { contextSafe } = useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
        () => {
          tiltEnabledRef.current = true;
          quickXRefs.current = capabilities.map((_, index) => {
            const card = capabilityCardRefs.current[index];
            return card
              ? gsap.quickTo(card, "x", { duration: 0.4, ease: "power3.out" })
              : null;
          });
          quickYRefs.current = capabilities.map((_, index) => {
            const card = capabilityCardRefs.current[index];
            return card
              ? gsap.quickTo(card, "y", { duration: 0.4, ease: "power3.out" })
              : null;
          });

          return () => {
            tiltEnabledRef.current = false;
            returnTweensRef.current.forEach((tween) => tween?.kill());
            returnTweensRef.current = [];
            quickXRefs.current = [];
            quickYRefs.current = [];
            cachedCentersRef.current = [];
          };
        }
      );

      mm.add("(hover: none), (prefers-reduced-motion: reduce)", () => {
        tiltEnabledRef.current = false;
        returnTweensRef.current.forEach((tween) => tween?.kill());
        returnTweensRef.current = [];
        quickXRefs.current = [];
        quickYRefs.current = [];
        cachedCentersRef.current = [];
        capabilityCardRefs.current.forEach((card) => {
          if (card) {
            gsap.set(card, { clearProps: "x,y,transform" });
          }
        });
      });

      return () => mm.revert();
    },
    { scope: gridRef, dependencies: [capabilities] }
  );

  const measureStaticCenter = (index: number) => {
    const wrapper = wrapperRefs.current[index];
    if (!wrapper) return null;
    const rect = wrapper.getBoundingClientRect();
    const center = {
      centerX: rect.left + rect.width / 2,
      centerY: rect.top + rect.height / 2,
    };
    cachedCentersRef.current[index] = center;
    return center;
  };

  const handleCardPointerEnter = (
    e: React.PointerEvent<HTMLDivElement>,
    index: number
  ) => {
    if (!tiltEnabledRef.current || e.pointerType === "touch") return;

    const activeReturn = returnTweensRef.current[index];
    if (activeReturn) {
      activeReturn.kill();
      returnTweensRef.current[index] = null;
      quickXRefs.current[index]?.tween.invalidate();
      quickYRefs.current[index]?.tween.invalidate();
    }

    measureStaticCenter(index);
  };

  const handleCardPointerMove = (
    e: React.PointerEvent<HTMLDivElement>,
    index: number
  ) => {
    if (!tiltEnabledRef.current || e.pointerType === "touch") return;

    const cached =
      cachedCentersRef.current[index] ?? measureStaticCenter(index);
    if (!cached) return;

    const deltaX = (e.clientX - cached.centerX) * 0.12;
    const deltaY = (e.clientY - cached.centerY) * 0.12;

    quickXRefs.current[index]?.(deltaX);
    quickYRefs.current[index]?.(deltaY);
  };

  const handleCardPointerLeave = (index: number) => {
    cachedCentersRef.current[index] = null;
    if (!tiltEnabledRef.current) return;

    const card = capabilityCardRefs.current[index];
    if (!card) return;

    quickXRefs.current[index]?.tween.pause();
    quickYRefs.current[index]?.tween.pause();
    returnTweensRef.current[index]?.kill();
    contextSafe(() => {
      returnTweensRef.current[index] = gsap.to(card, {
        x: 0,
        y: 0,
        duration: 0.7,
        ease: "elastic.out(1, 0.3)",
      });
    })();
  };

  return (
    <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
      {capabilities.map((cap, idx) => (
        <div
          key={cap.id}
          ref={(el) => {
            wrapperRefs.current[idx] = el;
          }}
          onPointerEnter={(e) => handleCardPointerEnter(e, idx)}
          onPointerMove={(e) => handleCardPointerMove(e, idx)}
          onPointerLeave={() => handleCardPointerLeave(idx)}
          className="h-full"
        >
          <article
            ref={(el) => {
              capabilityCardRefs.current[idx] = el;
            }}
            data-testid={`capability-card-${idx}`}
            className={`capability-card group h-full border-2 border-black rounded-none ${cap.surfaceClass} shadow-[5px_5px_0_#000] flex flex-col overflow-hidden transition-shadow duration-200 ${cap.hoverClasses}`}
          >
            {/* Resting 6px CMYK Top Bar */}
            <div
              aria-hidden="true"
              className="h-2 w-full border-b-2 border-black shrink-0"
              style={{ backgroundColor: cap.accentHex }}
            />

            <div className="p-6 sm:p-8 flex flex-col justify-between flex-1 gap-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-black/15">
                  <span
                    className={`font-mono text-xs font-bold uppercase tracking-wider px-2.5 py-1 border border-black ${cap.badgeClass}`}
                  >
                    {cap.indexLabel}
                  </span>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-neutral-700">
                    {cap.channel}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight leading-tight text-black mb-3">
                  {cap.title}
                </h3>

                <p className="text-base font-medium text-neutral-800 leading-relaxed">
                  {cap.description}
                </p>
              </div>

              <div className="pt-4 border-t border-black/15 mt-auto">
                <Link
                  href={cap.href}
                  className="min-h-11 w-full inline-flex items-center justify-between border-2 border-black bg-white/95 text-black hover:bg-[#111114] hover:text-white px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  <span>{cap.ctaLabel}</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </div>
          </article>
        </div>
      ))}
    </div>
  );
}
