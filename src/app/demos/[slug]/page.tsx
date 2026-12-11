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
    title: `${demo.title} — Interactive Demo`,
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
  const demo = getDemoBySlug(slug);
  if (!demo) notFound();

  const pkg = getPackageById(demo.recommendedPackageId);

  return (
    <section className="py-12 md:py-16 lg:py-20">
      <Container>
        <Link
          href="/demos"
          className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-primary underline underline-offset-4"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          All 10 interactive demos
        </Link>

        <div className="mt-6 mb-10 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[60ch]">
            <h1 className="font-display text-[clamp(2.25rem,4.6vw,3.75rem)] leading-[1.06] tracking-[-0.025em] text-primary">
              {demo.title}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              {demo.summary}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href={`/build-your-package?category=${demo.eventCategorySlug}&package=${demo.recommendedPackageId}`}
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground hover:bg-plum-hover"
            >
              Configure similar ({pkg?.name ?? "Package"}{" "}
              {pkg ? formatInr(pkg.retailPriceInr) : ""})
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="/inquire"
              className="inline-flex min-h-12 items-center rounded-full border border-primary px-5 py-3 text-sm font-bold text-primary hover:bg-rose-soft/40"
            >
              Enquire about this demo
            </Link>
          </div>
        </div>

        <DemoShowcaseClient demo={demo} />
      </Container>
    </section>
  );
}
