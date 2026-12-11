import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { PRODUCT_FAMILIES, getProductFamilyBySlug } from "@/data/product-families";
import { getServicesByFamily } from "@/data/service-catalog";
import { DEMO_EXPERIENCES } from "@/data/demos";
import { formatInr } from "@/data/pricing";

export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCT_FAMILIES.map((family) => ({ family: family.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ family: string }>;
}): Promise<Metadata> {
  const { family: slug } = await params;
  const family = getProductFamilyBySlug(slug);
  if (!family) return {};
  return {
    title: family.seo.title,
    description: family.seo.description,
  };
}

export default async function ProductFamilyPage({
  params,
}: {
  params: Promise<{ family: string }>;
}) {
  const { family: slug } = await params;
  const family = getProductFamilyBySlug(slug);
  if (!family) notFound();

  const services = getServicesByFamily(family.id);
  const demos = DEMO_EXPERIENCES.filter((d) =>
    (family.relatedDemoSlugs as readonly string[]).includes(d.slug),
  );

  return (
    <section className="py-12 md:py-16 lg:py-20">
      <Container>
        <Link
          href="/solutions"
          className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-primary underline underline-offset-4"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          All 12 product families
        </Link>

        <div className="mt-6 grid gap-10 border-b border-border pb-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex rounded-full border border-border bg-paper-raised px-3.5 py-1 text-xs font-bold text-muted-foreground">
              {family.availability === "available"
                ? "Available"
                : family.availability === "scoped-delivery"
                  ? "Scoped delivery"
                  : "Roadmap"}
            </span>
            <h1 className="mt-4 font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.06] tracking-[-0.03em] text-primary">
              {family.name}
            </h1>
            <p className="mt-3 text-lg font-medium text-muted-foreground">{family.tagline}</p>
            <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-foreground md:text-lg">
              {family.summary}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href={family.primaryCta.href}
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground transition-colors hover:bg-plum-hover"
              >
                {family.primaryCta.label}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                href={family.secondaryCta.href}
                className="inline-flex min-h-12 items-center rounded-full border border-primary px-6 py-3 text-sm font-bold text-primary transition-colors hover:bg-rose-soft/40"
              >
                {family.secondaryCta.label}
              </Link>
            </div>
          </div>

          <div className="space-y-4 rounded-[24px] border border-border bg-paper-raised p-6 lg:col-span-5">
            <div>
              <h2 className="font-display text-xl text-primary">
                The challenge it solves
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {family.customerProblem}
              </p>
            </div>
            <div className="border-t border-border pt-4">
              <h2 className="font-display text-xl text-primary">
                What guests &amp; hosts gain
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-foreground">
                {family.customerBenefit}
              </p>
            </div>
            <div className="border-t border-border pt-4 text-sm font-bold text-primary">
              {family.startingPriceInr
                ? `Starting from ${formatInr(family.startingPriceInr)} (proposed launch pricing)`
                : "Scoped per brief"}
            </div>
          </div>
        </div>

        {services.length > 0 ? (
          <div className="mt-12">
            <h2 className="font-display text-3xl text-primary">
              Services in {family.name}
            </h2>
            <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <article
                  key={service.id}
                  className="flex flex-col justify-between rounded-[22px] border border-border bg-paper-raised p-6"
                >
                  <div>
                    <h3 className="font-display text-xl text-primary">
                      {service.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {service.description}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                    <span className="text-xs font-bold text-muted-foreground">
                      {service.startingPriceInr
                        ? `From ${formatInr(service.startingPriceInr)}`
                        : "Scoped"}
                    </span>
                    <Link
                      href={`/services/${service.slug}`}
                      className="text-sm font-bold text-primary underline underline-offset-4"
                    >
                      View details →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ) : null}

        {demos.length > 0 ? (
          <div className="mt-12 rounded-[28px] border border-border bg-rose-soft/35 p-7">
            <h2 className="font-display text-2xl text-primary">
              Related interactive demonstrations
            </h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {demos.map((demo) => (
                <Link
                  key={demo.slug}
                  href={`/demos/${demo.slug}`}
                  className="rounded-[18px] border border-border bg-background p-5 transition-colors hover:border-primary"
                >
                  <p className="text-xs font-bold text-muted-foreground">{demo.categoryLabel}</p>
                  <p className="mt-1 font-display text-xl text-primary">{demo.title}</p>
                  <p className="mt-2 text-xs text-muted-foreground">{demo.subheadline}</p>
                </Link>
              ))}
            </div>
          </div>
        ) : null}
      </Container>
    </section>
  );
}
