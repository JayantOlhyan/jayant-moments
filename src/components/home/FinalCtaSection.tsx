"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { EditorialReveal, MagneticButton } from "@/components/motion/MotionPrimitives";
import { BrandLogo } from "@/components/shared/BrandLogo";
import { useHomeExperience } from "@/components/home/HomeExperienceProvider";

export function FinalCtaSection() {
  const { openBuilder } = useHomeExperience();

  return (
    <section
      id="start"
      aria-labelledby="final-cta-heading"
      className="bg-background py-18 text-center md:py-24"
    >
      <Container className="flex flex-col items-center">
        <EditorialReveal>
          <div className="flex flex-col items-center">
            <div className="jm-float-mark">
              <BrandLogo variant="monogram" tone="plum" className="w-24 md:w-28" />
            </div>

            <p className="jm-kicker mt-7 text-brass-ink">
              Your story starts here
            </p>

            <h2
              id="final-cta-heading"
              className="jm-section-title mt-3 max-w-[15ch] text-primary"
            >
              Let&apos;s create an invitation{" "}
              <span className="italic text-brass-ink">worth opening.</span>
            </h2>

            <div
              aria-hidden="true"
              className="mx-auto mt-5 h-px w-10 bg-brass/70"
            />

            <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-muted-foreground md:text-lg">
              Tell us about the occasion, the people you are gathering, and what you
              would like guests to feel.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/build-your-package"
                className="jm-btn-interactive group inline-flex min-h-12 items-center gap-3 rounded-full bg-primary px-7 py-3 text-sm font-bold text-primary-foreground shadow-[var(--shadow-paper)] hover:bg-plum-hover md:text-base"
              >
                Get instant estimated quote
                <ArrowUpRight
                  className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none"
                  aria-hidden="true"
                />
              </Link>

              <Link
                href="/inquire"
                className="jm-btn-interactive inline-flex min-h-12 items-center gap-2 rounded-full border border-primary px-7 py-3 text-sm font-bold text-primary hover:bg-primary hover:text-primary-foreground md:text-base"
              >
                Discuss your event
              </Link>

              <MagneticButton
                type="button"
                onClick={() => openBuilder()}
                className="jm-btn-interactive inline-flex min-h-12 items-center gap-2 rounded-full border border-border bg-paper-raised px-6 py-3 text-sm font-bold text-primary hover:border-primary"
              >
                Quick brief modal
              </MagneticButton>
            </div>

            <p className="mt-8 text-xs text-muted-foreground">
              Jayant Moments · Powered by Jayant Systems · Studio Preview
            </p>
          </div>
        </EditorialReveal>
      </Container>
    </section>
  );
}
