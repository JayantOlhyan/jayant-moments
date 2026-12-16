import { createHmac } from "node:crypto";
import { cookies } from "next/headers";
import { z } from "zod";
import { ledgerCommand, linkIdSchema, paymentIdSchema, referenceSchema, verifyHmac, webhookConfig } from "@/lib/payments/razorpay";
import { invoiceSchema } from "@/lib/payments/billing";
import { blankEvent, workspaceSchema } from "./event";

const paidRecordSchema = z.object({
  linkId: linkIdSchema,
  reference: referenceSchema,
  category: z.string(),
  tier: z.string(),
  amountPaise: z.number().int().positive(),
  currency: z.literal("INR"),
  paymentId: paymentIdSchema,
  recordedAt: z.iso.datetime(),
  paidAt: z.iso.datetime().optional(),
  packageName: z.string().optional(),
  invoice: invoiceSchema.optional(),
});

export type PaidRecord = z.infer<typeof paidRecordSchema>;

export const SESSION_SECONDS = 90 * 86400;
const cookiePrefix = "__Host-jm-order-";
const slugPattern = /^[a-f0-9]{36}$/;

export function customerConfig() {
  const ledger = webhookConfig();
  const secret = process.env.CUSTOMER_PORTAL_SECRET?.trim();
  return ledger && secret && secret.length >= 32 ? { ledger, secret } : null;
}

type CustomerConfig = NonNullable<ReturnType<typeof customerConfig>>;

export function orderCookie(order: string) {
  return `${cookiePrefix}${order}`;
}

export function signOrder(config: CustomerConfig, order: string, purpose: "open" | "session", ttl: number) {
  const expires = Math.floor(Date.now() / 1000) + ttl;
  const signed = `customer:${config.ledger.mode}:${purpose}:${order}:${expires}`;
  return `${expires}.${createHmac("sha256", config.secret).update(signed).digest("hex")}`;
}

export function validOrderToken(config: CustomerConfig, order: string, purpose: "open" | "session", token: string) {
  const [expires, signature, extra] = token.split(".");
  if (extra !== undefined || !/^\d{10}$/.test(expires) || Number(expires) <= Date.now() / 1000) return false;
  return verifyHmac(`customer:${config.ledger.mode}:${purpose}:${order}:${expires}`, signature, config.secret);
}

export async function paidOrder(config: CustomerConfig, order: string) {
  if (!linkIdSchema.safeParse(order).success) return null;
  const raw = await ledgerCommand(config.ledger, ["GET", `jayant-moments:${config.ledger.mode}:paid:${order}`]);
  if (typeof raw !== "string") return null;
  const payment = paidRecordSchema.parse(JSON.parse(raw));
  return payment.linkId === order ? payment : null;
}

export async function authorizedOrder(order: string) {
  const config = customerConfig();
  if (!config || !linkIdSchema.safeParse(order).success) return null;
  const token = (await cookies()).get(orderCookie(order))?.value;
  if (!token || !validOrderToken(config, order, "session", token)) return null;
  const payment = await paidOrder(config, order);
  return payment ? { config, payment } : null;
}

export async function browserOrders() {
  const config = customerConfig();
  if (!config) return [];
  const orderIds = (await cookies()).getAll()
    .filter(({ name }) => name.startsWith(cookiePrefix))
    .map(({ name }) => name.slice(cookiePrefix.length));
  return (await Promise.all(orderIds.map(authorizedOrder))).flatMap((record) => record ? [record.payment] : []);
}

export function guestSlug(config: CustomerConfig, order: string) {
  return createHmac("sha256", config.secret).update(`guest:${config.ledger.mode}:${order}`).digest("hex").slice(0, 36);
}

export async function readWorkspace(config: CustomerConfig, slug: string) {
  if (!slugPattern.test(slug)) return null;
  const key = `jayant-moments:${config.ledger.mode}:workspace:${slug}`;
  const raw = await ledgerCommand(config.ledger, ["GET", key]);
  const value = typeof raw === "string" ? workspaceSchema.parse(JSON.parse(raw)) : null;
  return { key, raw: value ? raw as string : "", value };
}

export function emptyWorkspace() {
  return workspaceSchema.parse({
    contactName: "", contactEmail: "", studioNotes: "", draft: blankEvent, published: null,
  });
}

export async function saveWorkspace(config: CustomerConfig, key: string, previous: string, workspace: z.infer<typeof workspaceSchema>) {
  const script = "if (redis.call('GET',KEYS[1]) or '') ~= ARGV[1] then return 0 end redis.call('SET',KEYS[1],ARGV[2]); return 1";
  return (await ledgerCommand(config.ledger, ["EVAL", script, 1, key, previous, JSON.stringify(workspace)])) === 1;
}
