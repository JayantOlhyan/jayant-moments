import { describe, expect, it } from "vitest";
import { PRICING_CONFIG, formatInr } from "@/data/pricing";
import {
  calculateQuotationEstimate,
  recommendPackage,
} from "@/lib/pricing/calculator";

describe("INR pricing & quotation calculator", () => {
  it("formats INR values using Indian numbering", () => {
    expect(formatInr(2999)).toBe("₹2,999");
    expect(formatInr(19999)).toBe("₹19,999");
    expect(formatInr(149999)).toBe("₹1,49,999");
  });

  it("prevents double-charging when add-ons are already included in selected package", () => {
    const estimate = calculateQuotationEstimate({
      eventCategorySlug: "weddings",
      ceremonyCount: 3,
      expectedGuests: 250,
      selectedPackageId: "experience",
      selectedServiceCapabilities: ["rsvp", "qr-photo-sharing", "live-photo-wall"],
      selectedAddOnIds: ["rsvp-dashboard", "live-photo-wall", "digital-guestbook", "qr-standee-design"],
      designTier: "cinematic",
      extraStoragePacks: 0,
      extraHostingYears: 0,
      supportLevel: "scheduled-remote",
    });

    expect(estimate.estimatedMinInr).toBe(19999);
    expect(estimate.includedSavingsInr).toBe(1999 + 2999 + 1499 + 499);
    const includedItems = estimate.lineItems.filter((item) => item.includedInPackage);
    expect(includedItems).toHaveLength(4);
    for (const item of includedItems) {
      expect(item.totalMinInr).toBe(0);
    }
  });

  it("handles range add-ons and custom-quote add-ons accurately", () => {
    const estimate = calculateQuotationEstimate({
      eventCategorySlug: "personal-celebrations",
      ceremonyCount: 1,
      expectedGuests: 80,
      selectedPackageId: "signature",
      selectedServiceCapabilities: ["rsvp"],
      selectedAddOnIds: ["custom-invitation-video", "physical-signage"],
      designTier: "personalised",
      extraStoragePacks: 0,
      extraHostingYears: 0,
      supportLevel: "standard",
    });

    // Signature ₹7,999 + Video (₹1,999 - ₹5,999) + Physical signage (custom)
    expect(estimate.estimatedMinInr).toBe(7999 + 1999);
    expect(estimate.estimatedMaxInr).toBe(7999 + 5999);
    expect(estimate.hasRange).toBe(true);
    expect(estimate.hasCustomQuoteItems).toBe(true);
    expect(estimate.customQuoteItems).toContain("Physical signage");
  });

  it("recommends Bespoke for corporate events or QR check-in workflows", () => {
    const rec = recommendPackage({
      eventCategorySlug: "corporate-events",
      ceremonyCount: 1,
      expectedGuests: 120,
      selectedServiceCapabilities: ["qr-check-in"],
      selectedAddOnIds: [],
      designTier: "bespoke",
      extraStoragePacks: 0,
      extraHostingYears: 0,
      supportLevel: "standard",
    });
    expect(rec.packageId).toBe("bespoke");
  });

  it("maintains wholesale pricing strictly below retail pricing", () => {
    for (const pkg of PRICING_CONFIG.packages) {
      expect(pkg.wholesalePriceInr).toBeLessThan(pkg.retailPriceInr);
    }
  });
});
