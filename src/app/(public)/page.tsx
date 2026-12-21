import type { Metadata } from "next";
import HomeClient from "@/components/HomeClient";

export const metadata: Metadata = {
  title: {
    absolute: "Aurora Fine Arts | Industrial Offset, Web & Commercial Printing",
  },
  description:
    "Northeast India's premier commercial offset, web, digital, and fine binding press since 1992. Operating an 18,000 sq. ft. facility in Bamunimaidam, Guwahati.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Aurora Fine Arts | Industrial Offset, Web & Commercial Printing",
    description:
      "Northeast India's premier commercial offset, web, digital, and fine binding press since 1992.",
    url: "/",
    type: "website",
  },
};

const HERO_DATA = {
  headline: "AURORA FINE ARTS.",
  subheadline:
    "High-volume offset, commercial printing, and precision binding—manufactured entirely in-house in Guwahati.",
  backgroundMediaUrl: "",
};

const CORE_SERVICES = [
  {
    _id: "1",
    title: "OFFSET PRINTING",
    description:
      "High-volume sheetfed and web offset with crisp color fidelity at industrial scale.",
    icon: "OFFSET",
    badge: "OFFSET",
    image: "/images/home/01-offset-printing",
    hoverImageUrl: "/images/home/01-offset-printing",
    has1200: true,
    accentColor: "#00B7EB",
    href: "/services",
  },
  {
    _id: "2",
    title: "COMMERCIAL & BULK PRINT",
    description:
      "Calendars, brochures, periodicals, catalogs, and institutional print runs.",
    icon: "COMMERCIAL",
    badge: "COMMERCIAL",
    image: "/images/home/02-commercial-bulk-print",
    hoverImageUrl: "/images/home/02-commercial-bulk-print",
    has1200: false,
    accentColor: "#EC008C",
    href: "/services",
  },
  {
    _id: "3",
    title: "FINE BINDING",
    description:
      "Smyth sewing, automated perfect binding, foil stamping, and hardcover finishing.",
    icon: "BINDERY",
    badge: "BINDERY",
    image: "/images/home/03-fine-binding",
    hoverImageUrl: "/images/home/03-fine-binding",
    has1200: false,
    accentColor: "#FFD700",
    href: "/services",
  },
];

const FEATURED_MACHINERY = [
  {
    _id: "m1",
    pressName: "KOMORI LITHRONE GL-437 (GL37)",
    machineName: "KOMORI LITHRONE GL-437 (GL37)",
    alt: "Komori Lithrone GL-437 Flagship 4-Colour Offset Press at Aurora Fine Arts",
    capacity: '1 No. 37" (A1+) 4-Colour Sheetfed Offset Press',
    technicalSpecs: [
      "FLAGSHIP 4-COLOUR",
      "PCC SOFTWARE + CIP4",
      "640 × 940 MM",
    ],
    imageUrl: "/images/machinery/10-offset-press-komori-lithrone-gl-437",
    placeholderImageUrl: "/images/machinery/10-offset-press-komori-lithrone-gl-437",
    has1200: true,
  },
  {
    _id: "m2",
    pressName: "KOMORI ENTHRONE 429",
    machineName: "KOMORI ENTHRONE 429",
    alt: "Twin Komori Enthrone 429 4-Colour Offset Presses at Aurora Fine Arts",
    capacity: '2 Nos. 29" 4-Colour Sheetfed Offset Presses',
    technicalSpecs: [
      "TWIN CPC 4-COLOUR",
      "PCC + CIP4 PREPRESS",
      "530 × 750 MM",
    ],
    imageUrl: "/images/machinery/03-offset-press-komori-enthrone-429",
    placeholderImageUrl: "/images/machinery/03-offset-press-komori-enthrone-429",
    has1200: false,
  },
];

const FEATURED_PRODUCTS = [
  {
    _id: "p1",
    title: "Premium Calendars",
    category: "LARGE FORMAT",
    alt: "Premium Calendars printed with large-format offset and UV coating at Aurora Fine Arts",
    shortDescription: "Large-format offset printing with crisp UV coating.",
    imageUrl: "/images/services/01-premium-calendars",
    accentColor: "#00B7EB",
  },
  {
    _id: "p2",
    title: "Greeting Cards",
    category: "FOIL & DIE-CUT",
    alt: "Die-cut folded Greeting Cards with foil stamping manufactured at Aurora Fine Arts",
    shortDescription: "Die-cut folded cards with precision foil stamping.",
    imageUrl: "/images/services/02-greeting-cards",
    accentColor: "#EC008C",
  },
  {
    _id: "p3",
    title: "Fine Books",
    category: "HARDCOVER",
    alt: "Hardcover Smyth-sewn Fine Books printed and bound at Aurora Fine Arts",
    shortDescription: "Hardcover editions with durable Smyth-sewn binding.",
    imageUrl: "/images/services/03-fine-books",
    accentColor: "#FFD700",
  },
];

export default function Home() {
  return (
    <HomeClient
      hero={HERO_DATA}
      services={CORE_SERVICES}
      machinery={FEATURED_MACHINERY}
      products={FEATURED_PRODUCTS}
    />
  );
}
