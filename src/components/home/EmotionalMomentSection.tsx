import { Container } from "@/components/layout/Container";
import { EditorialReveal } from "@/components/motion/MotionPrimitives";
import { EditorialPhoto } from "@/components/shared/EditorialPhoto";
import { BrandLogo } from "@/components/shared/BrandLogo";

export function EmotionalMomentSection() {
  return (
    <section
      data-surface="plum"
      aria-label="Why we exist"
      className="jm-grain relative flex min-h-[78svh] items-center overflow-hidden bg-plum py-20 text-center text-paper md:py-28"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-25">
        <EditorialPhoto
          mediaId="family-gathering"
          sizes="100vw"
          fallbackLabel="Candlelit gathering atmosphere"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(65% 65% at 50% 50%, rgb(64 35 51 / 45%), rgb(50 26 39 / 96%) 85%)",
          }}
        />
      </div>

      <Container className="relative z-10 flex flex-col items-center">
        <EditorialReveal>
          <p className="font-display text-[clamp(1.625rem,3.4vw,3rem)] leading-[1.15] text-paper/80">
            Some invitations are opened.
          </p>
          <p className="mt-3 font-display text-[clamp(1.625rem,3.4vw,3rem)] leading-[1.15] text-paper/80">
            Some are remembered.
          </p>

          <h2 className="mt-10 max-w-[14ch] font-display text-[clamp(2.75rem,7vw,6.25rem)] leading-[0.96] tracking-[-0.03em] text-paper md:mt-14">
            We create the ones{" "}
            <span className="italic text-rose">people remember.</span>
          </h2>
        </EditorialReveal>

        <EditorialReveal delay={0.12}>
          <div className="mt-12 flex flex-col items-center gap-3.5">
            <BrandLogo variant="monogram" tone="white" className="w-16 md:w-20" />
            <BrandLogo variant="wordmark" tone="white" className="w-[220px] md:w-[260px]" />
            <p className="text-xs font-medium tracking-[0.1em] text-rose">
              Powered by Jayant Systems
            </p>
          </div>
        </EditorialReveal>
      </Container>
    </section>
  );
}
