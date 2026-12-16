import Link from "next/link";
import { EVENT_CATEGORIES } from "@/data/event-categories";
import { FIXED_TIERS, getFixedPackage, PACKAGE_COMPARISON } from "@/data/fixed-packages";
import { formatInr } from "@/data/pricing";

export function FixedPackages({ categoryId }: { categoryId?: string }) {
  const category = EVENT_CATEGORIES.find(({ slug }) => slug === categoryId) ?? EVENT_CATEGORIES[0];

  return (
    <section id="fixed-packages" aria-labelledby="fixed-title" className="pb-14">
      <h1 id="fixed-title" className="font-display text-4xl text-primary md:text-6xl">Digital event packages</h1>
      <p className="mt-4 max-w-xl text-muted-foreground">Choose a template-based package for one event. Supply your approved wording and images, and we’ll prepare the invitation or event guide.</p>
      <nav aria-label="Event category" className="my-7 flex flex-wrap gap-2">
        {EVENT_CATEGORIES.map((event) => (
          <Link key={event.slug} href={`/packages?event=${event.slug}#fixed-packages`}
            aria-current={event.slug === category.slug ? "page" : undefined}
            className="rounded-full border border-primary px-4 py-2 text-sm aria-[current=page]:bg-primary aria-[current=page]:text-primary-foreground">
            {event.name}
          </Link>
        ))}
      </nav>
      <h2 className="sr-only">{category.name}</h2>
      <div className="grid gap-4 md:grid-cols-3">
        {FIXED_TIERS.map((tier) => {
          const offer = getFixedPackage(category.slug, tier.id);
          if (!offer) return null;
          return (
            <article key={tier.id} className="flex flex-col rounded-2xl border border-border bg-paper-raised p-6">
              <h3 className="font-display text-2xl text-primary">{tier.name}</h3>
              <p className="mt-2 text-3xl font-semibold text-primary">{formatInr(tier.price)}</p>
              <p className="mb-5 mt-2 text-sm text-muted-foreground">{offer.title}</p>
              <Link href={`/checkout/${category.slug}/${tier.id}`}
                className="mt-auto w-fit rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground">
                Choose {tier.name}
              </Link>
            </article>
          );
        })}
      </div>
      <div tabIndex={0} role="region" aria-label={`${category.name} package comparison`} className="mt-8 overflow-x-auto rounded-xl border border-border">
        <table className="w-full min-w-[34rem] text-left text-sm">
          <caption className="border-b border-border p-4 text-left font-semibold text-primary">Compare {category.name.toLowerCase()} packages</caption>
          <thead className="bg-paper-raised"><tr>
            <th scope="col" className="p-4">Included scope</th>
            {FIXED_TIERS.map(({ id, name }) => <th key={id} scope="col" className="p-4">{name}</th>)}
          </tr></thead>
          <tbody>{PACKAGE_COMPARISON.map(([label, ...values]) => (
            <tr key={label} className="border-t border-border">
              <th scope="row" className="p-4 font-medium">{label}</th>
              {values.map((value, index) => <td key={FIXED_TIERS[index].id} className="p-4">{value}</td>)}
            </tr>
          ))}</tbody>
        </table>
      </div>
      <Link href="/build-your-package" className="mt-6 inline-block font-semibold text-primary underline">Build a custom estimate</Link>
    </section>
  );
}
