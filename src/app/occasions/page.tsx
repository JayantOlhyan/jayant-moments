import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { EditorialReveal } from "@/components/motion/MotionPrimitives";
import { OccasionCard } from "@/components/shared/OccasionCard";
import { OCCASIONS } from "@/data/occasions";

export const metadata: Metadata = {
  title: "Occasions",
  description: "Explore bespoke digital invitations, event websites and keepsakes for weddings, birthdays, anniversaries, retirement, corporate gatherings and other milestones.",
};

export default function OccasionsDirectoryPage() {
  return (
    <>
      <section className="pb-16 pt-12 md:pb-24 md:pt-20">
        <Container>
          <EditorialReveal>
            <div className="grid gap-5 md:grid-cols-12 md:items-end md:gap-8">
              <h1 className="font-display text-[clamp(2.5rem,5.5vw,5rem)] leading-[1.08] tracking-[-0.025em] text-primary md:col-span-6">
                What are you celebrating?
              </h1>
              <p className="max-w-[46ch] text-base leading-relaxed text-muted-foreground md:col-span-6 md:text-lg">
                The first invitation, a gathering of your favourite people, a milestone worth remembering. Find a place to begin.
              </p>
            </div>
          </EditorialReveal>
          <h2 className="sr-only">Browse occasions</h2>
          <EditorialReveal delay={0.06}>
            <div className="mt-12 grid grid-cols-1 gap-x-7 gap-y-12 md:grid-cols-2 lg:grid-cols-3 md:mt-16">
              {OCCASIONS.map((occasion, index) => (
                <OccasionCard
                  key={occasion.slug}
                  occasion={occasion}
                  priority={index < 3}
                />
              ))}
            </div>
          </EditorialReveal>
          <p className="mt-10 text-sm text-muted-foreground">
            Contextual stock photography via Pexels. The retirement cover is an original studio study.
          </p>
        </Container>
      </section>
      <section className="border-t border-border py-12 md:py-16">
        <Container className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-[54ch]">
            <h2 className="font-display text-3xl text-primary">Every occasion has its own story.</h2>
            <p className="mt-3 text-base text-muted-foreground">If yours does not fit a category, tell us about it in your own words.</p>
          </div>
          <Link href="/inquire?occasion=not-sure" className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-full bg-primary px-7 py-3 text-base font-bold text-primary-foreground shadow-[var(--shadow-soft)] transition-colors hover:bg-plum-hover">
            Tell us about your occasion
          </Link>
        </Container>
      </section>
    </>
  );
}
