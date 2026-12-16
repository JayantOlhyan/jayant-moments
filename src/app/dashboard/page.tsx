import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { formatInr } from "@/data/pricing";
import { browserOrders } from "@/lib/customer/workspace";

export default async function CustomerDashboard() {
  const orders = await browserOrders();
  return (
    <section className="py-14">
      <Container>
        <h1 className="font-display text-4xl text-primary">Your orders</h1>
        {orders.length ? <ul className="mt-7 grid gap-3 sm:grid-cols-2">
          {orders.map((order) => <li key={order.linkId} className="rounded-xl border border-border bg-paper-raised p-5">
            <Link className="font-semibold text-primary underline" href={`/dashboard/${order.linkId}`}>
              {order.packageName ?? order.reference}
            </Link>
            <p className="mt-2 break-all text-sm text-muted-foreground">{order.reference} · {formatInr(order.amountPaise / 100)} paid</p>
          </li>)}
        </ul> : <p className="mt-4 text-muted-foreground">Open your confirmed checkout receipt to access your orders on this browser.</p>}
      </Container>
    </section>
  );
}
