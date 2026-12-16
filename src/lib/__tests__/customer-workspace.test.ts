import { describe, expect, it, vi } from "vitest";
import { issueCommercialInvoice } from "@/lib/payments/billing";
import { blankEvent, eventDetailsSchema, packageLimits } from "@/lib/customer/event";
import { guestSlug, signOrder, validOrderToken } from "@/lib/customer/workspace";

const config = {
  ledger: { mode: "test" as const, webhookSecret: "test-webhook", ledgerUrl: "https://ledger.example", ledgerToken: "test" },
  secret: "test-portal-secret-for-signatures-only",
};

describe("customer workspace boundaries", () => {
  it("scopes verified access to the order, environment, purpose, and expiry", () => {
    const token = signOrder(config, "plink_First", "open", 60);
    expect(validOrderToken(config, "plink_First", "open", token)).toBe(true);
    expect(validOrderToken(config, "plink_Second", "open", token)).toBe(false);
    expect(validOrderToken(config, "plink_First", "session", token)).toBe(false);
    expect(validOrderToken({ ...config, ledger: { ...config.ledger, mode: "live" } }, "plink_First", "open", token)).toBe(false);
    expect(validOrderToken(config, "plink_First", "open", signOrder(config, "plink_First", "open", -1))).toBe(false);
    expect(guestSlug(config, "plink_First")).toMatch(/^[a-f0-9]{36}$/);
    expect(guestSlug(config, "plink_First")).not.toBe(guestSlug(config, "plink_Second"));
  });

  it("denies unsafe URL schemes and preserves sold hosting and schedule limits", () => {
    expect(eventDetailsSchema.safeParse({ ...blankEvent, responseLink: "javascript:alert(1)" }).success).toBe(false);
    expect(eventDetailsSchema.safeParse({ ...blankEvent, responseLink: "https://example.com/rsvp" }).success).toBe(true);
    expect(packageLimits("baseline").hostingDays).toBe(0);
    expect(packageLimits("plus")).toMatchObject({ entries: 1, hostingDays: 30 });
    expect(packageLimits("complete")).toMatchObject({ entries: 3, hostingDays: 90 });
  });
  it("issues a stable commercial invoice only with an approved billing mode and seller profile", () => {
    const date = "2026-12-15T00:00:00.000Z";
    const reference = "JM-61b4c387228f4e41815ea95531f9affe";
    vi.stubEnv("BILLING_DOCUMENT_MODE", "receipt");
    vi.stubEnv("BILLING_ISSUER_NAME", "Sample Studio");
    vi.stubEnv("BILLING_ISSUER_ADDRESS", "");
    try {
      expect(issueCommercialInvoice(reference, date)).toBeUndefined();
      vi.stubEnv("BILLING_DOCUMENT_MODE", "commercial-invoice");
      expect(issueCommercialInvoice(reference, date)).toBeUndefined();
      vi.stubEnv("BILLING_ISSUER_ADDRESS", "New Delhi, India");
      expect(issueCommercialInvoice(reference, date)).toEqual({
        issuerName: "Sample Studio", issuerAddress: "New Delhi, India",
        number: "INV-61B4C387228F4E41815EA95531F9AFFE", issuedAt: date,
      });
    } finally {
      vi.unstubAllEnvs();
    }
  });

});
