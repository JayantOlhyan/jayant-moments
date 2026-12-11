import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { getSiteConfig } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Contact Jayant Moments",
  description:
    "Start an event digital experience inquiry, generate an instant package quotation, or apply to the B2B partner programme.",
};

export default function ContactPage() {
  const config = getSiteConfig();
  const { contactChannels } = config;

  return (
    <section className="py-12 md:py-16 lg:py-20">
      <Container>
        <div className="max-w-[64ch] border-b border-border pb-10">
          <p className="text-xs font-semibold tracking-[0.06em] text-muted-foreground">
            Delhi NCR · Nationwide &amp; remote delivery
          </p>
          <h1 className="mt-3 font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.06] tracking-[-0.03em] text-primary">
            Choose how you would like to start.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
            Whether you are planning a family celebration, an institutional
            annual day, a corporate summit, or a B2B partnership, pick the path
            that fits best.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          <div className="flex flex-col justify-between rounded-[24px] border border-border bg-paper-raised p-6">
            <div>
              <h2 className="font-display text-2xl text-primary">
                Build a package &amp; quote
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Calculate an instant itemised INR estimate across Essential,
                Signature, Experience, and Bespoke tiers.
              </p>
            </div>
            <Link
              href="/build-your-package"
              className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground hover:bg-plum-hover"
            >
              Open Package Builder
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="flex flex-col justify-between rounded-[24px] border border-border bg-paper-raised p-6">
            <div>
              <h2 className="font-display text-2xl text-primary">
                General event inquiry
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Share your occasion, approximate date, and requirements for a
                written consultation proposal.
              </p>
            </div>
            <Link
              href="/inquire"
              className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-primary px-5 py-2.5 text-sm font-bold text-primary hover:bg-rose-soft/40"
            >
              Open Inquiry Form
            </Link>
          </div>

          <div className="flex flex-col justify-between rounded-[24px] border border-border bg-paper-raised p-6">
            <div>
              <h2 className="font-display text-2xl text-primary">
                B2B Partner application
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                For wedding planners, photographers, venues, and agencies seeking
                wholesale or referral partnerships.
              </p>
            </div>
            <Link
              href="/partners#apply"
              className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-primary px-5 py-2.5 text-sm font-bold text-primary hover:bg-rose-soft/40"
            >
              Apply as a Partner
            </Link>
          </div>
        </div>

        <div className="mt-10 rounded-[24px] border border-border bg-background p-6">
          <h2 className="font-display text-xl text-primary">Direct channels</h2>
          {contactChannels.email || contactChannels.phone || contactChannels.whatsappHref ? (
            <ul className="mt-3 flex flex-wrap gap-6 text-sm">
              {contactChannels.email ? (
                <li>
                  <a href={`mailto:${contactChannels.email}`} className="prose-link text-primary">
                    {contactChannels.email}
                  </a>
                </li>
              ) : null}
              {contactChannels.phone ? (
                <li>
                  <a href={`tel:${contactChannels.phone}`} className="prose-link text-primary">
                    {contactChannels.phone}
                  </a>
                </li>
              ) : null}
              {contactChannels.whatsappHref ? (
                <li>
                  <a
                    href={contactChannels.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="prose-link text-primary"
                  >
                    Message on WhatsApp
                  </a>
                </li>
              ) : null}
            </ul>
          ) : (
            <p className="mt-2 text-sm text-muted-foreground">
              Direct email, phone, and WhatsApp links appear here automatically once
              owner-approved contact environment variables are configured.
            </p>
          )}
        </div>
      </Container>
    </section>
  );
}
