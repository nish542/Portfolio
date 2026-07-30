import { motion } from "motion/react";
import { Github, Linkedin, Mail, Heart } from "lucide-react";
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from "@/lib/portfolio-data";

const SOCIALS = [
  { icon: Github, href: GITHUB_URL, label: "GitHub" },
  { icon: Linkedin, href: LINKEDIN_URL, label: "LinkedIn" },
  { icon: Mail, href: `mailto:${EMAIL}`, label: "Email" },
];

export function Footer() {
  return (
    <footer className="relative mx-auto w-full max-w-6xl px-5 pb-12 pt-6 sm:px-8">
      <div className="glass flex flex-col items-center gap-6 rounded-3xl px-6 py-10 text-center">
        <div className="flex gap-3">
          {SOCIALS.map((s, i) => (
            <motion.a
              key={s.label}
              href={s.href}
              aria-label={s.label}
              target={s.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer noopener"
              whileHover={{ y: -5, scale: 1.1 }}
              transition={{ type: "spring", stiffness: 320, damping: 16 }}
              className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--gradient-soft)] text-brand-violet"
              style={{ animationDelay: `${i * 0.2}s` }}
            >
              <s.icon className="h-5 w-5" aria-hidden />
            </motion.a>
          ))}
        </div>
        <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
          Built with
          <Heart className="h-4 w-4 animate-pulse text-brand-violet" aria-hidden />
          by Nishant Anand
        </p>
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Nishant Anand · Bengaluru, India
        </p>
      </div>
    </footer>
  );
}
