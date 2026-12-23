import type { Metadata } from "next";
import ServiceDetailTemplate, {
  type ServiceDetailConfig,
} from "@/components/ServiceDetailTemplate";
import { OG_IMAGE_PATH } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Commercial Offset Printing in Guwahati",
  description:
    "Sheetfed and web offset printing in Bamunimaidam, Guwahati on Komori Lithrone GL-437 (640 x 940 mm) and twin Komori Enthrone 429 presses. Bulk print production for Assam and Northeast India since 1992.",
  alternates: {
    canonical: "/services/offset-printing-guwahati",
  },
  openGraph: {
    title: "Commercial Offset Printing in Guwahati | Aurora Fine Arts",
    description:
      "4-colour sheetfed Komori Lithrone GL-437, twin Enthrone 429, and 4-Hi web offset printing at our Bamunimaidam, Guwahati plant.",
    url: "/services/offset-printing-guwahati",
    type: "website",
    images: [
      {
        url: OG_IMAGE_PATH,
        alt: "Komori Lithrone GL-437 4-colour offset printing press at Aurora Fine Arts in Guwahati",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Commercial Offset Printing in Guwahati | Aurora Fine Arts",
    description:
      "Bulk sheetfed and web offset printing with in-house thermal CTP pre-press in Bamunimaidam, Guwahati.",
    images: [OG_IMAGE_PATH],
  },
};

const CONFIG: ServiceDetailConfig = {
  slug: "offset-printing-guwahati",
  canonicalPath: "/services/offset-printing-guwahati",
  breadcrumbName: "Offset Printing",
  serviceType: "Commercial Sheetfed and Web Offset Printing",
  badge: "SHEETFED & WEB OFFSET",
  accentColor: "#00B7EB",
  badgeClass: "bg-[#00B7EB] text-black",
  h1: "Commercial Offset Printing in Guwahati",
  subtitle:
    "High-volume 4-colour sheetfed and reel-fed web offset printing run in-house on Komori Lithrone GL-437, twin Komori Enthrone 429, and 4-Hi web lines.",
  quoteServiceParam: "Commercial Offset Printing",
  heroImage: {
    basePath: "/images/machinery/10-offset-press-komori-lithrone-gl-437",
    has1200: true,
    alt: "Komori Lithrone GL-437 4-colour sheetfed offset press operating at Aurora Fine Arts in Guwahati",
  },
  geoOverview:
    "Aurora Fine Arts runs commercial offset printing inside an 18,000 sq. ft. plant at Bamunimaidam Industrial Estate, Guwahati. In operation since 1992, the pressroom combines a Komori Lithrone GL-437 (640 x 940 mm), two Komori Enthrone 429 presses (530 x 750 mm), 4-Hi and mono web offset lines, and CIP4-linked Thermostar T9 thermal CTP pre-press.",
  specTableHeading: "OFFSET PRESSROOM SPECIFICATIONS",
  specRows: [
    {
      parameter: "Komori Lithrone GL-437",
      specification: '640 x 940 mm (37" A1+), 4-colour sheetfed, up to 15,000 sheets/hr',
      notes: "CIP4 + PCC console control for tight colour register on large sheets",
    },
    {
      parameter: "Komori Enthrone 429 (2 Units)",
      specification: '530 x 750 mm (29"), 4-colour sheetfed, 26,000 sheets/hr combined',
      notes: "Twin CPC consoles running parallel commercial jobs to compress lead time",
    },
    {
      parameter: "Web Offset Division",
      specification: "3 units of 4-Hi web + 2 mono reel-fed web offset lines",
      notes: "Continuous reel production built for high-circulation books and tenders",
    },
    {
      parameter: "Single-Colour Sheetfed Fleet",
      specification: "2 Double Demy Sakurai + 1 Heidelberg single-colour press",
      notes: "Dedicated to black-and-white book blocks, forms, and register work",
    },
    {
      parameter: "Pre-Press & Platesetting",
      specification: "2 Thermostar T9 thermal CTP units + 2 processors + auto platesetter",
      notes: "Direct digital CIP4 ink-zone profiles sent straight to press consoles",
    },
    {
      parameter: "Supported Paper & Board",
      specification: "45 to 80 GSM reels; 70 to 350 GSM sheetfed paper and board",
      notes: "Newsprint, creamwove, maplitho, matte/gloss art paper, art card, and FBB",
    },
  ],
  productionCapabilities: [
    "4-colour CMYK process printing with tight front-to-back sheet register",
    "Direct CIP4 ink-zone presetting from Thermostar T9 platesetters for repeat runs",
    "Parallel sheetfed capacity across 37-inch A1+ and 29-inch Komori presses",
    "High-circulation reel-fed web offset for textbooks, newspapers, and bulk notices",
    "Konica Minolta C1060 digital proof copies before plates are burned when requested",
    "Dedicated monochrome sheetfed capacity for cost-efficient 1-colour print interiors",
  ],
  finishingAndStocks: [
    "Uncoated stocks: 45 to 80 GSM newsprint/creamwove and 60 to 120 GSM maplitho",
    "Coated stocks: 90 to 170 GSM gloss or matte art paper, 210 to 350 GSM art card",
    "Packaging boards: FBB, SBS, and grey-back duplex boards for printed cartons",
    "Inline post-press trimming on three Polar 92 EM programmable guillotines",
    "Hy-Tek matte and gloss thermal lamination plus drip-off and spot UV coating",
    "Automated folding, Smyth sewing, 6-clamp perfect binding, and die-punching under one roof",
  ],
  regionalDeliveryNote:
    "All offset press runs are printed, inspected, and strapped at Bamunimaidam Industrial Estate in Guwahati. Local corporate clients arrange city delivery or plant pickup directly, while outstation bulk orders ship by road freight to buyers in Assam, Meghalaya, Arunachal Pradesh, Nagaland, Manipur, Mizoram, Tripura, and Sikkim.",
  buyerQuestions: [
    {
      question: "When should I choose sheetfed offset over web offset?",
      answer:
        "Choose Komori sheetfed offset for colour-critical commercial work, heavy stocks up to 350 GSM, posters, brochures, covers, and cartons. Move to our 4-Hi or mono web offset lines when printing high-circulation textbooks, periodicals, or institutional jobs on lighter 45 to 80 GSM reel stock where unit cost matters most.",
    },
    {
      question: "How do you maintain colour consistency on repeat orders?",
      answer:
        "We archive your approved PDF imposition alongside CIP4 ink-zone preset data generated by our Thermostar T9 thermal CTP system. When you reorder, the same preset profile loads onto the Komori Lithrone GL-437 or Enthrone 429 console so colour density matches the earlier run.",
    },
    {
      question: "Do you accept custom run sizes or only large factory orders?",
      answer:
        "Offset printing is built for commercial bulk runs, and we quote custom run sizes based on sheet imposition, paper GSM, and finishing requirements. For very small urgent batches or mock-ups, we also run full-colour jobs on our in-house Konica Minolta C1060 digital press.",
    },
  ],
};

export default function OffsetPrintingGuwahatiPage() {
  return <ServiceDetailTemplate config={CONFIG} />;
}
