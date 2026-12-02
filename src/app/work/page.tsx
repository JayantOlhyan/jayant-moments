import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { EditorialReveal } from "@/components/motion/MotionPrimitives";
import { WorkGallery } from "@/components/work/WorkGallery";
import { WORK_ITEMS, parseWorkFilterCategory } from "@/data/work";

export const metadata: Metadata = {
  title: "Studio Examples",
  description: "Browse original Jayant Moments invitation, event website and digital keepsake concepts for personal and corporate occasions.",
};

async function WorkGalleryWithParams({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const resolved = await searchParams;
  return <WorkGallery items={WORK_ITEMS} initialCategory={parseWorkFilterCategory(resolved.category)} />;
}

export default function WorkPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  return (
    <>
      <section className="pb-16 pt-12 md:pb-24 md:pt-20">
        <Container>
          <EditorialReveal>
            <div className="grid gap-5 md:grid-cols-12 md:items-end md:gap-8">
              <h1 className="font-display text-[clamp(2.5rem,5.5vw,5rem)] leading-[1.08] tracking-[-0.025em] text-primary md:col-span-6">
                The studio collection.
              </h1>
              <p className="max-w-[46ch] text-base leading-relaxed text-muted-foreground md:col-span-6 md:text-lg">
                Invitations, event websites and stories, each with its own character. Explore the examples to see what your occasion could become.
              </p>
            </div>
            <p className="mt-7 max-w-[76ch] text-sm text-muted-foreground">
              These are original studio concepts for fictional events, rather than commissioned client projects.
            </p>
          </EditorialReveal>
          <div className="mt-10 md:mt-14">
            <Suspense fallback={<WorkGallery items={WORK_ITEMS} />}>
              <WorkGalleryWithParams searchParams={searchParams} />
            </Suspense>
          </div>
        </Container>
      </section>
      <section className="border-t border-border py-12 md:py-16">
        <Container className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-[54ch]">
            <h2 className="font-display text-3xl text-primary">Something of your own?</h2>
            <p className="mt-3 text-base text-muted-foreground">Tell us about your occasion. We will shape a proposal around your story, guests and content.</p>
          </div>
          <Link href="/inquire" className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-full bg-primary px-7 py-3 text-base font-bold text-primary-foreground shadow-[var(--shadow-soft)] transition-colors hover:bg-plum-hover">
            Tell us about your occasion
          </Link>
        </Container>
      </section>
    </>
  );
}
