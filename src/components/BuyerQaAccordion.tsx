import React from "react";
import type { QaItem } from "@/data/geoAndServices";

export default function BuyerQaAccordion({
  items,
}: {
  items: readonly QaItem[];
}) {
  return (
    <div className="flex flex-col gap-3">
      {items.map((item, idx) => (
        <details
          key={item.question}
          open={idx === 0}
          className="group border-2 border-black bg-white shadow-[3px_3px_0_#000] overflow-hidden"
        >
          <summary className="list-none [&::-webkit-details-marker]:hidden cursor-pointer select-none px-4 sm:px-5 py-4 bg-[#F6F5F0] hover:bg-[#FFFBEB] group-open:bg-white group-open:border-b-2 group-open:border-black flex items-center justify-between gap-4 transition-colors">
            <span className="text-sm sm:text-base font-black uppercase tracking-tight text-black leading-snug">
              {item.question}
            </span>
            <span
              aria-hidden="true"
              className="w-8 h-8 shrink-0 border-2 border-black bg-white group-open:bg-[#111114] group-open:text-white text-black font-mono text-base font-black flex items-center justify-center transition-colors"
            >
              <span className="group-open:hidden">+</span>
              <span className="hidden group-open:inline">-</span>
            </span>
          </summary>
          <div className="px-4 sm:px-5 py-4 bg-white">
            <p className="text-sm sm:text-base font-medium text-neutral-800 leading-relaxed">
              {item.answer}
            </p>
          </div>
        </details>
      ))}
    </div>
  );
}
