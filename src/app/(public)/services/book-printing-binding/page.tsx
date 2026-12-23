import type { Metadata } from "next";
import ServiceDetailTemplate, {
  type ServiceDetailConfig,
} from "@/components/ServiceDetailTemplate";

const PAGE_OG_IMAGE = "/images/services/03-fine-books-960w.webp";

export const metadata: Metadata = {
  title: "Book Printing & Automated Binding in Guwahati",
  description:
    "Academic textbook printing, Smyth-sewn hardcover case-making, and twin 6-clamp Welbound perfect binding in Bamunimaidam, Guwahati. Serving publishers and institutions across Northeast India since 1992.",
  alternates: {
    canonical: "/services/book-printing-binding",
  },
  openGraph: {
    title: "Book Printing & Automated Binding in Guwahati | Aurora Fine Arts",
    description:
      "Complete book manufacturing in Guwahati: web and sheetfed text blocks, auto folding, Smyth-sewn hardcovers, and Welbound 6-clamp perfect binding.",
    url: "/services/book-printing-binding",
    type: "website",
    images: [
      {
        url: PAGE_OG_IMAGE,
        alt: "Hardcover Smyth-sewn books manufactured and bound at Aurora Fine Arts in Guwahati",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Book Printing & Automated Binding in Guwahati | Aurora Fine Arts",
    description:
      "Bulk textbooks, trade paperbacks, and hardcover bookbinding manufactured in-house at Bamunimaidam, Guwahati.",
    images: [PAGE_OG_IMAGE],
  },
};

const CONFIG: ServiceDetailConfig = {
  slug: "book-printing-binding",
  canonicalPath: "/services/book-printing-binding",
  breadcrumbName: "Book Printing & Binding",
  serviceType: "Book Printing and Automated Bookbinding",
  badge: "BOOK MANUFACTURING",
  accentColor: "#FFD700",
  badgeClass: "bg-[#FFD700] text-black",
  h1: "Book Printing & Automated Binding",
  subtitle:
    "Academic textbooks, school and college publications, monographs, and trade editions printed and bound under one roof in Bamunimaidam, Guwahati.",
  quoteServiceParam: "Book Printing & Binding",
  heroImage: {
    basePath: "/images/services/03-fine-books",
    has1200: false,
    alt: "Smyth-sewn hardcover and perfect-bound books finished at Aurora Fine Arts bindery in Guwahati",
  },
  geoOverview:
    "Aurora Fine Arts manufactures complete softcover and hardcover books at Bamunimaidam Industrial Estate, Guwahati. Text blocks print on 4-Hi web offset, Komori sheetfed, or Sakurai and Heidelberg single-colour presses before moving directly to imported auto folders, twin 6-clamp Welbound EVA perfect binders, Smyth-sewn case-making, and Polar 92 EM programmable trimmers.",
  specTableHeading: "BOOK PRINTING & BINDERY SPECIFICATIONS",
  specRows: [
    {
      parameter: "Perfect Binding Line",
      specification: "2 units of 6-clamp Welbound automated binders + single-clamp unit",
      notes: "Inline spine milling, notching, and EVA hot-melt gluing for bulk runs",
    },
    {
      parameter: "Hardcover Case-Making",
      specification: "Complete in-house Smyth-sewn & hard-case bookbinding line",
      notes: "Built for archival editions, university monographs, coffee-table books, and registers",
    },
    {
      parameter: "Signature Folding",
      specification: "2 imported suction-fed automatic paper folding machines",
      notes: "Clean 8-page, 16-page, and 32-page book signatures with tight crease registration",
    },
    {
      parameter: "Final Book Trimming",
      specification: "3 Polar 92 EM programmable guillotines + Fuji auto + HPM fleet",
      notes: "Square, chip-free edges across thick textbook blocks and cover overhangs",
    },
    {
      parameter: "Interior Text Presses",
      specification: "Web offset (4-Hi / mono), Komori Enthrone 429, Sakurai & Heidelberg",
      notes: "Flexible press matching for 1-colour black text or 4-colour illustrated pages",
    },
    {
      parameter: "Cover Finishing Options",
      specification: "Hy-Tek matte/gloss thermal lamination, drip-off UV, spot UV, foil",
      notes: "Art card covers from 220 to 350 GSM plus board-wrapped hardcover jackets",
    },
  ],
  productionCapabilities: [
    "High-volume school and college textbook runs printed on reel-fed web offset",
    "4-colour illustrated children's books, coffee-table titles, and annual monographs",
    "Single-colour academic novels, workbooks, and law or reference volumes",
    "Automated 8, 16, and 32-page signature folding feeding directly into bindery clamps",
    "Pre-press imposition checks for spine width calculation based on actual paper bulk",
    "Digital dummy proof generation on Konica Minolta C1060 before full plate output",
  ],
  finishingAndStocks: [
    "Interior papers: 58 to 80 GSM maplitho, creamwove, natural shade, and 90 to 130 GSM art paper",
    "Softcover boards: 250 to 350 GSM art card or matte card with scoring for clean hinges",
    "Smyth-sewn thread binding for heavy reference books that need to open flat",
    "EVA 6-clamp Welbound perfect binding for durable spine hold on paperbacks",
    "Matte thermal lamination, gloss lamination, raised spot UV, and hot foil cover stamping",
    "Shrink-wrapped bundles or double-walled corrugated master cartons labelled by title",
  ],
  regionalDeliveryNote:
    "Because text printing, folding, binding, lamination, and trimming happen inside our Guwahati facility, publishers avoid moving loose signatures between separate vendors. Finished books are bundled in moisture-protected cartons and dispatched across Guwahati, Assam, Meghalaya, Arunachal Pradesh, Nagaland, Manipur, Mizoram, Tripura, and Sikkim.",
  buyerQuestions: [
    {
      question: "How is spine thickness calculated before cover artwork is finalized?",
      answer:
        "Spine width depends on the exact page count, paper GSM, and bulk factor of the chosen maplitho, creamwove, or art paper. Share your final page count and stock preference and our bindery desk will send the exact spine measurement before you lock your cover PDF.",
    },
    {
      question: "Should a textbook use Welbound perfect binding or Smyth sewing?",
      answer:
        "Twin 6-clamp Welbound EVA perfect binding is fast and economical for high-volume school textbooks, manuals, and trade paperbacks. For thick reference volumes, commemorative hardcovers, or books opened flat repeatedly over years, Smyth sewing adds thread reinforcement before casing in or gluing.",
    },
    {
      question: "Can you print both the cover and monochrome interior in one order?",
      answer:
        "Yes. We run 4-colour covers on Komori Lithrone GL-437 or Enthrone 429 presses while black-and-white interiors run in parallel on our Sakurai, Heidelberg, or web offset lines. Both sections meet at our folding and binding floor for unified final trimming and packing.",
    },
  ],
};

export default function BookPrintingBindingPage() {
  return <ServiceDetailTemplate config={CONFIG} />;
}
