import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/Container";

export const metadata: Metadata = {
  title: "Terms of Use (Provisional)",
  description:
    "Provisional Phase 1 website terms for Jayant Moments pending owner legal review.",
  robots: { index: false, follow: true },
};

export default function TermsPage() {
  return (
    <section className="py-12 md:py-16">
      <Container>
        <div className="max-w-[68ch]">
          <div className="rounded-[var(--radius-card)] border border-primary/35 bg-rose-soft/65 p-5">
            <p className="text-sm font-bold text-primary">
              Provisional status — Owner review required before public launch
            </p>
            <p className="mt-1 text-base text-foreground">
              These website terms are provisional placeholders requiring owner
              legal identity, jurisdiction, and commercial term approval before
              public launch.
            </p>
          </div>

          <h1 className="mt-8 font-display text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.1] text-primary">
            Terms of Use
          </h1>

          <div className="mt-8 space-y-6 text-base leading-relaxed text-foreground">
            <section>
              <h2 className="font-display text-2xl text-primary">
                1. Informational preview &amp; studio concepts
              </h2>
              <p className="mt-2">
                Content on this website introduces Jayant Moments, powered by
                Jayant Systems. Works labelled &ldquo;Studio concept — fictional
                event&rdquo; are illustrative design demonstrations and do not
                represent client endorsements or live events.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl text-primary">
                2. Proposals &amp; service scope
              </h2>
              <p className="mt-2">
                Submitting an inquiry does not establish a contract, reserve an
                event date, or guarantee pricing or turnaround times. Specific
                deliverables, revision rounds, hosting duration, media rights,
                and fees are governed exclusively by a separate written project
                proposal agreed between you and the studio.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl text-primary">
                3. Intellectual property
              </h2>
              <p className="mt-2">
                Brand marks, original visual assets, and copy on this website
                belong to Jayant Moments / Jayant Systems unless otherwise noted.
                Clients retain responsibility for permissions on photographs,
                logos, and text supplied for bespoke commissions.
              </p>
            </section>
          </div>

          <div className="mt-10">
            <Link
              href="/inquire"
              className="prose-link inline-flex min-h-11 items-center font-bold text-primary"
            >
              Return to inquiry form
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
