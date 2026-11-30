import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { HeaderNav } from "@/components/layout/HeaderNav";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { BrandLogo } from "@/components/shared/BrandLogo";

const NAV_LINKS = [
  { href: "/work", label: "Work" },
  { href: "/occasions", label: "Occasions" },
  { href: "/studio", label: "Studio" },
] as const;

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 supports-[backdrop-filter]:backdrop-blur-sm">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-[var(--radius-control)] focus:bg-primary focus:px-4 focus:py-2 focus:text-base focus:font-bold focus:text-primary-foreground"
      >
        Skip to main content
      </a>

      <Container className="flex min-h-[76px] items-center justify-between gap-4 py-3 lg:min-h-[84px]">
        <Link
          href="/"
          aria-label="Jayant Moments — home"
          className="inline-flex min-h-11 shrink-0 items-center py-1"
        >
          <BrandLogo
            variant="wordmark"
            tone="plum"
            className="w-[180px] lg:hidden"
          />
          <BrandLogo
            variant="horizontal"
            tone="plum"
            className="hidden w-[300px] lg:block"
          />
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
                    href="/inquire"
                    className="prose-link font-bold text-primary"
                  >
                    Tell us about your occasion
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
