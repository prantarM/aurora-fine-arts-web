"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

export interface MachineryItem {
  _id: string;
  unitCode?: string;
  unitCountBadge?: string;
  name: string;
  machineName: string;
  pressName?: string;
  fileName?: string;
  capacity: string;
  outputLine?: string;
  description?: string;
  technicalSpecs: string[];
  imageUrl?: string;
  placeholderImageUrl?: string;
  has1200?: boolean;
  accentColor?: "#00B7EB" | "#E30066" | "#FFD700";
}

interface MachineryCardProps {
  machine: MachineryItem;
  index: number;
}

const CMYK_THEMES = [
  {
    name: "cyan",
    hex: "#00B7EB",
    badgeBg: "bg-[#00B7EB] text-black",
  },
  {
    name: "magenta",
    hex: "#E30066",
    badgeBg: "bg-[#E30066] text-white",
  },
  {
    name: "yellow",
    hex: "#FFD700",
    badgeBg: "bg-[#FFD700] text-black",
  },
];

export default function MachineryCard({ machine, index }: MachineryCardProps) {
  const theme = CMYK_THEMES[index % CMYK_THEMES.length];
  const displayName =
    machine.name || machine.machineName || machine.pressName || "INDUSTRIAL PRESS UNIT";
  const unitBadge =
    machine.unitCode || `UNIT // ${String(index + 1).padStart(2, "0")}`;
  const displayImage = machine.imageUrl || machine.placeholderImageUrl || "";
  const outputText = machine.outputLine || `OUTPUT: ${machine.capacity}`;
  const outputValue = outputText.replace(/^OUTPUT:\s*/i, "");

  return (
    <article
      className="machinery-card col-span-1 bg-white border-2 border-black p-4 sm:p-6 flex flex-col justify-between h-full min-w-0 [contain:content] group"
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-1.5 pb-3.5 mb-4 border-b-2 border-black">
          <span className="border-2 border-black px-2 sm:px-2.5 py-1 text-[10px] sm:text-[11px] font-mono font-bold uppercase bg-white shrink-0">
            {unitBadge}
          </span>
          <span
            className={`border-2 border-black px-2 sm:px-2.5 py-1 text-[10px] sm:text-[11px] font-mono font-bold uppercase leading-tight break-words max-w-full ${theme.badgeBg}`}
          >
            {machine.unitCountBadge || machine.capacity}
          </span>
        </div>

        <div className="relative w-full aspect-[4/3] border-2 border-black bg-[#EDEDEA] mb-4 sm:mb-5 overflow-hidden [contain:content]">
          <div className="absolute inset-0 w-full h-full smooth-gpu-zoom">
            <Image
              src={displayImage}
              alt={displayName}
              fill
              priority={index === 0}
              decoding={index === 0 ? undefined : "async"}
              quality={82}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover object-center smooth-gpu-filter"
            />
          </div>
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-0 group-hover:opacity-25 group-hover:mix-blend-multiply transition-opacity duration-300 ease-out pointer-events-none"
            style={{ backgroundColor: machine.accentColor || theme.hex }}
          />
        </div>

        <h3 className="text-lg sm:text-xl font-black uppercase tracking-tight leading-tight mb-2 break-words">
          {displayName}
        </h3>

        <p className="text-[11px] sm:text-xs font-mono font-bold uppercase tracking-wider text-neutral-800 mb-2.5">
          SPEC:{" "}
          <span className="underline decoration-2 underline-offset-4">
            {outputValue}
          </span>
        </p>

        {machine.description && (
          <p className="text-xs text-neutral-700 leading-relaxed mb-4 border-l-2 border-black pl-2.5">
            {machine.description}
          </p>
        )}

        <ul
          aria-label={`${displayName} Technical Specifications`}
          className="flex flex-wrap gap-1.5 mb-5"
        >
          {machine.technicalSpecs?.map((spec, specIdx) => (
            <li
              key={`${spec}-${specIdx}`}
              className="border border-black bg-white px-2 py-1 text-[10px] font-mono font-bold uppercase tracking-wide"
            >
              {spec}
            </li>
          ))}
        </ul>
      </div>

      <div className="pt-4 border-t-2 border-black mt-auto">
        <Link
          href={`/quote?machine=${encodeURIComponent(displayName)}`}
          className="block w-full text-center border-2 border-black py-3 px-4 text-xs font-mono font-bold uppercase tracking-wider bg-white text-black group-hover:shadow-[3px_3px_0px_0px_#000] group-hover:translate-x-[-1px] group-hover:translate-y-[-1px] hover:bg-black hover:text-white transition-all duration-300"
        >
          SCHEDULE PRESS RUN
        </Link>
      </div>
    </article>
  );
}


