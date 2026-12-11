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
      className="border-b border-border bg-paper-raised py-14 md:py-20"
    >
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <EditorialReveal>
              <p className="jm-kicker text-brass-ink">Questions</p>
              <h2
                id="questions-heading"
                className="jm-section-title mt-2.5 text-primary"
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
                  className="jm-btn-interactive group inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground hover:bg-plum-hover"
                >
                  Start your brief
                  <ArrowUpRight
                    className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none"
                    aria-hidden="true"
                  />
                </button>
                <Link
                  href="/inquire"
                  className="jm-btn-interactive inline-flex min-h-11 items-center rounded-full border border-primary px-5 py-2.5 text-sm font-bold text-primary hover:bg-primary hover:text-primary-foreground"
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
