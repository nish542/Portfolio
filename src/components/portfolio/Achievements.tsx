import { motion } from "motion/react";
import { Trophy } from "lucide-react";
import { GlassCard, Reveal, Section, SectionHeading } from "./primitives";
import { ACHIEVEMENTS } from "@/lib/portfolio-data";

export function Achievements() {
  return (
    <Section id="achievements">
      <SectionHeading
        eyebrow="Achievements"
        title="Wins worth mentioning"
        subtitle="Competitions, consistency and the habits behind them."
      />
      <div className="grid gap-5 sm:grid-cols-2">
        {ACHIEVEMENTS.map((a, i) => (
          <Reveal key={a.title} delay={i * 0.09}>
            <GlassCard className="group h-full p-7">
              <motion.span
                whileHover={{ rotate: 12, scale: 1.1 }}
                className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-gradient text-primary-foreground shadow-[var(--shadow-glow)]"
              >
                <Trophy className="h-5 w-5" aria-hidden />
              </motion.span>
              <h3 className="font-display text-lg font-bold text-foreground">{a.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{a.detail}</p>
            </GlassCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
