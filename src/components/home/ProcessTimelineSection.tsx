"use client";

import * as React from "react";
import { Container } from "@/components/layout/Container";
import { EditorialReveal } from "@/components/motion/MotionPrimitives";
import { HOME_TIMELINE_STEPS } from "@/data/home-showcase";

export function ProcessTimelineSection() {
  const trackRef = React.useRef<HTMLDivElement>(null);
  const [progress, setProgress] = React.useState(0.35);

  React.useEffect(() => {
    const update = () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setProgress(1);
        return;
      }
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const ratio = Math.min(
        1,
        Math.max(0.12, (vh * 0.78 - rect.top) / (rect.height + vh * 0.2)),
      );
      setProgress(ratio);
    };

    const rafId = window.requestAnimationFrame(update);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", update);
    };
  }, []);

  return (
    <section
      id="process"
      data-surface="plum"
      aria-labelledby="process-heading"
      className="jm-grain bg-plum py-16 text-paper md:py-24"
    >
      <Container className="relative z-10">
        <EditorialReveal className="mb-12 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-rose">How it works</p>
            <h2
              id="process-heading"
              className="mt-3 font-display text-[clamp(2.25rem,4.6vw,4.25rem)] leading-[1.04] tracking-[-0.025em] text-paper"
            >
              From idea to celebration.
            </h2>
          </div>
          <p className="max-w-[44ch] text-base leading-relaxed text-paper/80 lg:col-span-5 lg:text-lg">
            A calm, written-scope process — you always know what happens next
            before any design goes live.
          </p>
        </EditorialReveal>

        <div ref={trackRef} className="relative">
          {/* Desktop horizontal connecting track */}
          <div
            aria-hidden="true"
            className="absolute top-7 right-0 left-0 hidden h-px bg-paper/20 lg:block"
          >
            <div
              className="h-full origin-left bg-gradient-to-r from-rose via-brass to-paper transition-transform duration-150"
              style={{ transform: `scaleX(${progress})` }}
            />
          </div>

          {/* Mobile/tablet vertical connecting track */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-7 w-px bg-paper/20 lg:hidden"
          >
            <div
              className="h-full w-full origin-top bg-gradient-to-b from-rose via-brass to-paper transition-transform duration-150"
              style={{ transform: `scaleY(${progress})` }}
            />
          </div>

          <ol className="grid gap-8 lg:grid-cols-5 lg:gap-6">
            {HOME_TIMELINE_STEPS.map((step) => (
              <li
                key={step.stepNumber}
                className="relative grid grid-cols-[56px_1fr] items-start gap-x-5 gap-y-2 lg:block"
              >
                <span className="relative z-10 flex size-14 items-center justify-center rounded-full border border-paper/25 bg-plum-hover font-display text-xl italic text-rose lg:mb-5">
                  {step.stepNumber}
                </span>

                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-rose">
                    {step.timing}
                  </span>
                  <h3 className="mt-2 font-display text-2xl text-paper">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-paper/80">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
