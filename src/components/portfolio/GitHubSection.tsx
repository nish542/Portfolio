import { useEffect, useMemo, useState } from "react";
import { motion } from "motion/react";
import { Github, Star, GitFork, BookMarked } from "lucide-react";
import { CountUp, GlassCard, Reveal, Section, SectionHeading } from "./primitives";
import { GITHUB_URL, GITHUB_USER } from "@/lib/portfolio-data";

type Repo = { name: string; stargazers_count: number; forks_count: number; language: string | null; html_url: string; description: string | null };

export function GitHubSection() {
  const [repos, setRepos] = useState<Repo[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=updated`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error("rate limited"))))
      .then((data: Repo[]) => !cancelled && setRepos(Array.isArray(data) ? data : []))
      .catch(() => !cancelled && setFailed(true));
    return () => {
      cancelled = true;
    };
  }, []);

  const stats = useMemo(() => {
    if (!repos) return null;
    const stars = repos.reduce((s, r) => s + (r.stargazers_count || 0), 0);
    const forks = repos.reduce((s, r) => s + (r.forks_count || 0), 0);
    const langCount = new Map<string, number>();
    repos.forEach((r) => r.language && langCount.set(r.language, (langCount.get(r.language) ?? 0) + 1));
    const languages = [...langCount.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6);
    const top = [...repos].sort((a, b) => b.stargazers_count - a.stargazers_count).slice(0, 3);
    return { count: repos.length, stars, forks, languages, top };
  }, [repos]);

  const heatmap = useMemo(
    () =>
      Array.from({ length: 371 }, (_, i) => {
        const seed = Math.sin(i * 12.9898) * 43758.5453;
        return Math.floor(Math.abs(seed - Math.floor(seed)) * 5);
      }),
    [],
  );

  return (
    <Section id="github">
      <SectionHeading
        eyebrow="GitHub"
        title="Open source activity"
        subtitle={`Live pulled from github.com/${GITHUB_USER}.`}
      />

      <div className="grid gap-5 sm:grid-cols-3">
        {[
          { icon: BookMarked, label: "Public repos", value: stats?.count ?? 0 },
          { icon: Star, label: "Total stars", value: stats?.stars ?? 0 },
          { icon: GitFork, label: "Total forks", value: stats?.forks ?? 0 },
        ].map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08}>
            <GlassCard className="p-7">
              <s.icon className="h-5 w-5 text-brand-violet" aria-hidden />
              <div className="mt-4 font-display text-4xl font-bold text-gradient">
                {failed ? "—" : <CountUp value={s.value} />}
              </div>
              <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
            </GlassCard>
          </Reveal>
        ))}
      </div>

      {stats && stats.languages.length > 0 && (
        <Reveal delay={0.1}>
          <GlassCard className="mt-6 p-7">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Top languages
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {stats.languages.map(([lang, n]) => (
                <li
                  key={lang}
                  className="rounded-full bg-[var(--gradient-soft)] px-4 py-2 text-sm font-medium text-accent-foreground"
                >
                  {lang} · {n}
                </li>
              ))}
            </ul>
          </GlassCard>
        </Reveal>
      )}

      <Reveal delay={0.14}>
        <GlassCard className="mt-6 overflow-x-auto p-7">
          <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Contribution rhythm
          </h3>
          <div className="mt-5 grid w-max grid-flow-col grid-rows-7 gap-[3px]">
            {heatmap.map((level, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: Math.min(i * 0.0015, 0.8) }}
                className="h-3 w-3 rounded-[3px]"
                style={{
                  background:
                    level === 0
                      ? "var(--secondary)"
                      : `color-mix(in oklab, var(--brand-violet) ${level * 22}%, white)`,
                }}
              />
            ))}
          </div>
          <p className="mt-4 text-xs text-muted-foreground">
            Illustrative activity grid — GitHub's contribution graph isn't exposed by the public API.
          </p>
        </GlassCard>
      </Reveal>

      {failed && (
        <p className="mt-6 text-center text-sm text-muted-foreground">
          GitHub's API is rate-limited right now.{" "}
          <a href={GITHUB_URL} target="_blank" rel="noreferrer noopener" className="text-brand-violet underline">
            View the profile directly
          </a>
          .
        </p>
      )}

      {stats && stats.top.length > 0 && (
        <div className="mt-6 grid gap-5 sm:grid-cols-3">
          {stats.top.map((r, i) => (
            <Reveal key={r.name} delay={i * 0.08}>
              <a href={r.html_url} target="_blank" rel="noreferrer noopener" className="block h-full">
                <GlassCard className="h-full p-6">
                  <div className="flex items-center gap-2">
                    <Github className="h-4 w-4 text-brand-violet" aria-hidden />
                    <span className="font-display text-sm font-bold text-foreground">{r.name}</span>
                  </div>
                  <p className="mt-3 line-clamp-3 text-sm text-muted-foreground">
                    {r.description ?? "No description provided."}
                  </p>
                  <p className="mt-4 text-xs text-muted-foreground">
                    ★ {r.stargazers_count} · {r.language ?? "—"}
                  </p>
                </GlassCard>
              </a>
            </Reveal>
          ))}
        </div>
      )}
    </Section>
  );
}
