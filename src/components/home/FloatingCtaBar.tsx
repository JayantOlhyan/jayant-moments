"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrandLogo } from "@/components/shared/BrandLogo";
import { cn } from "@/lib/utils";

interface FloatingCtaBarProps {
  onCreateClick: () => void;
}

export function FloatingCtaBar({ onCreateClick }: FloatingCtaBarProps) {
  const [showMobileBar, setShowMobileBar] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => {
      setShowMobileBar(window.scrollY > window.innerHeight * 0.55);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Desktop floating studio builder launcher with sleek JM monogram */}
      <button
        type="button"
        onClick={onCreateClick}
        aria-label="Create your digital celebration experience"
        className="group fixed right-5 bottom-5 z-30 hidden items-center gap-2.5 rounded-[var(--radius-pill)] border border-paper/25 bg-plum px-4 py-2.5 text-sm font-bold text-paper shadow-[var(--shadow-paper)] transition-transform hover:-translate-y-0.5 md:inline-flex"
      >
        <span className="inline-flex size-8 items-center justify-center rounded-full bg-paper/10">
          <BrandLogo variant="monogram" tone="white" className="w-5" />
        </span>
        <span>Create yours</span>
        <ArrowUpRight
          className="size-4 text-rose transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      </button>

      {/* Mobile sticky bottom action bar */}
      <div
        className={cn(
          "fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 gap-2 border-t border-border bg-background/95 px-3 py-2.5 backdrop-blur-md transition-transform duration-300 md:hidden",
          showMobileBar ? "translate-y-0" : "translate-y-full",
        )}
      >
        <Link
          href="/work"
          className="inline-flex min-h-11 items-center justify-center rounded-[var(--radius-control)] border border-primary bg-paper-raised px-3 text-sm font-bold text-primary"
        >
          Explore Work
        </Link>
        <button
          type="button"
          onClick={onCreateClick}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[var(--radius-control)] bg-primary px-3 text-sm font-bold text-primary-foreground"
        >
          Create Yours
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </button>
      </div>
    </>
  );
}
