import { NextRequest } from "next/server";
import { describe, expect, it, vi } from "vitest";
import { handleQuotationPost } from "@/app/api/quotations/route";
import { handlePartnerApplyPost } from "@/app/api/partners/apply/route";
import { SlidingWindowRateLimiter } from "@/lib/inquiry/rate-limit";
import type { InquiryDeliveryConfig, SiteConfig } from "@/data/site-config";

const SITE_CONFIG: SiteConfig = {
  brand: "Jayant Moments",
  category: "Digital celebration studio",
  tagline: "Every moment. Beautifully connected.",
  endorsement: "Powered by Jayant Systems",
  canonicalOrigin: "https://jayantmoments.example",
  contactChannels: {
    email: null,
    phone: null,
    whatsappNumber: null,
    whatsappHref: null,
  },
};

const PREVIEW_DELIVERY: InquiryDeliveryConfig = {
  mode: "preview",
  provider: "disabled",
  recipientEmail: null,
  fromEmail: null,
  resendApiKey: null,
  webhookUrl: null,
  webhookSecret: null,
  reasonIfPreview: "Preview mode",
};

const WEBHOOK_DELIVERY: InquiryDeliveryConfig = {
  mode: "live",
  provider: "webhook",
  recipientEmail: null,
  fromEmail: null,
  resendApiKey: null,
  webhookUrl: "https://hooks.example.com/crm",
  webhookSecret: "sec_123",
  reasonIfPreview: null,
};

describe("commercial APIs (/api/quotations & /api/partners/apply)", () => {
  it("recalculates quotation server-side and fails closed in Preview Mode", async () => {
    const req = new NextRequest("https://jayantmoments.example/api/quotations", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        origin: "https://jayantmoments.example",
      },
      body: JSON.stringify({
        eventCategorySlug: "weddings",
        eventDate: "2027-02-14",
        dateNotDecided: false,
        location: "New Delhi",
        expectedGuests: 250,
        ceremonyCount: 3,
        selectedPackageId: "experience",
        selectedServiceCapabilities: ["rsvp", "qr-photo-sharing"],
        selectedAddOnIds: ["rsvp-dashboard", "qr-standee-design"],
        designTier: "cinematic",
        extraStoragePacks: 0,
        extraHostingYears: 0,
        supportLevel: "scheduled-remote",
        contactName: "Test Host",
        contactEmail: "host@example.com",
        privacyAccepted: true,
        marketingConsent: false,
      }),
    });

    const res = await handleQuotationPost(req, {
      siteConfig: SITE_CONFIG,
      deliveryConfig: PREVIEW_DELIVERY,
      rateLimiter: new SlidingWindowRateLimiter(),
    });

    expect(res.status).toBe(503);
    const json = (await res.json()) as {
      code: string;
      referenceId: string;
      estimate: { estimatedMinInr: number };
    };
    expect(json.code).toBe("DELIVERY_UNCONFIGURED");
    expect(json.referenceId).toMatch(/^JM-EST-/);
    expect(json.estimate.estimatedMinInr).toBe(19999);
  });

  it("delivers partner applications to webhook when configured", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response("ok", { status: 200 }));
    const req = new NextRequest("https://jayantmoments.example/api/partners/apply", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        origin: "https://jayantmoments.example",
      },
      body: JSON.stringify({
        businessName: "Aura Weddings",
        businessCategory: "wedding-planner",
        contactPerson: "Riya Sharma",
        businessEmail: "riya@auraweddings.example",
        businessPhone: "+91 98111 22334",
        city: "New Delhi",
        annualEventVolume: "16-40",
        preferredModel: "reseller",
        requirements: "Looking to bundle digital invitations and QR galleries.",
        privacyAccepted: true,
      }),
    });

    const res = await handlePartnerApplyPost(req, {
      siteConfig: SITE_CONFIG,
      deliveryConfig: WEBHOOK_DELIVERY,
      rateLimiter: new SlidingWindowRateLimiter(),
      fetchImpl: fetchMock as unknown as typeof fetch,
    });

    expect(res.status).toBe(200);
    const json = (await res.json()) as { ok: boolean; referenceId: string };
    expect(json.ok).toBe(true);
    expect(json.referenceId).toMatch(/^JM-PTR-/);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("blocks cross-origin requests on commercial endpoints", async () => {
    const req = new NextRequest("https://jayantmoments.example/api/quotations", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        origin: "https://evil.example",
      },
      body: JSON.stringify({}),
    });

    const res = await handleQuotationPost(req, {
      siteConfig: SITE_CONFIG,
      deliveryConfig: PREVIEW_DELIVERY,
      rateLimiter: new SlidingWindowRateLimiter(),
    });

    expect(res.status).toBe(403);
  });
});
