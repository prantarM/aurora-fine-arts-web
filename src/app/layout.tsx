import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";
import {
  FOUNDING_YEAR,
  GBP_MAPS_URL,
  LOCALITY,
  OG_IMAGE_PATH,
  PHONE_NUMBERS,
  PUBLIC_EMAIL,
  SITE_NAME,
  SITE_URL,
} from "@/lib/siteConfig";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Aurora Fine Arts | Industrial Offset, Web & Commercial Printing",
    template: "%s | Aurora Fine Arts",
  },
  description:
    "Commercial B2B offset, web, and book printing manufacturer in Bamunimaidam, Guwahati serving Assam and Northeast India since 1992.",
  openGraph: {
    siteName: SITE_NAME,
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    images: [
      {
        url: OG_IMAGE_PATH,
        alt: "Aurora Fine Arts: Commercial Offset, Web & Book Printing Press in Bamunimaidam, Guwahati",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aurora Fine Arts | Industrial Offset, Web & Commercial Printing",
    description:
      "Commercial B2B offset, web, and book printing manufacturer in Bamunimaidam, Guwahati serving Assam and Northeast India since 1992.",
    images: [OG_IMAGE_PATH],
  },
  icons: {
    icon: [{ url: "/logo.svg", type: "image/svg+xml" }],
    shortcut: "/logo.svg",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["LocalBusiness", "Organization"],
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/logo.svg`,
      image: `${SITE_URL}${OG_IMAGE_PATH}`,
      foundingDate: String(FOUNDING_YEAR),
      priceRange: "₹₹",
      email: PUBLIC_EMAIL,
      telephone: PHONE_NUMBERS.map((p) => p.display),
      hasMap: GBP_MAPS_URL,
      address: {
        "@type": "PostalAddress",
        streetAddress: `Aurora Fine Arts Press Complex, Industrial Estate, ${LOCALITY}`,
        addressLocality: "Guwahati",
        addressRegion: "Assam",
        postalCode: "781021",
        addressCountry: "IN",
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
          ],
          opens: "09:30",
          closes: "18:30",
        },
      ],
      areaServed: [
        "Guwahati",
        "Assam",
        "Meghalaya",
        "Arunachal Pradesh",
        "Nagaland",
        "Manipur",
        "Mizoram",
        "Tripura",
        "Sikkim",
      ],
      knowsAbout: [
        "Komori Lithrone GL-437 (640 × 940 mm) sheetfed offset printing",
        "Komori Enthrone (530 × 750 mm) sheetfed offset printing",
        "Web offset printing",
        "Bookbinding and hardcover finishing",
        "Commercial print manufacturing",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${spaceGrotesk.variable} font-sans antialiased bg-white text-black`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
