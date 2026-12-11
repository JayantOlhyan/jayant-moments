import { describe, expect, it } from "vitest";
import { PRODUCT_FAMILIES } from "@/data/product-families";
import { SERVICE_CATALOG } from "@/data/service-catalog";
import { EVENT_CATEGORIES } from "@/data/event-categories";
import { DEMO_EXPERIENCES } from "@/data/demos";
import { VERIFIED_PORTFOLIO_PROJECTS, PENDING_PORTFOLIO_PROJECTS } from "@/data/portfolio";
import { PARTNER_VERTICALS } from "@/data/partners";
import { buildSitemapEntries } from "@/lib/sitemap-entries";

describe("commercial catalog, taxonomy & portfolio integrity", () => {
  it("contains all 12 product families with unique slugs", () => {
    expect(PRODUCT_FAMILIES).toHaveLength(12);
    expect(new Set(PRODUCT_FAMILIES.map((f) => f.slug)).size).toBe(12);
  });

  it("contains all 6 event categories and valid service/demo references", () => {
    expect(EVENT_CATEGORIES).toHaveLength(6);
    const serviceIds = new Set(SERVICE_CATALOG.map((s) => s.id));
    const demoSlugs = new Set(DEMO_EXPERIENCES.map((d) => d.slug));

    for (const category of EVENT_CATEGORIES) {
      for (const sId of category.recommendedServiceIds) {
        expect(serviceIds.has(sId)).toBe(true);
      }
      for (const dSlug of category.relatedDemoSlugs) {
        expect(demoSlugs.has(dSlug)).toBe(true);
      }
    }
  });

  it("contains 10 interactive demos with explicit demo notices", () => {
    expect(DEMO_EXPERIENCES).toHaveLength(10);
    expect(DEMO_EXPERIENCES.filter((d) => d.isFlagship)).toHaveLength(3);
    for (const demo of DEMO_EXPERIENCES) {
      expect(demo.demoNotice.length).toBeGreaterThan(15);
    }
  });

  it("separates verified school project from pending anniversary item", () => {
    expect(VERIFIED_PORTFOLIO_PROJECTS).toHaveLength(1);
    expect(VERIFIED_PORTFOLIO_PROJECTS[0].liveUrl).toBe(
      "https://sv-co-ed-dichaon-kalan.netlify.app/",
    );
    expect(PENDING_PORTFOLIO_PROJECTS[0].status).toBe("pending-verification");
  });

  it("includes 5 B2B partner verticals and publishes commercial routes in sitemap", () => {
    expect(PARTNER_VERTICALS).toHaveLength(5);
    const urls = buildSitemapEntries("https://jayantmoments.example").map((e) => e.url);
    expect(urls).toContain("https://jayantmoments.example/solutions/moments-invite");
    expect(urls).toContain("https://jayantmoments.example/events/weddings");
    expect(urls).toContain("https://jayantmoments.example/build-your-package");
    expect(urls).toContain("https://jayantmoments.example/partners/wedding-planners");
    expect(urls.some((u) => u.includes("/dashboard"))).toBe(false);
    expect(urls.some((u) => u.includes("/e/"))).toBe(false);
  });
});
