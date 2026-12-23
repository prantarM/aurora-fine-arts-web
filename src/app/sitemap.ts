import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/siteConfig";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-21");
  const batch2bLastModified = new Date("2026-12-24");

  return [
    {
      url: `${SITE_URL}/`,
      lastModified,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified,
    },
    {
      url: `${SITE_URL}/services`,
      lastModified,
    },
    {
      url: `${SITE_URL}/services/offset-printing-guwahati`,
      lastModified: batch2bLastModified,
    },
    {
      url: `${SITE_URL}/services/book-printing-binding`,
      lastModified: batch2bLastModified,
    },
    {
      url: `${SITE_URL}/services/packaging-mono-carton-printing`,
      lastModified: batch2bLastModified,
    },
    {
      url: `${SITE_URL}/services/commercial-calendar-brochure-printing`,
      lastModified: batch2bLastModified,
    },
    {
      url: `${SITE_URL}/services/government-institutional-printing`,
      lastModified: batch2bLastModified,
    },
    {
      url: `${SITE_URL}/machinery`,
      lastModified,
    },
    {
      url: `${SITE_URL}/quote`,
      lastModified,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified,
    },
  ];
}
