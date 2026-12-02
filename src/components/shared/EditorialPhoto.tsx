"use client";

import * as React from "react";
import Image from "next/image";
import { getMediaAsset, type MediaId } from "@/data/media";
import { cn } from "@/lib/utils";

interface EditorialPhotoProps {
  mediaId: MediaId;
  sizes: string;
  priority?: boolean;
  decorative?: boolean;
  altOverride?: string;
  objectPosition?: string;
  className?: string;
  fallbackLabel?: string;
}

export function EditorialPhoto({
  mediaId,
  sizes,
  priority = false,
  decorative = false,
  altOverride,
  objectPosition,
  className,
  fallbackLabel = "Studio visual placeholder",
}: EditorialPhotoProps) {
  const asset = getMediaAsset(mediaId);
  const [failed, setFailed] = React.useState(false);

  if (failed) {
    return (
      <div
        data-photo-fallback="true"
        role={decorative ? undefined : "img"}
        aria-label={decorative ? undefined : altOverride ?? asset.alt}
        aria-hidden={decorative ? true : undefined}
        className={cn(
          "flex h-full w-full items-center justify-center border border-border bg-rose-soft/55 p-4 text-center text-sm text-primary",
          className,
        )}
      >
        <span>{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <Image
      src={asset.src}
      width={asset.width}
      height={asset.height}
      alt={decorative ? "" : (altOverride ?? asset.alt)}
      sizes={sizes}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      onError={() => setFailed(true)}
      style={{ objectPosition: objectPosition ?? asset.focalPoint }}
      className={cn("h-full w-full object-cover", className)}
    />
  );
}
