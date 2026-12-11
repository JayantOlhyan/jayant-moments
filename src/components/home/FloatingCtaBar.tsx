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
  const [pastHero, setPastHero] = React.useState(false);
  const [footerVisible, setFooterVisible] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => {
      setPastHero(window.scrollY > window.innerHeight * 0.45);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        setFooterVisible(Boolean(entries[0]?.isIntersecting));
      },
      { threshold: 0.05 },
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  const showDesktopPill = pastHero && !footerVisible;

  return (
    <>
      {/* Desktop floating studio builder launcher — appears after hero and clears footer */}
      <button
        type="button"
        onClick={onCreateClick}
        aria-hidden={!showDesktopPill}
        tabIndex={showDesktopPill ? 0 : -1}
        className={cn(
          "group fixed right-5 bottom-5 z-30 hidden items-center gap-2 rounded-[var(--radius-pill)] border border-paper/20 bg-plum/95 px-3.5 py-2 text-xs font-semibold text-paper shadow-[var(--shadow-paper)] backdrop-blur-md transition-[opacity,transform,background-color] duration-200 hover:-translate-y-0.5 active:scale-[0.985] md:inline-flex",
          showDesktopPill
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-2 opacity-0",
        )}
      >
        <span className="inline-flex size-7 items-center justify-center rounded-full bg-paper/10">
          <BrandLogo variant="monogram" tone="white" className="w-4" />
        </span>
        <span>Create yours</span>
        <ArrowUpRight
          className="size-3.5 text-rose transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      </button>

      {/* Mobile sticky bottom action bar */}
      <div
        className={cn(
          "fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 gap-2 border-t border-border bg-background/95 px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] backdrop-blur-md transition-transform duration-300 md:hidden",
          pastHero ? "translate-y-0" : "translate-y-full",
        )}
      >
        <Link
          href="/work"
          className="inline-flex min-h-11 items-center justify-center rounded-full border border-primary bg-paper-raised px-3 text-sm font-bold text-primary"
        >
          Explore Work
        </Link>
        <button
          type="button"
          onClick={onCreateClick}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary px-3 text-sm font-bold text-primary-foreground"
        >
          Create Yours
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </button>
      </div>
    </>
  );
}
