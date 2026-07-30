import { a as __toESM } from "../_runtime.mjs";
import { a as useScroll, i as useMotionValue, n as useReducedMotion, r as useSpring, s as AnimatePresence } from "../_libs/framer-motion.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { t as motion } from "../_libs/motion.mjs";
import { a as Section, c as Typewriter, i as Reveal, l as cn, n as GlassCard, o as SectionHeading, r as MagneticButton, t as CountUp } from "./primitives-BqT_aJ0J.mjs";
import { c as LOCATION, d as RESUME_URL, f as ROLES, g as SUMMARY, h as STATS, l as NAV_LINKS } from "./portfolio-data-Be0SMbXn.mjs";
import { a as Rocket, c as Mail, h as Download, o as Menu, s as MapPin, t as X, x as ArrowDown } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-D9ao8XSH.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Nav() {
	const [active, setActive] = (0, import_react.useState)("hero");
	const [scrolled, setScrolled] = (0, import_react.useState)(false);
	const [open, setOpen] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const onScroll = () => setScrolled(window.scrollY > 24);
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		const ids = ["hero", ...NAV_LINKS.map((l) => l.id)];
		const observer = new IntersectionObserver((entries) => {
			const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
			if (visible) setActive(visible.target.id);
		}, {
			rootMargin: "-45% 0px -45% 0px",
			threshold: [
				0,
				.25,
				.5,
				1
			]
		});
		ids.forEach((id) => {
			const el = document.getElementById(id);
			if (el) observer.observe(el);
		});
		return () => {
			window.removeEventListener("scroll", onScroll);
			observer.disconnect();
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "fixed inset-x-0 top-0 z-40 flex justify-center px-4 pt-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
			"aria-label": "Primary",
			className: cn("flex w-full max-w-5xl items-center justify-between rounded-full px-4 py-2.5 transition-all duration-500", scrolled ? "glass-strong" : "glass"),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: "#hero",
					className: "ml-2 font-display text-base font-bold tracking-tight",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-gradient",
						children: "NA"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "ml-2 hidden text-foreground sm:inline",
						children: "Nishant Anand"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "hidden items-center gap-1 lg:flex",
					children: NAV_LINKS.map((link) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: `#${link.id}`,
						className: cn("relative rounded-full px-3 py-2 text-sm font-medium transition-colors", active === link.id ? "text-brand-violet" : "text-muted-foreground hover:text-foreground"),
						children: [active === link.id && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
							layoutId: "nav-pill",
							className: "absolute inset-0 -z-10 rounded-full bg-accent",
							transition: {
								type: "spring",
								stiffness: 340,
								damping: 30
							}
						}), link.label]
					}) }, link.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: RESUME_URL,
						download: true,
						className: "hidden items-center gap-2 rounded-full bg-brand-gradient px-4 py-2 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-soft)] transition-transform hover:scale-105 sm:inline-flex",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
							className: "h-4 w-4",
							"aria-hidden": true
						}), "Resume"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setOpen((o) => !o),
						"aria-label": open ? "Close menu" : "Open menu",
						"aria-expanded": open,
						className: "rounded-full p-2 text-foreground lg:hidden",
						children: open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "h-5 w-5" })
					})]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
			initial: {
				opacity: 0,
				y: -12
			},
			animate: {
				opacity: 1,
				y: 0
			},
			exit: {
				opacity: 0,
				y: -12
			},
			className: "glass-strong absolute inset-x-4 top-20 rounded-3xl p-4 lg:hidden",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "grid grid-cols-2 gap-2",
				children: NAV_LINKS.map((link) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: `#${link.id}`,
					onClick: () => setOpen(false),
					className: "block rounded-2xl px-4 py-3 text-sm font-medium text-foreground hover:bg-accent",
					children: link.label
				}) }, link.id))
			})
		}) })]
	});
}
function AuroraBackground() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"aria-hidden": true,
		className: "pointer-events-none fixed inset-0 -z-10 overflow-hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-background" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -left-40 top-[-10%] h-[46rem] w-[46rem] animate-aurora rounded-full bg-brand-blue/20 blur-[120px]" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute right-[-15%] top-[15%] h-[40rem] w-[40rem] animate-aurora rounded-full bg-brand-violet/18 blur-[130px] [animation-delay:-8s]" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-[-10%] left-[25%] h-[38rem] w-[38rem] animate-aurora rounded-full bg-brand-cyan/20 blur-[120px] [animation-delay:-16s]" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,transparent,color-mix(in_oklab,white_55%,transparent))]" })
		]
	});
}
function ParticleField({ className }) {
	const ref = (0, import_react.useRef)(null);
	const reduced = useReducedMotion();
	(0, import_react.useEffect)(() => {
		const canvas = ref.current;
		if (!canvas) return;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		let raf = 0;
		let w = 0;
		let h = 0;
		const dpr = Math.min(window.devicePixelRatio || 1, 2);
		const colors = [
			"59,130,246",
			"139,92,246",
			"34,211,238"
		];
		let dots = [];
		const resize = () => {
			const rect = canvas.getBoundingClientRect();
			w = rect.width;
			h = rect.height;
			canvas.width = w * dpr;
			canvas.height = h * dpr;
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
			const count = Math.min(90, Math.round(w * h / 16e3));
			dots = Array.from({ length: count }, () => ({
				x: Math.random() * w,
				y: Math.random() * h,
				vx: (Math.random() - .5) * .25,
				vy: (Math.random() - .5) * .25,
				r: Math.random() * 2 + 1,
				c: colors[Math.floor(Math.random() * colors.length)]
			}));
		};
		const draw = () => {
			ctx.clearRect(0, 0, w, h);
			for (let i = 0; i < dots.length; i++) {
				const d = dots[i];
				if (!reduced) {
					d.x += d.vx;
					d.y += d.vy;
					if (d.x < 0 || d.x > w) d.vx *= -1;
					if (d.y < 0 || d.y > h) d.vy *= -1;
				}
				ctx.beginPath();
				ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
				ctx.fillStyle = `rgba(${d.c},0.45)`;
				ctx.fill();
				for (let j = i + 1; j < dots.length; j++) {
					const o = dots[j];
					const dist = Math.hypot(d.x - o.x, d.y - o.y);
					if (dist < 110) {
						ctx.beginPath();
						ctx.moveTo(d.x, d.y);
						ctx.lineTo(o.x, o.y);
						ctx.strokeStyle = `rgba(${d.c},${.11 * (1 - dist / 110)})`;
						ctx.lineWidth = 1;
						ctx.stroke();
					}
				}
			}
			raf = requestAnimationFrame(draw);
		};
		resize();
		window.addEventListener("resize", resize);
		raf = requestAnimationFrame(draw);
		return () => {
			cancelAnimationFrame(raf);
			window.removeEventListener("resize", resize);
		};
	}, [reduced]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
		ref,
		"aria-hidden": true,
		className
	});
}
var ORBIT = [
	{
		label: "React",
		ring: 0,
		angle: 0
	},
	{
		label: "TS",
		ring: 0,
		angle: 120
	},
	{
		label: "Node",
		ring: 0,
		angle: 240
	},
	{
		label: "Py",
		ring: 1,
		angle: 60
	},
	{
		label: "AWS",
		ring: 1,
		angle: 180
	},
	{
		label: "DB",
		ring: 1,
		angle: 300
	}
];
function Hero() {
	const reduced = useReducedMotion();
	const ref = (0, import_react.useRef)(null);
	const [parallax, setParallax] = (0, import_react.useState)({
		x: 0,
		y: 0
	});
	(0, import_react.useEffect)(() => {
		if (reduced) return;
		const onMove = (e) => {
			const cx = window.innerWidth / 2;
			const cy = window.innerHeight / 2;
			setParallax({
				x: (e.clientX - cx) / 45,
				y: (e.clientY - cy) / 45
			});
		};
		window.addEventListener("mousemove", onMove);
		return () => window.removeEventListener("mousemove", onMove);
	}, [reduced]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "hero",
		ref,
		className: "relative flex min-h-screen items-center overflow-hidden px-5 pt-28 pb-16 sm:px-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ParticleField, { className: "absolute inset-0 h-full w-full opacity-70" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.15fr_1fr]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.span, {
						initial: {
							opacity: 0,
							y: 16
						},
						animate: {
							opacity: 1,
							y: 0
						},
						transition: { duration: .6 },
						className: "glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-brand-violet",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {
							className: "h-3.5 w-3.5",
							"aria-hidden": true
						}), LOCATION]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.h1, {
						initial: {
							opacity: 0,
							y: 26
						},
						animate: {
							opacity: 1,
							y: 0
						},
						transition: {
							duration: .75,
							delay: .08
						},
						className: "mt-6 text-5xl font-bold leading-[1.02] tracking-tight text-foreground sm:text-6xl lg:text-7xl",
						children: ["Nishant ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "shimmer-text",
							children: "Anand"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.p, {
						initial: {
							opacity: 0,
							y: 22
						},
						animate: {
							opacity: 1,
							y: 0
						},
						transition: {
							duration: .7,
							delay: .18
						},
						className: "mt-5 font-display text-xl font-semibold sm:text-2xl",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typewriter, { words: ROLES })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.p, {
						initial: {
							opacity: 0,
							y: 22
						},
						animate: {
							opacity: 1,
							y: 0
						},
						transition: {
							duration: .7,
							delay: .28
						},
						className: "mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg",
						children: "I build fast, thoughtful web products — full stack interfaces backed by clean APIs and a healthy obsession with AI/ML. Currently a CS undergrad at BMSCE, previously a graduate intern at Zeta."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
						initial: {
							opacity: 0,
							y: 22
						},
						animate: {
							opacity: 1,
							y: 0
						},
						transition: {
							duration: .7,
							delay: .38
						},
						className: "mt-9 flex flex-wrap gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(MagneticButton, {
								href: "#projects",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Rocket, {
									className: "h-4 w-4",
									"aria-hidden": true
								}), "View Projects"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(MagneticButton, {
								href: RESUME_URL,
								download: true,
								variant: "ghost",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
									className: "h-4 w-4",
									"aria-hidden": true
								}), "Download Resume"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(MagneticButton, {
								href: "#contact",
								variant: "ghost",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
									className: "h-4 w-4",
									"aria-hidden": true
								}), "Contact"]
							})
						]
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
					initial: {
						opacity: 0,
						scale: .9
					},
					animate: {
						opacity: 1,
						scale: 1
					},
					transition: {
						duration: .9,
						delay: .2
					},
					style: { transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0)` },
					className: "relative mx-auto hidden aspect-square w-full max-w-md lg:block",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-8 animate-blob bg-[var(--gradient-soft)] blur-2xl" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "glass-strong absolute inset-16 flex items-center justify-center rounded-full animate-glow-pulse",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-display text-4xl font-bold text-gradient",
								children: "NA"
							})
						}),
						[0, 1].map((ring) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
							className: "absolute rounded-full border border-brand-blue/20",
							style: { inset: ring === 0 ? "3rem" : "0rem" },
							animate: reduced ? void 0 : { rotate: ring === 0 ? 360 : -360 },
							transition: {
								duration: ring === 0 ? 28 : 40,
								repeat: Infinity,
								ease: "linear"
							},
							children: ORBIT.filter((o) => o.ring === ring).map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute left-1/2 top-1/2 h-0 w-0",
								style: { transform: `rotate(${o.angle}deg) translateY(-${ring === 0 ? 8.5 : 12}rem)` },
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "glass flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl text-xs font-semibold text-brand-violet",
									style: { transform: `translate(-50%, -50%) rotate(${ring === 0 ? -o.angle : -o.angle}deg)` },
									children: o.label
								})
							}, o.label))
						}, ring))
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.a, {
				href: "#about",
				"aria-label": "Scroll to about section",
				className: "absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground",
				animate: reduced ? void 0 : { y: [
					0,
					10,
					0
				] },
				transition: {
					duration: 2,
					repeat: Infinity
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDown, { className: "h-5 w-5" })
			})
		]
	});
}
function About() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
		id: "about",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
				eyebrow: "About",
				title: "Engineer by training, builder by instinct",
				subtitle: "A quick snapshot of who I am and what the numbers look like."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GlassCard, {
				className: "p-8 sm:p-10",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-lg leading-relaxed text-foreground/90",
					children: SUMMARY
				})
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3",
				children: STATS.map((stat, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
					delay: i * .07,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, {
						className: "group h-full p-7",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-display text-4xl font-bold text-gradient",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CountUp, {
									value: stat.value,
									decimals: stat.decimals,
									suffix: stat.suffix
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm font-medium text-muted-foreground",
								children: stat.label
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-5 h-1 w-14 rounded-full bg-brand-gradient transition-all duration-500 group-hover:w-full" })
						]
					})
				}, stat.label))
			})
		]
	});
}
function ScrollProgress() {
	const { scrollYProgress } = useScroll();
	const width = useSpring(scrollYProgress, {
		stiffness: 140,
		damping: 26,
		restDelta: .001
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		"aria-hidden": true,
		style: { scaleX: width },
		className: "fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-brand-gradient"
	});
}
function GlowCursor() {
	const x = useMotionValue(-100);
	const y = useMotionValue(-100);
	const sx = useSpring(x, {
		stiffness: 400,
		damping: 32
	});
	const sy = useSpring(y, {
		stiffness: 400,
		damping: 32
	});
	const [enabled, setEnabled] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const fine = window.matchMedia("(pointer: fine)").matches;
		const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		if (!fine || reduced) return;
		setEnabled(true);
		const move = (e) => {
			x.set(e.clientX);
			y.set(e.clientY);
		};
		window.addEventListener("mousemove", move);
		return () => window.removeEventListener("mousemove", move);
	}, [x, y]);
	if (!enabled) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		"aria-hidden": true,
		style: {
			x: sx,
			y: sy
		},
		className: "pointer-events-none fixed left-0 top-0 z-[60] -ml-1 -mt-1 h-2 w-2 rounded-full bg-brand-violet"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		"aria-hidden": true,
		style: {
			x: sx,
			y: sy
		},
		className: "pointer-events-none fixed left-0 top-0 z-[55] -ml-24 -mt-24 h-48 w-48 rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--brand-blue)_22%,transparent),transparent_70%)] blur-xl"
	})] });
}
var Skills = (0, import_react.lazy)(() => import("./Skills-C2LoVBFY.mjs").then((m) => ({ default: m.Skills })));
var Experience = (0, import_react.lazy)(() => import("./Experience-RHQw0l-a.mjs").then((m) => ({ default: m.Experience })));
var Projects = (0, import_react.lazy)(() => import("./Projects-B0yGb_lP.mjs").then((m) => ({ default: m.Projects })));
var Education = (0, import_react.lazy)(() => import("./Education-CGX6Zr5U.mjs").then((m) => ({ default: m.Education })));
var Achievements = (0, import_react.lazy)(() => import("./Achievements-BU8soch2.mjs").then((m) => ({ default: m.Achievements })));
var TechMarquee = (0, import_react.lazy)(() => import("./TechMarquee-DPdkmxh4.mjs").then((m) => ({ default: m.TechMarquee })));
var GitHubSection = (0, import_react.lazy)(() => import("./GitHubSection-BDprYtZD.mjs").then((m) => ({ default: m.GitHubSection })));
var Contact = (0, import_react.lazy)(() => import("./Contact-DNev7n7K.mjs").then((m) => ({ default: m.Contact })));
var Footer = (0, import_react.lazy)(() => import("./Footer-BR3NMf_j.mjs").then((m) => ({ default: m.Footer })));
function Index() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuroraBackground, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrollProgress, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GlowCursor, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Nav, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(About, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react.Suspense, {
				fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-32" }),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skills, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Experience, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Projects, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TechMarquee, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Education, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Achievements, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GitHubSection, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Contact, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
				]
			})
		] })
	] });
}
//#endregion
export { Index as component };
