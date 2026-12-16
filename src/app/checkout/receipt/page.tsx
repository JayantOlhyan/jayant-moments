import type { Metadata } from "next";
import Link from "next/link";
import { z } from "zod";
import { openPaidWorkspace } from "@/app/dashboard/actions";
import { customerConfig, signOrder } from "@/lib/customer/workspace";
import { Container } from "@/components/layout/Container";
import { formatInr } from "@/data/pricing";
import { linkIdSchema, paymentConfig, paymentIdSchema, razorpayLinkSchema, razorpayRequest, recordPaidLink, verifyHmac, webhookConfig } from "@/lib/payments/razorpay";

export const metadata: Metadata = { title: "Payment confirmation", robots: { index: false }, referrer: "no-referrer" };

const callbackSchema = z.object({
  razorpay_payment_link_id: linkIdSchema,
  razorpay_payment_link_reference_id: z.string().regex(/^JM-[a-f0-9]{32}$/),
  razorpay_payment_link_status: z.literal("paid"),
  razorpay_payment_id: paymentIdSchema,
  razorpay_signature: z.string(),
});

async function confirmedLink(query: unknown) {
  const config = paymentConfig();
  const callback = callbackSchema.safeParse(query);
  const ledger = webhookConfig();
  if (!config || !ledger || !callback.success) return null;
  const {
    razorpay_payment_link_id: id,
    razorpay_payment_link_reference_id: reference,
    razorpay_payment_link_status: status,
    razorpay_payment_id: paymentId,
    razorpay_signature: signature,
  } = callback.data;
  if (!verifyHmac([id, reference, status, paymentId].join("|"), signature, config.secret)) return null;

  try {
    const link = razorpayLinkSchema.parse(await razorpayRequest(config, `payment_links/${id}`));
    const captured = link.payments?.some((payment) =>
      payment.payment_id === paymentId && payment.status === "captured" && payment.amount === link.amount,
    );
    if (link.id !== id || link.reference_id !== reference ||
      link.status !== "paid" || link.amount !== link.amount_paid || !captured) return null;

    // Reconcile a signed return even if the webhook has been delayed. Both paths use the same key.
    await recordPaidLink(ledger, link, paymentId, null);
    return link;
  } catch {
    return null;
  }
}

export default async function ReceiptPage({ searchParams }: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const link = await confirmedLink(await searchParams);
  const portal = customerConfig();
  const open = link && portal ? openPaidWorkspace.bind(null, link.id, signOrder(portal, link.id, "open", 900)) : null;
  return (
    <section className="py-14">
      <Container>
        <h1 className="font-display text-4xl text-primary">{link ? "Payment confirmed" : "Payment not confirmed yet"}</h1>
        {link ? (
          <div className="mt-4 space-y-3">
            <p>{formatInr(link.amount / 100)} paid. Order reference <strong>{link.reference_id}</strong>.</p>
            {open ? (
              <form action={open}>
                <button className="mt-4 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground">
                  Open your dashboard
                </button>
              </form>
            ) : <p>Keep this reference and <Link href="/contact" className="text-primary underline">contact the studio</Link> with your event date.</p>}
          </div>
        ) : (
          <p className="mt-4 max-w-lg">If you were charged, refresh this page or <Link href="/contact" className="text-primary underline">contact the studio</Link> with your Razorpay payment reference before paying again.</p>
        )}
      </Container>
    </section>
  );
}
