"use client";

import React from "react";
import FlowingPaperBackground from "./FlowingPaperBackground";
import MachineryCard, { type MachineryItem } from "./MachineryCard";

export default function MachineryClient({ machinery }: { machinery: MachineryItem[] }) {
  return (
    <div className="relative isolate min-h-screen text-black p-4 md:p-8 lg:p-12 overflow-x-hidden">
      <FlowingPaperBackground />
      <div className="relative z-10 max-w-[1800px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-flow-row-dense gap-6 md:gap-8">
        {machinery.map((machine, index) => (
          <MachineryCard
            key={machine._id || index}
            machine={machine}
            index={index}
          />
        ))}
      </div>
    </div>
  );
}
