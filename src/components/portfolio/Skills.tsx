import { useState } from "react";
import { motion } from "motion/react";
import { Code2 } from "lucide-react";
import { GlassCard, Reveal, Section, SectionHeading } from "./primitives";
import { SKILLS, SKILL_CATEGORIES } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";

export function Skills() {
  const [filter, setFilter] = useState<string>("All");
  const visible = filter === "All" ? SKILLS : SKILLS.filter((s) => s.category === filter);

  return (
    <Section id="skills">
      <SectionHeading
        eyebrow="Skills"
        title="The toolkit I build with"
        subtitle="Filter by discipline — proficiency bars reflect how often I reach for each tool."
      />

      <Reveal className="mb-10 flex flex-wrap justify-center gap-2">
        {["All", ...SKILL_CATEGORIES].map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilter(cat)}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-medium transition-all duration-300",
              filter === cat
                ? "bg-brand-gradient text-primary-foreground shadow-[var(--shadow-soft)]"
                : "glass text-muted-foreground hover:text-brand-violet",
            )}
          >
            {cat}
          </button>
        ))}
      </Reveal>

      <motion.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((skill, i) => (
          <motion.div
            layout
            key={skill.name}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: Math.min(i * 0.03, 0.3) }}
          >
            <GlassCard className="h-full p-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--gradient-soft)] text-brand-violet">
                    <Code2 className="h-4 w-4" aria-hidden />
                  </span>
                  <span className="font-display text-sm font-semibold text-foreground">
                    {skill.name}
                  </span>
                </div>
                <span className="text-xs font-semibold text-muted-foreground">{skill.level}%</span>
              </div>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-secondary">
                <motion.div
                  className="h-full rounded-full bg-brand-gradient"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
              <p className="mt-3 text-xs uppercase tracking-wider text-muted-foreground">
                {skill.category}
              </p>
            </GlassCard>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
