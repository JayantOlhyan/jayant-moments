import { createHmac, timingSafeEqual } from "node:crypto";
import { z } from "zod";
import { getFixedPackage } from "@/data/fixed-packages";
import { issueCommercialInvoice } from "@/lib/payments/billing";

export function webhookConfig() {
  const mode = process.env.RAZORPAY_MODE;
  const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET?.trim();
  const ledgerUrl = process.env.PAYMENT_LEDGER_REST_URL?.trim();
  const ledgerToken = process.env.PAYMENT_LEDGER_REST_TOKEN?.trim();
  if ((mode !== "test" && mode !== "live") || !webhookSecret || !ledgerUrl || !ledgerToken) return null;

  try {
    if (new URL(ledgerUrl).protocol !== "https:") return null;
    return { mode, webhookSecret, ledgerUrl, ledgerToken };
  } catch {
    return null;
  }
}

export function paymentConfig() {
  const webhook = webhookConfig();
  if (!webhook) return null;
  const key = process.env.RAZORPAY_KEY_ID?.trim();
  const secret = process.env.RAZORPAY_KEY_SECRET?.trim();
  const origin = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!key?.startsWith(`rzp_${webhook.mode}_`) || !secret || !origin) return null;

  try {
    const callback = new URL("/checkout/receipt", origin);
    if (callback.protocol !== "https:") return null;
    return { mode: webhook.mode, key, secret, callback: callback.href };
  } catch {
    return null;
  }
}

type PaymentConfig = NonNullable<ReturnType<typeof paymentConfig>>;
export type WebhookConfig = NonNullable<ReturnType<typeof webhookConfig>>;

export function verifyHmac(body: string | Buffer, signature: string | null, secret: string) {
  if (!signature || !/^[a-f0-9]{64}$/i.test(signature)) return false;
  const expected = createHmac("sha256", secret).update(body).digest();
  return timingSafeEqual(expected, Buffer.from(signature, "hex"));
}

export const paymentIdSchema = z.string().regex(/^pay_[A-Za-z0-9]+$/);
export const linkIdSchema = z.string().regex(/^plink_[A-Za-z0-9]+$/);
export const referenceSchema = z.string().regex(/^JM-[a-f0-9]{32}$/);

export const razorpayLinkSchema = z.object({
  id: linkIdSchema,
  reference_id: referenceSchema,
  amount: z.number().int().positive(),
  amount_paid: z.number().int().nonnegative(),
  currency: z.literal("INR"),
  status: z.string(),
  short_url: z.string().url(),
  order_id: z.string().nullable().optional(),
  payments: z.array(z.object({
    payment_id: paymentIdSchema,
    created_at: z.number().int().positive().optional(),
    status: z.string(),
    amount: z.number().int().nonnegative(),
  })).nullish(),
  notes: z.object({
    studio: z.literal("jayant_moments"),
    category: z.string(),
    tier: z.string(),
  }),
});

export async function razorpayRequest(config: PaymentConfig, path: string, body?: object, signal = AbortSignal.timeout(6500)) {
  const response = await fetch(`https://api.razorpay.com/v1/${path}`, {
    method: body ? "POST" : "GET",
    headers: {
      Authorization: `Basic ${Buffer.from(`${config.key}:${config.secret}`).toString("base64")}`,
      "Content-Type": "application/json",
    },
    body: body ? JSON.stringify(body) : undefined,
    redirect: "error",
    cache: "no-store",
    signal,
  });
  if (!response.ok) throw new Error(`Razorpay returned ${response.status}`);
  return response.json();
}

export async function recordPaidLink(
  config: WebhookConfig,
  link: z.infer<typeof razorpayLinkSchema>,
  paymentId: string,
  eventId: string | null,
  signal = AbortSignal.timeout(3000),
) {
  const key = `jayant-moments:${config.mode}:paid:${link.id}`;
  const timestamp = link.payments?.find((payment) => payment.payment_id === paymentId)?.created_at;
  const recordedAt = new Date().toISOString();
  const record = JSON.stringify({
    linkId: link.id, reference: link.reference_id, category: link.notes.category,
    tier: link.notes.tier, amountPaise: link.amount, currency: link.currency,
    paymentId, eventId,
    packageName: getFixedPackage(link.notes.category, link.notes.tier)?.title,
    paidAt: timestamp ? new Date(timestamp * 1000).toISOString() : undefined,
    invoice: config.mode === "live" ? issueCommercialInvoice(link.reference_id, recordedAt) : undefined,
    source: eventId ? "webhook" : "verified-receipt", recordedAt,
  });
  return (await ledgerCommand(config, ["SET", key, record, "NX"], signal)) === "OK";
}

export async function ledgerCommand(
  config: WebhookConfig,
  command: (string | number)[],
  signal = AbortSignal.timeout(3000),
): Promise<unknown> {
  const response = await fetch(config.ledgerUrl, {
    method: "POST",
    headers: { Authorization: `Bearer ${config.ledgerToken}`, "Content-Type": "application/json" },
    body: JSON.stringify(command),
    cache: "no-store",
    redirect: "error",
    signal,
  });
  if (!response.ok) throw new Error("Payment ledger unavailable");
  const envelope = z.object({ result: z.unknown() }).parse(await response.json());
  if (!("result" in envelope)) throw new Error("Payment ledger response missing result");
  return envelope.result;
}
