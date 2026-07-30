import { GraduationCap } from "lucide-react";
import { GlassCard, Reveal, Section, SectionHeading } from "./primitives";
import { EDUCATION } from "@/lib/portfolio-data";

export function Education() {
  return (
    <Section id="education">
      <SectionHeading
        eyebrow="Education"
        title="Academic foundation"
        subtitle="Consistent results from school through engineering."
      />
      <div className="relative pl-8 sm:pl-12">
        <span className="absolute left-2 top-2 h-[calc(100%-1rem)] w-[2px] rounded-full bg-brand-gradient opacity-60 sm:left-4" />
        <div className="space-y-6">
          {EDUCATION.map((e, i) => (
            <Reveal key={e.school} delay={i * 0.1}>
              <div className="relative">
                <span className="absolute -left-[1.65rem] top-8 h-5 w-5 rounded-full bg-brand-gradient shadow-[var(--shadow-soft)] sm:-left-[2.4rem]" />
                <GlassCard className="flex flex-wrap items-center justify-between gap-4 p-7">
                  <div className="flex items-center gap-4">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--gradient-soft)] text-brand-violet">
                      <GraduationCap className="h-5 w-5" aria-hidden />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-foreground">{e.school}</h3>
                      <p className="text-sm text-muted-foreground">
                        {e.detail} · {e.period}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-secondary px-4 py-2 font-display text-sm font-bold text-gradient">
                    {e.score}
                  </span>
                </GlassCard>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
