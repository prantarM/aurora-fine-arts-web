import type { Metadata } from "next";
import QuoteClient from "@/components/QuoteClient";

export const metadata: Metadata = {
  title: "Request for Quotation (RFQ) | Aurora Fine Arts",
  description:
    "Submit a direct requirement brief or build custom B2B printing specifications for offset books, calendars, magazines, packaging, and commercial print at Aurora Fine Arts, Guwahati.",
};

export default function QuotePage() {
  return <QuoteClient />;
}
