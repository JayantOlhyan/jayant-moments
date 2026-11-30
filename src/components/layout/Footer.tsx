import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { BrandLogo } from "@/components/shared/BrandLogo";
import type { SiteConfig } from "@/data/site-config";

interface FooterProps {
  config: SiteConfig;
}

export function Footer({ config }: FooterProps) {
  const { contactChannels } = config;
  const hasAnyContact = Boolean(
    contactChannels.email ||
      contactChannels.phone ||
      contactChannels.whatsappHref,
  );

  return (
    <footer className="border-t border-border bg-paper-raised text-foreground">
      <Container className="py-12 md:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <Link
              href="/"
              aria-label="Jayant Moments — home"
              className="inline-block"
            >
              <BrandLogo
                variant="wordmark"
                tone="plum"
                className="w-[180px] sm:hidden"
              />
              <BrandLogo
                variant="endorsed"
                tone="plum"
                className="hidden w-[360px] max-w-full sm:block"
              />
            </Link>
            <p className="mt-4 max-w-[42ch] text-base text-muted-foreground">
              {config.category}. Bespoke digital invitations, personalised event
              websites, and digital keepsakes.
            </p>
            <p className="mt-3 text-sm text-muted-foreground">
              {config.endorsement}
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-sans text-base font-bold text-primary">
              Explore
            </h2>
            <ul className="mt-3 flex flex-col gap-1.5">
              <li>
                <Link
                  href="/work"
                  className="inline-flex min-h-11 items-center text-base text-foreground hover:text-primary hover:underline hover:underline-offset-4"
                >
                  Work &amp; concepts
                </Link>
              </li>
              <li>
                <Link
                  href="/occasions"
                  className="inline-flex min-h-11 items-center text-base text-foreground hover:text-primary hover:underline hover:underline-offset-4"
                >
                  Occasions
                </Link>
              </li>
              <li>
                <Link
                  href="/studio"
                  className="inline-flex min-h-11 items-center text-base text-foreground hover:text-primary hover:underline hover:underline-offset-4"
                >
                  Studio &amp; process
                </Link>
              </li>
              <li>
                <Link
                  href="/inquire"
                  className="inline-flex min-h-11 items-center text-base font-bold text-primary hover:underline hover:underline-offset-4"
                >
                  Tell us about your occasion
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-sans text-base font-bold text-primary">
              Contact &amp; governance
            </h2>

            {hasAnyContact ? (
              <ul className="mt-3 flex flex-col gap-2 text-base">
                {contactChannels.email ? (
                  <li>
                    <a
                      href={`mailto:${contactChannels.email}`}
                      className="prose-link inline-flex min-h-11 items-center text-foreground hover:text-primary"
                    >
                      {contactChannels.email}
                    </a>
                  </li>
                ) : null}
                {contactChannels.phone ? (
                  <li>
                    <a
                      href={`tel:${contactChannels.phone}`}
                      className="prose-link inline-flex min-h-11 items-center text-foreground hover:text-primary"
                    >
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
                      className="prose-link inline-flex min-h-11 items-center text-foreground hover:text-primary"
                    >
                      Message on WhatsApp
                    </a>
                  </li>
                ) : null}
              </ul>
            ) : (
              <p className="mt-3 text-sm text-muted-foreground">
                Direct business email and phone channels will appear here once
                owner-approved details are configured for public launch.
              </p>
            )}

            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 border-t border-border pt-4 text-sm">
              <li>
                <Link
                  href="/privacy"
                  className="prose-link inline-flex min-h-11 items-center text-muted-foreground hover:text-primary"
                >
                  Privacy notice (provisional)
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="prose-link inline-flex min-h-11 items-center text-muted-foreground hover:text-primary"
                >
                  Terms (provisional)
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            {config.brand} — {config.tagline}
          </p>
          <p>Digital design and development; on-site event management is outside scope.</p>
        </div>
      </Container>
    </footer>
  );
}
