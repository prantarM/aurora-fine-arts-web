import type { Metadata } from "next";
import QuoteClient from "@/components/QuoteClient";

export const metadata: Metadata = {
  title: "Request for Quotation (RFQ)",
  description:
    "Submit a direct requirement brief or build custom B2B printing specifications for offset books, calendars, magazines, packaging, and commercial print at Aurora Fine Arts, Guwahati.",
  alternates: {
    canonical: "/quote",
  },
  openGraph: {
    title: "Request for Quotation (RFQ) | Aurora Fine Arts",
    description:
      "Submit your commercial print specifications directly to the Aurora Fine Arts estimating desk in Guwahati.",
    url: "/quote",
    type: "website",
  },
};

export default function QuotePage() {
  return <QuoteClient />;
}
