import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { OCCASIONS, OCCASION_SLUGS } from "@/data/occasions";
import { WORK_ITEMS } from "@/data/work";
import { HOME_FAQS, PROCESS_STEPS, SERVICES } from "@/data/studio";
import { MEDIA_LIST, getMediaAsset } from "@/data/media";
import { SERVICE_CATALOGUE } from "@/data/catalogue";
import { buildSitemapEntries } from "@/lib/sitemap-entries";
import { buildStructuredData } from "@/lib/structured-data";
import { buildWhatsAppHref, parseCanonicalOrigin } from "@/data/site-config";

describe("content, media, and SEO invariants", () => {
  it("contains all 6 unique occasion pages with valid media or keepsake artwork", () => {
    expect(OCCASIONS).toHaveLength(6);
    expect(OCCASIONS.map((o) => o.slug)).toEqual([...OCCASION_SLUGS]);
    const headings = new Set(OCCASIONS.map((o) => o.heroHeading));
    expect(headings.size).toBe(6);

    for (const occasion of OCCASIONS) {
      if (occasion.slug === "retirement-farewell") {
        expect(occasion.visualKind).toBe("keepsake-art");
        expect(occasion.mediaId).toBeUndefined();
      } else {
        expect(occasion.visualKind).toBe("photo");
        expect(occasion.mediaId).toBeDefined();
        if (occasion.mediaId) {
          expect(getMediaAsset(occasion.mediaId).src).toMatch(
            /^\/media\/occasions\//,
          );
        }
      }
    }
  });

  it("verifies every media asset file exists locally with provenance and non-empty alt", () => {
    expect(MEDIA_LIST).toHaveLength(8);
    for (const asset of MEDIA_LIST) {
      const fileOnDisk = path.join(process.cwd(), "public", asset.src);
      expect(fs.existsSync(fileOnDisk)).toBe(true);
      expect(asset.alt.length).toBeGreaterThan(10);
      expect(asset.photographer.length).toBeGreaterThan(0);
      expect(asset.sourceUrl).toMatch(/^https:\/\/www\.pexels\.com\/photo\//);
      expect(asset.width).toBeGreaterThan(0);
      expect(asset.height).toBeGreaterThan(0);
    }
  });

  it("keeps provisional studio concepts strictly separated from signed-off client work", () => {
    expect(WORK_ITEMS.length).toBeGreaterThanOrEqual(3);
    for (const item of WORK_ITEMS) {
      expect(item.status).toBe("concept");
      expect(item.permissions.previewAvailable).toBe(true);
      expect(item.permissions.ownerSignedOff).toBe(false);
      expect(item.permissions.clientPermissionGranted).toBe(false);
      if (item.mediaId) {
        expect(item.mediaId).not.toBe("life-milestone-mood");
        expect(getMediaAsset(item.mediaId)).toBeDefined();
      }
    }
    const retirementConcept = WORK_ITEMS.find(
      (i) => i.slug === "a-life-well-celebrated",
    );
    expect(retirementConcept?.mediaId).toBeUndefined();
    expect(
      WORK_ITEMS.some((item) => item.filterCategory === "corporate"),
    ).toBe(true);
    expect(
      WORK_ITEMS.some((item) => item.filterCategory === "personal-milestones"),
    ).toBe(true);
  });

  it("keeps catalogue services connected to real scope, local artwork and inspectable examples", () => {
    expect(new Set(SERVICE_CATALOGUE.map((entry) => entry.id)).size).toBe(SERVICES.length);
    for (const entry of SERVICE_CATALOGUE) {
      const source = SERVICES.find((service) => service.id === entry.id);
      const example = WORK_ITEMS.find((work) => work.slug === entry.exampleSlug);
      expect(source).toBeDefined();
      expect(entry.hostProvides).toBe(source?.hostProvides);
      expect(entry.scopedSeparately).toBe(source?.scopedSeparately);
      expect(example?.permissions.previewAvailable).toBe(true);
      expect(entry.exampleHref).toBe("/work/" + example?.slug);
      expect(fs.existsSync(path.join(process.cwd(), "public", entry.image))).toBe(true);
    }
    expect(buildSitemapEntries("https://jayantmoments.example").map(entry => entry.url))
      .toContain("https://jayantmoments.example/services");
  });

  it("provides 3 services, 4 process steps, and 8 home FAQs", () => {
    expect(SERVICES).toHaveLength(3);
    expect(PROCESS_STEPS).toHaveLength(4);
    expect(HOME_FAQS).toHaveLength(8);
  });

  it("excludes provisional concepts and privacy/terms from sitemap and omits unconfigured domain", () => {
    expect(buildSitemapEntries(null)).toEqual([]);

    const entries = buildSitemapEntries("https://jayantmoments.example");
    const urls = entries.map((e) => e.url);
    expect(urls).toContain("https://jayantmoments.example/");
    expect(urls).toContain("https://jayantmoments.example/occasions/corporate");
    expect(urls).toContain("https://jayantmoments.example/inquire");
    expect(urls.some((u) => u.includes("/work/the-beginning"))).toBe(false);
    expect(urls.some((u) => u.includes("/privacy"))).toBe(false);
    expect(urls.some((u) => u.includes("/terms"))).toBe(false);
  });

  it("emits only Organization and WebSite JSON-LD without fake Event or Rating schema", () => {
    const ld = buildStructuredData({
      brand: "Jayant Moments",
      category: "Digital celebration studio",
      tagline: "Every occasion. Every memory.",
      endorsement: "Powered by Jayant Systems",
      canonicalOrigin: null,
      contactChannels: {
        email: null,
        phone: null,
        whatsappNumber: null,
        whatsappHref: null,
      },
    });
    const types = ld.map((item) => item["@type"]);
    expect(types).toEqual(["Organization", "WebSite"]);
    expect(ld[0]).not.toHaveProperty("url");
    expect(ld[0]).not.toHaveProperty("aggregateRating");
  });

  it("validates canonical origin and WhatsApp links safely", () => {
    expect(parseCanonicalOrigin("javascript:alert(1)")).toBeNull();
    expect(parseCanonicalOrigin("https://example.com/some/path")).toBe(
      "https://example.com",
    );
    expect(buildWhatsAppHref("+91 98111 22334")).toContain(
      "https://wa.me/919811122334?text=",
    );
    expect(buildWhatsAppHref("123")).toBeNull();
  });
});
