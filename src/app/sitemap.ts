import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/siteConfig";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-21");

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
