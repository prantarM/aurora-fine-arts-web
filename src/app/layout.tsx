import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import LenisWrapper from "@/components/LenisWrapper";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin", "latin-ext"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://aurorafinearts.com"),
  title: "Aurora Fine Arts | Print.Work",
  description:
    "Northeast India's premier B2B offset, web, and commercial print manufacturer since 1996.",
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
        className={`${spaceGrotesk.variable} ${inter.variable} font-sans antialiased bg-white text-black`}
      >
        <LenisWrapper>
          {children}
          <Footer />
          <ScrollToTop />
        </LenisWrapper>
      </body>
    </html>
  );
}
