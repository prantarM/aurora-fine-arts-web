import type { Metadata } from "next";
import ServiceDetailTemplate, {
  type ServiceDetailConfig,
} from "@/components/ServiceDetailTemplate";
import { OG_IMAGE_PATH } from "@/lib/siteConfig";

const PAGE_OG_IMAGE = "/images/services/06-institutional-periodicals-1200w.webp";

export const metadata: Metadata = {
  title: "Government & Institutional Bulk Printing in Guwahati",
  description:
    "Bulk tender printing, government manuals, departmental annual reports, university prospectuses, and institutional forms printed in Bamunimaidam, Guwahati for Assam and Northeast India.",
  alternates: {
    canonical: "/services/government-institutional-printing",
  },
  openGraph: {
    title: "Government & Institutional Bulk Printing in Guwahati | Aurora Fine Arts",
    description:
      "Dedicated web offset, single-colour sheetfed, sequential numbering, and Welbound bindery capacity for government departments, PSUs, banks, and universities across Northeast India.",
    url: "/services/government-institutional-printing",
    type: "website",
    images: [
      {
        url: PAGE_OG_IMAGE || OG_IMAGE_PATH,
        alt: "Institutional manuals, periodicals and bulk tender publications printed at Aurora Fine Arts in Guwahati",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Government & Institutional Bulk Printing in Guwahati | Aurora Fine Arts",
    description:
      "High-volume tender documents, manuals, annual reports, and academic print production in Guwahati since 1992.",
    images: [PAGE_OG_IMAGE],
  },
};

const CONFIG: ServiceDetailConfig = {
  slug: "government-institutional-printing",
  canonicalPath: "/services/government-institutional-printing",
  breadcrumbName: "Government & Institutional",
  serviceType: "Government, Institutional and Bulk Tender Printing",
  badge: "INSTITUTIONAL & TENDERS",
  accentColor: "#111114",
  badgeClass: "bg-[#111114] text-white",
  h1: "Government & Institutional Printing",
  subtitle:
    "Bulk tender printing, official manuals, annual reports, academic prospectuses, medical and banking forms, and numbered stationery built in-house for Assam and Northeast India.",
  quoteServiceParam: "Government & Institutional Printing",
  heroImage: {
    basePath: "/images/services/06-institutional-periodicals",
    has1200: true,
    alt: "High-volume institutional periodicals, annual reports and tender booklets stacked at Aurora Fine Arts in Guwahati",
  },
  geoOverview:
    "Since 1992, Aurora Fine Arts has produced high-volume institutional and government printing at Bamunimaidam Industrial Estate, Guwahati. Equipped with three 4-Hi and two mono web offset lines, Komori sheetfed presses, Sakurai and Heidelberg single-colour machines, sequential numbering, and twin 6-clamp Welbound binders, the 18,000 sq. ft. plant fulfills bulk tenders across Assam and all Northeast states.",
  specTableHeading: "INSTITUTIONAL & TENDER PRINT SPECIFICATIONS",
  specRows: [
    {
      parameter: "High-Volume Web Offset",
      specification: "3 units of 4-Hi web + 2 mono reel-fed web offset lines",
      notes: "Suited to large circulation manuals, schemes, booklets, and bilingual editions",
    },
    {
      parameter: "Single-Colour Press Fleet",
      specification: "2 Double Demy Sakurai + 1 Heidelberg single-colour press",
      notes: "Dedicated capacity for registers, forms, rulebooks, and black-text circulars",
    },
    {
      parameter: "Annual Reports & Prospectuses",
      specification: "Komori Lithrone GL-437 & twin Enthrone 429 4-colour presses",
      notes: "Sharp charts, photography, and multilingual Assamese/English/Hindi typography",
    },
    {
      parameter: "Numbering & Security Vouchers",
      specification: "Autoprint creasing & sequential numbering equipment",
      notes: "Duplicate/triplicate NCR books, receipt pads, fee challans, and certificates",
    },
    {
      parameter: "Automated Bulk Binding",
      specification: "2 units of 6-clamp Welbound binders + hardcover case-making",
      notes: "Built to finish large institutional quantities on fixed submission dates",
    },
    {
      parameter: "Packing & Documentation",
      specification: "Counted, labelled master cartons staged for multi-district dispatch",
      notes: "Consistent lot counts for departmental stores and regional warehouses",
    },
  ],
  productionCapabilities: [
    "Departmental annual reports, policy booklets, white papers, and souvenir volumes",
    "University and college prospectuses, academic calendars, and syllabus books",
    "Training manuals, SOP handbooks, and multilingual field awareness booklets",
    "Hospital, medical, cooperative, and banking multi-part NCR forms and ledgers",
    "Numbered certificates, identity passes, receipt books, and institutional vouchers",
    "Bulk print runs for public tenders, election/civic awareness drives, and school boards",
  ],
  finishingAndStocks: [
    "Economy bulk stocks: 45 to 80 GSM newsprint, creamwove, and reel-fed maplitho",
    "Executive institutional stocks: 70 to 130 GSM uncoated/maplitho and 130 to 300 GSM art stocks",
    "Carbonless NCR paper sets for duplicate, triplicate, and quadruplicate form books",
    "Hardbound cloth/rexine-style board ledgers and Smyth-sewn archival record volumes",
    "Laminated, spot UV, or textured drip-off UV covers on flagship annual reports",
    "Tamper-evident bundled quantities packed inside strapped corrugated boxes",
  ],
  regionalDeliveryNote:
    "Because our 100+ person facility keeps CTP platesetting, web and sheetfed presses, numbering, cutting, and binding inside one secured Bamunimaidam campus, institutional jobs stay under direct plant supervision from proof to dispatch across Guwahati, Assam, Meghalaya, Arunachal Pradesh, Nagaland, Manipur, Mizoram, Tripura, and Sikkim.",
  buyerQuestions: [
    {
      question: "How do procurement teams submit a tender or institutional RFQ?",
      answer:
        "Share your tender schedule or specification sheet covering page count, trim size, paper GSM, ink colours, binding type, numbering needs, and delivery districts. Our estimating desk prepares itemized pricing based directly on those written specifications.",
    },
    {
      question: "Can you print multilingual Assamese, Bengali, Hindi, and English layouts?",
      answer:
        "Yes. Send print-ready PDFs with all fonts embedded or converted to outlines so regional scripts render accurately during Thermostar T9 thermal CTP platesetting and press proofing.",
    },
    {
      question: "How are high-volume institutional deliveries packed and organized?",
      answer:
        "Completed books, booklets, or form pads are counted into uniform packs, shrink-wrapped or Kraft-wrapped against moisture, and placed in labelled cartons sorted by title or destination district for straightforward warehouse receiving.",
    },
  ],
};

export default function GovernmentInstitutionalPrintingPage() {
  return <ServiceDetailTemplate config={CONFIG} />;
}
