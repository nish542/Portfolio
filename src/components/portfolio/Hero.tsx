import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, Download, Mail, Rocket, MapPin } from "lucide-react";
import { MagneticButton, Typewriter } from "./primitives";
import { ParticleField } from "./Background";
import { ROLES, RESUME_URL, LOCATION } from "@/lib/portfolio-data";

const ORBIT = [
  { label: "React", ring: 0, angle: 0 },
  { label: "TS", ring: 0, angle: 120 },
  { label: "Node", ring: 0, angle: 240 },
  { label: "Py", ring: 1, angle: 60 },
  { label: "AWS", ring: 1, angle: 180 },
  { label: "DB", ring: 1, angle: 300 },
];

export function Hero() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (reduced) return;
    const onMove = (e: MouseEvent) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      setParallax({ x: (e.clientX - cx) / 45, y: (e.clientY - cy) / 45 });
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [reduced]);

  return (
    <section
      id="hero"
      ref={ref}
      className="relative flex min-h-screen items-center overflow-hidden px-5 pt-28 pb-16 sm:px-8"
    >
      <ParticleField className="absolute inset-0 h-full w-full opacity-70" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-brand-violet"
          >
            <MapPin className="h-3.5 w-3.5" aria-hidden />
            {LOCATION}
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08 }}
            className="mt-6 text-5xl font-bold leading-[1.02] tracking-tight text-foreground sm:text-6xl lg:text-7xl"
          >
            Nishant <span className="shimmer-text">Anand</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18 }}
            className="mt-5 font-display text-xl font-semibold sm:text-2xl"
          >
            <Typewriter words={ROLES} />
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.28 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            I build fast, thoughtful web products — full stack interfaces backed by clean APIs and a
            healthy obsession with AI/ML. Currently a CS undergrad at BMSCE, previously a graduate
            intern at Zeta.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.38 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <MagneticButton href="#projects">
              <Rocket className="h-4 w-4" aria-hidden />
              View Projects
            </MagneticButton>
            <MagneticButton href={RESUME_URL} download variant="ghost">
              <Download className="h-4 w-4" aria-hidden />
              Download Resume
            </MagneticButton>
            <MagneticButton href="#contact" variant="ghost">
              <Mail className="h-4 w-4" aria-hidden />
              Contact
            </MagneticButton>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          style={{ transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0)` }}
          className="relative mx-auto hidden aspect-square w-full max-w-md lg:block"
        >
          <div className="absolute inset-8 animate-blob bg-[var(--gradient-soft)] blur-2xl" />
          <div className="glass-strong absolute inset-16 flex items-center justify-center rounded-full animate-glow-pulse">
            <span className="font-display text-4xl font-bold text-gradient">NA</span>
          </div>
          {[0, 1].map((ring) => (
            <motion.div
              key={ring}
              className="absolute rounded-full border border-brand-blue/20"
              style={{ inset: ring === 0 ? "3rem" : "0rem" }}
              animate={reduced ? undefined : { rotate: ring === 0 ? 360 : -360 }}
              transition={{ duration: ring === 0 ? 28 : 40, repeat: Infinity, ease: "linear" }}
            >
              {ORBIT.filter((o) => o.ring === ring).map((o) => (
                <div
                  key={o.label}
                  className="absolute left-1/2 top-1/2 h-0 w-0"
                  style={{ transform: `rotate(${o.angle}deg) translateY(-${ring === 0 ? 8.5 : 12}rem)` }}
                >
                  <div
                    className="glass flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl text-xs font-semibold text-brand-violet"
                    style={{ transform: `translate(-50%, -50%) rotate(${ring === 0 ? -o.angle : -o.angle}deg)` }}
                  >
                    {o.label}
                  </div>
                </div>
              ))}
            </motion.div>
          ))}
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to about section"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground"
        animate={reduced ? undefined : { y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ArrowDown className="h-5 w-5" />
      </motion.a>
    </section>
  );
}
