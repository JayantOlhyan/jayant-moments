import { z } from "zod";
import { paymentConfig, webhookConfig, paymentIdSchema, referenceSchema, razorpayLinkSchema, razorpayRequest, recordPaidLink, verifyHmac } from "@/lib/payments/razorpay";

const envelope = z.object({ event: z.string(), payload: z.unknown() });
const paymentEntity = z.object({
  id: paymentIdSchema,
  status: z.literal("captured"),
  amount: z.number().int().positive(),
  currency: z.literal("INR"),
  notes: z.unknown().optional(),
  order_id: z.string().regex(/^order_[A-Za-z0-9]+$/).nullish(),
});
const payloadSchema = z.object({
  payment_link: z.object({ entity: z.unknown() }).optional(),
  payment: z.object({ entity: z.unknown() }),
});
const marker = z.object({ studio: z.literal("jayant_moments"), reference: referenceSchema.optional() });

export async function POST(request: Request) {
  const config = webhookConfig();
  if (!config) return new Response(null, { status: 503 });
  const body = Buffer.from(await request.arrayBuffer());
  if (body.length > 131072) return new Response(null, { status: 413 });
  if (!verifyHmac(body, request.headers.get("x-razorpay-signature"), config.webhookSecret)) {
    return new Response(null, { status: 401 });
  }

  let event: z.infer<typeof envelope>;
  try {
    event = envelope.parse(JSON.parse(body.toString("utf8")));
  } catch {
    return new Response(null, { status: 400 });
  }
  if (event.event !== "payment_link.paid" && event.event !== "payment.captured") {
    return new Response(null, { status: 204 });
  }
  const payload = payloadSchema.safeParse(event.payload);
  if (!payload.success) return new Response(null, { status: 422 });

  const paidEvent = event.event === "payment_link.paid";
  const entity = paidEvent ? payload.data.payment_link?.entity : payload.data.payment.entity;
  const attributable = z.object({ notes: z.unknown().optional() }).safeParse(entity);
  if (!attributable.success) return new Response(null, { status: 422 });
  const tagged = marker.safeParse(attributable.data.notes);
  if (!tagged.success) return new Response(null, { status: 204 });

  const payment = paymentEntity.safeParse(payload.data.payment.entity);
  const eventId = request.headers.get("x-razorpay-event-id");
  if (!payment.success || !eventId) return new Response(null, { status: 422 });

  try {
    const signal = AbortSignal.timeout(4200);
    let candidate = payload.data.payment_link?.entity;
    if (!paidEvent) {
      const api = paymentConfig();
      if (!api || !payment.data.order_id) return new Response(null, { status: 503 });
      const reference = tagged.data.reference;
      const filter = reference ? `reference_id=${reference}` : `payment_id=${payment.data.id}`;
      const result = z.object({ payment_links: z.array(z.unknown()).nullish() }).parse(
        await razorpayRequest(api, `payment_links?${filter}`, undefined, signal),
      );
      // The list API can return unrelated links even with a payment_id filter.
      const order = z.object({ order_id: z.literal(payment.data.order_id) });
      candidate = result.payment_links?.find((item) => order.safeParse(item).success);
      // Capture may be emitted before the Payment Links projection becomes readable.
      if (!candidate) return new Response(null, { status: 503 });
    }

    const link = razorpayLinkSchema.safeParse(candidate);
    if (!link.success || payment.data.amount !== link.data.amount) return new Response(null, { status: 422 });
    if (link.data.status !== "paid" || link.data.amount_paid !== link.data.amount) {
      return new Response(null, { status: paidEvent ? 422 : 503 });
    }
    if (!paidEvent && tagged.data.reference && link.data.reference_id !== tagged.data.reference) {
      return new Response(null, { status: 422 });
    }

    await recordPaidLink(config, link.data, payment.data.id, eventId, signal);
    return new Response(null, { status: 204 });
  } catch {
    console.error("Could not record paid Razorpay payment", payment.data.id);
    return new Response(null, { status: 503 });
  }
}
