import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { HeroFoldComposition } from "@/components/home/HeroFoldComposition";
import { GuestJourneyShowcase } from "@/components/home/GuestJourneyShowcase";
import { RevealSection } from "@/components/home/RevealSection";
import { OccasionCard } from "@/components/shared/OccasionCard";
import { WorkCard } from "@/components/shared/WorkCard";
import { ProcessSteps } from "@/components/shared/ProcessSteps";
import { FaqList } from "@/components/shared/FaqList";
import { OCCASIONS } from "@/data/occasions";
import { WORK_ITEMS } from "@/data/work";
import {
  HOST_INPUTS,
  HOME_FAQS,
  PROCESS_STEPS,
  SERVICES,
} from "@/data/studio";
import { getSiteConfig } from "@/data/site-config";
import { buildStructuredData } from "@/lib/structured-data";

export default function HomePage() {
  const siteConfig = getSiteConfig();
  const structuredData = buildStructuredData(siteConfig);

  const weddingsOccasion = OCCASIONS.find((o) => o.slug === "weddings");
  const corporateOccasion = OCCASIONS.find((o) => o.slug === "corporate");
  const milestoneOccasions = OCCASIONS.filter(
    (o) => o.slug !== "weddings" && o.slug !== "corporate",
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* 1. Hero — recognition, offer, interactive folded keepsake & numbered rail */}
      <section className="border-b border-border py-10 md:py-14 lg:py-16">
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-6">
              <p className="text-sm font-bold text-primary">
                Digital celebration studio
              </p>

              <h1 className="mt-3 max-w-[14ch] font-display text-[clamp(2.5rem,5.5vw,5rem)] leading-[1.08] tracking-[-0.025em] text-primary">
                Your celebration, beautifully digital.
              </h1>

              <p className="mt-5 max-w-[52ch] text-base leading-relaxed text-foreground md:text-lg">
                Personalised invitations, event websites and digital stories for
                life&apos;s occasions — and the people who make them matter.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <Link
                  href="/inquire"
                  className="inline-flex min-h-12 items-center justify-center rounded-[var(--radius-control)] bg-primary px-6 py-3 text-base font-bold text-primary-foreground transition-colors hover:bg-plum-hover"
                >
                  Tell us about your occasion
                </Link>

                <Link
                  href="/work"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[var(--radius-control)] border border-primary bg-background px-5 py-3 text-base font-bold text-primary transition-colors hover:bg-rose-soft"
                >
                  <span>Explore the possibilities</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>

              <p className="mt-6 text-sm text-muted-foreground">
                Powered by Jayant Systems
              </p>
            </div>

            <div className="lg:col-span-6">
              <HeroFoldComposition />
            </div>
          </div>

          {/* Architectural numbered occasion rail */}
          <nav
            aria-label="Occasions quick links"
            className="mt-10 border-t border-border pt-5"
          >
            <ol className="grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-3 lg:flex lg:flex-wrap lg:items-center lg:justify-between">
              {OCCASIONS.map((occ, idx) => (
                <li key={occ.slug}>
                  <Link
                    href={`/occasions/${occ.slug}`}
                    className="group inline-flex min-h-11 items-center gap-2 text-sm text-foreground transition-colors hover:text-primary md:text-base"
                  >
                    <span className="font-bold text-muted-foreground transition-colors group-hover:text-primary">
                      0{idx + 1}
                    </span>
                    <span className="underline-offset-4 group-hover:underline">
                      {occ.title}
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
        </Container>
      </section>

      {/* 2. Early scope clarification */}
      <section className="border-b border-border bg-paper-raised py-10 md:py-12">
        <Container>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-baseline lg:gap-8">
            <p className="font-display text-2xl leading-snug text-primary lg:col-span-7">
              We design the digital experience around your event, from the first
              invitation to a story worth keeping.
            </p>
            <p className="max-w-[52ch] text-base text-muted-foreground lg:col-span-5">
              Digital design and development; on-site event management, venue
              sourcing, catering, and decor are outside our scope.
            </p>
          </div>
        </Container>
      </section>

      {/* 3. Asymmetric 12-column Occasion Mosaic */}
      <section className="py-14 md:py-20 lg:py-24">
        <Container>
          <RevealSection>
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div className="max-w-[58ch]">
                <p className="text-sm font-bold text-primary">Occasions</p>
                <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.5rem)] leading-[1.12] tracking-[-0.02em] text-primary">
                  Every milestone deserves its own voice.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-foreground md:text-lg">
                  For family milestones, shared traditions and moments that
                  bring teams together.
                </p>
              </div>

              <Link
                href="/occasions"
                className="prose-link inline-flex min-h-11 shrink-0 items-center gap-2 text-base font-bold text-primary"
              >
                <span>Find your occasion</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>

            {/* Row 1: Featured Weddings spread (7 cols) + Corporate Events (5 cols) */}
            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
              {weddingsOccasion ? (
                <div className="lg:col-span-7">
                  <OccasionCard
                    occasion={weddingsOccasion}
                    variant="featured-horizontal"
                    indexLabel="01"
                  />
                </div>
              ) : null}

              {corporateOccasion ? (
                <div className="lg:col-span-5">
                  <OccasionCard occasion={corporateOccasion} indexLabel="02" />
                </div>
              ) : null}
            </div>

            {/* Row 2: Four personal milestone categories */}
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {milestoneOccasions.map((occasion, idx) => (
                <OccasionCard
                  key={occasion.slug}
                  occasion={occasion}
                  indexLabel={`0${idx + 3}`}
                />
              ))}
            </div>

            <p className="mt-6 text-sm text-muted-foreground">
              Contextual gathering photographs via Pexels; pictured guests are
              not Jayant Moments clients. Real commissions use owner-supplied
              photography or original artwork.
            </p>
          </RevealSection>
        </Container>
      </section>

      {/* 4. Selected possibilities (dossier studio concepts) */}
      <section className="border-t border-border bg-paper-raised py-14 md:py-20 lg:py-24">
        <Container>
          <RevealSection>
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div className="max-w-[60ch]">
                <p className="text-sm font-bold text-primary">
                  Studio concepts
                </p>
                <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.5rem)] leading-[1.12] tracking-[-0.02em] text-primary">
                  Explore the possibilities
                </h2>
                <p className="mt-4 text-base leading-relaxed text-foreground md:text-lg">
                  Original studio concepts shaped for weddings, retirements and
                  company milestones — inspect the invitation flow, typography
                  and mobile layout firsthand.
                </p>
              </div>

              <Link
                href="/work"
                className="prose-link inline-flex min-h-11 shrink-0 items-center gap-2 text-base font-bold text-primary"
              >
                <span>Explore the collection</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {WORK_ITEMS.map((item, idx) => (
                <WorkCard
                  key={item.slug}
                  work={item}
                  indexLabel={`0${idx + 1}`}
                />
              ))}
            </div>
          </RevealSection>
        </Container>
      </section>

      {/* 5. Services as tangible outcomes + interactive guest-journey showcase */}
      <section
        data-surface="plum"
        className="bg-plum py-14 text-paper md:py-20 lg:py-24"
      >
        <Container>
          <RevealSection>
            <div className="max-w-[60ch]">
              <p className="text-sm font-bold text-rose">Services</p>
              <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.5rem)] leading-[1.12] tracking-[-0.02em] text-paper">
                Three ways we shape a gathering online.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-paper/90 md:text-lg">
                Every project starts with what your guests will open on their
                phone, what material you share with us, and clear scope agreed
                upfront.
              </p>
            </div>

            <GuestJourneyShowcase />

            <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {SERVICES.map((service) => (
                <article
                  key={service.id}
                  className="flex flex-col justify-between rounded-[var(--radius-card)] border border-paper/20 bg-plum-hover p-6 md:p-7"
                >
                  <div>
                    <h3 className="font-display text-2xl font-normal text-paper">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-paper/90">
                      {service.summary}
                    </p>
                  </div>

                  <dl className="mt-6 space-y-4 border-t border-paper/20 pt-5 text-sm leading-relaxed">
                    <div>
                      <dt className="font-bold text-rose">
                        What the recipient sees
                      </dt>
                      <dd className="mt-1 text-paper/90">
                        {service.recipientSees}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-bold text-rose">
                        What the host provides
                      </dt>
                      <dd className="mt-1 text-paper/90">
                        {service.hostProvides}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-bold text-rose">
                        Scoped separately
                      </dt>
                      <dd className="mt-1 text-paper/85">
                        {service.scopedSeparately}
                      </dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>
          </RevealSection>
        </Container>
      </section>

      {/* 6. How a project works — connected editorial timeline */}
      <section className="py-14 md:py-20 lg:py-24">
        <Container>
          <RevealSection>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="text-sm font-bold text-primary">How it works</p>
                <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.5rem)] leading-[1.12] tracking-[-0.02em] text-primary">
                  A calm, clear process from first brief to launch.
                </h2>
                <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-foreground md:text-lg">
                  Revisions, delivery timelines, hosting duration, and final
                  deliverables are confirmed in writing for your celebration
                  before work begins.
                </p>
              </div>

              <div className="rounded-[var(--radius-card)] border border-border bg-paper-raised p-6 lg:col-span-5">
                <h3 className="font-display text-xl text-primary">
                  What you supply to start
                </h3>
                <ul className="mt-3 space-y-2.5 text-base text-foreground">
                  {HOST_INPUTS.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-10">
              <ProcessSteps steps={PROCESS_STEPS} />
            </div>
          </RevealSection>
        </Container>
      </section>

      {/* 7. Studio approach */}
      <section className="border-y border-border bg-sage-soft/55 py-14 md:py-20">
        <Container>
          <RevealSection>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-6">
                <p className="text-sm font-bold text-primary">
                  Studio approach
                </p>
                <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1.12] tracking-[-0.02em] text-primary">
                  Personal in the details. Clear from the start.
                </h2>
              </div>

              <div className="space-y-4 lg:col-span-6">
                <p className="max-w-[62ch] text-base leading-relaxed text-foreground md:text-lg">
                  Jayant Moments is a digital celebration studio powered by
                  Jayant Systems. Every invitation and event site is built for
                  effortless opening on phones, comfortable reading across
                  generations, and clarity about what is delivered.
                </p>
                <p className="max-w-[62ch] text-base leading-relaxed text-muted-foreground">
                  Inspect our live studio concepts across weddings, retirements
                  and corporate milestones to experience the pacing and layout
                  before starting a brief.
                </p>
                <div className="pt-2">
                  <Link
                    href="/studio"
                    className="prose-link inline-flex min-h-11 items-center gap-2 text-base font-bold text-primary"
                  >
                    <span>Read more about the studio and process</span>
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </RevealSection>
        </Container>
      </section>

      {/* 8. Frequently asked questions */}
      <section className="py-14 md:py-20 lg:py-24">
        <Container>
          <RevealSection>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="text-sm font-bold text-primary">Questions</p>
                <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3rem)] leading-[1.12] tracking-[-0.02em] text-primary">
                  Practical answers before you write.
                </h2>
                <p className="mt-4 max-w-[40ch] text-base text-muted-foreground">
                  A few useful answers before we begin.
                </p>
              </div>

              <div className="lg:col-span-8">
                <FaqList items={HOME_FAQS} />
              </div>
            </div>
          </RevealSection>
        </Container>
      </section>

      {/* 9. Final invitation CTA */}
      <section className="border-t border-border bg-rose-soft/65 py-14 md:py-20">
        <Container>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-[56ch]">
              <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] leading-[1.12] tracking-[-0.02em] text-primary">
                What are you celebrating?
              </h2>
              <p className="mt-3 text-base leading-relaxed text-foreground md:text-lg">
                Share a few details about your gathering, your approximate date,
                and what would feel right for your guests.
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
