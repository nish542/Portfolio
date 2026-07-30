import { useState } from "react";
import { z } from "zod";
import { motion } from "motion/react";
import { Mail, Linkedin, Github, MapPin, Send, Check, Code } from "lucide-react";
import { GlassCard, MagneticButton, Reveal, Section, SectionHeading } from "./primitives";
import { EMAIL, GITHUB_URL, LINKEDIN_URL, LOCATION, LEETCODE_URL } from "@/lib/portfolio-data";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100, "Name is too long"),
  email: z.string().trim().email("Enter a valid email address").max(255),
  subject: z.string().trim().min(3, "Add a short subject").max(150),
  message: z.string().trim().min(10, "Tell me a little more (10+ characters)").max(2000),
});

type Field = keyof z.infer<typeof schema>;

const RAIL = [
  { icon: Mail, label: EMAIL, href: `mailto:${EMAIL}` },
  { icon: Linkedin, label: "LinkedIn", href: LINKEDIN_URL },
  { icon: Github, label: "GitHub", href: GITHUB_URL },
  { icon: MapPin, label: LOCATION, href: null },
  { icon: Code, label: "LeetCode", href: LEETCODE_URL },
];

export function Contact() {
  const [values, setValues] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse(values);
    if (!parsed.success) {
      const next: Partial<Record<Field, string>> = {};
      parsed.error.issues.forEach((i) => {
        const key = i.path[0] as Field;
        if (!next[key]) next[key] = i.message;
      });
      setErrors(next);
      return;
    }
    setErrors({});
    const d = parsed.data;
    const body = `Hi Nishant,\n\n${d.message}\n\n— ${d.name} (${d.email})`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  const field = (name: Field, label: string, type = "text") => (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm font-medium text-foreground">
        {label}
      </label>
      {name === "message" ? (
        <textarea
          id={name}
          rows={5}
          value={values[name]}
          onChange={(e) => setValues((v) => ({ ...v, [name]: e.target.value }))}
          className="w-full rounded-2xl border border-border bg-card/70 px-4 py-3 text-sm text-foreground outline-none transition-shadow focus:border-brand-violet focus:shadow-[var(--shadow-soft)]"
        />
      ) : (
        <input
          id={name}
          type={type}
          value={values[name]}
          onChange={(e) => setValues((v) => ({ ...v, [name]: e.target.value }))}
          className="w-full rounded-2xl border border-border bg-card/70 px-4 py-3 text-sm text-foreground outline-none transition-shadow focus:border-brand-violet focus:shadow-[var(--shadow-soft)]"
        />
      )}
      {errors[name] && <p className="mt-1.5 text-xs text-destructive">{errors[name]}</p>}
    </div>
  );

  return (
    <Section id="contact">
      <SectionHeading
        eyebrow="Contact"
        title="Let's build something together"
        subtitle="Open to internships, full-time roles and interesting collaborations."
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <GlassCard className="h-full p-7">
            <h3 className="font-display text-lg font-bold text-foreground">Reach me directly</h3>
            <ul className="mt-6 space-y-3">
              {RAIL.map((item) => {
                const content = (
                  <span className="flex items-center gap-3 rounded-2xl px-3 py-3 text-sm text-foreground/85 transition-colors hover:bg-accent">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--gradient-soft)] text-brand-violet">
                      <item.icon className="h-4 w-4" aria-hidden />
                    </span>
                    {item.label}
                  </span>
                );
                return (
                  <li key={item.label}>
                    {item.href ? (
                      <a
                        href={item.href}
                        {...(item.href.startsWith("http")
                          ? { target: "_blank", rel: "noreferrer noopener" }
                          : {})}
                      >
                        {content}
                      </a>
                    ) : (
                      content
                    )}
                  </li>
                );
              })}
            </ul>
          </GlassCard>
        </Reveal>

        <Reveal delay={0.1}>
          <GlassCard className="p-7 sm:p-9">
            <form onSubmit={submit} noValidate className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                {field("name", "Name")}
                {field("email", "Email", "email")}
              </div>
              {field("subject", "Subject")}
              {field("message", "Message")}
              <MagneticButton type="submit" className="w-full sm:w-auto">
                <motion.span
                  key={sent ? "sent" : "idle"}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="inline-flex items-center gap-2"
                >
                  {sent ? <Check className="h-4 w-4" aria-hidden /> : <Send className="h-4 w-4" aria-hidden />}
                  {sent ? "Draft opened" : "Send message"}
                </motion.span>
              </MagneticButton>
              <p className="text-xs text-muted-foreground">
                Submitting opens a prefilled draft in your mail client addressed to {EMAIL}.
              </p>
            </form>
          </GlassCard>
        </Reveal>
      </div>
    </Section>
  );
}
