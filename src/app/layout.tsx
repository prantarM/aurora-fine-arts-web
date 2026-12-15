import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://aurorafinearts.com"),
  title: {
    default: "Aurora Fine Arts | Industrial Offset, Web & Commercial Printing",
    template: "%s | Aurora Fine Arts",
  },
  description:
    "Northeast India's premier B2B offset, web, and commercial print manufacturer since 1996.",
  openGraph: {
    siteName: "Aurora Fine Arts",
    type: "website",
    locale: "en_IN",
    url: "https://aurorafinearts.com",
  },
  icons: {
    icon: [{ url: "/logo.svg", type: "image/svg+xml" }],
    shortcut: "/logo.svg",
  },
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
        {children}
      </body>
    </html>
  );
}
