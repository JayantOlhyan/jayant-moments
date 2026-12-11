"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { captureAttributionFromUrl } from "@/lib/attribution";

export function AttributionTracker() {
  const pathname = usePathname();

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    captureAttributionFromUrl(
      window.location.search,
      pathname || window.location.pathname,
      document.referrer,
    );
  }, [pathname]);

  return null;
}
