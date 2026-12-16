import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { PayPackageButton } from "@/components/PayPackageButton";
import { getFixedPackage } from "@/data/fixed-packages";
import { formatInr } from "@/data/pricing";
import { paymentConfig } from "@/lib/payments/razorpay";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Review your package", robots: { index: false } };

export default async function CheckoutPage({ params }: {
  params: Promise<{ category: string; tier: string }>;
}) {
  const { category, tier } = await params;
  const offer = getFixedPackage(category, tier);
  if (!offer) notFound();
  const config = paymentConfig();

  return (
    <section className="py-14">
      <Container>
        <div className="mx-auto max-w-xl">
          <Link href={`/packages?event=${category}`} className="text-sm font-semibold text-primary underline">Compare packages</Link>
          <p className="mb-2 mt-7 text-sm text-muted-foreground">{offer.category.name} · {offer.tier.name}</p>
          <h1 className="font-display text-4xl text-primary">{offer.title}</h1>
          <dl className="my-7 divide-y divide-border rounded-xl border border-border bg-paper-raised px-5">
            {offer.features.map(({ label, value }) => (
              <div key={label} className="grid grid-cols-2 gap-4 py-3 text-sm">
                <dt className="font-medium">{label}</dt><dd>{value}</dd>
              </div>
            ))}
            <div className="flex justify-between gap-4 py-4 font-semibold text-primary">
              <dt>Total</dt><dd>{formatInr(offer.tier.price)}</dd>
            </div>
          </dl>
          <p className="mb-5 text-sm text-muted-foreground">One event using a studio template. Have your event details and approved images ready. Review our <Link href="/terms" className="underline">terms</Link> before you pay.</p>
          {config ? <>
            {config.mode === "test" && <p className="mb-4 font-semibold">Test checkout. No real payment is collected.</p>}
            <PayPackageButton category={category} tier={tier} />
          </> : <p>Online checkout is currently unavailable. <Link href="/contact" className="font-semibold text-primary underline">Contact the studio</Link> about this package.</p>}
        </div>
      </Container>
    </section>
  );
}
