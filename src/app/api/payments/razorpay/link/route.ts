import { randomUUID } from "node:crypto";
import { NextRequest } from "next/server";
import { z } from "zod";
import { getSiteConfig } from "@/data/site-config";
import { getFixedPackage } from "@/data/fixed-packages";
import { parseAndGuardJsonPost } from "@/lib/api/request-guards";
import { SlidingWindowRateLimiter } from "@/lib/inquiry/rate-limit";
import { paymentConfig, razorpayLinkSchema, razorpayRequest } from "@/lib/payments/razorpay";

const limiter = new SlidingWindowRateLimiter({ maxRequests: 10 });
const input = z.object({ category: z.string(), tier: z.string(), attempt: z.uuid() }).strict();

export async function POST(request: NextRequest) {
  const config = paymentConfig();
  if (!config) return Response.json({ message: "Checkout is currently unavailable." }, { status: 503 });

  const guarded = await parseAndGuardJsonPost(request, getSiteConfig(), limiter);
  if (!guarded.ok) return guarded.response;
  const selection = input.safeParse(guarded.body);
  if (!selection.success) return Response.json({ message: "Invalid package selection." }, { status: 400 });
  const { category, tier, attempt } = selection.data;
  const offer = getFixedPackage(category, tier);
  if (!offer) return Response.json({ message: "Package not found." }, { status: 404 });

  const reference = `JM-${attempt.replaceAll("-", "").toLowerCase()}`;
  const amount = offer.tier.price * 100;
  try {
    // Look up this browser attempt first so reloads or a lost response can reuse its link.
    const found = z.object({ payment_links: z.array(z.unknown()).nullish() }).parse(
      await razorpayRequest(config, `payment_links?reference_id=${reference}`),
    );
    const existing = found.payment_links?.[0];
    const created = existing ?? await razorpayRequest(config, "payment_links", {
      amount,
      currency: "INR",
      accept_partial: false,
      reference_id: reference,
      description: `Jayant Moments · ${offer.title} · ${offer.tier.name}`,
      notes: { studio: "jayant_moments", category, tier, reference },
      expire_by: Math.floor(Date.now() / 1000) + 86400,
      callback_url: config.callback,
      callback_method: "get",
    });
    const link = razorpayLinkSchema.parse(created);
    if (link.reference_id !== reference || link.notes.category !== category ||
      link.notes.tier !== tier || link.amount !== amount) throw new Error("Payment link mismatch");
    if (link.status === "paid") {
      return Response.json({
        message: "This order is already paid. Continue again only if you want to place a separate order.",
        reset: true,
      }, { status: 409 });
    }
    if (link.status !== "created") {
      return Response.json({ message: "This checkout link has expired. Start a new checkout.", reset: true }, { status: 409 });
    }

    const destination = new URL(link.short_url);
    if (destination.protocol !== "https:" || destination.hostname !== "rzp.io") {
      throw new Error("Unexpected payment destination");
    }
    return Response.json({ url: destination.href, reference });
  } catch {
    const incident = randomUUID();
    console.error("Razorpay payment link unavailable", incident);
    return Response.json({ message: `Could not open checkout. Retry this order. Reference ${incident}.` }, { status: 502 });
  }
}
