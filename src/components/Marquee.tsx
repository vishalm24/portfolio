import { ticker } from "@/data/portfolio";

export default function Marquee() {
  // The list is doubled so the -50% translate loops seamlessly.
  const items = [...ticker, ...ticker];
  return (
    <div className="overflow-hidden border-y border-line bg-surface py-4 sm:py-5" aria-label="Technologies">
      <div className="flex w-max animate-marquee">
        {items.map((t, i) => (
          <span
            key={i}
            aria-hidden={i >= ticker.length}
            className="flex items-center gap-5 pr-5 font-display text-base font-bold tracking-[-0.02em] whitespace-nowrap text-muted sm:gap-7 sm:pr-7 sm:text-xl"
          >
            {t}
            <span className="text-xs text-accent-text sm:text-sm">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
