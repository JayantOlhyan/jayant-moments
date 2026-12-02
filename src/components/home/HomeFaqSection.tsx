"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { EditorialReveal } from "@/components/motion/MotionPrimitives";
import { FaqList } from "@/components/shared/FaqList";
import { useHomeExperience } from "@/components/home/HomeExperienceProvider";
import { HOME_FAQS } from "@/data/studio";

export function HomeFaqSection() {
  const { openBuilder } = useHomeExperience();

  return (
    <section
      id="faq"
      aria-labelledby="questions-heading"
      className="border-b border-border bg-paper-raised py-16 md:py-24"
    >
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <EditorialReveal>
              <p className="text-xs font-medium tracking-[0.06em] text-brass">Questions</p>
              <h2
                id="questions-heading"
                className="mt-3 font-display text-[clamp(2.25rem,4.4vw,3.75rem)] leading-[1.06] tracking-[-0.025em] text-primary"
              >
                Good questions.
              </h2>
              <p className="mt-4 max-w-[36ch] text-base leading-relaxed text-muted-foreground">
                Everything practical about scope, mobile readiness, cultural
                framing, hosting, and revisions before we begin.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => openBuilder()}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground transition-colors hover:bg-plum-hover"
                >
                  Start your brief
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </button>
                <Link
                  href="/inquire"
                  className="inline-flex min-h-11 items-center rounded-full border border-primary px-5 py-2.5 text-sm font-bold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                >
                  Full inquiry form
                </Link>
              </div>
            </EditorialReveal>
          </div>

          <EditorialReveal delay={0.08} className="lg:col-span-7">
            <FaqList items={HOME_FAQS} />
          </EditorialReveal>
        </div>
      </Container>
    </section>
  );
}
