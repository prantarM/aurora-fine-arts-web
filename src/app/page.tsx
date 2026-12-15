import { client } from "@/sanity/lib/client";
import { heroQuery, machineryQuery, servicesQuery, featuredProductsQuery } from "@/sanity/lib/queries";
import HomeClient from "@/components/HomeClient";

// Revalidate every 60 seconds
export const revalidate = 60;

const MOCK_HERO = {
  headline: "AURORA FINE ARTS.",
  subheadline:
    "A 30-year legacy of industrial printing. We don't just offer services; we are the heavy-iron manufacturer behind them. From high-volume commercial offset to precision packaging, if it requires ink, paper, and scale, we engineer and produce it entirely in-house.",
  backgroundMediaUrl: "",
};

const MOCK_SERVICES = [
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
    description: "High-volume calendars, brochures, periodicals, and promotional displays.",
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

const MOCK_MACHINERY = [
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

const MOCK_PRODUCTS = [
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

export default async function Home() {
  let hero,
    services,
    machinery: Record<string, unknown>[] | undefined,
    products: Record<string, unknown>[] | undefined;

  try {
    hero = await client.fetch(heroQuery);
    services = await client.fetch(servicesQuery);
    machinery = await client.fetch(machineryQuery);
    products = await client.fetch(featuredProductsQuery);
  } catch (e) {
    console.warn("Sanity fetch failed, using mock data.");
  }

  // Fallback to mock data if empty (e.g. project uninitialized)
  const activeHero = {
    ...(hero || MOCK_HERO),
    backgroundMediaUrl: "",
  };
  const rawServices = services?.length ? services : MOCK_SERVICES;
  const activeServices = rawServices.slice(0, 3).map((s: any, idx: number) => {
    const fallback = MOCK_SERVICES[idx] || MOCK_SERVICES[0];
    const isLegacyPackaging =
      typeof s?.title === "string" &&
      s.title.trim().toUpperCase() === "CUSTOM PACKAGING";

    return {
      ...fallback,
      ...s,
      title: isLegacyPackaging
        ? "COMMERCIAL & BULK PRINT"
        : s?.title || fallback.title,
      description: isLegacyPackaging
        ? "High-volume calendars, brochures, periodicals, and promotional displays."
        : s?.description || fallback.description,
      icon: isLegacyPackaging ? "C/P" : s?.icon || fallback.icon,
      badge: isLegacyPackaging ? "C/P" : s?.badge || s?.icon || fallback.badge,
      image: fallback.image,
      hoverImageUrl: fallback.hoverImageUrl,
      has1200: fallback.has1200,
      accentColor: fallback.accentColor,
      href: s?.href || fallback.href,
    };
  });
  const activeMachinery = MOCK_MACHINERY.map((fallback, idx) => {
    const remote = machinery?.[idx];
    return {
      ...remote,
      ...fallback,
      imageUrl: fallback.imageUrl,
      placeholderImageUrl: fallback.placeholderImageUrl,
      has1200: fallback.has1200,
    };
  });
  const activeProducts = MOCK_PRODUCTS.map((fallback, idx) => {
    const remote = products?.[idx];
    return {
      ...remote,
      ...fallback,
      imageUrl: fallback.imageUrl,
    };
  });

  return (
    <HomeClient 
      hero={activeHero} 
      services={activeServices} 
      machinery={activeMachinery} 
      products={activeProducts}
    />
  );
}
