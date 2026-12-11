"use client";

import * as React from "react";
import { ArrowLeftRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { EditorialPhoto } from "@/components/shared/EditorialPhoto";
import { BrandLogo } from "@/components/shared/BrandLogo";
import { EditorialReveal } from "@/components/motion/MotionPrimitives";

const PERSONA_DIMENSIONS = [
  { label: "Hosts", value: "Your names & voices" },
  { label: "Culture", value: "Your traditions" },
  { label: "Colour", value: "Your palette" },
  { label: "Typography", value: "Composed serif & sans" },
  { label: "Functions", value: "Every gathering" },
  { label: "Venue", value: "Your city & access" },
] as const;

export function ComparisonSliderSection() {
  const [pos, setPos] = React.useState(52);
  const containerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let rafId = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        observer.disconnect();
        let start: number | null = null;
        const animate = (ts: number) => {
          if (start === null) start = ts;
          const t = Math.min(1, (ts - start) / 1400);
          const eased = 1 - Math.pow(1 - t, 3);
          setPos(Math.round(82 - (82 - 42) * eased));
          if (t < 1) {
            rafId = window.requestAnimationFrame(animate);
          }
        };
        rafId = window.requestAnimationFrame(animate);
      },
      { threshold: 0.45 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="personal"
      aria-labelledby="personal-heading"
      className="border-y border-border bg-paper-raised py-16 md:py-24"
    >
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <EditorialReveal className="lg:col-span-6">
            <p className="jm-kicker text-muted-foreground">
              Personalisation
            </p>
            <h2
              id="personal-heading"
              className="jm-section-title mt-3 text-primary"
            >
              Built around <span className="italic text-brass">you.</span>
            </h2>
            <p className="mt-5 max-w-[48ch] text-base leading-relaxed text-muted-foreground md:text-lg">
              Your names. Your tone. Your rituals. Your people. Nothing should
              feel like it came from a generic fill-in-the-blanks template —
              drag the slider to compare.
            </p>

            <ul className="mt-8 grid grid-cols-1 gap-x-8 sm:grid-cols-2">
              {PERSONA_DIMENSIONS.map((row) => (
                <li
                  key={row.label}
                  className="flex items-baseline justify-between gap-4 border-b border-border py-3.5"
                >
                  <span className="font-display text-[1.375rem] font-medium text-primary">
                    {row.label}
                  </span>
                  <span className="text-xs font-medium tracking-[0.02em] text-muted-foreground">
                    {row.value}
                  </span>
                </li>
              ))}
            </ul>
          </EditorialReveal>

          {/* Interactive Before/After Slider */}
          <div className="lg:col-span-6">
            <div
              ref={containerRef}
              className="relative mx-auto aspect-[4/5] max-h-[600px] w-full max-w-[490px] overflow-hidden rounded-[28px] border border-border bg-background shadow-[var(--shadow-paper)] select-none focus-within:outline-2 focus-within:outline-offset-3 focus-within:outline-primary"
            >
              {/* Right side: Bespoke Jayant Moments experience */}
              <div className="absolute inset-0 bg-plum text-paper">
                <EditorialPhoto
                  mediaId="wedding-portrait"
                  sizes="490px"
                  fallbackLabel="Bespoke Jayant Moments invitation"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-plum via-plum/45 to-plum/30"
                />
                <div className="absolute inset-x-6 bottom-6 z-10 rounded-[var(--radius-card)] border border-paper/25 bg-plum/85 p-5 backdrop-blur-sm">
                  <div className="flex items-center justify-between">
                    <BrandLogo variant="monogram" tone="white" className="w-7" />
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-rose">
                      Studio craft
                    </span>
                  </div>
                  <p className="mt-3 font-display text-2xl text-paper">
                    Together Begins Here
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-paper/85">
                    Composed typography, clear schedule &amp; warm paper layers.
                  </p>
                </div>
              </div>

              {/* Left side: Generic template wireframe */}
              <div
                aria-hidden="true"
                className="absolute inset-0 z-10 flex items-center justify-center bg-paper-raised"
                style={{
                  clipPath: `inset(0 ${100 - pos}% 0 0)`,
                }}
              >
                <div className="flex h-[80%] w-[74%] flex-col items-center justify-center gap-3 rounded-[8px] border border-border bg-background p-6 text-center text-muted-foreground">
                  <div className="flex aspect-[4/3] w-[78%] items-center justify-center rounded bg-border/40 text-xs font-bold uppercase tracking-wider text-ink">
                    [ Stock box ]
                  </div>
                  <p className="font-sans text-lg font-bold tracking-wide text-muted-foreground">
                    NAME &amp; NAME
                  </p>
                  <div className="h-2 w-[70%] rounded bg-border/60" />
                  <div className="h-2 w-[48%] rounded bg-border/60" />
                  <div className="h-2 w-[66%] rounded bg-border/60" />
                  <div className="mt-2 rounded border border-border px-4 py-1.5 text-[11px] font-bold">
                    BUTTON
                  </div>
                </div>
              </div>

              {/* Corner tags */}
              <span className="pointer-events-none absolute top-4 left-4 z-20 rounded-[var(--radius-pill)] border border-border bg-background px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
                Generic template
              </span>
              <span className="pointer-events-none absolute top-4 right-4 z-20 rounded-[var(--radius-pill)] bg-plum px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-paper">
                Jayant Moments
              </span>

              {/* Vertical handle & circular knob */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 z-20 w-0.5 -translate-x-1/2 bg-paper shadow-md"
                style={{ left: `${pos}%` }}
              >
                <span className="absolute top-1/2 left-1/2 flex size-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-paper bg-plum text-paper shadow-xl">
                  <ArrowLeftRight className="size-5" />
                </span>
              </div>

              {/* Accessible range input */}
              <input
                type="range"
                min={8}
                max={92}
                value={pos}
                onChange={(e) => setPos(Number(e.target.value))}
                aria-label="Compare generic template with bespoke Jayant Moments craft"
                className="absolute inset-0 z-30 h-full w-full cursor-ew-resize opacity-0"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
