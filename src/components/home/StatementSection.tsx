import { Container } from "@/components/layout/Container";
import { EditorialReveal } from "@/components/motion/MotionPrimitives";

export function StatementSection() {
  return (
    <section
      aria-labelledby="statement-heading"
      className="border-b border-border bg-background py-16 text-center md:py-28"
    >
      <Container>
        <EditorialReveal>
          <p className="text-sm font-medium text-muted-foreground">
            Jayant Moments · Digital Celebration Studio
          </p>

          <h2
            id="statement-heading"
            className="mx-auto mt-5 max-w-[14ch] font-display text-[clamp(2.5rem,5.8vw,5.25rem)] leading-[1.02] tracking-[-0.025em] text-primary"
          >
            Not just an invite.{" "}
            <span className="italic text-brass">An experience.</span>
          </h2>

          <div className="mx-auto mt-10 max-w-[38ch] space-y-1 font-display text-[clamp(1.375rem,2.3vw,1.95rem)] leading-[1.4] text-primary">
            <p>Your celebration isn&apos;t a single moment.</p>
            <p className="italic text-muted-foreground">
              It&apos;s the arrival. The laughter. The traditions.
            </p>
            <p className="italic text-muted-foreground">
              The people who made the milestone matter.
            </p>
            <p>The memory worth keeping.</p>
          </div>

          <p className="mx-auto mt-6 max-w-[48ch] text-base leading-relaxed text-muted-foreground md:text-lg">
            We turn those details into a calm, personal digital experience your
            guests can feel — from the first link opened to the keepsake
            revisited years later.
          </p>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-3 text-xs font-semibold text-primary sm:gap-6">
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
