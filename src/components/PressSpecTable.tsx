"use client";

import React, { useState } from "react";
import type { PressSpecRow } from "@/data/geoAndServices";

type SpecFilter = "all" | "offset" | "prepress-bindery";

export default function PressSpecTable({
  rows,
}: {
  rows: readonly PressSpecRow[];
}) {
  const [activeFilter, setActiveFilter] = useState<SpecFilter>("all");

  const offsetCount = rows.filter((row) => row.category === "offset").length;
  const prepressCount = rows.filter(
    (row) => row.category === "prepress-bindery"
  ).length;

  const visibleRows =
    activeFilter === "all"
      ? rows
      : rows.filter((row) => row.category === activeFilter);

  const filterButtons: Array<{
    id: SpecFilter;
    label: string;
    activeClass: string;
    inactiveHoverClass: string;
  }> = [
    {
      id: "all",
      label: `ALL (${rows.length})`,
      activeClass: "bg-[#111114] text-white shadow-[2px_2px_0_#000]",
      inactiveHoverClass: "hover:bg-[#F6F5F0]",
    },
    {
      id: "offset",
      label: `OFFSET PRESSES (${offsetCount})`,
      activeClass: "bg-[#00B7EB] text-black shadow-[2px_2px_0_#000]",
      inactiveHoverClass: "hover:bg-[#EBF9FD]",
    },
    {
      id: "prepress-bindery",
      label: `PRE-PRESS & BINDERY (${prepressCount})`,
      activeClass: "bg-[#EC008C] text-white shadow-[2px_2px_0_#000]",
      inactiveHoverClass: "hover:bg-[#FDF0F7]",
    },
  ];

  return (
    <div className="flex flex-col gap-3">
      <div
        role="group"
        aria-label="Filter press specifications"
        className="flex flex-wrap items-center gap-2"
      >
        {filterButtons.map((btn) => {
          const isActive = activeFilter === btn.id;
          return (
            <button
              key={btn.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveFilter(btn.id)}
              className={`min-h-10 px-3 py-1.5 border-2 border-black font-mono text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                isActive
                  ? btn.activeClass
                  : `bg-white text-black ${btn.inactiveHoverClass}`
              }`}
            >
              {btn.label}
            </button>
          );
        })}
      </div>

      <div className="overflow-x-auto border-2 border-black bg-white">
        <table className="w-full min-w-[680px] border-collapse text-left">
          <thead className="bg-[#111114] text-white font-mono text-xs uppercase tracking-wider">
            <tr>
              <th
                scope="col"
                className="p-3.5 border-r border-neutral-700 font-bold"
              >
                Press / Line
              </th>
              <th
                scope="col"
                className="p-3.5 border-r border-neutral-700 font-bold"
              >
                Max Format / Capability
              </th>
              <th
                scope="col"
                className="p-3.5 border-r border-neutral-700 font-bold"
              >
                Typical Substrates / Paper Stocks
              </th>
              <th scope="col" className="p-3.5 font-bold">
                Best-Fit Print Jobs
              </th>
            </tr>
          </thead>
          <tbody className="text-xs sm:text-sm text-neutral-900">
            {visibleRows.map((row) => (
              <tr
                key={row.pressLine}
                className="border-t border-black/20 odd:bg-white even:bg-[#F6F5F0]"
              >
                <th
                  scope="row"
                  className="p-3.5 border-r border-black/15 font-black text-black align-top whitespace-nowrap"
                >
                  {row.pressLine}
                </th>
                <td className="p-3.5 border-r border-black/15 font-medium align-top leading-snug">
                  {row.capability}
                </td>
                <td className="p-3.5 border-r border-black/15 font-medium align-top leading-snug">
                  {row.substrates}
                </td>
                <td className="p-3.5 font-medium align-top leading-snug">
                  {row.bestFitJobs}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
