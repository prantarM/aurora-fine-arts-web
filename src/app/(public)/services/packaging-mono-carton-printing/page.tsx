import type { Metadata } from "next";
import ServiceDetailTemplate, {
  type ServiceDetailConfig,
} from "@/components/ServiceDetailTemplate";

const PAGE_OG_IMAGE = "/images/machinery/03-offset-press-komori-enthrone-429-960w.webp";

export const metadata: Metadata = {
  title: "Packaging & Mono-Carton Printing in Guwahati",
  description:
    "Printed mono-cartons and folding boxes for pharma, tea, FMCG, and retail brands in Guwahati. 4-colour Komori board printing, die-cutting, lamination, spot UV, and foil stamping with Northeast India dispatch.",
  alternates: {
    canonical: "/services/packaging-mono-carton-printing",
  },
  openGraph: {
    title: "Packaging & Mono-Carton Printing in Guwahati | Aurora Fine Arts",
    description:
      "Commercial folding mono-cartons printed on 4-colour Komori presses with in-house die-punching, Autoprint creasing, lamination, UV, and foil finishing.",
    url: "/services/packaging-mono-carton-printing",
    type: "website",
    images: [
      {
        url: PAGE_OG_IMAGE,
        alt: "Komori Enthrone 429 offset press printing folding packaging cartons at Aurora Fine Arts in Guwahati",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Packaging & Mono-Carton Printing in Guwahati | Aurora Fine Arts",
    description:
      "Printed pharma, tea, spice, and retail mono-cartons with in-house die-cutting and surface finishing in Guwahati.",
    images: [PAGE_OG_IMAGE],
  },
};

const CONFIG: ServiceDetailConfig = {
  slug: "packaging-mono-carton-printing",
  canonicalPath: "/services/packaging-mono-carton-printing",
  breadcrumbName: "Packaging & Mono-Cartons",
  serviceType: "Printed Mono-Carton and Folding Box Packaging",
  badge: "PACKAGING & CARTONS",
  accentColor: "#EC008C",
  badgeClass: "bg-[#EC008C] text-white",
  h1: "Packaging & Mono-Carton Printing",
  subtitle:
    "Offset-printed folding mono-cartons, retail outer boxes, and branded inserts manufactured in Bamunimaidam, Guwahati for pharma, tea, food, and FMCG businesses.",
  quoteServiceParam: "Packaging & Mono-Carton Printing",
  heroImage: {
    basePath: "/images/machinery/03-offset-press-komori-enthrone-429",
    has1200: false,
    alt: "Twin Komori Enthrone 429 offset presses running board sheets for mono-carton packaging in Guwahati",
  },
  geoOverview:
    "Aurora Fine Arts prints and finishes folding mono-cartons at Bamunimaidam Industrial Estate, Guwahati. Board sheets from 250 to 350+ GSM run on 4-colour Komori Lithrone GL-437 and Komori Enthrone 429 presses, followed by in-house Hy-Tek thermal lamination, drip-off or spot UV coating, hot foil stamping, embossing, Autoprint creasing, and industrial die-punching.",
  specTableHeading: "MONO-CARTON & PACKAGING SPECIFICATIONS",
  specRows: [
    {
      parameter: "Board Printing Presses",
      specification: "Komori Lithrone GL-437 (640 x 940 mm) & twin Enthrone 429 (530 x 750 mm)",
      notes: "Accurate CMYK + brand colour consistency across repeat carton production runs",
    },
    {
      parameter: "Carton Board Grades",
      specification: "250 to 350+ GSM FBB, SBS, and grey-back / white-back duplex board",
      notes: "Selected to match product weight, stacking strength, and food or pharma outer needs",
    },
    {
      parameter: "Die-Cutting & Creasing",
      specification: "In-house industrial die-punching & Autoprint creasing with numbering",
      notes: "Clean fold lines and lock tabs for tuck-end, crash-lock, and display cartons",
    },
    {
      parameter: "Surface Coatings",
      specification: "2 Hy-Tek thermal laminators + 1 UV drip-off & spot gloss UV unit",
      notes: "Scuff resistance during transit across hilly Northeast highway routes",
    },
    {
      parameter: "Decorative Finishing",
      specification: "Hot foil stamping, blind or registered embossing, and window cut-outs",
      notes: "Built for specialty Assam tea packs, cosmetic cartons, and gift boxes",
    },
    {
      parameter: "Packing & Delivery",
      specification: "Flat-packed strapped bundles inside protective corrugated outers",
      notes: "Saves freight volume and speeds up line packing at buyer plants",
    },
  ],
  productionCapabilities: [
    "Pharmaceutical outer mono-cartons with crisp micro-text and batch-code panels",
    "Assam tea, spice, honey, and packaged food cartons on virgin FBB/SBS boards",
    "FMCG, personal care, and hardware retail tuck-end folding boxes",
    "Product labels, chromo art stickers, and die-cut hang tags printed on sheetfed presses",
    "Multi-SKU sheet ganging when carton dimensions and board grades match",
    "Direct dieline layout verification in pre-press before steel-rule dies are prepared",
  ],
  finishingAndStocks: [
    "Folding Box Board (FBB) and Solid Bleached Sulphate (SBS) for clean white interiors",
    "Duplex boards for sturdy outer packs and economic retail distribution cartons",
    "Matte thermal lamination for smooth branding or gloss lamination for shelf pop",
    "Drip-off textured UV combining matte contrast and gloss highlights in one pass",
    "Spot gloss UV over logos, product photography, or tea estate emblems",
    "Sequential batch numbering, barcode checks, and crisp crease depth for smooth folding",
  ],
  regionalDeliveryNote:
    "Brands operating in Assam and the Northeast save interstate freight time by sourcing printed mono-cartons directly from Guwahati. Finished cartons ship flat-packed and moisture-wrapped from Bamunimaidam to industrial units across Guwahati, Assam, Meghalaya, Arunachal Pradesh, Nagaland, Manipur, Mizoram, Tripura, and Sikkim.",
  buyerQuestions: [
    {
      question: "What artwork details do you need to quote mono-cartons?",
      answer:
        "Share the flat open or closed box dimensions (length x width x height), preferred board type and GSM, finish (lamination, UV, or foil), and approximate run quantity per SKU. If you already have an open dieline PDF or physical sample box, send it with your quote request.",
    },
    {
      question: "Can I match brand colours across different carton sizes?",
      answer:
        "Yes. Printing all cartons through our CIP4-calibrated Thermostar T9 CTP and Komori offset workflow keeps colour balance steady across multiple box sizes and repeat production runs.",
    },
    {
      question: "Are cartons delivered glued or flat-packed?",
      answer:
        "Mono-cartons are flat-packed in uniform counted bundles to prevent creasing during road freight and to minimize storage space at your warehouse. Confirm your exact lock-bottom or tuck-end flap requirement when requesting a quote.",
    },
  ],
};

export default function PackagingMonoCartonPrintingPage() {
  return <ServiceDetailTemplate config={CONFIG} />;
}
