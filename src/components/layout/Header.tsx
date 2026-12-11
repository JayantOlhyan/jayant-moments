import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { HeaderNav } from "@/components/layout/HeaderNav";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { BrandLockup } from "@/components/shared/BrandLogo";

const NAV_LINKS = [
  { href: "/solutions", label: "Solutions" },
  { href: "/events", label: "Events" },
  { href: "/demos", label: "Demos" },
  { href: "/pricing", label: "Pricing" },
  { href: "/partners", label: "Partners" },
] as const;

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/55 bg-background/90 backdrop-blur-md">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-full focus:bg-primary focus:px-5 focus:py-2 focus:text-sm focus:font-bold focus:text-primary-foreground"
      >
        Skip to main content
      </a>

      <Container className="flex min-h-[60px] items-center justify-between gap-2 py-1.5 sm:gap-4 lg:min-h-[76px] lg:py-2">
        <Link
          href="/"
          aria-label="Jayant Moments — home"
          className="inline-flex min-h-11 shrink-0 items-center py-1"
        >
          <BrandLockup tone="plum" />
        </Link>

        <HeaderNav links={NAV_LINKS} />

        <MobileMenu links={NAV_LINKS} />
      </Container>

      <noscript>
        <div className="border-t border-border bg-paper-raised py-2 lg:hidden">
          <Container>
            <nav aria-label="Fallback mobile navigation">
              <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-base">
                {NAV_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="prose-link text-primary">
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/build-your-package"
                    className="prose-link font-bold text-primary"
                  >
                    Build package
                  </Link>
                </li>
              </ul>
            </nav>
          </Container>
        </div>
      </noscript>
    </header>
  );
}
