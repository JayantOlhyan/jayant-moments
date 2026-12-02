import Image from "next/image";
import { cn } from "@/lib/utils";

type BrandVariant = "primary" | "horizontal" | "wordmark" | "endorsed" | "monogram";
type BrandTone = "plum" | "white" | "brass";

const DIMENSIONS: Record<BrandVariant, { width: number; height: number }> = {
  primary: { width: 1000, height: 360 },
  horizontal: { width: 1200, height: 240 },
  wordmark: { width: 1000, height: 200 },
  endorsed: { width: 1000, height: 410 },
  monogram: { width: 256, height: 256 },
};

interface BrandLogoProps {
  variant: BrandVariant;
  tone?: BrandTone;
  className?: string;
  decorative?: boolean;
}

export function BrandLogo({
  variant,
  tone = "plum",
  className,
  decorative = true,
}: BrandLogoProps) {
  const { width, height } = DIMENSIONS[variant];
  const src = `/brand/logos/jm-${variant}-${tone}.svg`;

  return (
    <Image
      src={src}
      width={width}
      height={height}
      unoptimized
      loading="eager"
      alt={decorative ? "" : "Jayant Moments"}
      aria-hidden={decorative ? true : undefined}
      className={cn("block h-auto select-none", className)}
    />
  );
}

interface BrandLockupProps {
  tone?: "plum" | "white";
  compact?: boolean;
  className?: string;
}

/**
 * Horizontal brand lockup pairing the sleek JM monogram with a hairline and Lora wordmark.
 */
export function BrandLockup({
  tone = "plum",
  compact = false,
  className,
}: BrandLockupProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-3",
        tone === "white" ? "text-paper" : "text-primary",
        className,
      )}
    >
      <BrandLogo
        variant="monogram"
        tone={tone}
        className={cn(
          "shrink-0",
          compact ? "w-8 sm:w-9" : "w-9 sm:w-10",
        )}
      />
      <span
        aria-hidden="true"
        className="h-5 w-px shrink-0 bg-current opacity-25"
      />
      <span
        className={cn(
          "font-display leading-none tracking-[-0.02em] whitespace-nowrap",
          compact ? "text-[1.125rem] sm:text-[1.25rem]" : "text-[1.2rem] sm:text-[1.35rem]",
        )}
      >
        Jayant Moments
      </span>
    </span>
  );
}
