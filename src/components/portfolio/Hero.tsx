import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, BriefcaseBusiness, Code2, Download, Heart, Mail, MapPin, Trophy, GraduationCap, Rocket } from "lucide-react";
import { MagneticButton, Typewriter } from "./primitives";
import { ParticleField } from "./Background";
import { ROLES, RESUME_URL, LOCATION } from "@/lib/portfolio-data";

export function Hero() {
  const reduced = useReducedMotion();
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
    <section id="hero" className="relative flex min-h-screen items-center overflow-hidden px-5 pt-28 pb-16 sm:px-8">
      <ParticleField className="absolute inset-0 h-full w-full opacity-40" />
      <div className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-brand-violet/8 blur-3xl" />
      <div className="pointer-events-none absolute -right-28 top-32 h-96 w-96 rounded-full bg-brand-blue/10 blur-3xl" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[1.05fr_1fr]">
        <div className="relative z-10">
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
            className="mt-6 text-[2.8rem] leading-[1.02] font-bold tracking-tight text-foreground sm:text-4.5xl lg:text-7xl"
          >
            Hi, I&apos;m
            <br />
            <span className="shimmer-text">Nishant Anand</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18 }}
            className="mt-5 font-display text-3xl font-semibold"
          >
            <Typewriter words={ROLES} className="text-brand-blue" />
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.28 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-[1.05rem] sm:leading-9"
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
              View My Work
            </MagneticButton>
            <MagneticButton href={RESUME_URL} download variant="ghost">
              <Download className="h-4 w-4" aria-hidden />
              Download Resume
            </MagneticButton>
            <MagneticButton href="#contact" variant="ghost">
              <Mail className="h-4 w-4" aria-hidden />
              Contact Me
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.46 }}
            className="glass mt-8 grid grid-cols-2 gap-3 rounded-3xl p-4 sm:grid-cols-4 sm:gap-0 sm:p-5"
          >
            {[
              { icon: Code2, value: "3+", label: "Projects" },
              { icon: Trophy, value: "2", label: "Awards" },
              { icon: Heart, value: "300+", label: "Commits" },
              { icon: Rocket, value: "1000+", label: "Hours of Code" },
            ].map((item, i) => (
              <div key={item.label} className="flex items-center gap-3 sm:justify-center">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-violet/10 text-brand-violet">
                  <item.icon className="h-4 w-4" aria-hidden />
                </span>
                <div className={i > 0 ? "sm:border-l sm:border-border/70 sm:pl-4" : ""}>
                  <p className="text-lg font-bold text-foreground">{item.value}</p>
                  <p className="text-xs text-muted-foreground">{item.label}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          style={reduced ? undefined : { transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0)` }}
          className="relative mx-auto mt-4 aspect-[4/5] w-full max-w-[38rem]"
        >
          <motion.div
            className="absolute left-1/2 top-1/2 z-0 h-[92%] w-[92%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-blue/10"
            animate={reduced ? undefined : { scale: [1, 1.04, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
          <div className="absolute left-1/2 top-1/2 z-0 h-[118%] w-[118%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand-blue/12" />
          <div className="absolute left-1/2 top-1/2 z-0 h-[72%] w-[82%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand-violet/14" />

          <div className="absolute inset-0 z-20 flex items-end justify-center">
            <div
              className="absolute left-1/2 top-1/2 aspect-square w-[82%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full bg-[radial-gradient(circle_at_50%_30%,rgba(255,255,255,0.9),rgba(127, 154, 250, 0.2)_70%,rgba(136, 160, 247, 0.08)_100%)] ]"
              style={{ clipPath: "ellipse(75% 90% at 50% 50%)", WebkitClipPath: "ellipse(45% 60% at 50% 50%)",}}
            >
              <img
                src="public/Nishant.png"
                alt="Nishant Anand portrait"
                className="absolute bottom-0 left-1/2 h-[100%] w-auto max-w-none -translate-x-1/2 object-contain drop-shadow-[0_28px_48px_rgba(30,44,95,0.3)]"
                loading="eager"
              />
            </div>
          </div>

          <motion.div
            className="pointer-events-none absolute left-1/2 top-1/2 z-30 hidden h-[108%] w-[108%] -translate-x-1/2 -translate-y-1/2 lg:block"
            animate={reduced ? undefined : { rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          >
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[20.5rem]">
              <motion.div
                className="glass-strong w-56 rounded-3xl p-4"
                animate={reduced ? undefined : { rotate: -360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              >
                <p className="flex items-center gap-2 text-base font-semibold text-foreground">
                  <GraduationCap className="h-4 w-4 text-brand-violet" aria-hidden />
                  CS Undergrad
                </p>
                <p className="mt-1 text-sm text-muted-foreground">BMS College of Engineering</p>
              </motion.div>
            </div>

            <div className="absolute left-1/2 top-1/2 -translate-y-1/2 translate-x-[15rem]">
              <motion.div
                className="glass-strong w-52 rounded-3xl p-4"
                animate={reduced ? undefined : { rotate: -360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              >
                <p className="flex items-center gap-2 text-base font-semibold text-foreground">
                  <BriefcaseBusiness className="h-4 w-4 text-brand-blue" aria-hidden />
                  Graduate Intern
                </p>
                <p className="mt-1 text-sm text-muted-foreground">Zeta</p>
              </motion.div>
            </div>

            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 translate-y-[18.2rem]">
              <motion.div
                className="glass-strong w-60 rounded-3xl p-4"
                animate={reduced ? undefined : { rotate: -360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              >
                <p className="flex items-center gap-2 text-base font-semibold text-foreground">
                  <Heart className="h-4 w-4 text-brand-violet" aria-hidden />
                  Passionate about
                </p>
                <p className="mt-1 text-sm text-muted-foreground">AI · Web · Problem Solving</p>
              </motion.div>
            </div>
          </motion.div>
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
