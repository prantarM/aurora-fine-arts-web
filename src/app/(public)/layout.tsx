import React from "react";
import LenisWrapper from "@/components/LenisWrapper";
import PaperBackdrop from "@/components/PaperBackdrop";
import Navbar from "@/components/Navbar";
import PreFooterCTA from "@/components/PreFooterCTA";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <LenisWrapper>
      <PaperBackdrop />
      <Navbar />
      <main className="pt-[76px] sm:pt-[84px] md:pt-[92px] lg:pt-[96px]">
        {children}
      </main>
      <PreFooterCTA />
      <Footer />
      <ScrollToTop />
    </LenisWrapper>
  );
}
