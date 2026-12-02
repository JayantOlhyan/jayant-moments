import { MARQUEE_ITEMS } from "@/data/home-showcase";

export function MarqueeStrip() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      aria-hidden="true"
      className="jm-marquee-wrap overflow-hidden border-y border-border bg-paper-raised py-4"
    >
      <div className="jm-marquee-track">
        {repeated.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="inline-flex items-center gap-7 pr-7 font-display text-xl italic text-primary md:text-2xl"
          >
            <span>{item}</span>
            <span className="size-1.5 rotate-45 bg-brass" />
          </span>
        ))}
      </div>
    </div>
  );
}
