import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { PARTNER_VERTICALS, getPartnerVerticalBySlug } from "@/data/partners";
import { DEMO_EXPERIENCES } from "@/data/demos";
import { PartnerApplicationForm } from "@/components/partners/PartnerApplicationForm";

export const dynamicParams = false;

export function generateStaticParams() {
  return PARTNER_VERTICALS.map((v) => ({ vertical: v.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ vertical: string }>;
}): Promise<Metadata> {
  const { vertical: slug } = await params;
  const vertical = getPartnerVerticalBySlug(slug);
  if (!vertical) return {};
  return {
    title: vertical.seo.title,
    description: vertical.seo.description,
  };
}

const DEFAULT_CATEGORY_MAP = {
  "wedding-planners": "wedding-planner",
  photographers: "photographer-videographer",
  venues: "banquet-hotel-resort",
  "event-agencies": "event-agency",
  "white-label": "invitation-designer-decorator",
} as const;

export default async function PartnerVerticalPage({
  params,
}: {
  params: Promise<{ vertical: string }>;
}) {
  const { vertical: slug } = await params;
  const vertical = getPartnerVerticalBySlug(slug);
  if (!vertical) notFound();

  const demos = DEMO_EXPERIENCES.filter((d) =>
    (vertical.relevantDemoSlugs as readonly string[]).includes(d.slug),
  );

  return (
    <section className="py-12 md:py-16 lg:py-20">
      <Container>
        <Link
          href="/partners"
          className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-primary underline underline-offset-4"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          All partner programmes
        </Link>

        <div className="mt-6 max-w-[66ch] border-b border-border pb-10">
          <p className="text-xs font-bold tracking-[0.06em] text-muted-foreground">
            {vertical.audienceLabel}
          </p>
          <h1 className="mt-3 font-display text-[clamp(2.25rem,4.8vw,4rem)] leading-[1.06] tracking-[-0.025em] text-primary">
            {vertical.headline}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
            {vertical.subheadline}
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          <div className="rounded-[22px] border border-border bg-paper-raised p-6">
            <h2 className="font-display text-xl text-primary">The problem</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {vertical.businessProblem}
            </p>
          </div>
          <div className="rounded-[22px] border border-border bg-paper-raised p-6">
            <h2 className="font-display text-xl text-primary">How we complement you</h2>
            <p className="mt-2 text-sm leading-relaxed text-foreground">
              {vertical.howWeComplement}
            </p>
          </div>
          <div className="rounded-[22px] border border-border bg-rose-soft/45 p-6">
            <h2 className="font-display text-xl text-primary">Revenue opportunity</h2>
            <p className="mt-2 text-sm leading-relaxed text-foreground">
              {vertical.revenueOpportunity}
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-6 rounded-[24px] border border-border bg-paper-raised p-6 md:grid-cols-2">
          <div>
            <h3 className="font-display text-xl text-primary">What you own</h3>
            <ul className="mt-3 space-y-2 text-sm text-foreground">
              {vertical.operationalSplit.partnerOwns.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-display text-xl text-primary">
              What Jayant Moments owns
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-foreground">
              {vertical.operationalSplit.jayantMomentsOwns.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>
        </div>

        {demos.length > 0 ? (
          <div className="mt-10">
            <h2 className="font-display text-2xl text-primary">
              Relevant demonstrations to show your clients
            </h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {demos.map((demo) => (
                <Link
                  key={demo.slug}
                  href={`/demos/${demo.slug}`}
                  className="rounded-[18px] border border-border bg-paper-raised p-5 transition-colors hover:border-primary"
                >
                  <p className="text-xs font-bold text-muted-foreground">{demo.categoryLabel}</p>
                  <p className="mt-1 font-display text-xl text-primary">{demo.title}</p>
                  <p className="mt-1.5 text-xs text-muted-foreground">{demo.subheadline}</p>
                </Link>
              ))}
            </div>
          </div>
        ) : null}

        <div className="mt-12">
          <PartnerApplicationForm
            defaultCategory={DEFAULT_CATEGORY_MAP[vertical.slug]}
          />
        </div>
      </Container>
    </section>
  );
}
