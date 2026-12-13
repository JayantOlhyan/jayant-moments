import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SERVICE_CATALOG, getServiceBySlug } from "@/data/service-catalog";
import { getProductFamilyBySlug } from "@/data/product-families";
import { getDemosByServiceSlug, getDemoBySlug } from "@/data/demos";
import { formatInr } from "@/data/pricing";

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICE_CATALOG.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: service.seo.title,
    description: service.seo.description,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const family = getProductFamilyBySlug(service.productFamilyId);
  const directDemos = service.relatedDemoSlugs
    .map((dSlug) => getDemoBySlug(dSlug))
    .filter((d): d is NonNullable<typeof d> => Boolean(d));
  const relatedDemos =
    directDemos.length > 0 ? directDemos : getDemosByServiceSlug(service.slug);

  return (
    <section className="py-12 md:py-16 lg:py-20">
      <Container>
        <Link
          href="/services"
          className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-primary underline underline-offset-4"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to Service Catalogue
        </Link>

        <div className="mt-6 grid gap-10 border-b border-border pb-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              {family ? (
                <Link
                  href={`/solutions/${family.slug}`}
                  className="rounded-full border border-border bg-paper-raised px-3.5 py-1 text-xs font-bold text-muted-foreground hover:border-primary"
                >
                  {family.name}
                </Link>
              ) : null}
              <span className="rounded-full bg-sage px-3 py-1 text-xs font-bold text-plum">
                {service.lifecycleStage}
              </span>
              <span className="rounded-full border border-border px-3 py-1 text-xs font-semibold text-muted-foreground">
                {service.availabilityStatus}
              </span>
            </div>

            <h1 className="mt-4 font-display text-[clamp(2.25rem,4.8vw,4rem)] leading-[1.06] tracking-[-0.025em] text-primary">
              {service.name}
            </h1>
            <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-foreground md:text-lg">
              {service.description}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href={service.primaryCta.href}
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground transition-colors hover:bg-plum-hover"
              >
                {service.primaryCta.label}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                href={service.secondaryCta.href}
                className="inline-flex min-h-12 items-center rounded-full border border-primary px-6 py-3 text-sm font-bold text-primary transition-colors hover:bg-rose-soft/40"
              >
                {service.secondaryCta.label}
              </Link>
            </div>
          </div>

          <aside className="space-y-4 rounded-[24px] border border-border bg-paper-raised p-6 lg:col-span-5">
            <div>
              <p className="text-xs font-bold text-muted-foreground">Starting pricing</p>
              <p className="mt-1 font-display text-3xl text-primary">
                {service.startingPriceInr ? formatInr(service.startingPriceInr) : "Custom quote"}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">{service.pricingModel}</p>
            </div>
            <div className="border-t border-border pt-4 text-sm">
              <p>
                <strong>Turnaround:</strong> {service.estimatedTurnaround}
              </p>
              <p className="mt-2">
                <strong>Storage:</strong> {service.storageRequirements}
              </p>
              <p className="mt-2">
                <strong>Support:</strong> {service.supportRequirements}
              </p>
            </div>
          </aside>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <div className="rounded-[22px] border border-border bg-paper-raised p-6">
              <h2 className="font-display text-2xl text-primary">Problem solved</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {service.customerProblem}
              </p>
            </div>
            <div className="rounded-[22px] border border-border bg-paper-raised p-6">
              <h2 className="font-display text-2xl text-primary">Customer benefit</h2>
              <p className="mt-2 text-sm leading-relaxed text-foreground">
                {service.customerBenefit}
              </p>
            </div>
          </div>

          <div className="rounded-[22px] border border-border bg-paper-raised p-6 lg:col-span-6">
            <h2 className="font-display text-2xl text-primary">Key features &amp; inputs</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-foreground">
              {service.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-brass" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground">
              <strong>What we need from you:</strong> {service.deliveryRequirements}
            </p>
          </div>
        </div>

        {relatedDemos.length > 0 ? (
          <div className="mt-12 rounded-[28px] border border-border bg-rose-soft/35 p-6 md:p-8">
            <p className="jm-kicker text-brass-ink">Live interactive examples</p>
            <h2 className="mt-1 font-display text-2xl text-primary md:text-3xl">
              Experience this service &amp; proposal live
            </h2>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {relatedDemos.map((demo) => (
                <Link
                  key={demo.slug}
                  href={`/demos/${demo.slug}`}
                  className="group flex flex-col justify-between rounded-[20px] border border-border bg-background p-5 transition-colors hover:border-primary"
                >
                  <div>
                    <p className="text-xs font-bold text-brass-ink">
                      {demo.editionTag}
                    </p>
                    <h3 className="mt-1 font-display text-2xl text-primary group-hover:underline group-hover:underline-offset-4">
                      {demo.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {demo.subheadline}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-primary">
                    Launch live demo &amp; proposal
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        ) : null}

        {service.faqs.length > 0 ? (
          <div className="mt-12 rounded-[24px] border border-border bg-background p-6 md:p-8">
            <h2 className="font-display text-2xl text-primary">Frequently asked questions</h2>
            <div className="mt-4 divide-y divide-border">
              {service.faqs.map((faq) => (
                <div key={faq.question} className="py-4">
                  <h3 className="text-base font-bold text-primary">{faq.question}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </Container>
    </section>
  );
}
