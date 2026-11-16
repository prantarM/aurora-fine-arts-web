import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { groq } from "next-sanity";
import { client } from "@/sanity/lib/client";
import FlowingPaperBackground from "@/components/FlowingPaperBackground";
import { type MachineryItem } from "@/components/MachineryCard";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/Button";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Machinery Inventory | Aurora Fine Arts",
  description:
    "Explore our high-speed industrial offset, digital, prepress, and bindery machinery inventory in Bamunimaidam, Guwahati.",
};

const getMachineryImagePath = (fileName: string) =>
  `/Aurora Machinery/${fileName}`;

export const MACHINERY_GROQ_QUERY = groq`*[_type == "machinery"] | order(_createdAt asc) {
  _id,
  "name": coalesce(machineName, pressName),
  "machineName": coalesce(machineName, pressName),
  capacity,
  technicalSpecs,
  "imageUrl": coalesce(image.asset->url, placeholderImage.asset->url)
}`;

export const MACHINERY_INVENTORY: MachineryItem[] = [
  {
    _id: "unit-01",
    unitCode: "UNIT // 01",
    unitCountBadge: "[ 01 UNIT // FLAGSHIP 4-COLOUR ]",
    name: "KOMORI LITHRONE GL-437 (GL37)",
    machineName: "KOMORI LITHRONE GL-437 (GL37)",
    fileName: "10 OFFSET PRESS KOMORI Lithrone GL 437.webp",
    capacity: "[ 01 UNIT // FLAGSHIP 4-COLOUR ]",
    outputLine: 'OUTPUT: 1 NO. 37" (A1+) 4-COLOUR // 15,000 S/HR',
    description:
      "1 No. Brand-new 37-inch (A1+) 4-Colour Sheetfed Offset Press integrated with PCC software and CIP4 automated ink-zone presetting.",
    technicalSpecs: [
      "1 NO. 37-INCH (A1+) PRESS",
      "PCC SOFTWARE INTEGRATED",
      "CIP4 AUTO INK-ZONE PRESET",
      "640 × 940 MM MAX SHEET",
    ],
    imageUrl: getMachineryImagePath("10 OFFSET PRESS KOMORI Lithrone GL 437.webp"),
    accentColor: "#00B7EB",
  },
  {
    _id: "unit-02",
    unitCode: "UNIT // 02",
    unitCountBadge: "[ 02 UNITS // FULLY CPC 4-COLOUR ]",
    name: "KOMORI ENTHRONE 429",
    machineName: "KOMORI ENTHRONE 429",
    fileName: "03  OFFSET PRESS Komori Enthrone - 429.webp",
    capacity: "[ 02 UNITS // FULLY CPC 4-COLOUR ]",
    outputLine: 'OUTPUT: 2 NOS. 29" 4-COLOUR // 26,000 S/HR COMBINED',
    description:
      "2 Nos. 29-inch 4-Colour Sheetfed Offset Presses with full CPC console control, PCC software, and CIP4 prepress link.",
    technicalSpecs: [
      "2 NOS. 29-INCH 4-COLOUR",
      "FULL CPC CONSOLE CONTROL",
      "PCC SOFTWARE + CIP4 LINK",
      "530 × 750 MM FORMAT",
    ],
    imageUrl: getMachineryImagePath("03  OFFSET PRESS Komori Enthrone - 429.webp"),
    accentColor: "#E30066",
  },
  {
    _id: "unit-03",
    unitCode: "UNIT // 03",
    unitCountBadge: "[ 03 x 4-HI + 02 MONO UNITS ]",
    name: "WEB OFFSET DIVISION (4-HI & MONO UNITS)",
    machineName: "WEB OFFSET DIVISION (4-HI & MONO UNITS)",
    fileName: "04  OFFSET PRESS 4Hi Web Offset.webp",
    capacity: "[ 03 x 4-HI + 02 MONO UNITS ]",
    outputLine: "OUTPUT: 3 NOS. 4-HI + 2 NOS. MONO WEB PRESSES",
    description:
      "3 Nos. 4-Hi Web Offset Presses + 2 Nos. Mono Web Offset Units housed within our 18,000 sq. ft. Bamunimaidam industrial footprint for high-circulation textbooks and periodicals.",
    technicalSpecs: [
      "3 NOS. 4-HI WEB PRESSES",
      "2 NOS. MONO WEB UNITS",
      "BAMUNIMAIDAM BULK PLANT",
      "TEXTBOOKS & PERIODICALS",
    ],
    imageUrl: getMachineryImagePath("04  OFFSET PRESS 4Hi Web Offset.webp"),
    accentColor: "#FFD700",
  },
  {
    _id: "unit-04",
    unitCode: "UNIT // 04",
    unitCountBadge: "[ 02 SAKURAI D/DEMY + 01 HEIDELBERG ]",
    name: "SAKURAI & HEIDELBERG SINGLE-COLOUR FLEET",
    machineName: "SAKURAI & HEIDELBERG SINGLE-COLOUR FLEET",
    fileName: "05  OFFSET PRESS Sakurai SCol D-Demy.webp",
    capacity: "[ 02 SAKURAI D/DEMY + 01 HEIDELBERG ]",
    outputLine: "OUTPUT: 2 NOS. SAKURAI D/DEMY + 1 NO. HEIDELBERG",
    description:
      "2 Nos. Double Demy (D/Demy) Sakurai Single-Colour Offset Presses and 1 No. Heidelberg Single-Colour Press for specialized monochrome, institutional forms, and book blocks.",
    technicalSpecs: [
      "2 NOS. D/DEMY SAKURAI",
      "1 NO. HEIDELBERG S/COLOUR",
      "INSTITUTIONAL FORMS",
      "MONOCHROME BOOK BLOCKS",
    ],
    imageUrl: getMachineryImagePath("05  OFFSET PRESS Sakurai SCol D-Demy.webp"),
    accentColor: "#00B7EB",
  },
  {
    _id: "unit-05",
    unitCode: "UNIT // 05",
    unitCountBadge: "[ 01 UNIT // SHORT-RUN DIGITAL ]",
    name: "KONICA MINOLTA C1060 DIGITAL PRESS",
    machineName: "KONICA MINOLTA C1060 DIGITAL PRESS",
    fileName: "11  DIGITAL PRESS Konica Minolta Digital Press.webp",
    capacity: "[ 01 UNIT // SHORT-RUN DIGITAL ]",
    outputLine: "OUTPUT: 1 NO. BIZHUB PRESS C1060 // SHORT-RUN",
    description:
      "1 No. Konica Minolta Bizhub Press C1060 colour digital production press for rapid short-run commercial jobs and variable data printing.",
    technicalSpecs: [
      "1 NO. BIZHUB PRESS C1060",
      "SHORT-RUN COMMERCIAL",
      "VARIABLE DATA PRINTING",
      "UP TO 300+ GSM MEDIA",
    ],
    imageUrl: getMachineryImagePath("11  DIGITAL PRESS Konica Minolta Digital Press.webp"),
    accentColor: "#E30066",
  },
  {
    _id: "unit-06",
    unitCode: "UNIT // 06",
    unitCountBadge: "[ 02 CTP UNITS + 02 PROCESSORS + 01 AUTO PLATESETTER ]",
    name: "THERMOSTAR T9 THERMAL CTP PRE-PRESS",
    machineName: "THERMOSTAR T9 THERMAL CTP PRE-PRESS",
    fileName: "01  PRE-PRESS Thermostar CTP.webp",
    capacity: "[ 02 CTP UNITS + 02 PROCESSORS + 01 AUTO PLATESETTER ]",
    outputLine: "OUTPUT: 2 NOS. T9 CTP + 2 PROCESSORS + 1 AUTO PLATESETTER",
    description:
      "2 Nos. TechNova Thermostar T9 Thermal CTP systems with 2 Nos. inline plate processors, 1 No. Auto Platesetter, and CIP4 software for automatic ink-zone presetting.",
    technicalSpecs: [
      "2 NOS. THERMOSTAR T9 CTP",
      "2 NOS. INLINE PROCESSORS",
      "1 NO. AUTO PLATESETTER",
      "CIP4 INK-ZONE PRESETTING",
    ],
    imageUrl: getMachineryImagePath("01  PRE-PRESS Thermostar CTP.webp"),
    accentColor: "#FFD700",
  },
  {
    _id: "unit-07",
    unitCode: "UNIT // 07",
    unitCountBadge: "[ 03 POLAR 92 EM + 01 FUJI AUTO + HPM FLEET ]",
    name: "POLAR 92 EM, FUJI & HPM PROGRAMMABLE CUTTING LINE",
    machineName: "POLAR 92 EM, FUJI & HPM PROGRAMMABLE CUTTING LINE",
    fileName: "07  BINDERY 3 Knife Trimmer.webp",
    capacity: "[ 03 POLAR 92 EM + 01 FUJI AUTO + HPM FLEET ]",
    outputLine: "OUTPUT: 3 NOS. POLAR 92 EM + 1 NO. FUJI AUTO + HPM",
    description:
      "3 Nos. Polar 92 EM high-speed programmable guillotines, 1 No. Fuji Auto Digital paper cutter, and HPM/SPM precision cutting machines.",
    technicalSpecs: [
      "3 NOS. POLAR 92 EM",
      "1 NO. FUJI AUTO DIGITAL",
      "HPM / SPM CUTTER FLEET",
      "PROGRAMMABLE TRIMMING",
    ],
    imageUrl: getMachineryImagePath("07  BINDERY 3 Knife Trimmer.webp"),
    accentColor: "#00B7EB",
  },
  {
    _id: "unit-08",
    unitCode: "UNIT // 08",
    unitCountBadge: "[ 02 x 6-CLAMP WELBOUND + SINGLE-CLAMP UNITS ]",
    name: "WELBOUND AUTOMATED PERFECT BINDING LINE",
    machineName: "WELBOUND AUTOMATED PERFECT BINDING LINE",
    fileName: "06  BINDERY 6 & 1 Clamp Perfect binder.webp",
    capacity: "[ 02 x 6-CLAMP WELBOUND + SINGLE-CLAMP UNITS ]",
    outputLine: "OUTPUT: 2 NOS. 6-CLAMP WELBOUND + SINGLE-CLAMP BINDERS",
    description:
      "2 Nos. 6-Clamp Welbound high-speed perfect binders plus multiple single-clamp perfect binders for bulk textbooks, annual reports, and trade paperbacks.",
    technicalSpecs: [
      "2 NOS. 6-CLAMP WELBOUND",
      "SINGLE-CLAMP PERFECT BINDERS",
      "SPINE MILLING & NOTCHING",
      "BULK TEXTBOOK BINDERY",
    ],
    imageUrl: getMachineryImagePath("06  BINDERY 6 & 1 Clamp Perfect binder.webp"),
    accentColor: "#E30066",
  },
  {
    _id: "unit-09",
    unitCode: "UNIT // 09",
    unitCountBadge: "[ 02 HY-TEK LAMINATORS + 01 UV COATER ]",
    name: "HY-TEK LAMINATION & UV DRIP-OFF COATING SUITE",
    machineName: "HY-TEK LAMINATION & UV DRIP-OFF COATING SUITE",
    fileName: "02  PRE-PRESS Technova Violet CTP.webp",
    capacity: "[ 02 HY-TEK LAMINATORS + 01 UV COATER ]",
    outputLine: "OUTPUT: 2 NOS. HY-TEK LAMINATORS + 1 NO. UV COATER",
    description:
      "2 Nos. Hy-Tek Print Laminators + 1 No. UV Coater with Drip-Off Effect for high-speed thermal/cold film lamination and textured spot-UV finishing.",
    technicalSpecs: [
      "2 NOS. HY-TEK LAMINATORS",
      "1 NO. UV DRIP-OFF COATER",
      "SPOT & TEXTURED UV",
      "GLOSS & MATTE THERMAL",
    ],
    imageUrl: getMachineryImagePath("02  PRE-PRESS Technova Violet CTP.webp"),
    accentColor: "#FFD700",
  },
  {
    _id: "unit-10",
    unitCode: "UNIT // 10",
    unitCountBadge: "[ 02 UNITS // IMPORTED AUTO FOLDERS ]",
    name: "IMPORTED AUTO PAPER FOLDING LINE",
    machineName: "IMPORTED AUTO PAPER FOLDING LINE",
    fileName: "08  BINDERY Auto Paper Folding.webp",
    capacity: "[ 02 UNITS // IMPORTED AUTO FOLDERS ]",
    outputLine: "OUTPUT: 2 NOS. IMPORTED AUTO PAPER FOLDERS",
    description:
      "2 Nos. Imported Auto Paper Folders engineered for precision 8, 16, and 32-page signature folding, commercial brochures, and high-volume book sections.",
    technicalSpecs: [
      "2 NOS. IMPORTED FOLDERS",
      "8 / 16 / 32-PAGE SIGNATURES",
      "BUCKLE + KNIFE FOLDING",
      "HIGH-SPEED SUCTION FEED",
    ],
    imageUrl: getMachineryImagePath("08  BINDERY Auto Paper Folding.webp"),
    accentColor: "#00B7EB",
  },
  {
    _id: "unit-11",
    unitCode: "UNIT // 11",
    unitCountBadge: "[ 01 COMPLETE LINE // CASE MAKER ]",
    name: "HARDCOVER CASE MAKER & BOOKBINDING LINE",
    machineName: "HARDCOVER CASE MAKER & BOOKBINDING LINE",
    fileName: "09  BINDERY Hard case binder.webp",
    capacity: "[ 01 COMPLETE LINE // CASE MAKER ]",
    outputLine: "OUTPUT: 1 COMPLETE HARDCOVER CASE MAKER & BINDING LINE",
    description:
      "1 Complete Hardcover Case Maker & Hardboard Bookbinding Line coupled with 1 No. Autoprint Auto Creaser with Numbering and industrial Die-Punching machines.",
    technicalSpecs: [
      "1 HARDCOVER CASE MAKER LINE",
      "HARDBOARD BOOKBINDING",
      "1 NO. AUTOPRINT CREASER",
      "INDUSTRIAL DIE-PUNCHING",
    ],
    imageUrl: getMachineryImagePath("09  BINDERY Hard case binder.webp"),
    accentColor: "#E30066",
  },
];

interface AuxiliaryInfrastructureItem {
  code: string;
  metric: string;
  badgeClass: string;
  title: string;
  description: string;
  pills: string[];
}

const AUXILIARY_INFRASTRUCTURE: AuxiliaryInfrastructureItem[] = [
  {
    code: "FIN // 01",
    metric: "02 LAMINATORS + 01 UV",
    badgeClass: "bg-[#00B7EB] text-black",
    title: "LAMINATION & UV COATING",
    description:
      "2 Nos. Hy-Tek Print Laminators + 1 No. UV Coater with Drip-Off Effect for inline thermal lamination, spot UV, and textured surface finishes.",
    pills: ["2 NOS. HY-TEK LAMINATORS", "1 NO. DRIP-OFF UV COATER"],
  },
  {
    code: "FIN // 02",
    metric: "02 FOLDERS + 01 CASE LINE",
    badgeClass: "bg-[#E30066] text-white",
    title: "FOLDING & CASE-MAKING",
    description:
      "2 Nos. Imported Auto Paper Folders + 1 Complete Hardcover Case Maker & Hardboard Bookbinding Line for archival and commercial book production.",
    pills: ["2 NOS. IMPORTED FOLDERS", "1 HARDCOVER CASE MAKER"],
  },
  {
    code: "FIN // 03",
    metric: "01 CREASER + DIE-PUNCH",
    badgeClass: "bg-[#FFD700] text-black",
    title: "CREASING, NUMBERING & DIE-PUNCHING",
    description:
      "1 No. Autoprint Auto Creaser with Numbering + industrial Die-Punching machines for precision creasing, sequential numbering, and die-cut converting.",
    pills: ["1 NO. AUTOPRINT CREASER", "INDUSTRIAL DIE-PUNCHING"],
  },
  {
    code: "FIN // 04",
    metric: "03 POLAR + 02 WELBOUND",
    badgeClass: "bg-[#00B7EB] text-black",
    title: "CUTTING & 6-CLAMP BINDERY",
    description:
      "3 Nos. Polar 92 EM programmable guillotines, 1 No. Fuji Auto Digital cutter, HPM cutters, and 2 Nos. 6-Clamp Welbound + single-clamp perfect binders.",
    pills: ["3 NOS. POLAR 92 EM", "2 NOS. 6-CLAMP WELBOUND"],
  },
];

const getAccentBadgeClasses = (accentColor?: string, index = 0) => {
  if (accentColor === "#E30066") return "bg-[#E30066] text-white";
  if (accentColor === "#FFD700") return "bg-[#FFD700] text-black";
  if (accentColor === "#00B7EB") return "bg-[#00B7EB] text-black";
  const cycle = [
    "bg-[#00B7EB] text-black",
    "bg-[#E30066] text-white",
    "bg-[#FFD700] text-black",
  ];
  return cycle[index % cycle.length];
};

async function getMachineryInventory(): Promise<MachineryItem[]> {
  try {
    const data = await client.fetch<MachineryItem[]>(MACHINERY_GROQ_QUERY);
    if (Array.isArray(data) && data.length === 11) {
      return MACHINERY_INVENTORY.map((verifiedItem, idx) => ({
        ...data[idx],
        ...verifiedItem,
        imageUrl: verifiedItem.imageUrl || data[idx]?.imageUrl,
      }));
    }
  } catch (error) {
    console.warn("Sanity fetch fallback triggered for /machinery:", error);
  }
  return MACHINERY_INVENTORY;
}

export default async function MachineryPage() {
  const machinery = await getMachineryInventory();
  const flagshipMachine = machinery[0] || MACHINERY_INVENTORY[0];
  const standardMachines = machinery.slice(1);

  return (
    <main className="relative isolate min-h-screen text-black p-2 sm:p-4 md:p-6 lg:p-8 overflow-x-hidden font-sans">
      {/* Phase 4.1: Absolute z-index: -10 Flowing Paper Background Engine */}
      <FlowingPaperBackground />

      <div className="relative z-10 max-w-[1800px] mx-auto flex flex-col gap-6 md:gap-8">
        {/* Global Navigation Header */}
        <Navbar />

        {/* Top Navigation & Bento Header */}
        <header className="bg-white border-2 border-black rounded-none p-5 sm:p-8 md:p-12 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
          <div className="min-w-0">
            <Link
              href="/"
              className="inline-flex items-center min-h-[44px] text-xs sm:text-sm md:text-base font-bold uppercase tracking-widest border-2 border-black px-3 sm:px-4 py-2 mb-4 bg-white hover:bg-black hover:text-white transition-colors duration-300 rounded-none"
            >
              &larr; Aurora Fine Arts // Index
            </Link>
            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black uppercase tracking-tighter leading-none break-words">
              Machinery Inventory
            </h1>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full lg:w-auto">
            <Link href="/services" className="w-full sm:w-auto">
              <Button variant="accent-cyan" className="w-full sm:w-auto rounded-none min-h-[44px]">
                View Services
              </Button>
            </Link>
            <Link href="/quote" className="w-full sm:w-auto">
              <Button variant="accent-magenta" className="w-full sm:w-auto rounded-none min-h-[44px]">
                Instant Quote
              </Button>
            </Link>
          </div>
        </header>

        {/* Industrial Telemetry Bar */}
        <section
          aria-label="Press Floor Telemetry"
          className="bg-black gap-[2px] border-2 border-black grid grid-cols-1 md:grid-cols-3 rounded-none"
        >
          <div className="bg-white p-4 sm:p-6 flex flex-col justify-between min-w-0">
            <span className="font-mono text-[10px] sm:text-xs font-bold uppercase tracking-widest text-neutral-600 mb-1.5">
              01 // INDUSTRIAL FOOTPRINT
            </span>
            <p className="text-2xl sm:text-4xl md:text-5xl font-black uppercase tracking-tighter leading-none">
              18,000 SQ. FT.
            </p>
          </div>
          <div className="bg-white p-4 sm:p-6 flex flex-col justify-between min-w-0">
            <span className="font-mono text-[10px] sm:text-xs font-bold uppercase tracking-widest text-neutral-600 mb-1.5">
              02 // 4-COLOUR &amp; WEB FLEET
            </span>
            <p className="text-2xl sm:text-4xl md:text-5xl font-black uppercase tracking-tighter leading-none">
              3 KOMORI + 3 4-HI
            </p>
          </div>
          <div className="bg-white p-4 sm:p-6 flex flex-col justify-between min-w-0">
            <span className="font-mono text-[10px] sm:text-xs font-bold uppercase tracking-widest text-neutral-600 mb-1.5">
              03 // PRE-PRESS &amp; INK CONTROL
            </span>
            <p className="text-2xl sm:text-4xl md:text-5xl font-black uppercase tracking-tighter leading-none">
              CIP4 + PCC LINK
            </p>
          </div>
        </section>

        {/* 11-Unit Symmetrical Bento Grid (Flagship 2-Col + 10 Standard 1-Col = 12 Grid Cells) */}
        <section
          aria-label="Industrial Printing Presses"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          {/* UNIT // 01 — KOMORI LITHRONE GL-437 (GL37) (Responsive 2-Column Flagship Card) */}
          <article className="col-span-1 md:col-span-2 lg:col-span-2 bg-white border-2 border-black p-4 sm:p-6 flex flex-col justify-between h-full min-w-0 [contain:content] group">
            {/* Top Badge Bar */}
            <div className="border-b-2 border-black pb-3.5 mb-4 sm:pb-4 sm:mb-5 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                <span className="border-2 border-black px-2 sm:px-2.5 py-1 text-[10px] sm:text-[11px] font-mono font-bold uppercase bg-white">
                  UNIT // 01
                </span>
                <span className="border-2 border-black px-2 sm:px-2.5 py-1 text-[10px] sm:text-[11px] font-mono font-bold uppercase bg-[#FFD700] text-black">
                  [ 01 UNIT // FLAGSHIP 4-COLOUR ]
                </span>
              </div>
              <span className="border-2 border-black px-2 sm:px-2.5 py-1 text-[10px] sm:text-[11px] font-mono font-bold uppercase bg-[#00B7EB] text-black">
                PCC + CIP4 LINKED
              </span>
            </div>

            {/* Responsive Split Body */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 items-stretch flex-1">
              {/* Image Column */}
              <div className="md:col-span-7 flex flex-col">
                <div className="relative w-full aspect-[4/3] md:h-full border-2 border-black bg-[#EDEDEA] overflow-hidden [contain:content]">
                  <div className="absolute inset-0 w-full h-full smooth-gpu-zoom">
                    <Image
                      src={
                        flagshipMachine.imageUrl ||
                        "/Aurora Machinery/10 OFFSET PRESS KOMORI Lithrone GL 437.webp"
                      }
                      alt={flagshipMachine.name}
                      fill
                      priority
                      quality={82}
                      sizes="(max-width: 768px) 100vw, 66vw"
                      className="object-cover object-center smooth-gpu-filter"
                    />
                  </div>
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 opacity-0 group-hover:opacity-25 group-hover:mix-blend-multiply transition-opacity duration-300 ease-out pointer-events-none"
                    style={{
                      backgroundColor: flagshipMachine.accentColor || "#00B7EB",
                    }}
                  />
                  <span className="absolute bottom-3 left-3 z-10 border-2 border-black bg-white px-2.5 py-1 text-[10px] font-mono font-bold uppercase tracking-wider shadow-[2px_2px_0px_0px_#000]">
                    1 NO. 37&quot; A1+ FLAGSHIP PRESS
                  </span>
                </div>
              </div>

              {/* Telemetry & Specs Column */}
              <div className="md:col-span-5 flex flex-col justify-between min-w-0">
                <div>
                  <p className="text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-widest text-neutral-500 mb-1">
                    A1+ 37-INCH SHEETFED OFFSET
                  </p>
                  <h2 className="text-xl sm:text-2xl lg:text-3xl font-black uppercase tracking-tight leading-tight mb-2 break-words">
                    KOMORI LITHRONE GL-437 (GL37)
                  </h2>
                  <p className="text-[11px] sm:text-xs font-mono font-bold uppercase tracking-wider text-neutral-800 mb-3">
                    UNIT COUNT:{" "}
                    <span className="underline decoration-2 underline-offset-4">
                      1 NO. 37&quot; (A1+) 4-COLOUR // 15,000 S/HR
                    </span>
                  </p>
                  <p className="text-xs text-neutral-700 leading-relaxed mb-4 border-l-2 border-black pl-3">
                    {flagshipMachine.description}
                  </p>

                  {/* Responsive 2x2 Telemetry Sub-Grid */}
                  <div className="grid grid-cols-2 gap-2 mb-4">
                    <div className="border border-black bg-[#F8F8F6] p-2 min-w-0">
                      <span className="text-[9px] font-mono uppercase text-neutral-500 block">
                        UNIT COUNT
                      </span>
                      <span className="text-[11px] sm:text-xs font-mono font-bold block truncate">
                        01 NO. (37&quot; A1+)
                      </span>
                    </div>
                    <div className="border border-black bg-[#F8F8F6] p-2 min-w-0">
                      <span className="text-[9px] font-mono uppercase text-neutral-500 block">
                        MAX SHEET SIZE
                      </span>
                      <span className="text-[11px] sm:text-xs font-mono font-bold block truncate">
                        640 × 940 MM
                      </span>
                    </div>
                    <div className="border border-black bg-[#F8F8F6] p-2 min-w-0">
                      <span className="text-[9px] font-mono uppercase text-neutral-500 block">
                        INK PRESETTING
                      </span>
                      <span className="text-[11px] sm:text-xs font-mono font-bold block truncate">
                        PCC + CIP4 LINK
                      </span>
                    </div>
                    <div className="border border-black bg-[#F8F8F6] p-2 min-w-0">
                      <span className="text-[9px] font-mono uppercase text-neutral-500 block">
                        CONFIGURATION
                      </span>
                      <span className="text-[11px] sm:text-xs font-mono font-bold block truncate">
                        4-COLOUR SHEETFED
                      </span>
                    </div>
                  </div>

                  {/* Spec Pills */}
                  <ul
                    aria-label="KOMORI LITHRONE GL-437 (GL37) Technical Specifications"
                    className="flex flex-wrap gap-1.5 mb-5"
                  >
                    {flagshipMachine.technicalSpecs.map((spec) => (
                      <li
                        key={spec}
                        className="border border-black bg-white px-2 py-1 text-[10px] font-mono font-bold uppercase tracking-wide"
                      >
                        {spec}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom CTA */}
                <div className="pt-4 border-t-2 border-black mt-auto">
                  <Link
                    href={`/quote?machine=${encodeURIComponent("KOMORI LITHRONE GL-437 (GL37)")}`}
                    className="block w-full text-center border-2 border-black py-3 px-4 text-xs font-mono font-bold uppercase tracking-wider bg-white text-black group-hover:shadow-[3px_3px_0px_0px_#000] group-hover:translate-x-[-1px] group-hover:translate-y-[-1px] hover:bg-black hover:text-white transition-all duration-300"
                  >
                    SCHEDULE PRESS RUN
                  </Link>
                </div>
              </div>
            </div>
          </article>

          {/* UNITS // 02 THROUGH 11 — Standard 1-Column Cards */}
          {standardMachines.map((machine, idx) => {
            const unitIndex = idx + 1;
            const unitCode =
              machine.unitCode || `UNIT // ${String(unitIndex + 1).padStart(2, "0")}`;
            const displayName = machine.name || machine.machineName;
            const outputText = machine.outputLine || `OUTPUT: ${machine.capacity}`;
            const outputValue = outputText.replace(/^OUTPUT:\s*/i, "");
            const badgeClass = getAccentBadgeClasses(machine.accentColor, unitIndex);
            const cmykHexCycle = ["#00B7EB", "#E30066", "#FFD700"];
            const accentHex =
              machine.accentColor || cmykHexCycle[unitIndex % cmykHexCycle.length];

            return (
              <article
                key={machine._id || `${displayName}-${unitIndex}`}
                className="col-span-1 bg-white border-2 border-black p-4 sm:p-6 flex flex-col justify-between h-full min-w-0 [contain:content] group"
              >
                <div>
                  {/* Top Badge Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-1.5 pb-3.5 mb-4 border-b-2 border-black">
                    <span className="border-2 border-black px-2 sm:px-2.5 py-1 text-[10px] sm:text-[11px] font-mono font-bold uppercase bg-white shrink-0">
                      {unitCode}
                    </span>
                    <span
                      className={`border-2 border-black px-2 sm:px-2.5 py-1 text-[10px] sm:text-[11px] font-mono font-bold uppercase leading-tight break-words max-w-full ${badgeClass}`}
                    >
                      {machine.unitCountBadge || machine.capacity}
                    </span>
                  </div>

                  {/* 4:3 Image Wrapper */}
                  <div className="relative w-full aspect-[4/3] border-2 border-black bg-[#EDEDEA] mb-4 sm:mb-5 overflow-hidden [contain:content]">
                    <div className="absolute inset-0 w-full h-full smooth-gpu-zoom">
                      <Image
                        src={machine.imageUrl || ""}
                        alt={displayName}
                        fill
                        priority={unitIndex === 1}
                        decoding={unitIndex === 1 ? undefined : "async"}
                        quality={82}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover object-center smooth-gpu-filter"
                      />
                    </div>
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 opacity-0 group-hover:opacity-25 group-hover:mix-blend-multiply transition-opacity duration-300 ease-out pointer-events-none"
                      style={{ backgroundColor: accentHex }}
                    />
                  </div>

                  {/* Title & Output */}
                  <h2 className="text-lg sm:text-xl font-black uppercase tracking-tight leading-tight mb-2 break-words">
                    {displayName}
                  </h2>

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

                  {/* Spec Pills */}
                  <ul
                    aria-label={`${displayName} Technical Specifications`}
                    className="flex flex-wrap gap-1.5 mb-5"
                  >
                    {machine.technicalSpecs.map((spec, specIdx) => (
                      <li
                        key={`${spec}-${specIdx}`}
                        className="border border-black bg-white px-2 py-1 text-[10px] font-mono font-bold uppercase tracking-wide"
                      >
                        {spec}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom CTA */}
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
          })}
        </section>

        {/* Supporting Plant Infrastructure 4-Card Bento Ledger */}
        <section
          aria-label="Supporting Plant Infrastructure"
          className="border-2 border-black bg-white"
        >
          <div className="border-b-2 border-black p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#F8F8F6]">
            <div>
              <span className="inline-block border-2 border-black bg-white px-2.5 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider mb-1.5">
                PLANT ECOSYSTEM // BAMUNIMAIDAM, GUWAHATI
              </span>
              <h2 className="text-lg sm:text-2xl font-black uppercase tracking-tight leading-tight">
                POST-PRESS FINISHING, FOLDING, UV &amp; CASE-MAKING SUITE
              </h2>
            </div>
            <span className="self-start sm:self-auto border-2 border-black bg-[#FFD700] text-black px-3 py-1 text-[10px] sm:text-xs font-mono font-bold uppercase tracking-wider whitespace-nowrap">
              100% IN-HOUSE BINDERY
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 bg-black gap-[2px]">
            {AUXILIARY_INFRASTRUCTURE.map((aux) => (
              <article
                key={aux.code}
                className="bg-white p-4 sm:p-6 flex flex-col justify-between h-full min-w-0"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-neutral-300">
                    <span
                      className={`border border-black px-2 py-0.5 text-[10px] font-mono font-bold uppercase ${aux.badgeClass}`}
                    >
                      {aux.code}
                    </span>
                    <span className="text-[10px] font-mono font-bold uppercase text-neutral-600">
                      {aux.metric}
                    </span>
                  </div>
                  <h3 className="text-sm sm:text-base font-black uppercase tracking-tight mb-1.5">
                    {aux.title}
                  </h3>
                  <p className="text-xs text-neutral-700 leading-relaxed mb-4">
                    {aux.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5 mt-auto">
                  {aux.pills.map((pill) => (
                    <span
                      key={pill}
                      className="border border-black bg-[#F8F8F6] px-2 py-0.5 text-[10px] font-mono font-bold uppercase"
                    >
                      {pill}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Footer Bento Block */}
        <footer className="bg-white border-2 border-black rounded-none p-5 sm:p-8 md:p-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h2 className="text-2xl md:text-4xl font-black uppercase tracking-tighter mb-2">
              Ready to Lock Your Press Sheet?
            </h2>
            <p className="text-sm sm:text-base md:text-lg font-medium max-w-2xl">
              2 Nos. TechNova Thermostar T9 thermal CTP systems with CIP4 ink-zone presetting, 1 No. Komori Lithrone GL-437 (37&quot;), 2 Nos. Komori Enthrone 429, 3 Nos. 4-Hi web offset presses, and 2 Nos. 6-Clamp Welbound bindery lines operating within our 18,000 sq. ft. industrial footprint in Bamunimaidam, Guwahati.
            </p>
          </div>
          <Link href="/quote" className="w-full md:w-auto">
            <Button variant="accent-yellow" className="w-full md:w-auto rounded-none min-h-[44px]">
              Configure Production Run
            </Button>
          </Link>
        </footer>
      </div>
    </main>
  );
}


