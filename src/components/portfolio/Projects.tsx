import { ExternalLink, Github } from "lucide-react";
import { Reveal, Section, SectionHeading, TiltCard } from "./primitives";
import { PROJECTS } from "@/lib/portfolio-data";

export function Projects() {
  return (
    <Section id="projects">
      <SectionHeading
        eyebrow="Projects"
        title="Things I've designed, built and deployed"
        subtitle="Each one started as a problem I wanted solved, then turned into a shipped product."
      />

      <div className="grid gap-8 lg:grid-cols-3">
        {PROJECTS.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.12}>
            <TiltCard className="h-full">
              <article className="group relative h-full overflow-hidden rounded-3xl p-[1.5px]">
                <span className="absolute inset-0 rounded-3xl bg-brand-gradient opacity-45 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="glass-strong relative flex h-full flex-col overflow-hidden rounded-3xl">
                  <div className="relative overflow-hidden">
                    <img
                      src={p.image}
                      alt={p.alt}
                      loading="lazy"
                      width={1024}
                      height={640}
                      className="h-48 w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute inset-0 bg-[var(--gradient-soft)] opacity-60" />
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <h3 className="font-display text-2xl font-bold text-foreground">{p.name}</h3>
                    <p className="mt-1 text-sm font-medium text-brand-violet">{p.tagline}</p>
                    <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {p.description}
                    </p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {p.tech.map((t) => (
                        <li
                          key={t}
                          className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6 flex gap-3">
                      {p.demo && (
                        <a
                          href={p.demo}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-brand-gradient px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03]"
                        >
                          <ExternalLink className="h-4 w-4" aria-hidden />
                          Live Demo
                        </a>
                      )}
                      <a
                        href={p.repo}
                        target="_blank"
                        rel="noreferrer noopener"
                        aria-label={`${p.name} source on GitHub`}
                        className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-accent"
                      >
                        <Github className="h-4 w-4" aria-hidden />
                        Code
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
