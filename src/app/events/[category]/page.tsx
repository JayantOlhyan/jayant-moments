import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { EVENT_CATEGORIES, getEventCategoryBySlug } from "@/data/event-categories";
import { SERVICE_CATALOG } from "@/data/service-catalog";
import { DEMO_EXPERIENCES } from "@/data/demos";
import { formatInr, getAddOnById, getPackageById } from "@/data/pricing";

export const dynamicParams = false;

export function generateStaticParams() {
  return EVENT_CATEGORIES.map((cat) => ({ category: cat.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category: slug } = await params;
  const cat = getEventCategoryBySlug(slug);
  if (!cat) return {};
  return {
    title: cat.seo.title,
    description: cat.seo.description,
  };
}

export default async function EventCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: slug } = await params;
  const category = getEventCategoryBySlug(slug);
  if (!category) notFound();

  const recommendedPackage = getPackageById(category.recommendedPackageId);
  const recommendedServices = SERVICE_CATALOG.filter((s) =>
    (category.recommendedServiceIds as readonly string[]).includes(s.id),
  );
  const recommendedAddOns = category.recommendedAddOnIds
    .map((id) => getAddOnById(id))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));
  const demos = DEMO_EXPERIENCES.filter((d) =>
    (category.relatedDemoSlugs as readonly string[]).includes(d.slug),
  );

  return (
    <section className="py-12 md:py-16 lg:py-20">
      <Container>
        <Link
          href="/events"
          className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-primary underline underline-offset-4"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          All event categories
        </Link>

        <div className="mt-6 grid gap-10 border-b border-border pb-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.06em] text-muted-foreground">
              Event category · Starting from {formatInr(category.startingPriceInr)}
            </p>
            <h1 className="mt-3 font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.06] tracking-[-0.03em] text-primary">
              {category.name}
            </h1>
            <p className="mt-3 text-lg font-medium text-muted-foreground">{category.tagline}</p>
            <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-foreground md:text-lg">
              {category.description}
            </p>
            {category.annualPackageNote ? (
              <p className="mt-4 rounded-[16px] border border-brass/40 bg-paper-raised p-4 text-sm font-medium text-primary">
                {category.annualPackageNote}
              </p>
            ) : null}

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href={`/build-your-package?category=${category.slug}`}
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground transition-colors hover:bg-plum-hover"
              >
                Configure {category.name} package
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                href={`/inquire?occasion=${category.legacyOccasionSlug ?? "not-sure"}`}
                className="inline-flex min-h-12 items-center rounded-full border border-primary px-6 py-3 text-sm font-bold text-primary transition-colors hover:bg-rose-soft/40"
              >
                Send direct inquiry
              </Link>
            </div>
          </div>

          <aside className="rounded-[24px] border border-border bg-paper-raised p-6 lg:col-span-5">
            <h2 className="font-display text-xl text-primary">
              Supported event types ({category.subcategories.length})
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {category.subcategories.map((sub) => (
                <span
                  key={sub}
                  className="rounded-full border border-border bg-background px-3 py-1 text-xs font-semibold text-foreground"
                >
                  {sub}
                </span>
              ))}
            </div>
            {recommendedPackage ? (
              <div className="mt-6 border-t border-border pt-4">
                <p className="text-xs font-bold text-muted-foreground">Recommended starting tier</p>
                <p className="mt-1 font-display text-2xl text-primary">
                  {recommendedPackage.name} —{" "}
                  {recommendedPackage.isStartingAt ? "From " : ""}
                  {formatInr(recommendedPackage.retailPriceInr)}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {recommendedPackage.tagline}
                </p>
              </div>
            ) : null}
          </aside>
        </div>

        <div className="mt-12">
          <h2 className="font-display text-3xl text-primary">
            Recommended services for {category.name}
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {recommendedServices.map((service) => (
              <Link
                key={service.id}
                href={`/services/${service.slug}`}
                className="rounded-[22px] border border-border bg-paper-raised p-6 transition-colors hover:border-primary"
              >
                <p className="text-xs font-bold text-muted-foreground">{service.lifecycleStage}</p>
                <h3 className="mt-2 font-display text-xl text-primary">{service.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{service.description}</p>
              </Link>
            ))}
          </div>
        </div>

        {recommendedAddOns.length > 0 ? (
          <div className="mt-12 rounded-[24px] border border-border bg-paper-raised p-6 md:p-8">
            <h2 className="font-display text-2xl text-primary">Popular add-ons</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {recommendedAddOns.map((addOn) => (
                <div
                  key={addOn.id}
                  className="rounded-[16px] border border-border bg-background p-4"
                >
                  <p className="font-bold text-primary">{addOn.name}</p>
                  <p className="mt-1 text-xs font-semibold text-muted-foreground">
                    {addOn.customQuote || addOn.minPriceInr === null
                      ? "Custom quotation"
                      : `${addOn.isStartingAt ? "From " : ""}${formatInr(addOn.minPriceInr)}`}
                  </p>
                  <p className="mt-1.5 text-xs text-muted-foreground">{addOn.description}</p>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {demos.length > 0 ? (
          <div className="mt-12">
            <h2 className="font-display text-2xl text-primary">Interactive demonstrations</h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {demos.map((demo) => (
                <Link
                  key={demo.slug}
                  href={`/demos/${demo.slug}`}
                  className="rounded-[20px] border border-border bg-background p-5 transition-colors hover:border-primary"
                >
                  <p className="text-xs font-bold text-muted-foreground">{demo.categoryLabel}</p>
                  <p className="mt-1 font-display text-2xl text-primary">{demo.title}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{demo.subheadline}</p>
                </Link>
              ))}
            </div>
          </div>
        ) : null}
      </Container>
    </section>
  );
}
