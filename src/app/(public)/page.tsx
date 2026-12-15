import type { Metadata } from "next";
import HomeClient from "@/components/HomeClient";

export const metadata: Metadata = {
  title: {
    absolute: "Aurora Fine Arts | Industrial Offset, Web & Commercial Printing",
  },
  description:
    "Northeast India's premier B2B offset, web, digital, and commercial print manufacturer since 1996. Operating an 18,000 sq. ft. facility in Bamunimaidam, Guwahati.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Aurora Fine Arts | Industrial Offset, Web & Commercial Printing",
    description:
      "Northeast India's premier B2B offset, web, digital, and commercial print manufacturer since 1996.",
    url: "/",
    type: "website",
  },
};

const HERO_DATA = {
  headline: "AURORA FINE ARTS.",
  subheadline:
    "A 30-year legacy of industrial printing. We don't just offer services; we are the heavy-iron manufacturer behind them. From high-volume commercial offset to precision packaging, if it requires ink, paper, and scale, we engineer and produce it entirely in-house.",
  backgroundMediaUrl: "",
};

const CORE_SERVICES = [
  {
    _id: "1",
    title: "OFFSET PRINTING",
    description: "High-volume, impeccable color fidelity. The industrial standard.",
    icon: "O/P",
    badge: "O/P",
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
      "High-volume calendars, brochures, periodicals, and promotional displays.",
    icon: "C/P",
    badge: "C/P",
    image: "/images/home/02-commercial-bulk-print",
    hoverImageUrl: "/images/home/02-commercial-bulk-print",
    has1200: false,
    accentColor: "#E30066",
    href: "/services",
  },
  {
    _id: "3",
    title: "FINE BINDING",
    description: "Smyth sewing, perfect binding, and foil stamping.",
    icon: "F/B",
    badge: "F/B",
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
    capacity: '1 No. Brand-New 37" (A1+) 4-Colour Sheetfed Press',
    technicalSpecs: [
      "[ 01 UNIT // FLAGSHIP 4-COLOUR ]",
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
      "[ 02 UNITS // FULLY CPC 4-COLOUR ]",
      "PCC + CIP4 PREPRESS LINK",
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
    alt: "Premium Calendars printed with large-format offset and UV coating at Aurora Fine Arts",
    shortDescription: "Large-format offset printing with UV coating.",
    imageUrl: "/images/services/01-premium-calendars",
    accentColor: "#00B7EB",
  },
  {
    _id: "p2",
    title: "Greeting Cards",
    alt: "Die-cut folded Greeting Cards with foil stamping manufactured at Aurora Fine Arts",
    shortDescription: "Die-cut folded cards with foil stamping.",
    imageUrl: "/images/services/02-greeting-cards",
    accentColor: "#E30066",
  },
  {
    _id: "p3",
    title: "Fine Books",
    alt: "Hardcover Smyth-sewn Fine Books printed and bound at Aurora Fine Arts",
    shortDescription: "Hardcover Smyth-sewn binding.",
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
