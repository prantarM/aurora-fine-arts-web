export interface PressSpecRow {
  category: "offset" | "prepress-bindery";
  pressLine: string;
  capability: string;
  substrates: string;
  bestFitJobs: string;
}

export interface QaItem {
  question: string;
  answer: string;
}

export interface DedicatedServiceLink {
  slug: string;
  href: string;
  badge: string;
  title: string;
  shortDesc: string;
  accentColor: string;
  badgeClass: string;
}

export const NORTHEAST_AREA_SERVED = [
  "Guwahati",
  "Assam",
  "Meghalaya",
  "Arunachal Pradesh",
  "Nagaland",
  "Manipur",
  "Mizoram",
  "Tripura",
  "Sikkim",
] as const;

export const GEO_PLANT_SUMMARY =
  "Aurora Fine Arts is a commercial offset and book printing plant located at Bamunimaidam Industrial Estate in Guwahati, Assam. Founded in 1992, the 18,000 sq. ft. facility runs Komori Lithrone GL-437 and Komori Enthrone sheetfed presses alongside web offset, CTP pre-press, and automated bindery lines for buyers across Guwahati, Assam, Meghalaya, Arunachal Pradesh, Nagaland, Manipur, Mizoram, Tripura, and Sikkim.";

export const PRESS_SPEC_ROWS: readonly PressSpecRow[] = [
  {
    category: "offset",
    pressLine: "Komori Lithrone GL-437 (1 Unit)",
    capability:
      '640 x 940 mm (37" A1+), 4-colour sheetfed, up to 15,000 sheets/hr, CIP4 + PCC',
    substrates:
      "70 to 350 GSM maplitho, art paper, art card, and FBB packaging board",
    bestFitJobs:
      "Large-format calendars, A1+ posters, book covers, brochures, and mono-cartons",
  },
  {
    category: "offset",
    pressLine: "Komori Enthrone 429 (2 Units)",
    capability:
      '530 x 750 mm (29"), 4-colour sheetfed, 26,000 sheets/hr combined, CPC + CIP4',
    substrates:
      "70 to 300 GSM uncoated paper, matte/gloss art paper, and light packaging board",
    bestFitJobs:
      "Commercial catalogs, corporate folders, retail inserts, and medium-sheet bulk runs",
  },
  {
    category: "offset",
    pressLine: "Web Offset Division (3 x 4-Hi + 2 Mono)",
    capability: "Continuous reel-fed 4-colour and single-colour web printing",
    substrates: "45 to 80 GSM newsprint, creamwove, and reel-fed maplitho paper",
    bestFitJobs:
      "Academic textbooks, government tenders, periodicals, and high-circulation runs",
  },
  {
    category: "prepress-bindery",
    pressLine: "Thermostar T9 CTP Pre-Press (2 Units)",
    capability:
      "Thermal plate imaging with auto platesetter and CIP4 ink-zone presetting",
    substrates:
      "Thermal aluminium offset plates calibrated directly to press consoles",
    bestFitJobs:
      "Fast job changeover and repeat colour consistency across multi-run books and cartons",
  },
  {
    category: "prepress-bindery",
    pressLine: "Automated Bindery & Finishing Line",
    capability:
      "Twin 6-clamp Welbound binders, Smyth sewing, hardcover case maker, 3 Polar 92 EM cutters, Hy-Tek laminators, drip-off UV, die-punching",
    substrates:
      "Text blocks, laminated covers, heavy packaging boards, and foil or UV stocks",
    bestFitJobs:
      "Hardcover and paperback books, folded brochures, die-cut cartons, and stationery",
  },
  {
    category: "prepress-bindery",
    pressLine: "Konica Minolta C1060 Digital Press",
    capability:
      "Full-colour production digital press for short runs and pre-press proofs",
    substrates: "80 to 300+ GSM coated and uncoated digital stocks",
    bestFitJobs:
      "Short-run manuals, pre-press dummies, variable-data certificates, and urgent samples",
  },
] as const;

export const B2B_BUYER_QUESTIONS: readonly QaItem[] = [
  {
    question: "What sheet sizes and press capacities run at the Guwahati plant?",
    answer:
      "Our flagship Komori Lithrone GL-437 handles sheets up to 640 x 940 mm (37-inch A1+) at up to 15,000 sheets per hour, backed by two Komori Enthrone 429 presses (530 x 750 mm) at 26,000 sheets per hour combined. High-volume textbooks, periodicals, and tender print runs move to our reel-fed 4-Hi and mono web offset lines, while short runs and proofs go on the Konica Minolta C1060.",
  },
  {
    question: "Which cities and states in Northeast India do you dispatch to?",
    answer:
      "All printing and finishing takes place at Bamunimaidam Industrial Estate in Guwahati, Assam. We handle local pickup and city delivery in Guwahati and pack palletized or strapped cartons for road freight dispatch across Assam, Meghalaya, Arunachal Pradesh, Nagaland, Manipur, Mizoram, Tripura, and Sikkim.",
  },
  {
    question: "What artwork file formats are needed for plate output?",
    answer:
      "Send print-ready PDF files set to CMYK colour mode with 3 mm bleed on all sides, crop marks, 300 DPI embedded images, and fonts converted to outlines or embedded. Our Thermostar T9 CTP pre-press desk checks dimensions, trapping, and ink coverage before making thermal aluminium plates.",
  },
  {
    question: "Which bookbinding and surface finishing options are done in-house?",
    answer:
      "Post-press stays inside our 18,000 sq. ft. facility: twin 6-clamp Welbound EVA perfect binding, Smyth-sewn hardcover case-making, 8/16/32-page imported auto folding, and Polar 92 EM programmable trimming. Surface finishing includes Hy-Tek matte and gloss thermal lamination, drip-off and spot gloss UV coating, foil stamping, embossing, creasing, and die-punching.",
  },
  {
    question: "How do B2B quotes and run quantities work?",
    answer:
      "We quote commercial bulk runs and custom run sizes based on finished trim size, page count or carton dieline, paper GSM, ink colours, finishing, and delivery location. Submit specs through the Request a Quote form or call our Bamunimaidam plant lines directly to confirm paper availability, pricing, and press schedule.",
  },
] as const;

export const DEDICATED_SERVICE_LINKS: readonly DedicatedServiceLink[] = [
  {
    slug: "offset-printing-guwahati",
    href: "/services/offset-printing-guwahati",
    badge: "OFFSET PRESS",
    title: "Commercial Offset Printing in Guwahati",
    shortDesc:
      "Sheetfed Komori Lithrone GL-437, twin Enthrone 429, and 4-Hi web offset bulk runs.",
    accentColor: "#00B7EB",
    badgeClass: "bg-[#00B7EB] text-black",
  },
  {
    slug: "book-printing-binding",
    href: "/services/book-printing-binding",
    badge: "BOOKBINDING",
    title: "Book Printing & Automated Binding",
    shortDesc:
      "Textbooks, monographs, Smyth-sewn hardcovers, and 6-clamp Welbound perfect binding.",
    accentColor: "#FFD700",
    badgeClass: "bg-[#FFD700] text-black",
  },
  {
    slug: "packaging-mono-carton-printing",
    href: "/services/packaging-mono-carton-printing",
    badge: "PACKAGING",
    title: "Packaging & Mono-Carton Printing",
    shortDesc:
      "Printed pharma, tea, FMCG, and retail cartons with die-cutting, lamination, and spot UV.",
    accentColor: "#EC008C",
    badgeClass: "bg-[#EC008C] text-white",
  },
  {
    slug: "commercial-calendar-brochure-printing",
    href: "/services/commercial-calendar-brochure-printing",
    badge: "COMMERCIAL",
    title: "Calendar & Brochure Printing",
    shortDesc:
      "Corporate wall and desk calendars, multi-fold brochures, catalogs, and dealership kits.",
    accentColor: "#00B7EB",
    badgeClass: "bg-[#00B7EB] text-black",
  },
  {
    slug: "government-institutional-printing",
    href: "/services/government-institutional-printing",
    badge: "INSTITUTIONAL",
    title: "Government & Institutional Printing",
    shortDesc:
      "Bulk tender printing, manuals, annual reports, exam materials, and Northeast dispatch.",
    accentColor: "#111114",
    badgeClass: "bg-[#111114] text-white",
  },
] as const;
