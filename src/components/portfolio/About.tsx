import { CountUp, GlassCard, Reveal, Section, SectionHeading } from "./primitives";
import { STATS, SUMMARY } from "@/lib/portfolio-data";

export function About() {
  return (
    <Section id="about">
      <SectionHeading
        eyebrow="About"
        title="Engineer by training, builder by instinct"
        subtitle="A quick snapshot of who I am and what the numbers look like."
      />
      <Reveal>
        <GlassCard className="p-8 sm:p-10">
          <p className="text-lg leading-relaxed text-foreground/90">{SUMMARY}</p>
        </GlassCard>
      </Reveal>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {STATS.map((stat, i) => (
          <Reveal key={stat.label} delay={i * 0.07}>
            <GlassCard className="group h-full p-7">
              <div className="font-display text-4xl font-bold text-gradient">
                <CountUp value={stat.value} decimals={stat.decimals} suffix={stat.suffix} />
              </div>
              <p className="mt-2 text-sm font-medium text-muted-foreground">{stat.label}</p>
              <div className="mt-5 h-1 w-14 rounded-full bg-brand-gradient transition-all duration-500 group-hover:w-full" />
            </GlassCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
