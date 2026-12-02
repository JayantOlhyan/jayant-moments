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
 * Horizontal brand lockup pairing the sleek JM monogram with the Lora wordmark.
 */
export function BrandLockup({
  tone = "plum",
  compact = false,
  className,
}: BrandLockupProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <BrandLogo
        variant="monogram"
        tone={tone}
        className={cn(
          "shrink-0",
          compact ? "w-8 sm:w-9" : "w-9 sm:w-10",
        )}
      />
      <BrandLogo
        variant="wordmark"
        tone={tone}
        className={cn(
          compact ? "w-[126px] sm:w-[152px]" : "w-[138px] sm:w-[172px]",
        )}
      />
    </span>
  );
}
