import type { Metadata } from "next";
import Link from "next/link";
import FlowingPaperBackground from "@/components/FlowingPaperBackground";
import { type MachineryItem } from "@/types/machinery";
import ResponsiveImage from "@/components/ResponsiveImage";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Machinery Inventory",
  description:
    "Explore our industrial pre-press, offset, digital, and bindery machinery fleet at Aurora Fine Arts, Bamunimaidam, Guwahati.",
  alternates: {
    canonical: "/machinery",
  },
  openGraph: {
    title: "Machinery Inventory | Aurora Fine Arts",
    description:
      "Komori Lithrone GL-437, Enthrone 429, 4-Hi web offset, Thermostar T9 CTP, Polar 92 EM, and Welbound 6-clamp bindery fleet.",
    url: "/machinery",
    type: "website",
  },
};

type MachineCategory =
  | "Pre-Press"
  | "Offset Press"
  | "Bindery"
  | "Digital Press";

interface CategoryTheme {
  label: MachineCategory;
  accentHex: string;
  badgeClass: string;
  accentPillClass: string;
}

const CATEGORY_THEMES: Record<MachineCategory, CategoryTheme> = {
  "Pre-Press": {
    label: "Pre-Press",
    accentHex: "#00B7EB",
    badgeClass: "bg-[#00B7EB] text-black",
    accentPillClass: "bg-[#EBF9FD] text-black border-[#00B7EB]",
  },
  "Offset Press": {
    label: "Offset Press",
    accentHex: "#EC008C",
    badgeClass: "bg-[#EC008C] text-white",
    accentPillClass: "bg-[#FDF0F7] text-black border-[#EC008C]",
  },
  Bindery: {
    label: "Bindery",
    accentHex: "#FFD700",
    badgeClass: "bg-[#FFD700] text-black",
    accentPillClass: "bg-[#FFFBEB] text-black border-[#FFD700]",
  },
  "Digital Press": {
    label: "Digital Press",
    accentHex: "#111114",
    badgeClass: "bg-[#111114] text-white",
    accentPillClass: "bg-[#F6F5F0] text-black border-[#111114]",
  },
};

const MACHINE_CATEGORIES: Record<string, MachineCategory> = {
  "unit-01": "Offset Press",
  "unit-02": "Offset Press",
  "unit-03": "Offset Press",
  "unit-04": "Offset Press",
  "unit-05": "Digital Press",
  "unit-06": "Pre-Press",
  "unit-07": "Bindery",
  "unit-08": "Bindery",
  "unit-09": "Bindery",
  "unit-10": "Bindery",
  "unit-11": "Bindery",
};

const getMachineryImagePath = (slug: string) => `/images/machinery/${slug}`;

export const MACHINERY_INVENTORY: MachineryItem[] = [
  {
    _id: "unit-01",
    unitCode: "01",
    unitCountBadge: "1 Unit • Flagship",
    name: "KOMORI LITHRONE GL-437 (GL37)",
    machineName: "KOMORI LITHRONE GL-437 (GL37)",
    alt: "Komori Lithrone GL-437 4-colour A1+ sheetfed offset press operating at Aurora Fine Arts in Guwahati",
    fileName: "10-offset-press-komori-lithrone-gl-437",
    capacity: '1 No. 37" (A1+) 4-Colour Sheetfed Press',
    outputLine: '640 × 940 mm • 15,000 sheets/hr • 4-Colour',
    description:
      "Flagship 37-inch A1+ 4-colour sheetfed press with PCC software and CIP4 automatic ink-zone presetting.",
    technicalSpecs: [
      "640 × 940 MM MAX SHEET",
      "15,000 SHEETS / HR",
      "4-COLOUR • CIP4 + PCC",
    ],
    imageUrl: getMachineryImagePath("10-offset-press-komori-lithrone-gl-437"),
    has1200: true,
  },
  {
    _id: "unit-02",
    unitCode: "02",
    unitCountBadge: "2 Units • CPC",
    name: "KOMORI ENTHRONE 429",
    machineName: "KOMORI ENTHRONE 429",
    alt: "Twin Komori Enthrone 429 4-colour sheetfed offset presses running commercial print jobs in Guwahati",
    fileName: "03-offset-press-komori-enthrone-429",
    capacity: '2 Nos. 29" 4-Colour Sheetfed Presses',
    outputLine: "530 × 750 mm • 26,000 sheets/hr combined",
    description:
      "Twin 29-inch 4-colour sheetfed presses with full CPC console control and CIP4 prepress link.",
    technicalSpecs: [
      "530 × 750 MM FORMAT",
      "26,000 SHEETS / HR",
      "4-COLOUR • TWIN CPC",
    ],
    imageUrl: getMachineryImagePath("03-offset-press-komori-enthrone-429"),
  },
  {
    _id: "unit-03",
    unitCode: "03",
    unitCountBadge: "3 × 4-Hi + 2 Mono",
    name: "WEB OFFSET DIVISION (4-HI & MONO UNITS)",
    machineName: "WEB OFFSET DIVISION (4-HI & MONO UNITS)",
    alt: "4-Hi reel-fed web offset printing line for bulk textbooks and tender jobs at Aurora Fine Arts, Guwahati",
    fileName: "04-offset-press-4hi-web-offset",
    capacity: "3 Nos. 4-Hi + 2 Nos. Mono Web Presses",
    outputLine: "Continuous Reel-Fed • 4-Colour & Mono",
    description:
      "High-volume reel-fed web offset fleet dedicated to bulk textbooks, periodicals, and institutional tenders.",
    technicalSpecs: [
      "REEL-FED CONTINUOUS",
      "3 × 4-HI + 2 MONO",
      "TEXTBOOKS & BULK",
    ],
    imageUrl: getMachineryImagePath("04-offset-press-4hi-web-offset"),
  },
  {
    _id: "unit-04",
    unitCode: "04",
    unitCountBadge: "2 Sakurai + 1 Heidelberg",
    name: "SAKURAI & HEIDELBERG SINGLE-COLOUR FLEET",
    machineName: "SAKURAI & HEIDELBERG SINGLE-COLOUR FLEET",
    alt: "Sakurai and Heidelberg Double Demy single-colour offset presses for book interiors at Aurora Fine Arts in Guwahati",
    fileName: "05-offset-press-sakurai-scol-d-demy",
    capacity: "2 Nos. Double Demy Sakurai + 1 No. Heidelberg",
    outputLine: "Double Demy • Single-Colour Precision",
    description:
      "Dedicated single-colour offset presses built for monochrome book interiors, forms, and institutional print.",
    technicalSpecs: [
      "DOUBLE DEMY FORMAT",
      "3 SINGLE-COLOUR UNITS",
      "MONO BOOK BLOCKS",
    ],
    imageUrl: getMachineryImagePath("05-offset-press-sakurai-scol-d-demy"),
  },
  {
    _id: "unit-05",
    unitCode: "05",
    unitCountBadge: "1 Unit • Short-Run",
    name: "KONICA MINOLTA C1060 DIGITAL PRESS",
    machineName: "KONICA MINOLTA C1060 DIGITAL PRESS",
    alt: "Konica Minolta Bizhub Press C1060 colour digital press for short-run commercial printing in Guwahati",
    fileName: "11-digital-press-konica-minolta",
    capacity: "1 No. Bizhub Press C1060",
    outputLine: "Up to 300+ GSM • Full Colour Digital",
    description:
      "Production colour digital press engineered for rapid short-run commercial jobs and variable data printing.",
    technicalSpecs: [
      "UP TO 300+ GSM MEDIA",
      "FAST SHORT-RUN TURN",
      "CMYK VARIABLE DATA",
    ],
    imageUrl: getMachineryImagePath("11-digital-press-konica-minolta"),
  },
  {
    _id: "unit-06",
    unitCode: "06",
    unitCountBadge: "2 CTP + Auto Platesetter",
    name: "THERMOSTAR T9 THERMAL CTP PRE-PRESS",
    machineName: "THERMOSTAR T9 THERMAL CTP PRE-PRESS",
    alt: "Thermostar T9 thermal CTP platesetter and pre-press processor at Aurora Fine Arts in Bamunimaidam, Guwahati",
    fileName: "01-pre-press-thermostar-ctp",
    capacity: "2 Nos. T9 CTP + 2 Processors + 1 Auto Platesetter",
    outputLine: "Thermal Plate Imaging • CIP4 Ink Presets",
    description:
      "Automated thermal CTP imaging and inline plate processing linked directly to our presses via CIP4.",
    technicalSpecs: [
      "2 × THERMOSTAR T9 CTP",
      "AUTO PLATESETTER",
      "CIP4 INK PRESETS",
    ],
    imageUrl: getMachineryImagePath("01-pre-press-thermostar-ctp"),
    accentColor: "#00B7EB",
  },
  {
    _id: "unit-07",
    unitCode: "07",
    unitCountBadge: "3 Polar + Fuji + HPM",
    name: "POLAR 92 EM, FUJI & HPM CUTTING LINE",
    machineName: "POLAR 92 EM, FUJI & HPM CUTTING LINE",
    alt: "Polar 92 EM programmable guillotine and trimming line in the Aurora Fine Arts bindery in Guwahati",
    fileName: "07-bindery-3-knife-trimmer",
    capacity: "3 Nos. Polar 92 EM + 1 Fuji Auto + HPM Fleet",
    outputLine: "920 mm Programmable Guillotine Trimming",
    description:
      "High-speed programmable guillotines delivering razor-accurate final trimming across sheets and bound books.",
    technicalSpecs: [
      "3 × POLAR 92 EM",
      "FUJI AUTO + HPM",
      "PROGRAMMABLE TRIM",
    ],
    imageUrl: getMachineryImagePath("07-bindery-3-knife-trimmer"),
    accentColor: "#FFD700",
  },
  {
    _id: "unit-08",
    unitCode: "08",
    unitCountBadge: "2 × 6-Clamp + Single",
    name: "WELBOUND AUTOMATED PERFECT BINDING LINE",
    machineName: "WELBOUND AUTOMATED PERFECT BINDING LINE",
    alt: "Welbound 6-clamp automated perfect binding machine binding bulk books at Aurora Fine Arts, Guwahati",
    fileName: "06-bindery-6-1-clamp-perfect-binder",
    capacity: "2 Nos. 6-Clamp Welbound + Single-Clamp Units",
    outputLine: "High-Speed Spine Milling & EVA Gluing",
    description:
      "Automated 6-clamp perfect binders built for durable bulk textbooks, annual reports, and trade paperbacks.",
    technicalSpecs: [
      "2 × 6-CLAMP WELBOUND",
      "SPINE MILL & NOTCH",
      "BULK BOOK BINDING",
    ],
    imageUrl: getMachineryImagePath("06-bindery-6-1-clamp-perfect-binder"),
    accentColor: "#FFD700",
  },
  {
    _id: "unit-09",
    unitCode: "09",
    unitCountBadge: "2 Laminators + 1 UV",
    name: "HY-TEK LAMINATION & UV DRIP-OFF SUITE",
    machineName: "HY-TEK LAMINATION & UV DRIP-OFF SUITE",
    alt: "Hy-Tek thermal lamination and UV drip-off coating equipment inside the finishing floor in Guwahati",
    fileName: "02-pre-press-technova-violet-ctp",
    capacity: "2 Nos. Hy-Tek Laminators + 1 UV Drip-Off Coater",
    outputLine: "Thermal Film + Spot & Textured UV",
    description:
      "Inline thermal lamination and UV drip-off coating for matte, gloss, and tactile luxury cover finishes.",
    technicalSpecs: [
      "2 × HY-TEK LAMINATORS",
      "UV DRIP-OFF COATER",
      "GLOSS & MATTE FILM",
    ],
    imageUrl: getMachineryImagePath("02-pre-press-technova-violet-ctp"),
    accentColor: "#FFD700",
  },
  {
    _id: "unit-10",
    unitCode: "10",
    unitCountBadge: "2 Imported Folders",
    name: "IMPORTED AUTO PAPER FOLDING LINE",
    machineName: "IMPORTED AUTO PAPER FOLDING LINE",
    alt: "Automated suction-fed paper folding machine preparing book signatures at Aurora Fine Arts in Guwahati",
    fileName: "08-bindery-auto-paper-folding",
    capacity: "2 Nos. Imported Auto Paper Folders",
    outputLine: "8, 16 & 32-Page Book Signatures",
    description:
      "High-speed suction-fed folders producing crisp book signatures and multi-fold commercial brochures.",
    technicalSpecs: [
      "8 / 16 / 32-PG FOLDS",
      "2 IMPORTED UNITS",
      "SUCTION FEED",
    ],
    imageUrl: getMachineryImagePath("08-bindery-auto-paper-folding"),
    accentColor: "#FFD700",
  },
  {
    _id: "unit-11",
    unitCode: "11",
    unitCountBadge: "Complete Case Line",
    name: "HARDCOVER CASE MAKER & BOOKBINDING LINE",
    machineName: "HARDCOVER CASE MAKER & BOOKBINDING LINE",
    alt: "Hardcover case-making and Smyth-sewn bookbinding line at Aurora Fine Arts pressroom in Guwahati",
    fileName: "09-bindery-hard-case-binder",
    capacity: "Case Maker + Autoprint Creaser + Die-Punching",
    outputLine: "Hardbound Books, Creasing & Die-Cutting",
    description:
      "Complete hardcover case-making line paired with automated creasing, sequential numbering, and die-punching.",
    technicalSpecs: [
      "HARDCOVER CASE MAKER",
      "AUTOPRINT CREASER",
      "DIE-PUNCHING",
    ],
    imageUrl: getMachineryImagePath("09-bindery-hard-case-binder"),
    accentColor: "#FFD700",
  },
];

interface AuxiliaryInfrastructureItem {
  category: string;
  metric: string;
  accentHex: string;
  badgeClass: string;
  title: string;
  description: string;
}

const AUXILIARY_INFRASTRUCTURE: AuxiliaryInfrastructureItem[] = [
  {
    category: "Pre-Press",
    metric: "2 CTP + CIP4",
    accentHex: "#00B7EB",
    badgeClass: "bg-[#00B7EB] text-black",
    title: "THERMAL CTP & INK PRESETS",
    description:
      "Twin Thermostar T9 platesetters feeding automated CIP4 ink-zone profiles directly to sheetfed consoles.",
  },
  {
    category: "Offset Fleet",
    metric: "3 Komori + 3 4-Hi",
    accentHex: "#EC008C",
    badgeClass: "bg-[#EC008C] text-white",
    title: "SHEETFED & WEB PRODUCTION",
    description:
      "37-inch A1+ and twin 29-inch 4-colour Komori presses backed by high-circulation reel-fed web lines.",
  },
  {
    category: "Finishing",
    metric: "2 Laminators + UV",
    accentHex: "#FFD700",
    badgeClass: "bg-[#FFD700] text-black",
    title: "COATING, CREASING & DIE-CUT",
    description:
      "Hy-Tek thermal lamination, drip-off UV coating, Autoprint creasing with numbering, and industrial die-punching.",
  },
  {
    category: "Bindery",
    metric: "3 Polar + 2 Welbound",
    accentHex: "#111114",
    badgeClass: "bg-[#111114] text-white",
    title: "CUTTING & HARDCOVER BINDING",
    description:
      "Programmable Polar 92 EM guillotines, twin 6-clamp perfect binders, imported folders, and hardcover case-making.",
  },
];

export default function MachineryPage() {
  const flagshipMachine = MACHINERY_INVENTORY[0];
  const flagshipTheme = CATEGORY_THEMES["Offset Press"];
  const standardMachines = MACHINERY_INVENTORY.slice(1);

  return (
    <div className="relative isolate min-h-screen text-black p-2 sm:p-4 md:p-6 lg:p-8 overflow-x-clip font-sans">
      {/* Preserve Flowing Paper Background Engine */}
      <FlowingPaperBackground />

      <div className="relative z-10 max-w-[1800px] mx-auto flex flex-col gap-6 md:gap-8 pb-12">
        {/* Compact Header with 4-Color CMYK Registration Bar */}
        <header className="bg-white border-2 border-black shadow-[5px_5px_0_#000] overflow-hidden">
          <div
            className="grid grid-cols-4 h-2.5 border-b-2 border-black"
            aria-hidden="true"
          >
            <div className="bg-[#00B7EB]" />
            <div className="bg-[#EC008C]" />
            <div className="bg-[#FFD700]" />
            <div className="bg-[#111114]" />
          </div>

          <div className="p-5 sm:p-8 md:p-10 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
            <div className="min-w-0">
              <h1 className="text-3xl sm:text-5xl md:text-6xl font-black uppercase tracking-tighter leading-none text-black mb-2 break-words">
                Machinery Inventory
              </h1>
              <p className="text-sm sm:text-base md:text-lg font-medium text-neutral-700 max-w-2xl leading-snug">
                18,000 sq. ft. of in-house pre-press, sheetfed and web offset,
                digital, and automated bindery in Bamunimaidam, Guwahati.
              </p>

              {/* Resting Category Color Legend */}
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {(Object.values(CATEGORY_THEMES) as CategoryTheme[]).map(
                  (theme) => (
                    <span
                      key={theme.label}
                      className={`inline-block border border-black px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider ${theme.badgeClass}`}
                    >
                      {theme.label}
                    </span>
                  )
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/quote"
                className="min-h-11 inline-flex items-center justify-center gap-2 border-2 border-black bg-[#FFD700] text-black hover:bg-[#00B7EB] hover:text-black px-5 py-2.5 font-mono text-xs sm:text-sm font-black uppercase tracking-wider shadow-[3px_3px_0_#000] transition-colors whitespace-nowrap"
              >
                <span>GET A QUOTE</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
              <Link
                href="/services"
                className="min-h-11 inline-flex items-center justify-center border-2 border-black bg-white text-black hover:bg-[#111114] hover:text-white px-5 py-2.5 font-mono text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors whitespace-nowrap"
              >
                VIEW SERVICES
              </Link>
            </div>
          </div>
        </header>

        {/* 11-Unit Symmetrical Fleet Grid (Flagship 2-Col + 10 Standard 1-Col = 12 Grid Cells) */}
        <section
          aria-label="Industrial Printing Presses"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
        >
          {/* FLAGSHIP UNIT 01 — Immediately visible above the fold with priority image */}
          <article className="col-span-1 md:col-span-2 lg:col-span-2 bg-white border-2 border-black shadow-[5px_5px_0_#000] flex flex-col overflow-hidden h-full min-w-0 [contain:content] group">
            {/* Solid 6px Resting Category Bar (Offset Press = Magenta) */}
            <div
              aria-hidden="true"
              className="h-1.5 w-full shrink-0"
              style={{ backgroundColor: flagshipTheme.accentHex }}
            />

            <div className="p-5 sm:p-6 md:p-7 flex flex-col flex-1 gap-5">
              {/* Top Category & Unit Pills */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-black/15">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`border border-black px-2.5 py-0.5 text-[11px] font-mono font-bold uppercase tracking-wider ${flagshipTheme.badgeClass}`}
                  >
                    {flagshipTheme.label}
                  </span>
                  <span className="border border-black bg-[#FFD700] text-black px-2.5 py-0.5 text-[11px] font-mono font-bold uppercase tracking-wider">
                    FLAGSHIP PRESS
                  </span>
                </div>
                <span className="font-mono text-xs font-bold uppercase text-neutral-600">
                  {flagshipMachine.unitCountBadge}
                </span>
              </div>

              {/* Split Body */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 items-stretch flex-1">
                {/* Flagship Press Photo (ONLY priority image on page) */}
                <div className="md:col-span-7 flex flex-col">
                  <div className="relative w-full aspect-[4/3] md:h-full border-2 border-black bg-[#EDEDEA] overflow-hidden [contain:content]">
                    <div className="absolute inset-0 w-full h-full smooth-gpu-zoom">
                      <ResponsiveImage
                        basePath={
                          flagshipMachine.imageUrl ||
                          "/images/machinery/10-offset-press-komori-lithrone-gl-437"
                        }
                        has1200={flagshipMachine.has1200 ?? true}
                        alt={flagshipMachine.alt || flagshipMachine.name}
                        priority
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 58vw, 39vw"
                        className="w-full h-full object-cover object-center smooth-gpu-filter"
                      />
                    </div>
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 opacity-0 group-hover:opacity-20 group-hover:mix-blend-multiply transition-opacity duration-300 ease-out pointer-events-none"
                      style={{ backgroundColor: flagshipTheme.accentHex }}
                    />
                  </div>
                </div>

                {/* Specs & Quote Column */}
                <div className="md:col-span-5 flex flex-col justify-between min-w-0 gap-5">
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight leading-tight text-black mb-2.5 break-words">
                      {flagshipMachine.name}
                    </h2>

                    <p className="text-sm font-medium text-neutral-700 leading-relaxed mb-4">
                      {flagshipMachine.description}
                    </p>

                    <ul
                      aria-label={`${flagshipMachine.name} Key Specifications`}
                      className="flex flex-wrap gap-2"
                    >
                      {flagshipMachine.technicalSpecs.map((spec, specIdx) => (
                        <li
                          key={spec}
                          className={`border px-2.5 py-1 text-[11px] font-mono font-bold uppercase tracking-wide ${
                            specIdx === 0
                              ? flagshipTheme.accentPillClass
                              : "border-black/20 bg-[#F6F5F0] text-black"
                          }`}
                        >
                          {spec}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-black/15 mt-auto">
                    <Link
                      href={`/quote?machine=${encodeURIComponent(flagshipMachine.name)}`}
                      className="min-h-11 w-full inline-flex items-center justify-center gap-2 border-2 border-black bg-[#FFD700] text-black hover:bg-[#111114] hover:text-white font-mono text-xs font-black uppercase tracking-wider px-4 py-2.5 shadow-[3px_3px_0_#000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-colors"
                    >
                      <span>GET A QUOTE</span>
                      <span aria-hidden="true">&rarr;</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* UNITS 02–11 — Standard 1-Column Cards wrapped in ScrollReveal */}
          {standardMachines.map((machine, idx) => {
            const displayName = machine.name || machine.machineName;
            const category =
              MACHINE_CATEGORIES[machine._id] || "Offset Press";
            const theme = CATEGORY_THEMES[category];

            return (
              <ScrollReveal
                key={machine._id || `${displayName}-${idx}`}
                delay={(idx % 3) * 80}
                className="col-span-1 flex"
              >
                <article className="w-full bg-white border-2 border-black shadow-[5px_5px_0_#000] flex flex-col justify-between overflow-hidden h-full min-w-0 [contain:content] group">
                  {/* Solid 6px Resting Category Top Bar */}
                  <div
                    aria-hidden="true"
                    className="h-1.5 w-full shrink-0"
                    style={{ backgroundColor: theme.accentHex }}
                  />

                  <div className="p-5 sm:p-6 flex flex-col justify-between flex-1 gap-4">
                    <div>
                      {/* Category Pill + Unit Count */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
                        <span
                          className={`border border-black px-2.5 py-0.5 text-[11px] font-mono font-bold uppercase tracking-wider ${theme.badgeClass}`}
                        >
                          {theme.label}
                        </span>
                        {machine.unitCountBadge && (
                          <span className="font-mono text-[11px] font-bold uppercase text-neutral-600">
                            {machine.unitCountBadge}
                          </span>
                        )}
                      </div>

                      {/* 4:3 Machine Photography */}
                      <div className="relative w-full aspect-[4/3] border border-black/20 bg-[#EDEDEA] mb-4 overflow-hidden [contain:content]">
                        <div className="absolute inset-0 w-full h-full smooth-gpu-zoom">
                          <ResponsiveImage
                            basePath={machine.imageUrl || ""}
                            has1200={Boolean(machine.has1200)}
                            alt={machine.alt || displayName}
                            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            className="w-full h-full object-cover object-center smooth-gpu-filter"
                          />
                        </div>
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 opacity-0 group-hover:opacity-20 group-hover:mix-blend-multiply transition-opacity duration-300 ease-out pointer-events-none"
                          style={{ backgroundColor: theme.accentHex }}
                        />
                      </div>

                      {/* Machine Name & Concise Capability Line */}
                      <h2 className="text-lg sm:text-xl font-black uppercase tracking-tight leading-tight text-black mb-2 break-words">
                        {displayName}
                      </h2>

                      {machine.description && (
                        <p className="text-sm font-medium text-neutral-700 leading-snug mb-3.5">
                          {machine.description}
                        </p>
                      )}

                      {/* Key Spec Pills */}
                      <ul
                        aria-label={`${displayName} Key Specifications`}
                        className="flex flex-wrap gap-1.5"
                      >
                        {machine.technicalSpecs.map((spec, specIdx) => (
                          <li
                            key={`${spec}-${specIdx}`}
                            className={`border px-2 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wide ${
                              specIdx === 0
                                ? theme.accentPillClass
                                : "border-black/20 bg-[#F6F5F0] text-black"
                            }`}
                          >
                            {spec}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Crisp GET A QUOTE CTA */}
                    <div className="pt-4 border-t border-black/15 mt-auto">
                      <Link
                        href={`/quote?machine=${encodeURIComponent(displayName)}`}
                        className="min-h-11 w-full inline-flex items-center justify-center gap-2 border-2 border-black bg-[#FFD700] text-black hover:bg-[#111114] hover:text-white font-mono text-xs font-black uppercase tracking-wider px-4 py-2.5 shadow-[3px_3px_0_#000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-colors"
                      >
                        <span>GET A QUOTE</span>
                        <span aria-hidden="true">&rarr;</span>
                      </Link>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </section>

        {/* Integrated Plant Workflow Overview */}
        <ScrollReveal>
          <section
            aria-label="Integrated Plant Workflow"
            className="border-2 border-black bg-white shadow-[5px_5px_0_#000] overflow-hidden"
          >
            <div className="border-b-2 border-black p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-black">
                END-TO-END IN-HOUSE PRODUCTION FLOOR
              </h2>
              <span className="self-start sm:self-auto border border-black bg-[#FFD700] text-black px-3 py-1 text-xs font-mono font-bold uppercase tracking-wider whitespace-nowrap">
                100% IN-HOUSE BINDERY
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:gap-[1px] bg-black/15">
              {AUXILIARY_INFRASTRUCTURE.map((aux) => (
                <article
                  key={aux.title}
                  className="bg-white flex flex-col h-full min-w-0"
                >
                  <div
                    aria-hidden="true"
                    className="h-1.5 w-full shrink-0"
                    style={{ backgroundColor: aux.accentHex }}
                  />
                  <div className="p-5 sm:p-6 flex flex-col justify-between flex-1 gap-3">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span
                          className={`border border-black px-2 py-0.5 text-[10px] font-mono font-bold uppercase ${aux.badgeClass}`}
                        >
                          {aux.category}
                        </span>
                        <span className="text-[11px] font-mono font-bold uppercase text-neutral-600">
                          {aux.metric}
                        </span>
                      </div>
                      <h3 className="text-base font-black uppercase tracking-tight text-black mb-1.5">
                        {aux.title}
                      </h3>
                      <p className="text-xs sm:text-sm font-medium text-neutral-700 leading-relaxed">
                        {aux.description}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </ScrollReveal>
      </div>
    </div>
  );
}
