import type { MetadataRoute } from "next";
import { OCCASIONS } from "@/data/occasions";
import { WORK_ITEMS } from "@/data/work";

export function buildSitemapEntries(
  canonicalOrigin: string | null,
): MetadataRoute.Sitemap {
  if (!canonicalOrigin) {
    return [];
  }

  const base = canonicalOrigin.replace(/\/+$/, "");

  const entries: MetadataRoute.Sitemap = [
    { url: `${base}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/services`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/occasions`, changeFrequency: "monthly", priority: 0.9 },
    ...OCCASIONS.map((occasion) => ({
      url: `${base}/occasions/${occasion.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    { url: `${base}/work`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/studio`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/inquire`, changeFrequency: "monthly", priority: 0.9 },
  ];

  // Only include client work with explicit public permissions; provisional studio concepts stay out of the sitemap.
  for (const work of WORK_ITEMS) {
    if (
      work.published &&
      work.status === "client" &&
      work.permissions.ownerSignedOff &&
      work.permissions.clientPermissionGranted
    ) {
      entries.push({
        url: `${base}/work/${work.slug}`,
        changeFrequency: "monthly",
        priority: 0.75,
      });
    }
  }

  return entries;
}
