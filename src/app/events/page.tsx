import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { EditorialReveal } from "@/components/motion/MotionPrimitives";
import { EVENT_CATEGORIES } from "@/data/event-categories";
import { formatInr } from "@/data/pricing";

export const metadata: Metadata = {
  title: "Events & Celebrations — Digital Experience Taxonomy",
  description:
    "Explore Jayant Moments event technology across weddings, personal celebrations, educational institutions, corporate events, sports, and community gatherings.",
};

export default function EventsPage() {
  return (
    <section className="py-12 md:py-16 lg:py-20">
      <Container>
        <EditorialReveal className="grid gap-6 border-b border-border pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.06em] text-muted-foreground">
              Scalable event architecture
            </p>
            <h1 className="mt-3 font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.06] tracking-[-0.03em] text-primary">
              Digital experiences for every kind of gathering.
            </h1>
          </div>
          <p className="max-w-[48ch] text-base leading-relaxed text-muted-foreground lg:col-span-5 md:text-lg">
            Choose your event category to see recommended services, starting INR
            pricing, and relevant live demonstrations.
          </p>
        </EditorialReveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {EVENT_CATEGORIES.map((category) => (
            <article
              key={category.slug}
              className="flex flex-col justify-between rounded-[24px] border border-border bg-paper-raised p-6 shadow-[var(--shadow-soft)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-muted-foreground">
                    Starting {formatInr(category.startingPriceInr)}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {category.subcategories.length} event types
                  </span>
                </div>
                <h2 className="mt-3 font-display text-2xl text-primary">
                  {category.name}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {category.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {category.subcategories.slice(0, 5).map((sub) => (
                    <span
                      key={sub}
                      className="rounded-full border border-border bg-background px-2.5 py-0.5 text-[11px] font-medium text-foreground"
                    >
                      {sub}
                    </span>
                  ))}
                  {category.subcategories.length > 5 ? (
                    <span className="px-1.5 py-0.5 text-[11px] font-semibold text-muted-foreground">
                      +{category.subcategories.length - 5} more
                    </span>
                  ) : null}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4">
                <Link
                  href={`/events/${category.slug}`}
                  className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-primary underline underline-offset-4"
                >
                  Explore category
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <Link
                  href={`/build-your-package?category=${category.slug}`}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-bold text-primary-foreground hover:bg-plum-hover"
                >
                  Configure quote
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
