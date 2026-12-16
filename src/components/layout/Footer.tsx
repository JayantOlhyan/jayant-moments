import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { BrandLogo } from "@/components/shared/BrandLogo";
import { OCCASIONS } from "@/data/occasions";
import type { SiteConfig } from "@/data/site-config";

const EXPERIENCES_LINKS = [
  { href: "/solutions", label: "Product ecosystem" },
  { href: "/services", label: "Service catalogue" },
  { href: "/events", label: "Event categories" },
  { href: "/demos", label: "Live demonstrations" },
  { href: "/reels", label: "Reels" },
  { href: "/build-your-package", label: "Package builder" },
] as const;

const STUDIO_LINKS = [
  { href: "/portfolio", label: "Portfolio" },
  { href: "/pricing", label: "Pricing & packages" },
  { href: "/dashboard", label: "Your orders" },
  { href: "/partners", label: "Partner programme" },
  { href: "/about", label: "About Jayant Moments" },
  { href: "/contact", label: "Contact" },
] as const;

export function Footer({ config }: { config: SiteConfig }) {
  const { contactChannels } = config;
  const hasContact = Boolean(
    contactChannels.email || contactChannels.phone || contactChannels.whatsappHref,
  );

  return (
    <footer
      data-surface="plum"
      className="jm-grain relative overflow-hidden border-t border-paper/15 bg-plum text-paper"
    >
      <Container className="pb-24 pt-14 md:pb-10 md:pt-20">
        <div className="grid gap-10 border-b border-paper/15 pb-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <Link
              href="/"
              aria-label="Jayant Moments — home"
              className="inline-flex min-h-11 flex-col items-start gap-3"
            >
              <BrandLogo variant="monogram" tone="white" className="w-12" />
              <span className="font-display text-[1.75rem] font-medium leading-none tracking-[-0.01em] text-paper">
                Jayant Moments
              </span>
            </Link>
            <p className="mt-4 max-w-[38ch] text-sm leading-relaxed text-paper/80 md:text-base">
              {config.tagline} A digital celebration studio crafting bespoke
              invitations, event websites and keepsakes.
            </p>
            <p className="mt-3 text-xs font-bold uppercase tracking-[0.16em] text-rose">
              {config.endorsement}
            </p>
          </div>

          <div className="md:col-span-2">
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-rose">
              Experiences
            </h2>
            <ul className="mt-4 space-y-1 text-sm md:text-base">
              {EXPERIENCES_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="jm-link-editorial inline-flex min-h-11 items-center text-paper/85 transition-colors hover:text-rose"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-rose">
              Studio
            </h2>
            <ul className="mt-4 space-y-1 text-sm md:text-base">
              {STUDIO_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="jm-link-editorial inline-flex min-h-11 items-center text-paper/85 transition-colors hover:text-rose"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-rose">
              Say hello
            </h2>
            <div className="mt-4">
              <Link
                href="/inquire"
                className="jm-link-editorial inline-flex min-h-11 items-center font-bold text-paper transition-colors hover:text-rose"
              >
                Tell us about your occasion
              </Link>
            </div>
            {hasContact ? (
              <ul className="mt-2 space-y-1 text-sm">
                {contactChannels.email ? (
                  <li>
                    <a
                      href={`mailto:${contactChannels.email}`}
                      className="inline-flex min-h-11 items-center break-all text-paper/85 underline-offset-4 hover:text-rose hover:underline"
                    >
                      {contactChannels.email}
                    </a>
                  </li>
                ) : null}
                {contactChannels.phone ? (
                  <li>
                    <a
                      href={`tel:${contactChannels.phone}`}
                      className="inline-flex min-h-11 items-center text-paper/85 underline-offset-4 hover:text-rose hover:underline"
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
                      className="inline-flex min-h-11 items-center text-paper/85 underline-offset-4 hover:text-rose hover:underline"
                    >
                      Message on WhatsApp
                    </a>
                  </li>
                ) : null}
              </ul>
            ) : (
              <p className="mt-3 max-w-[30ch] text-sm leading-relaxed text-paper/75">
                This is a studio preview. Direct contact channels are added upon
                owner launch sign-off.
              </p>
            )}
          </div>
        </div>

        <nav
          aria-label="Invitations by occasion"
          className="flex flex-wrap gap-x-6 gap-y-1 border-b border-paper/15 py-5 text-sm"
        >
          {OCCASIONS.map((occasion) => (
            <Link
              key={occasion.slug}
              href={`/occasions/${occasion.slug}`}
              className="inline-flex min-h-11 items-center text-paper/75 transition-colors hover:text-rose hover:underline hover:underline-offset-4"
            >
              {occasion.title}
            </Link>
          ))}
        </nav>

        <div
          aria-hidden="true"
          className="jm-ftr-mast select-none py-6 text-center font-display text-[clamp(2.5rem,11vw,10.5rem)] leading-[0.88] tracking-[-0.03em]"
        >
          Jayant Moments
        </div>

        <div className="flex flex-col gap-4 border-t border-paper/15 pt-6 text-sm text-paper/80 md:flex-row md:items-center md:justify-between">
          <p>
            {config.brand}. {config.tagline} · {config.endorsement}
          </p>
          <nav aria-label="Legal">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              <li>
                <Link
                  href="/privacy"
                  className="inline-flex min-h-11 items-center text-paper/80 underline underline-offset-4 hover:text-rose"
                >
                  Privacy notice (provisional)
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="inline-flex min-h-11 items-center text-paper/80 underline underline-offset-4 hover:text-rose"
                >
                  Terms (provisional)
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <p className="mt-3 text-xs leading-relaxed text-paper/70">
          Digital design and development. Physical event planning, venue booking,
          catering, decor, and on-site management are outside our scope.
        </p>
      </Container>
    </footer>
  );
}
