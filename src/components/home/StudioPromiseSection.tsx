import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { EditorialReveal } from "@/components/motion/MotionPrimitives";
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
        <EditorialReveal>
          <div className="mb-9 grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-10 md:mb-11">
            <div className="lg:col-span-7">
              <p className="jm-kicker text-brass-ink">Studio standards</p>
              <h2
                id="promise-heading"
                className="jm-section-title mt-2.5 text-primary"
              >
                Personal in the details.{" "}
                <span className="sm:block">Clear from the start.</span>
              </h2>
            </div>
            <p className="max-w-[44ch] text-base leading-relaxed text-muted-foreground lg:col-span-5 lg:text-lg">
              Every studio study on this site is original preview craft — honest
              about scope, provenance, and how we work together.
            </p>
          </div>
        </EditorialReveal>

        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left photographic editorial feature */}
          <EditorialReveal delay={0.05} className="lg:col-span-6">
            <figure className="relative flex min-h-[440px] h-full flex-col justify-end overflow-hidden rounded-[28px] bg-plum p-7 text-paper shadow-[var(--shadow-paper)] ring-1 ring-inset ring-paper/15 md:p-10">
              <EditorialPhoto
                mediaId="outdoor-gathering"
                sizes="(min-width: 1024px) 580px, 100vw"
                objectPosition="50% 42%"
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
                  <span className="rounded-full border border-paper/25 px-3 py-1 text-[11px] font-bold tracking-[0.04em] text-rose">
                    Studio ethos
                  </span>
                </figcaption>
              </div>
            </figure>
          </EditorialReveal>

          {/* Right 3 editorial commitments */}
          <EditorialReveal delay={0.1} className="lg:col-span-6">
            <div className="flex h-full flex-col justify-between border-t border-border">
              <div>
                {STUDIO_COMMITMENTS.map((item) => (
                  <div
                    key={item.title}
                    className="border-b border-border py-6"
                  >
                    <span className="text-xs font-semibold tracking-[0.04em] text-brass-ink">
                      {item.tag}
                    </span>
                    <h3 className="mt-1.5 font-display text-[1.625rem] leading-[1.15] text-primary">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-base leading-relaxed text-muted-foreground">
                      {item.quote}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-6">
                <Link
                  href="/studio"
                  className="jm-btn-interactive inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-paper-raised px-5 py-2 text-sm font-bold text-primary hover:bg-primary hover:text-primary-foreground"
                >
                  Meet the studio →
                </Link>
                <Link
                  href="/work"
                  className="jm-btn-interactive inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-paper-raised px-5 py-2 text-sm font-bold text-primary hover:bg-primary hover:text-primary-foreground"
                >
                  Inspect concept studies →
                </Link>
              </div>
            </div>
          </EditorialReveal>
        </div>
      </Container>
    </section>
  );
}
