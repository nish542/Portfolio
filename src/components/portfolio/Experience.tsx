import { motion } from "motion/react";
import { Briefcase, MapPin, CalendarClock } from "lucide-react";
import { GlassCard, Reveal, Section, SectionHeading } from "./primitives";
import { EXPERIENCE } from "@/lib/portfolio-data";

export function Experience() {
  return (
    <Section id="experience">
      <SectionHeading
        eyebrow="Experience"
        title="Where I've shipped real work"
        subtitle="Industry time spent building, reviewing and deploying alongside senior engineers."
      />

      <div className="relative pl-8 sm:pl-12">
        <motion.div
          className="absolute left-2 top-0 w-[2px] origin-top rounded-full bg-brand-gradient sm:left-4"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.1, ease: "easeOut" }}
          style={{ height: "100%" }}
        />
        {EXPERIENCE.map((job, i) => (
          <Reveal key={job.company} delay={i * 0.1}>
            <div className="relative">
              <span className="absolute -left-[1.65rem] top-8 flex h-5 w-5 items-center justify-center rounded-full bg-brand-gradient shadow-[var(--shadow-glow)] sm:-left-[2.4rem]">
                <span className="h-2 w-2 rounded-full bg-background" />
              </span>
              <GlassCard className="p-7 sm:p-9">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--gradient-soft)] text-brand-violet">
                    <Briefcase className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-bold text-foreground">
                      {job.role} · <span className="text-gradient">{job.company}</span>
                    </h3>
                    <p className="mt-1 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                      <span className="inline-flex items-center gap-1.5">
                        <CalendarClock className="h-4 w-4" aria-hidden />
                        {job.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-4 w-4" aria-hidden />
                        {job.location}
                      </span>
                    </p>
                  </div>
                </div>

                <ul className="mt-6 space-y-3">
                  {job.bullets.map((b, bi) => (
                    <motion.li
                      key={b}
                      initial={{ opacity: 0, x: -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: bi * 0.08 }}
                      className="flex gap-3 text-sm leading-relaxed text-foreground/85"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-gradient" />
                      {b}
                    </motion.li>
                  ))}
                </ul>
              </GlassCard>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
