import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/Container";

export const metadata: Metadata = {
  title: "Privacy Notice (Provisional)",
  description:
    "Provisional Phase 1 privacy notice for Jayant Moments pending owner legal review.",
  robots: { index: false, follow: true },
};

export default function PrivacyPage() {
  return (
    <section className="py-12 md:py-16">
      <Container>
        <div className="max-w-[68ch]">
          <div className="rounded-[var(--radius-card)] border border-primary/35 bg-rose-soft/65 p-5">
            <p className="text-sm font-bold text-primary">
              Provisional status — Owner review required before public launch
            </p>
            <p className="mt-1 text-base text-foreground">
              This privacy notice reflects the intended Phase 1 inquiry data
              flow and requires final legal entity, contact, and retention
              approval by the owner prior to production launch.
            </p>
          </div>

          <h1 className="mt-8 font-display text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.1] text-primary">
            Privacy Notice
          </h1>

          <div className="mt-8 space-y-6 text-base leading-relaxed text-foreground">
            <section>
              <h2 className="font-display text-2xl text-primary">
                1. Information collected in Phase 1
              </h2>
              <p className="mt-2">
                Jayant Moments does not operate public customer accounts,
                self-serve guest lists, or third-party advertising trackers in
                Phase 1. When live inquiry delivery is enabled, submitting the
                inquiry form collects only the details you choose to provide:
                your name, occasion category, preferred contact channel
                (email, or an owner-approved phone/WhatsApp channel), optional
                event date, project description, and optional budget/language
                notes.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl text-primary">
                2. How inquiry information is used and routed
              </h2>
              <p className="mt-2">
                Submitted details are validated on the server and forwarded
                solely to the owner-configured inquiry inbox or webhook so we
                can respond to your project inquiry. In local or unconfigured
                preview environments, live submission is disabled and nothing is
                stored or sent.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl text-primary">
                3. Data minimisation &amp; guest privacy
              </h2>
              <p className="mt-2">
                Please do not include guest lists, minors&apos; personal
                details, or payment information in the general inquiry form.
                Retention periods, legal entity details, and data-deletion
                contact instructions will be confirmed by the owner before
                launch.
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
