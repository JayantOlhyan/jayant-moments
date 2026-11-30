import { describe, expect, it } from "vitest";
import { NextRequest } from "next/server";
import {
  createInquirySchema,
  isValidCalendarDate,
  isValidInternationalPhone,
  parseOccasionParam,
} from "@/lib/inquiry/schema";
import { SlidingWindowRateLimiter } from "@/lib/inquiry/rate-limit";
import { handleInquiryPost } from "@/app/api/inquire/route";
import type { InquiryDeliveryConfig, SiteConfig } from "@/data/site-config";

const baseSiteConfig: SiteConfig = {
  brand: "Jayant Moments",
  category: "Digital celebration studio",
  tagline: "Every occasion. Every memory.",
  endorsement: "Powered by Jayant Systems",
  canonicalOrigin: "https://jayantmoments.example",
  contactChannels: {
    email: "hello@jayantmoments.example",
    phone: "+91 98000 00000",
    whatsappNumber: null,
    whatsappHref: null,
  },
};

const previewDeliveryConfig: InquiryDeliveryConfig = {
  mode: "preview",
  provider: "disabled",
  recipientEmail: null,
  fromEmail: null,
  resendApiKey: null,
  webhookUrl: null,
  webhookSecret: null,
  reasonIfPreview: "Preview mode active.",
};

const liveWebhookConfig: InquiryDeliveryConfig = {
  mode: "live",
  provider: "webhook",
  recipientEmail: null,
  fromEmail: null,
  resendApiKey: null,
  webhookUrl: "https://hooks.jayantmoments.example/inquiry",
  webhookSecret: "top-secret-token",
  reasonIfPreview: null,
};

function makeValidBody(overrides: Record<string, unknown> = {}) {
  return {
    name: "Ananya & Rohan Sharma-Verma",
    occasion: "weddings",
    contactPreference: "email",
    email: "ananya@example.com",
    phone: "",
    eventDate: "",
    dateNotDecided: true,
    projectSummary:
      "Looking for a calm bilingual-friendly weekend website covering two functions in Pune.",
    budgetBand: "Not decided yet",
    preferredLanguage: "English",
    privacyAccepted: true,
    website: "",
    ...overrides,
  };
}

function makeRequest(
  body: unknown,
  headers: Record<string, string> = {},
): NextRequest {
  const raw = typeof body === "string" ? body : JSON.stringify(body);
  return new NextRequest("https://jayantmoments.example/api/inquire", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      origin: "https://jayantmoments.example",
      "x-forwarded-for": "203.0.113.42",
      ...headers,
    },
    body: raw,
  });
}

describe("inquiry schema validation", () => {
  it("validates query occasion allowlist cleanly", () => {
    expect(parseOccasionParam("corporate")).toBe("corporate");
    expect(parseOccasionParam("not-sure")).toBe("not-sure");
    expect(parseOccasionParam("bad-slug")).toBeUndefined();
    expect(parseOccasionParam("<script>alert(1)</script>")).toBeUndefined();
  });

  it("supports international phones and varied calendar dates", () => {
    expect(isValidInternationalPhone("+44 20 7946 0958")).toBe(true);
    expect(isValidInternationalPhone("+91 98111 22334")).toBe(true);
    expect(isValidInternationalPhone("123")).toBe(false);
    expect(isValidCalendarDate("2027-02-28")).toBe(true);
    expect(isValidCalendarDate("2027-02-30")).toBe(false);
  });

  it("requires email when email preference is selected, and phone when phone is selected", () => {
    const schema = createInquirySchema(["email", "phone"]);

    const missingEmail = schema.safeParse(
      makeValidBody({ contactPreference: "email", email: "" }),
    );
    expect(missingEmail.success).toBe(false);

    const missingPhone = schema.safeParse(
      makeValidBody({ contactPreference: "phone", email: "", phone: "" }),
    );
    expect(missingPhone.success).toBe(false);

    const validIntlPhone = schema.safeParse(
      makeValidBody({
        contactPreference: "phone",
        email: "",
        phone: "+65 6123 4567",
      }),
    );
    expect(validIntlPhone.success).toBe(true);
  });

  it("requires privacy consent and minimum summary length", () => {
    const schema = createInquirySchema(["email"]);
    const res = schema.safeParse(
      makeValidBody({ projectSummary: "Too short", privacyAccepted: false }),
    );
    expect(res.success).toBe(false);
    if (!res.success) {
      const fields = res.error.issues.map((i) => i.path[0]);
      expect(fields).toContain("projectSummary");
      expect(fields).toContain("privacyAccepted");
    }
  });
});

describe("POST /api/inquire handler", () => {
  it("returns 503 in preview mode without pretending success", async () => {
    const limiter = new SlidingWindowRateLimiter();
    const res = await handleInquiryPost(makeRequest(makeValidBody()), {
      siteConfig: baseSiteConfig,
      deliveryConfig: previewDeliveryConfig,
      rateLimiter: limiter,
    });

    expect(res.status).toBe(503);
    const json = await res.json();
    expect(json.ok).toBe(false);
    expect(json.code).toBe("DELIVERY_UNCONFIGURED");
  });

  it("returns 400 with fieldErrors on invalid input", async () => {
    const limiter = new SlidingWindowRateLimiter();
    const res = await handleInquiryPost(
      makeRequest(makeValidBody({ name: "", email: "not-an-email" })),
      {
        siteConfig: baseSiteConfig,
        deliveryConfig: liveWebhookConfig,
        rateLimiter: limiter,
      },
    );

    expect(res.status).toBe(400);
    const json = await res.json();
    expect(json.ok).toBe(false);
    expect(json.code).toBe("VALIDATION_ERROR");
    expect(json.fieldErrors.name).toBeDefined();
    expect(json.fieldErrors.email).toBeDefined();
  });

  it("rejects honeypot submissions without calling upstream delivery", async () => {
    let called = false;
    const limiter = new SlidingWindowRateLimiter();
    const res = await handleInquiryPost(
      makeRequest(makeValidBody({ website: "https://spam.invalid" })),
      {
        siteConfig: baseSiteConfig,
        deliveryConfig: liveWebhookConfig,
        rateLimiter: limiter,
        fetchImpl: async () => {
          called = true;
          return new Response("ok", { status: 200 });
        },
      },
    );

    expect(res.status).toBe(400);
    expect(called).toBe(false);
  });

  it("enforces payload size limit (413) and cross-origin guard (403)", async () => {
    const limiter = new SlidingWindowRateLimiter();
    const crossOrigin = await handleInquiryPost(
      makeRequest(makeValidBody(), { origin: "https://evil.example" }),
      {
        siteConfig: baseSiteConfig,
        deliveryConfig: liveWebhookConfig,
        rateLimiter: limiter,
      },
    );
    expect(crossOrigin.status).toBe(403);

    const oversized = await handleInquiryPost(
      makeRequest(makeValidBody({ projectSummary: "x".repeat(20_000) })),
      {
        siteConfig: baseSiteConfig,
        deliveryConfig: liveWebhookConfig,
        rateLimiter: limiter,
      },
    );
    expect(oversized.status).toBe(413);
  });

  it("enforces rate limiting with 429 and Retry-After", async () => {
    const nowMs = 1_000_000;
    const limiter = new SlidingWindowRateLimiter({
      maxRequests: 2,
      windowMs: 60_000,
      now: () => nowMs,
    });

    const okFetch: typeof fetch = async () =>
      new Response(JSON.stringify({ ok: true }), { status: 200 });

    const r1 = await handleInquiryPost(makeRequest(makeValidBody()), {
      siteConfig: baseSiteConfig,
      deliveryConfig: liveWebhookConfig,
      rateLimiter: limiter,
      fetchImpl: okFetch,
    });
    const r2 = await handleInquiryPost(makeRequest(makeValidBody()), {
      siteConfig: baseSiteConfig,
      deliveryConfig: liveWebhookConfig,
      rateLimiter: limiter,
      fetchImpl: okFetch,
    });
    const r3 = await handleInquiryPost(makeRequest(makeValidBody()), {
      siteConfig: baseSiteConfig,
      deliveryConfig: liveWebhookConfig,
      rateLimiter: limiter,
      fetchImpl: okFetch,
    });

    expect(r1.status).toBe(200);
    expect(r2.status).toBe(200);
    expect(r3.status).toBe(429);
    expect(r3.headers.get("retry-after")).toBe("60");
  });

  it("returns 502 with generic retriable message when upstream fails and never leaks secrets", async () => {
    const limiter = new SlidingWindowRateLimiter();
    const res = await handleInquiryPost(makeRequest(makeValidBody()), {
      siteConfig: baseSiteConfig,
      deliveryConfig: liveWebhookConfig,
      rateLimiter: limiter,
      fetchImpl: async () => new Response("upstream error", { status: 500 }),
    });

    expect(res.status).toBe(502);
    const json = await res.json();
    expect(json.ok).toBe(false);
    expect(json.code).toBe("UPSTREAM_UNAVAILABLE");
    expect(JSON.stringify(json)).not.toContain("top-secret-token");
  });

  it("returns 200 with opaque referenceId and channel when provider accepts", async () => {
    const limiter = new SlidingWindowRateLimiter();
    const res = await handleInquiryPost(
      makeRequest(makeValidBody(), { "x-idempotency-key": "req-123" }),
      {
        siteConfig: baseSiteConfig,
        deliveryConfig: liveWebhookConfig,
        rateLimiter: limiter,
        fetchImpl: async () => new Response("ok", { status: 202 }),
      },
    );

    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.ok).toBe(true);
    expect(json.referenceId).toMatch(/^JM-[A-Z0-9]{8}$/);
    expect(json.channel).toBe("email");
  });
});
