import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { EditorialPhoto } from "@/components/shared/EditorialPhoto";
import { WorkCard } from "@/components/shared/WorkCard";
import { FaqList } from "@/components/shared/FaqList";
import { getMediaAsset } from "@/data/media";
import { OCCASIONS, getOccasionBySlug } from "@/data/occasions";
import { getWorkBySlug } from "@/data/work";

export const dynamicParams = false;

export function generateStaticParams() {
  return OCCASIONS.map((occasion) => ({ slug: occasion.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const occasion = getOccasionBySlug(slug);
  if (!occasion) {
    return { title: "Occasion not found" };
  }
  return {
    title: `${occasion.title} Digital Invitations & Event Sites`,
    description: occasion.summary,
  };
}

export default async function OccasionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const occasion = getOccasionBySlug(slug);
  if (!occasion) {
    notFound();
  }

  const relatedConcepts = occasion.exampleSlugs
    .map((exampleSlug) => getWorkBySlug(exampleSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const heroSurface =
    occasion.surfaceTone === "rose"
      ? "bg-rose-soft/55"
      : occasion.surfaceTone === "sage"
        ? "bg-sage-soft/65"
        : "bg-paper-raised";

  const mediaAsset = occasion.mediaId ? getMediaAsset(occasion.mediaId) : null;

  return (
    <>
      {/* Hero */}
      <section className={`border-b border-border py-12 md:py-16 ${heroSurface}`}>
        <Container>
          <Link
            href="/occasions"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-background/85 px-4 py-1.5 text-sm font-bold text-primary shadow-xs transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            <span>All occasions</span>
          </Link>

          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium tracking-[0.06em] text-brass">
                {occasion.title}
              </p>
              <h1 className="mt-2 font-display text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.1] tracking-[-0.02em] text-primary">
                {occasion.heroHeading}
              </h1>
              <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-foreground md:text-lg">
                {occasion.intro}
              </p>

              <div className="mt-6 rounded-[24px] border border-border bg-background p-6 shadow-[var(--shadow-soft)]">
                <h2 className="font-sans text-sm font-bold text-primary">
                  Who this serves
                </h2>
                <p className="mt-2 text-base leading-relaxed text-foreground">
                  {occasion.whoItServes}
                </p>
                <Link
                  href={`/inquire?occasion=${occasion.slug}`}
                  className="mt-5 inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-7 py-3 text-base font-bold text-primary-foreground shadow-[var(--shadow-soft)] transition-colors hover:bg-plum-hover"
                >
                  Inquire about{" "}
                  {occasion.slug === "corporate"
                    ? "corporate events"
                    : occasion.shortTitle.toLowerCase()}
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              {mediaAsset ? (
                <figure>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] border border-border/80 bg-paper shadow-[var(--shadow-paper)]">
                    <EditorialPhoto
                      mediaId={mediaAsset.id}
                      priority
                      sizes="(min-width: 1024px) 460px, 92vw"
                      fallbackLabel={`${occasion.title} contextual visual`}
                    />
                  </div>
                  <figcaption className="mt-3 text-xs text-muted-foreground">
                    {mediaAsset.creditLine}. {mediaAsset.provenanceNote}
                  </figcaption>
                </figure>
              ) : (
                <figure>
                  <div
                    data-surface="plum"
                    className="jm-grain overflow-hidden rounded-[28px] bg-plum p-8 text-paper shadow-[var(--shadow-paper)]"
                  >
                    <p className="relative z-10 text-xs font-bold text-rose">
                      Original typographic chapter study
                    </p>
                    <p className="relative z-10 mt-4 font-display text-5xl leading-none text-brass">
                      01
                    </p>
                    <p className="relative z-10 mt-3 font-display text-2xl leading-snug text-paper">
                      The chapters we carry. The people we thank.
                    </p>
                    <p className="relative z-10 mt-3 text-sm leading-relaxed text-paper/85">
                      Designed for multi-generational readability without
                      attaching fictional career stories to stock portraits.
                    </p>
                  </div>
                  <figcaption className="mt-3 text-xs text-muted-foreground">
                    Original Jayant Moments editorial artwork for retirement and
                    farewell commissions.
                  </figcaption>
                </figure>
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* Three concrete possibilities */}
      <section className="py-12 md:py-16 lg:py-20">
        <Container>
          <div className="max-w-[56ch]">
            <p className="text-sm font-bold text-primary">Possibilities</p>
            <h2 className="mt-2 font-display text-[clamp(1.85rem,3.5vw,2.75rem)] leading-[1.15] text-primary">
              Three ways this occasion comes together.
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {occasion.possibilities.map((item, idx) => (
              <article
                key={item.title}
                className="rounded-[24px] border border-border bg-paper-raised p-6 shadow-[var(--shadow-soft)] transition-transform duration-300 hover:-translate-y-0.5 md:p-7"
              >
                <span className="font-mono text-xs font-semibold tabular-nums text-brass">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 font-display text-2xl font-normal text-primary">
                  {item.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-foreground">
                  {item.description}
                </p>
              </article>
            ))}
          </div>

          {occasion.crossLink ? (
            <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-[24px] border border-border bg-sage-soft/55 p-6 shadow-[var(--shadow-soft)] sm:flex-row sm:items-center">
              <div>
                <h3 className="font-display text-xl text-primary">
                  {occasion.crossLink.label}
                </h3>
                <p className="mt-1 text-base text-foreground">
                  {occasion.crossLink.description}
                </p>
              </div>
              <Link
                href={occasion.crossLink.href}
                className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-primary/25 bg-background px-5 py-2 text-sm font-bold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                <span>View corporate occasions</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          ) : null}
        </Container>
      </section>

      {/* Content checklist & scope boundary */}
      <section className="border-y border-border bg-paper-raised py-12 md:py-16">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="font-display text-3xl text-primary">
                Helpful details to gather
              </h2>
              <p className="mt-2 max-w-[56ch] text-base text-muted-foreground">
                You do not need finished prose to start a conversation—these
                notes simply help us scope accurately.
              </p>

              <ul className="mt-6 space-y-3">
                {occasion.contentChecklist.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-base">
                    <Check
                      className="mt-1 size-4 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[28px] border border-border bg-background p-6 shadow-[var(--shadow-soft)] md:p-7 lg:col-span-5">
              <h2 className="font-display text-2xl text-primary">
                Scope &amp; boundaries
              </h2>
              <p className="mt-3 text-base leading-relaxed text-foreground">
                {occasion.scopeNote}
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Relevant original concept */}
      {relatedConcepts.length > 0 ? (
        <section className="py-12 md:py-16">
          <Container>
            <div className="max-w-[58ch]">
              <p className="text-sm font-bold text-primary">
                Studio concept reference
              </p>
              <h2 className="mt-2 font-display text-3xl text-primary">
                Inspect a related concept
              </h2>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              {relatedConcepts.map((work) => (
                <WorkCard key={work.slug} work={work} />
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      {/* Occasion FAQ + Inquiry CTA */}
      <section className="border-t border-border bg-paper-raised py-12 md:py-16">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-display text-3xl text-primary">
                Common questions
              </h2>
              <p className="mt-3 text-base text-muted-foreground">
                Ready to talk through your{" "}
                {occasion.slug === "corporate"
                  ? "corporate gathering"
                  : occasion.slug === "other-celebrations"
                    ? "celebration"
                    : occasion.shortTitle.toLowerCase()}
                ?
              </p>
              <Link
                href={`/inquire?occasion=${occasion.slug}`}
                className="mt-5 inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-7 py-3 text-base font-bold text-primary-foreground shadow-[var(--shadow-soft)] transition-colors hover:bg-plum-hover"
              >
                Tell us about your occasion
              </Link>
            </div>

            <div className="lg:col-span-8">
              <FaqList items={occasion.faq} />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
