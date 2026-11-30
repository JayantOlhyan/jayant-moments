"use client";

import * as React from "react";
import Link from "next/link";
import { Container } from "@/components/layout/Container";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="py-16 md:py-24">
      <Container>
        <div className="max-w-[56ch]">
          <p className="text-sm font-bold text-destructive">
            Something went wrong
          </p>
          <h1 className="mt-2 font-display text-4xl text-primary">
            We hit an unexpected interruption.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-foreground">
            Please try loading this page again, or return to the occasions
            directory or inquiry page.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <button
              type="button"
              onClick={() => reset()}
              className="inline-flex min-h-12 items-center justify-center rounded-[var(--radius-control)] bg-primary px-6 py-3 text-base font-bold text-primary-foreground transition-colors hover:bg-plum-hover"
            >
              Try again
            </button>
            <Link
              href="/"
              className="inline-flex min-h-12 items-center justify-center rounded-[var(--radius-control)] border border-primary bg-background px-5 py-3 text-base font-bold text-primary transition-colors hover:bg-rose-soft"
            >
              Return home
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
