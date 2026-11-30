import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { OccasionCard } from "@/components/shared/OccasionCard";
import { OCCASIONS } from "@/data/occasions";

export const metadata: Metadata = {
  title: "Occasions",
  description:
    "Explore bespoke digital invitations, event websites, and keepsakes for weddings, birthdays, anniversaries, retirement, corporate gatherings, and other milestones.",
};

export default function OccasionsDirectoryPage() {
  return (
    <>
      <section className="border-b border-border py-12 md:py-16 lg:py-20">
        <Container>
          <div className="max-w-[64ch]">
            <p className="text-sm font-bold text-primary">Occasions</p>
            <h1 className="mt-2 font-display text-[clamp(2.25rem,4.5vw,4rem)] leading-[1.1] tracking-[-0.02em] text-primary">
              Six kinds of gatherings, each shaped with its own tone.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-foreground md:text-lg">
              A wedding weekend, a parent&apos;s retirement tribute, and a
              corporate assembly ask for very different information hierarchies.
              Choose an occasion below to see what guests receive and what helps
              us get started.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {OCCASIONS.map((occasion, idx) => (
              <OccasionCard
                key={occasion.slug}
                occasion={occasion}
                indexLabel={`0${idx + 1}`}
              />
            ))}
          </div>

          <p className="mt-6 text-sm text-muted-foreground">
            Contextual gathering photographs sourced from Pexels; pictured
            individuals are not Jayant Moments clients. Retirement study uses
            original typographic artwork.
          </p>
        </Container>
      </section>

      <section className="bg-paper-raised py-12 md:py-16">
        <Container>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-[56ch]">
              <h2 className="font-display text-3xl text-primary">
                Not sure which category fits best?
              </h2>
              <p className="mt-2 text-base text-foreground">
                Start an inquiry with &ldquo;Not sure yet&rdquo; and describe
                your gathering in your own words.
              </p>
            </div>

            <Link
              href="/inquire?occasion=not-sure"
              className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-[var(--radius-control)] bg-primary px-6 py-3 text-base font-bold text-primary-foreground transition-colors hover:bg-plum-hover"
            >
              <span>Tell us about your occasion</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
