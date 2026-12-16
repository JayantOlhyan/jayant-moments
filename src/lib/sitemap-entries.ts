import type { MetadataRoute } from "next";
import { OCCASIONS } from "@/data/occasions";
import { WORK_ITEMS } from "@/data/work";
import { PRODUCT_FAMILIES } from "@/data/product-families";
import { SERVICE_CATALOG } from "@/data/service-catalog";
import { EVENT_CATEGORIES } from "@/data/event-categories";
import { PARTNER_VERTICALS } from "@/data/partners";

export function buildSitemapEntries(
  canonicalOrigin: string | null,
): MetadataRoute.Sitemap {
  if (!canonicalOrigin) {
    return [];
  }

  const base = canonicalOrigin.replace(/\/+$/, "");

  const entries: MetadataRoute.Sitemap = [
    { url: `${base}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/about`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/solutions`, changeFrequency: "monthly", priority: 0.9 },
    ...PRODUCT_FAMILIES.map((family) => ({
      url: `${base}/solutions/${family.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    { url: `${base}/services`, changeFrequency: "monthly", priority: 0.9 },
    ...SERVICE_CATALOG.filter((s) => s.availabilityStatus !== "roadmap").map(
      (service) => ({
        url: `${base}/services/${service.slug}`,
        changeFrequency: "monthly" as const,
        priority: 0.8,
      }),
    ),
    { url: `${base}/events`, changeFrequency: "monthly", priority: 0.9 },
    ...EVENT_CATEGORIES.map((category) => ({
      url: `${base}/events/${category.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    { url: `${base}/occasions`, changeFrequency: "monthly", priority: 0.85 },
    ...OCCASIONS.map((occasion) => ({
      url: `${base}/occasions/${occasion.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${base}/pricing`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/packages`, changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/build-your-package`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/portfolio`, changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/demos`, changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/reels`, changeFrequency: "monthly", priority: 0.75 },
    { url: `${base}/partners`, changeFrequency: "monthly", priority: 0.9 },
    ...PARTNER_VERTICALS.map((v) => ({
      url: `${base}/partners/${v.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    { url: `${base}/work`, changeFrequency: "monthly", priority: 0.75 },
    { url: `${base}/studio`, changeFrequency: "monthly", priority: 0.75 },
    { url: `${base}/contact`, changeFrequency: "monthly", priority: 0.85 },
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
