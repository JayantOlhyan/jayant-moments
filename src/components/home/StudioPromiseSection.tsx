import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { EditorialPhoto } from "@/components/shared/EditorialPhoto";

const STUDIO_COMMITMENTS = [
  {
    title: "Made around your occasion",
    tag: "Bespoke content",
    quote:
      "The words, tone, naming order and visual rhythm begin with your brief — never a rigid fill-in-the-blanks skin.",
  },
  {
    title: "Clear before design starts",
    tag: "Written scope",
    quote:
      "Deliverables, review rounds, timelines, hosting terms and boundaries are agreed upfront in writing before work begins.",
  },
  {
    title: "Legible for every generation",
    tag: "Mobile-first craft",
    quote:
      "Tested on ordinary phones and wide screens with calm contrast, clear hierarchy and zero heavy downloads.",
  },
] as const;

export function StudioPromiseSection() {
  return (
    <section
      id="studio-promise"
      aria-labelledby="promise-heading"
      className="bg-background py-16 md:py-24"
    >
      <Container>
        <div className="mb-12 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="jm-eyebrow text-muted-foreground">Studio standards</p>
            <h2
              id="promise-heading"
              className="mt-4 font-display text-[clamp(2.25rem,4.6vw,4.25rem)] leading-[1.04] tracking-[-0.025em] text-primary"
            >
              Personal in the details.{" "}
              <span className="block">Clear from the start.</span>
            </h2>
          </div>
          <p className="max-w-[44ch] text-base leading-relaxed text-muted-foreground lg:col-span-5 lg:text-lg">
            Every studio study on this site is original preview craft — honest
            about scope, provenance, and how we work together.
          </p>
        </div>

        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left photographic editorial feature */}
          <figure className="relative flex min-h-[440px] flex-col justify-end overflow-hidden rounded-[var(--radius-card)] bg-plum p-7 text-paper md:p-10 lg:col-span-6">
            <EditorialPhoto
              mediaId="outdoor-gathering"
              sizes="(min-width: 1024px) 580px, 100vw"
              fallbackLabel="Multi-generational gathering context"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-plum via-plum/55 to-plum/15"
            />
            <div className="relative z-10">
              <span
                aria-hidden="true"
                className="block font-display text-6xl leading-none text-rose"
              >
                &ldquo;
              </span>
              <blockquote className="mt-1 font-display text-2xl leading-snug text-paper md:text-4xl">
                Everything felt connected — from the opening invitation to the
                guest guide and keepsake.
              </blockquote>
              <figcaption className="mt-5 flex flex-wrap items-end justify-between gap-4 border-t border-paper/20 pt-4 text-xs text-paper/80">
                <div>
                  <strong className="block font-display text-lg font-normal text-paper">
                    Jayant Moments Standard
                  </strong>
                  <span>Editorial craft · Contextual Pexels gathering study</span>
                </div>
                <span className="rounded-[var(--radius-pill)] border border-paper/25 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-rose">
                  Studio ethos
                </span>
              </figcaption>
            </div>
          </figure>

          {/* Right 3 editorial commitments */}
          <div className="flex flex-col justify-between border-t border-border lg:col-span-6">
            <div>
              {STUDIO_COMMITMENTS.map((item) => (
                <div
                  key={item.title}
                  className="border-b border-border py-6"
                >
                  <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-brass">
                    {item.tag}
                  </span>
                  <h3 className="mt-1.5 font-display text-2xl text-primary">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-muted-foreground">
                    {item.quote}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-6 pt-6">
              <Link
                href="/studio"
                className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-primary underline underline-offset-4 hover:text-plum-hover"
              >
                Meet the studio →
              </Link>
              <Link
                href="/work"
                className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-primary underline underline-offset-4 hover:text-plum-hover"
              >
                Inspect concept studies →
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
