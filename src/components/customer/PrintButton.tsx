"use client";

export function PrintButton() {
  return <button type="button" onClick={() => window.print()} className="rounded-full bg-primary px-5 py-3 font-semibold text-primary-foreground print:hidden">Print or save PDF</button>;
}
