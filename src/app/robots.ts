import type { MetadataRoute } from "next";
import { getSiteConfig } from "@/data/site-config";

export default function robots(): MetadataRoute.Robots {
  const { canonicalOrigin } = getSiteConfig();

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    ...(canonicalOrigin ? { sitemap: `${canonicalOrigin}/sitemap.xml` } : {}),
  };
}
