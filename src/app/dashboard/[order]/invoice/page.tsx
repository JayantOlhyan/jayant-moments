import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { PrintButton } from "@/components/customer/PrintButton";
import { getFixedPackage } from "@/data/fixed-packages";
import { formatInr } from "@/data/pricing";
import { authorizedOrder } from "@/lib/customer/workspace";

export default async function PaidInvoice({ params }: { params: Promise<{ order: string }> }) {
  const { order } = await params;
  const access = await authorizedOrder(order);
  if (!access) notFound();
  const { payment, config } = access;
  const isTest = config.ledger.mode === "test";
  const invoice = payment.invoice;
  const packageName = payment.packageName ?? getFixedPackage(payment.category, payment.tier)?.title ?? "Digital event package";
  const issueDate = new Intl.DateTimeFormat("en-IN", { dateStyle: "long", timeZone: "Asia/Kolkata" })
    .format(new Date(invoice?.issuedAt ?? payment.paidAt ?? payment.recordedAt));

  return (
    <section className="py-12 print:p-0" data-printed-document>
      <Container>
        <div className="mx-auto max-w-2xl">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4 print:hidden">
            <Link href={`/dashboard/${order}`} className="font-semibold text-primary underline">Back to workspace</Link>
            <PrintButton />
          </div>
          <article className="rounded-2xl border border-border bg-paper-raised p-5 sm:p-10 print:border-0 print:bg-white">
            <p className="font-semibold text-primary">{invoice?.issuerName ?? "Jayant Moments"}</p>
            {invoice && <p className="mt-1 whitespace-pre-line break-words text-sm text-muted-foreground">{invoice.issuerAddress}</p>}
            <h1 className="mt-3 font-display text-4xl text-primary">{isTest ? "Sample invoice" : invoice ? "Paid invoice" : "Payment receipt"}</h1>
            {isTest && <p className="my-3 text-sm font-semibold">Test payment · No money collected</p>}
            <dl className="my-6 grid gap-3 border-y border-border py-5 text-sm sm:grid-cols-2">
              <div><dt className="text-muted-foreground">Order reference</dt><dd className="break-all">{payment.reference}</dd></div>
              <div><dt className="text-muted-foreground">{invoice ? "Invoice date" : payment.paidAt ? "Payment date" : "Recorded on"}</dt><dd>{issueDate}</dd></div>
              {invoice && <div><dt className="text-muted-foreground">Invoice number</dt><dd className="break-all">{invoice.number}</dd></div>}
              <div><dt className="text-muted-foreground">Razorpay payment ID</dt><dd className="break-all">{payment.paymentId}</dd></div>
              <div><dt className="text-muted-foreground">Payment status</dt><dd>Captured</dd></div>
            </dl>
            <div className="flex flex-wrap justify-between gap-2 border-b border-border pb-4 text-sm"><p>{packageName} × 1</p><p>{formatInr(payment.amountPaise / 100)}</p></div>
            <div className="flex flex-wrap justify-between gap-2 pt-4 font-semibold"><p>Total paid</p><p>{formatInr(payment.amountPaise / 100)}</p></div>
            <p className="mt-6 text-xs text-muted-foreground">Contact the studio if you need a GST tax invoice.</p>
          </article>
        </div>
      </Container>
    </section>
  );
}
