import type { MetadataRoute } from "next";
import { getSiteConfig } from "@/data/site-config";
import { buildSitemapEntries } from "@/lib/sitemap-entries";

export default function sitemap(): MetadataRoute.Sitemap {
  const { canonicalOrigin } = getSiteConfig();
  return buildSitemapEntries(canonicalOrigin);
}
