import { TECH_MARQUEE_BOTTOM, TECH_MARQUEE_TOP } from "@/lib/portfolio-data";

function Row({ items, reverse }: { items: string[]; reverse?: boolean }) {
  const doubled = [...items, ...items];
  return (
    <div className="flex w-max gap-4" style={{ animation: `${reverse ? "marquee-rev" : "marquee"} 38s linear infinite` }}>
      {doubled.map((t, i) => (
        <span
          key={`${t}-${i}`}
          className="glass rounded-2xl px-6 py-3 font-display text-sm font-semibold text-foreground/80"
        >
          {t}
        </span>
      ))}
    </div>
  );
}

export function TechMarquee() {
  return (
    <div aria-hidden className="relative overflow-hidden py-10">
      <div className="space-y-4 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
        <Row items={TECH_MARQUEE_TOP} />
        <Row items={TECH_MARQUEE_BOTTOM} reverse />
      </div>
    </div>
  );
}
