import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { WorkGallery } from "@/components/work/WorkGallery";
import { WORK_ITEMS, parseWorkFilterCategory } from "@/data/work";

export const metadata: Metadata = {
  title: "Work & Studio Concepts",
  description:
    "Explore original Jayant Moments studio concepts demonstrating weddings, personal milestones, and corporate event experiences.",
};

async function WorkGalleryWithParams({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const resolved = await searchParams;
  const initialCategory = parseWorkFilterCategory(resolved.category);
  return <WorkGallery items={WORK_ITEMS} initialCategory={initialCategory} />;
}

export default function WorkPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  return (
    <>
      <section className="border-b border-border py-12 md:py-16">
        <Container>
          <div className="max-w-[64ch]">
            <p className="text-sm font-bold text-primary">Work &amp; concepts</p>
            <h1 className="mt-2 font-display text-[clamp(2.25rem,4.5vw,4rem)] leading-[1.1] tracking-[-0.02em] text-primary">
              Explore the possibilities
            </h1>
            <p className="mt-4 text-base leading-relaxed text-foreground md:text-lg">
              Original digital invitations, stories, and event websites built
              around fictional occasions so you can inspect typography, phone
              legibility, and pacing before commissioning your own.
            </p>
          </div>

          <div className="mt-10">
            <Suspense fallback={<WorkGallery items={WORK_ITEMS} />}>
              <WorkGalleryWithParams searchParams={searchParams} />
            </Suspense>
          </div>
        </Container>
      </section>

      <section className="bg-paper-raised py-12 md:py-16">
        <Container>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-[56ch]">
              <h2 className="font-display text-3xl text-primary">
                Have a specific occasion in mind?
              </h2>
              <p className="mt-2 text-base text-foreground">
                Tell us what you are planning and we will prepare a scoped
                proposal tailored to your guests and content.
              </p>
            </div>

            <Link
              href="/inquire"
              className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-[var(--radius-control)] bg-primary px-6 py-3 text-base font-bold text-primary-foreground transition-colors hover:bg-plum-hover"
            >
              Tell us about your occasion
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
