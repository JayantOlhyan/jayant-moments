import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { WorkspaceEditor } from "@/components/customer/WorkspaceEditor";
import { getFixedPackage } from "@/data/fixed-packages";
import { getSiteConfig } from "@/data/site-config";
import { isPublished } from "@/lib/customer/event";
import { formatInr } from "@/data/pricing";
import { authorizedOrder, emptyWorkspace, guestSlug, readWorkspace } from "@/lib/customer/workspace";

export default async function OrderWorkspace({ params }: { params: Promise<{ order: string }> }) {
  const { order } = await params;
  const access = await authorizedOrder(order);
  if (!access) notFound();
  const { config, payment } = access;
  const offer = getFixedPackage(payment.category, payment.tier);
  const slug = guestSlug(config, order);
  const workspace = (await readWorkspace(config, slug))?.value ?? emptyWorkspace();
  const guestUrl = `${getSiteConfig().canonicalOrigin ?? ""}/guest/${slug}`;

  return (
    <section className="py-10 sm:py-14">
      <Container>
        <Link href="/dashboard" className="text-sm font-semibold text-primary underline">Your orders</Link>
        <div className="my-7 flex flex-wrap items-end justify-between gap-4 border-b border-border pb-6">
          <div className="min-w-0">
            <h1 className="font-display text-4xl text-primary">{payment.packageName ?? offer?.title ?? "Event workspace"}</h1>
            <p className="mt-2 text-sm text-muted-foreground">{offer?.tier.name} · {formatInr(payment.amountPaise / 100)} paid{config.ledger.mode === "test" ? " · Test order" : ""}</p>
            <p className="mt-1 break-all text-xs text-muted-foreground">{payment.reference}</p>
          </div>
          <Link href={`/dashboard/${order}/invoice`} className="rounded-full border border-primary px-5 py-3 text-sm font-semibold text-primary">
            {config.ledger.mode === "test" ? "View sample invoice" : payment.invoice ? "View paid invoice" : "View payment receipt"}
          </Link>
        </div>
        <WorkspaceEditor order={order} tier={payment.tier} initial={workspace} guestUrl={guestUrl} published={isPublished(workspace.published)} />
      </Container>
    </section>
  );
}
