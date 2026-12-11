import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { DEMO_EXPERIENCES } from "@/data/demos";

export const metadata: Metadata = {
  title: "Interactive Studio Demonstrations",
  description:
    "Explore 10 interactive Jayant Moments concept demonstrations: luxury Indian wedding with QR photo sandbox, bilingual school annual day, corporate conference, and more.",
};

export default function DemosIndexPage() {
  const flagships = DEMO_EXPERIENCES.filter((d) => d.isFlagship);
  const others = DEMO_EXPERIENCES.filter((d) => !d.isFlagship);

  return (
    <section className="py-12 md:py-16 lg:py-20">
      <Container>
        <div className="max-w-[66ch] border-b border-border pb-10">
          <p className="text-xs font-semibold tracking-[0.06em] text-muted-foreground">
            Interactive studio demonstrations
          </p>
          <h1 className="mt-3 font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.06] tracking-[-0.03em] text-primary">
            Test the guest experience before you commission.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
            All ten demonstrations below use fictional sample content so you can
            test mobile layouts, bilingual switching, local RSVPs, and our
            browser-only QR upload &amp; moderation sandbox.
          </p>
        </div>

        {/* 3 Flagships */}
        <div className="mt-10">
          <h2 className="font-display text-3xl text-primary">
            Three flagship interactive experiences
          </h2>
          <div className="mt-6 grid gap-6 lg:grid-cols-3">
            {flagships.map((demo) => (
              <article
                key={demo.slug}
                className="flex flex-col justify-between rounded-[24px] border border-primary/30 bg-paper-raised p-6 shadow-[var(--shadow-soft)]"
              >
                <div>
                  <span className="inline-block rounded-full bg-rose px-3 py-1 text-xs font-bold text-plum">
                    {demo.categoryLabel}
                  </span>
                  <h3 className="mt-3 font-display text-2xl text-primary">
                    {demo.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {demo.summary}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {demo.highlights.map((h) => (
                      <li
                        key={h}
                        className="rounded-full border border-border bg-background px-2.5 py-0.5 text-[11px] font-semibold text-foreground"
                      >
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-border pt-4">
                  <Link
                    href={`/demos/${demo.slug}`}
                    className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground hover:bg-plum-hover"
                  >
                    Launch interactive demo
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Remaining 7 Demos */}
        <div className="mt-14">
          <h2 className="font-display text-3xl text-primary">
            More occasion &amp; capability demonstrations
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {others.map((demo) => (
              <Link
                key={demo.slug}
                href={`/demos/${demo.slug}`}
                className="flex flex-col justify-between rounded-[22px] border border-border bg-paper-raised p-6 transition-colors hover:border-primary"
              >
                <div>
                  <p className="text-xs font-bold text-muted-foreground">{demo.categoryLabel}</p>
                  <h3 className="mt-2 font-display text-2xl text-primary">
                    {demo.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">{demo.subheadline}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-primary underline underline-offset-4">
                  Open demo →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
