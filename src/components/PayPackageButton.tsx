"use client";

import { useState } from "react";

export function PayPackageButton({ category, tier }: { category: string; tier: string }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const attemptKey = `jm-checkout:${category}:${tier}`;

  async function pay() {
    setBusy(true);
    setError("");
    try {
      const attempt = sessionStorage.getItem(attemptKey) ?? crypto.randomUUID();
      sessionStorage.setItem(attemptKey, attempt);
      const response = await fetch("/api/payments/razorpay/link", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ category, tier, attempt }),
      });
      const data = await response.json();
      if (!response.ok) {
        if (data.reset) sessionStorage.removeItem(attemptKey);
        setError(data.message ?? "Checkout could not be opened.");
        setBusy(false);
        return;
      }
      window.location.assign(data.url);
    } catch {
      setError("Checkout could not be opened. Try again from this page.");
      setBusy(false);
    }
  }

  return (
    <>
      <button type="button" onClick={pay} disabled={busy}
        className="rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground disabled:opacity-70">
        {busy ? "Opening Razorpay…" : "Continue to Razorpay"}
      </button>
      {error && <p className="mt-3 text-sm text-destructive" role="alert">{error}</p>}
    </>
  );
}
