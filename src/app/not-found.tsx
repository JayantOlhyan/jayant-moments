import Link from "next/link";
import { Container } from "@/components/layout/Container";

export default function NotFound() {
  return (
    <section className="py-16 md:py-24">
      <Container>
        <div className="max-w-[56ch]">
          <p className="text-sm font-bold text-primary">Page not found (404)</p>
          <h1 className="mt-2 font-display text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[1.1] text-primary">
            We couldn&apos;t find that page.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-foreground md:text-lg">
            The link may have changed or the page does not exist. You can browse
            our occasions, inspect studio concepts, or start an inquiry below.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/occasions"
              className="inline-flex min-h-12 items-center justify-center rounded-[var(--radius-control)] border border-primary bg-background px-5 py-3 text-base font-bold text-primary transition-colors hover:bg-rose-soft"
            >
              Browse occasions
            </Link>
            <Link
              href="/inquire"
              className="inline-flex min-h-12 items-center justify-center rounded-[var(--radius-control)] bg-primary px-6 py-3 text-base font-bold text-primary-foreground transition-colors hover:bg-plum-hover"
            >
              Tell us about your occasion
            </Link>
            <Link
              href="/"
              className="prose-link inline-flex min-h-12 items-center px-2 text-base text-primary"
            >
              Return home
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
