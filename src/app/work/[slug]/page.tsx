import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ConceptLabel } from "@/components/shared/ConceptLabel";
import { ConceptPreview } from "@/components/work/ConceptPreview";
import { WORK_ITEMS, getWorkBySlug } from "@/data/work";

export const dynamicParams = false;

export function generateStaticParams() {
  return WORK_ITEMS.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const work = getWorkBySlug(slug);
  if (!work) {
    return { title: "Concept not found" };
  }

  return {
    title: `${work.title} — ${work.occasionLabel}`,
    description: work.summary,
    robots:
      work.status === "concept"
        ? { index: false, follow: true }
        : { index: true, follow: true },
  };
}

export default async function WorkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const work = getWorkBySlug(slug);
  if (!work) {
    notFound();
  }

  return (
    <>
      <section className="border-b border-border py-12 md:py-16">
        <Container>
          <Link
            href="/work"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-paper-raised px-4 py-1.5 text-sm font-bold text-primary shadow-xs transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            <span>All studio concepts</span>
          </Link>

          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3">
                <ConceptLabel
                  label={
                    work.status === "concept"
                      ? "Studio concept — fictional event"
                      : "Client work"
                  }
                />
                <span className="text-sm font-bold text-primary">
                  {work.occasionLabel}
                </span>
              </div>

              <h1 className="mt-4 font-display text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.1] tracking-[-0.02em] text-primary">
                {work.title}
              </h1>
              <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-foreground md:text-lg">
                {work.summary}
              </p>
            </div>

            <div className="rounded-[28px] border border-border bg-paper-raised p-6 shadow-[var(--shadow-soft)] lg:col-span-4">
              <dl className="space-y-4 text-base">
                <div>
                  <dt className="text-sm font-bold text-primary">Status</dt>
                  <dd className="mt-1 text-foreground">
                    {work.status === "concept"
                      ? "Studio concept — fictional event preview, not client work"
                      : work.permissions.clientPermissionGranted
                        ? "Permissioned client project"
                        : "Internal review only"}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-bold text-primary">Format</dt>
                  <dd className="mt-1 text-foreground">{work.format}</dd>
                </div>
              </dl>

              <Link
                href={`/inquire?occasion=${work.occasion}`}
                className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-primary px-6 py-3 text-base font-bold text-primary-foreground shadow-[var(--shadow-soft)] transition-colors hover:bg-plum-hover"
              >
                Discuss a similar project
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* Brief, intention, deliverables, accessibility */}
      <section className="py-12 md:py-16">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-6">
              <div>
                <h2 className="font-display text-2xl text-primary">
                  Studio brief
                </h2>
                <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-foreground">
                  {work.brief}
                </p>
              </div>

              <div>
                <h2 className="font-display text-2xl text-primary">
                  Creative intention
                </h2>
                <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-foreground">
                  {work.creativeIntention}
                </p>
              </div>
            </div>

            <div className="space-y-8 lg:col-span-6">
              <div>
                <h2 className="font-display text-2xl text-primary">
                  Deliverables illustrated
                </h2>
                <ul className="mt-3 space-y-4">
                  {work.deliverables.map((deliv) => (
                    <li
                      key={deliv.title}
                      className="rounded-[20px] border border-border bg-paper-raised p-5 shadow-[var(--shadow-soft)]"
                    >
                      <p className="font-bold text-primary">{deliv.title}</p>
                      <p className="mt-1 text-base text-foreground">
                        {deliv.detail}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="font-display text-2xl text-primary">
                  Content accessibility notes
                </h2>
                <ul className="mt-3 space-y-2.5">
                  {work.accessibilityNotes.map((note) => (
                    <li
                      key={note}
                      className="flex items-start gap-2.5 text-base text-foreground"
                    >
                      <Check
                        className="mt-1 size-4 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Explore the sample invitation */}
      <section className="border-t border-border bg-paper-raised py-12 md:py-16">
        <Container>
          <ConceptPreview work={work} />
        </Container>
      </section>
    </>
  );
}
