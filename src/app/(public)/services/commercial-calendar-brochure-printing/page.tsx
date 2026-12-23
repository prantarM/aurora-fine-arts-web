import type { Metadata } from "next";
import ServiceDetailTemplate, {
  type ServiceDetailConfig,
} from "@/components/ServiceDetailTemplate";

const PAGE_OG_IMAGE = "/images/services/01-premium-calendars-960w.webp";

export const metadata: Metadata = {
  title: "Calendar, Brochure & Catalog Printing in Guwahati",
  description:
    "Corporate wall calendars, wire-o desk calendars, multi-fold brochures, product catalogs, and dealership kits printed in Guwahati on the 37-inch Komori Lithrone GL-437 offset press.",
  alternates: {
    canonical: "/services/commercial-calendar-brochure-printing",
  },
  openGraph: {
    title: "Calendar, Brochure & Catalog Printing in Guwahati | Aurora Fine Arts",
    description:
      "Large-format calendars, brochures, lookbooks, flyers, and dealership kits printed and finished in-house at Aurora Fine Arts, Bamunimaidam, Guwahati.",
    url: "/services/commercial-calendar-brochure-printing",
    type: "website",
    images: [
      {
        url: PAGE_OG_IMAGE,
        alt: "Corporate wall calendars and brochures printed at Aurora Fine Arts in Guwahati",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Calendar, Brochure & Catalog Printing in Guwahati | Aurora Fine Arts",
    description:
      "Bulk corporate wall/desk calendars, multi-fold brochures, and product catalogs manufactured in Guwahati.",
    images: [PAGE_OG_IMAGE],
  },
};

const CONFIG: ServiceDetailConfig = {
  slug: "commercial-calendar-brochure-printing",
  canonicalPath: "/services/commercial-calendar-brochure-printing",
  breadcrumbName: "Calendars & Brochures",
  serviceType: "Commercial Calendar, Brochure and Catalog Printing",
  badge: "COMMERCIAL PRINT",
  accentColor: "#00B7EB",
  badgeClass: "bg-[#00B7EB] text-black",
  h1: "Commercial Calendar & Brochure Printing",
  subtitle:
    "Corporate wall and desk calendars, multi-page product catalogs, multi-fold brochures, greeting suites, and dealer marketing kits produced on 37-inch A1+ offset presses.",
  quoteServiceParam: "Calendars, Brochures & Catalogs",
  heroImage: {
    basePath: "/images/services/01-premium-calendars",
    has1200: false,
    alt: "Large-format corporate wall calendars printed with offset UV finishing at Aurora Fine Arts in Guwahati",
  },
  geoOverview:
    "Aurora Fine Arts produces bulk corporate calendars, brochures, catalogs, posters, and greeting cards at Bamunimaidam Industrial Estate, Guwahati. Large-format 640 x 940 mm sheets run on the Komori Lithrone GL-437 and medium commercial sheets on twin Komori Enthrone 429 presses, paired with suction-fed folding, thermal lamination, drip-off UV coating, foil stamping, and tin-mounting or wire-o finishing.",
  specTableHeading: "CALENDAR & BROCHURE PRODUCTION SPECS",
  specRows: [
    {
      parameter: "Wall Calendars",
      specification: 'Large-format sheets up to 640 x 940 mm (37" A1+)',
      notes: "Single-sheet, 6-sheet, or 12-sheet runs with tin-mounting or wire-o binding",
    },
    {
      parameter: "Desk Calendars & Planners",
      specification: "Printed tent cards + twin-loop wire-o or board stand finishing",
      notes: "Heavy art card leaves with optional UV highlights and custom date grids",
    },
    {
      parameter: "Brochures & Leaflets",
      specification: "Bi-fold, tri-fold, gate-fold, Z-fold, and accordion multi-folds",
      notes: "2 imported suction-fed auto folders keep fold lines sharp on heavy art paper",
    },
    {
      parameter: "Product Catalogs & Folders",
      specification: "Multi-page catalogs, lookbooks, and die-cut pocket folders",
      notes: "Matched cover finishes with saddle-stitch or 6-clamp Welbound perfect binding",
    },
    {
      parameter: "Posters & Retail POS",
      specification: "A1+, A2, A3 posters, wall charts, danglers, wobblers, and tent cards",
      notes: "Printed on Komori 4-colour presses for crisp gradients and sharp brand type",
    },
    {
      parameter: "Greeting Cards & Suites",
      specification: "Die-cut folded corporate cards with foil stamping and embossing",
      notes: "Matched printed envelopes prepared in the same production run",
    },
  ],
  productionCapabilities: [
    "High-volume annual wall calendar runs for banks, PSUs, dealerships, and FMCG networks",
    "Sharp photographic reproduction on coated stocks using CIP4-linked Thermostar T9 CTP",
    "Bulk promotional flyers, dealer price lists, and seasonal launch brochures",
    "Custom corporate stationery: letterheads, envelopes, NCR invoice books, and folders",
    "Die-cut retail displays, hanging danglers, and heavy-board countertop POS collateral",
    "Consistent cross-branch colour matching when printing multiple regional variants",
  ],
  finishingAndStocks: [
    "Art paper stocks: 90, 100, 130, 150, and 170 GSM in gloss or matte finish",
    "Art card stocks: 210, 250, 300, and 350 GSM for covers, desk tents, and folders",
    "Hy-Tek matte and gloss thermal lamination to resist cracking along brochure folds",
    "Spot gloss UV and drip-off textured UV for high-contrast logos and mastheads",
    "Hot foil stamping, embossing, creasing, and accurate guillotine trimming on Polar 92 EM",
    "Counted shrink-wrapped sets or flat-boxed branch dispatches for multi-location clients",
  ],
  regionalDeliveryNote:
    "Seasonal calendar and launch brochure campaigns depend on predictable press dates. Every sheet prints and finishes inside our Bamunimaidam, Guwahati plant before packing into branch-labelled cartons for delivery across Guwahati, Assam, Meghalaya, Arunachal Pradesh, Nagaland, Manipur, Mizoram, Tripura, and Sikkim.",
  buyerQuestions: [
    {
      question: "When should corporate calendar bulk orders be booked?",
      answer:
        "Calendar presses hit peak capacity from October through December each year. Booking artwork approval and paper stock allocation 4 to 6 weeks ahead of your distribution date keeps production schedules smooth across large multi-sheet runs.",
    },
    {
      question: "Can you pack brochures or calendars separately for branch offices?",
      answer:
        "Yes. If you provide a branch allocation sheet when confirming your order, our finishing desk can count, wrap, and label cartons by city or dealership before dispatch across Assam and the Northeast.",
    },
    {
      question: "Do you handle heavy-paper creasing before folding brochures?",
      answer:
        "On coated art stocks of 170 GSM and above, we crease sheets on our Autoprint creasing unit before folding so ink does not crack along the spine or tri-fold edge.",
    },
  ],
};

export default function CommercialCalendarBrochurePrintingPage() {
  return <ServiceDetailTemplate config={CONFIG} />;
}
