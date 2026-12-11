import { Container } from "@/components/layout/Container";
import { EditorialReveal } from "@/components/motion/MotionPrimitives";

export function StatementSection() {
  return (
    <section
      aria-labelledby="statement-heading"
      className="border-b border-border bg-background py-16 text-center md:py-24"
    >
      <Container>
        <EditorialReveal>
          <p className="jm-kicker text-muted-foreground">
            Jayant Moments · Digital Celebration Studio
          </p>

          <h2
            id="statement-heading"
            className="jm-section-title mx-auto mt-5 max-w-[15ch] text-primary"
          >
            Not just an invite.{" "}
            <span className="italic text-brass-ink">An experience.</span>
          </h2>

          <div
            aria-hidden="true"
            className="mx-auto my-5 h-px w-10 bg-brass/70"
          />

          <div className="mx-auto mt-7 max-w-[36ch] space-y-1 font-display text-[clamp(1.5rem,1.2rem+1.1vw,2.2rem)] leading-[1.38] text-primary">
            <p>Your celebration isn&apos;t a single moment.</p>
            <p className="italic text-muted-foreground">
              It&apos;s the arrival. The laughter. The traditions.
            </p>
            <p className="italic text-muted-foreground">
              The people who made the milestone matter.
            </p>
            <p>The memory worth keeping.</p>
          </div>

          <p className="mx-auto mt-5 max-w-[48ch] text-base leading-relaxed text-muted-foreground md:text-lg">
            We turn those details into a calm, personal digital experience your
            guests can feel — from the first link opened to the keepsake
            revisited years later.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3 text-xs font-semibold text-primary sm:gap-5">
            <span className="rounded-full border border-border bg-paper-raised px-6 py-3 shadow-[var(--shadow-soft)]">
              Invitation
            </span>
            <span
              aria-hidden="true"
              className="hidden h-px w-12 bg-gradient-to-r from-border via-brass to-border sm:block"
            />
            <span className="rounded-full border border-border bg-paper-raised px-6 py-3 shadow-[var(--shadow-soft)]">
              Event Guide
            </span>
            <span
              aria-hidden="true"
              className="hidden h-px w-12 bg-gradient-to-r from-border via-brass to-border sm:block"
            />
            <span className="rounded-full border border-border bg-paper-raised px-6 py-3 shadow-[var(--shadow-soft)]">
              Keepsake
            </span>
          </div>
        </EditorialReveal>
      </Container>
    </section>
  );
}
