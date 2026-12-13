import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { DemoShowcaseClient } from "@/components/demos/DemoShowcaseClient";
import { DEMO_EXPERIENCES, getDemoBySlug } from "@/data/demos";
import { formatInr, getPackageById } from "@/data/pricing";

export const dynamicParams = false;

export function generateStaticParams() {
  return DEMO_EXPERIENCES.map((demo) => ({ slug: demo.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const demo = getDemoBySlug(slug);
  if (!demo) return {};
  return {
    title: `${demo.title} — Live Experience & Proposal`,
    description: demo.subheadline,
    robots: { index: false, follow: true },
  };
}

export default async function DemoDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const demoIndex = DEMO_EXPERIENCES.findIndex((d) => d.slug === slug);
  const demo = demoIndex >= 0 ? DEMO_EXPERIENCES[demoIndex] : undefined;
  if (!demo) notFound();

  const pkg = getPackageById(demo.recommendedPackageId);
  const prevDemo =
    DEMO_EXPERIENCES[
      (demoIndex - 1 + DEMO_EXPERIENCES.length) % DEMO_EXPERIENCES.length
    ];
  const nextDemo =
    DEMO_EXPERIENCES[(demoIndex + 1) % DEMO_EXPERIENCES.length];

  return (
    <section className="py-12 md:py-16 lg:py-20">
      <Container>
        <Link
          href="/demos"
          className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-primary underline underline-offset-4"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          All {DEMO_EXPERIENCES.length} live demos &amp; proposals
        </Link>

        <div className="mt-6 mb-10 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[62ch]">
            <p className="jm-kicker text-brass-ink">{demo.editionTag}</p>
            <h1 className="mt-2 font-display text-[clamp(2.25rem,4.6vw,3.75rem)] leading-[1.06] tracking-[-0.025em] text-primary">
              {demo.title}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              {demo.summary}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href={`/build-your-package?category=${demo.eventCategorySlug}&package=${demo.recommendedPackageId}`}
              className="jm-btn-interactive inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground hover:bg-plum-hover"
            >
              Configure similar ({pkg?.name ?? "Package"}{" "}
              {pkg ? formatInr(pkg.retailPriceInr) : ""})
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href={`/inquire?occasion=${demo.legacyOccasionSlug}`}
              className="inline-flex min-h-12 items-center rounded-full border border-primary px-5 py-3 text-sm font-bold text-primary hover:bg-rose-soft/40"
            >
              Start consultation
            </Link>
          </div>
        </div>

        <DemoShowcaseClient demo={demo} />

        {/* Previous / Next Proposal Navigation */}
        <nav
          aria-label="Browse other live demonstrations"
          className="mt-14 grid gap-4 border-t border-border pt-8 sm:grid-cols-2"
        >
          <Link
            href={`/demos/${prevDemo.slug}`}
            className="group rounded-[20px] border border-border bg-paper-raised p-5 transition-colors hover:border-primary"
          >
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-muted-foreground">
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              Previous proposal
            </span>
            <p className="mt-1.5 font-display text-xl text-primary group-hover:underline group-hover:underline-offset-4">
              {prevDemo.title}
            </p>
          </Link>
          <Link
            href={`/demos/${nextDemo.slug}`}
            className="group rounded-[20px] border border-border bg-paper-raised p-5 text-right transition-colors hover:border-primary"
          >
            <span className="inline-flex items-center justify-end gap-1.5 text-xs font-bold text-muted-foreground">
              Next proposal
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </span>
            <p className="mt-1.5 font-display text-xl text-primary group-hover:underline group-hover:underline-offset-4">
              {nextDemo.title}
            </p>
          </Link>
        </nav>
      </Container>
    </section>
  );
}
