import { createHmac } from "node:crypto";
import { afterEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { POST as createLink } from "@/app/api/payments/razorpay/link/route";
import { POST as receiveWebhook } from "@/app/api/payments/razorpay/webhook/route";
import { EVENT_CATEGORIES } from "@/data/event-categories";
import { getFixedPackage } from "@/data/fixed-packages";

const attempt = "2cda78b8-cc55-4441-8013-9160c5fd8be7";
const link = {
  id: "plink_Example", reference_id: "JM-2cda78b8cc55444180139160c5fd8be7",
  notes: { studio: "jayant_moments", category: "weddings", tier: "plus" },
  amount: 200000, amount_paid: 0, currency: "INR", status: "created", order_id: "order_Example",
  short_url: "https://rzp.io/i/test",
};

function configureTest() {
  vi.stubEnv("RAZORPAY_MODE", "test");
  vi.stubEnv("RAZORPAY_KEY_ID", "rzp_test_mock");
  vi.stubEnv("RAZORPAY_KEY_SECRET", "mock-key");
  vi.stubEnv("RAZORPAY_WEBHOOK_SECRET", "mock-webhook");
  vi.stubEnv("PAYMENT_LEDGER_REST_URL", "https://ledger.example");
  vi.stubEnv("PAYMENT_LEDGER_REST_TOKEN", "mock-token");
  vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://studio.example");
}

function packageRequest(body: object) {
  return new NextRequest("https://studio.example/api/payments/razorpay/link", {
    method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body),
  });
}

function webhookRequest({ valid = true, amount = 200000 } = {}) {
  const body = JSON.stringify({
    event: "payment_link.paid",
    payload: {
      payment_link: { entity: { ...link, status: "paid", amount_paid: 200000 } },
      payment: { entity: { id: "pay_Example", status: "captured", amount, currency: "INR" } },
    },
  });
  const signature = createHmac("sha256", valid ? "mock-webhook" : "wrong").update(body).digest("hex");
  return new Request("https://studio.example/api/payments/razorpay/webhook", {
    method: "POST", headers: { "x-razorpay-signature": signature, "x-razorpay-event-id": "evt_test" }, body,
  });
}

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("fixed packages and Razorpay", () => {
  it("offers the same three fixed price points across all event categories", () => {
    expect(EVENT_CATEGORIES).toHaveLength(6);
    for (const category of EVENT_CATEGORIES) {
      expect(["baseline", "plus", "complete"].map(
        (tier) => getFixedPackage(category.slug, tier)?.tier.price,
      )).toEqual([1000, 2000, 5000]);
    }
  });

  it("sends server-defined paise and reuses an existing payment link on retry", async () => {
    configureTest();
    const fetcher = vi.fn<typeof fetch>()
      .mockResolvedValueOnce(Response.json({ payment_links: [] }))
      .mockResolvedValueOnce(Response.json(link))
      .mockResolvedValueOnce(Response.json({ payment_links: [link] }));
    vi.stubGlobal("fetch", fetcher);

    const body = { category: "weddings", tier: "plus", attempt };
    expect((await createLink(packageRequest({ ...body, amount: 1 }))).status).toBe(400);
    expect((await createLink(packageRequest(body))).status).toBe(200);
    expect(JSON.parse(String(fetcher.mock.calls[1][1]?.body))).toMatchObject({
      amount: 200000, accept_partial: false, reference_id: link.reference_id,
    });
    expect((await createLink(packageRequest(body))).status).toBe(200);
    expect(fetcher).toHaveBeenCalledTimes(3);
  });

  it("rejects altered webhooks and acknowledges retries against one ledger key", async () => {
    configureTest();
    const fetcher = vi.fn<typeof fetch>()
      .mockResolvedValueOnce(Response.json({ result: "OK" }))
      .mockResolvedValueOnce(Response.json({ result: null }));
    vi.stubGlobal("fetch", fetcher);

    expect((await receiveWebhook(webhookRequest({ valid: false }))).status).toBe(401);
    expect((await receiveWebhook(webhookRequest({ amount: 1 }))).status).toBe(422);
    expect(fetcher).not.toHaveBeenCalled();
    expect((await receiveWebhook(webhookRequest())).status).toBe(204);
    expect((await receiveWebhook(webhookRequest())).status).toBe(204);

    for (const [, options] of fetcher.mock.calls) {
      const [command, key, , condition] = JSON.parse(String(options?.body));
      expect([command, key, condition]).toEqual(["SET", "jayant-moments:test:paid:plink_Example", "NX"]);
    }
  });
  it("reconciles a captured event against the provider's paid link before recording", async () => {
    configureTest();
    const captured = {
      id: "pay_Example", status: "captured", amount: 200000, currency: "INR", notes: link.notes, order_id: link.order_id,
    };
    const body = JSON.stringify({ event: "payment.captured", payload: { payment: { entity: captured } } });
    const signature = createHmac("sha256", "mock-webhook").update(body).digest("hex");
    const request = () => new Request("https://studio.example/api/payments/razorpay/webhook", {
      method: "POST", headers: { "x-razorpay-signature": signature, "x-razorpay-event-id": "evt_capture" }, body,
    });
    const paidLink = {
      ...link, status: "paid", amount_paid: 200000,
      payments: [],
    };
    const fetcher = vi.fn<typeof fetch>()
      .mockResolvedValueOnce(Response.json({ payment_links: [link] }))
      .mockResolvedValueOnce(Response.json({ payment_links: [{ ...paidLink, order_id: "order_Different" }, paidLink] }))
      .mockResolvedValueOnce(Response.json({ result: "OK" }));
    vi.stubGlobal("fetch", fetcher);

    expect((await receiveWebhook(request())).status).toBe(503);
    expect((await receiveWebhook(request())).status).toBe(204);
    expect(fetcher.mock.calls[0][0]).toBe("https://api.razorpay.com/v1/payment_links?payment_id=pay_Example");
    expect(fetcher.mock.calls[2][0]).toBe("https://ledger.example");
  });

});
