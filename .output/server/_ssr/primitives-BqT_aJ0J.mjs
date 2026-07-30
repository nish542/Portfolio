import { a as __toESM } from "../_runtime.mjs";
import { c as performance_default, i as useMotionValue, n as useReducedMotion, r as useSpring, t as useInView } from "../_libs/framer-motion.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { t as motion } from "../_libs/motion.mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/primitives-BqT_aJ0J.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
function Reveal({ children, delay = 0, y = 24, className }) {
	const reduced = useReducedMotion();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		className,
		initial: reduced ? false : {
			opacity: 0,
			y
		},
		whileInView: {
			opacity: 1,
			y: 0
		},
		viewport: {
			once: true,
			margin: "-80px"
		},
		transition: {
			duration: .65,
			delay,
			ease: [
				.22,
				1,
				.36,
				1
			]
		},
		children
	});
}
function GlassCard({ children, className, hoverGlow = true }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("glass rounded-3xl transition-all duration-500", hoverGlow && "hover:-translate-y-1 hover:shadow-[var(--shadow-glow)]", className),
		children
	});
}
function TiltCard({ children, className }) {
	const reduced = useReducedMotion();
	const ref = (0, import_react.useRef)(null);
	const rx = useSpring(useMotionValue(0), {
		stiffness: 180,
		damping: 18
	});
	const ry = useSpring(useMotionValue(0), {
		stiffness: 180,
		damping: 18
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		ref,
		style: {
			rotateX: rx,
			rotateY: ry,
			transformPerspective: 1e3
		},
		onMouseMove: (e) => {
			if (reduced || !ref.current) return;
			const r = ref.current.getBoundingClientRect();
			const px = (e.clientX - r.left) / r.width - .5;
			const py = (e.clientY - r.top) / r.height - .5;
			ry.set(px * 12);
			rx.set(-py * 12);
		},
		onMouseLeave: () => {
			rx.set(0);
			ry.set(0);
		},
		className: cn("will-change-transform", className),
		children
	});
}
function MagneticButton({ children, className, href, onClick, variant = "solid", download, type = "button", ariaLabel }) {
	const reduced = useReducedMotion();
	const ref = (0, import_react.useRef)(null);
	const x = useSpring(useMotionValue(0), {
		stiffness: 220,
		damping: 16
	});
	const y = useSpring(useMotionValue(0), {
		stiffness: 220,
		damping: 16
	});
	const base = cn("relative inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold tracking-tight transition-colors duration-300", variant === "solid" ? "bg-brand-gradient text-primary-foreground shadow-[var(--shadow-glow)]" : "glass text-foreground hover:text-brand-violet", className);
	const inner = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "relative z-10 inline-flex items-center gap-2",
		children
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		ref,
		style: {
			x,
			y
		},
		className: "inline-block",
		onMouseMove: (e) => {
			if (reduced || !ref.current) return;
			const r = ref.current.getBoundingClientRect();
			x.set((e.clientX - (r.left + r.width / 2)) * .28);
			y.set((e.clientY - (r.top + r.height / 2)) * .32);
		},
		onMouseLeave: () => {
			x.set(0);
			y.set(0);
		},
		whileHover: reduced ? void 0 : { scale: 1.04 },
		whileTap: reduced ? void 0 : { scale: .97 },
		children: href ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
			href,
			"aria-label": ariaLabel,
			className: base,
			...download ? { download: "" } : {},
			...href.startsWith("http") ? {
				target: "_blank",
				rel: "noreferrer noopener"
			} : {},
			children: inner
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type,
			onClick,
			"aria-label": ariaLabel,
			className: base,
			children: inner
		})
	});
}
function Typewriter({ words, className }) {
	const reduced = useReducedMotion();
	const [index, setIndex] = (0, import_react.useState)(0);
	const [text, setText] = (0, import_react.useState)("");
	const [deleting, setDeleting] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (reduced) {
			setText(words[0]);
			return;
		}
		const current = words[index % words.length];
		const done = !deleting && text === current;
		const cleared = deleting && text === "";
		const t = setTimeout(() => {
			if (done) setDeleting(true);
			else if (cleared) {
				setDeleting(false);
				setIndex((i) => i + 1);
			} else setText(deleting ? current.slice(0, text.length - 1) : current.slice(0, text.length + 1));
		}, done ? 1500 : cleared ? 260 : deleting ? 38 : 72);
		return () => clearTimeout(t);
	}, [
		text,
		deleting,
		index,
		words,
		reduced
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-gradient",
			children: text
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ml-1 inline-block h-[1em] w-[2px] translate-y-[0.12em] bg-brand-violet align-middle animate-pulse" })]
	});
}
function CountUp({ value, decimals = 0, suffix = "", duration = 1600, className }) {
	const ref = (0, import_react.useRef)(null);
	const inView = useInView(ref, {
		once: true,
		margin: "-60px"
	});
	const reduced = useReducedMotion();
	const [display, setDisplay] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		if (!inView) return;
		if (reduced) {
			setDisplay(value);
			return;
		}
		let raf = 0;
		const start = performance_default.now();
		const tick = (now) => {
			const p = Math.min((now - start) / duration, 1);
			setDisplay(value * (1 - Math.pow(1 - p, 3)));
			if (p < 1) raf = requestAnimationFrame(tick);
		};
		raf = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(raf);
	}, [
		inView,
		value,
		duration,
		reduced
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		ref,
		className,
		children: [display.toFixed(decimals), suffix]
	});
}
function SectionHeading({ eyebrow, title, subtitle, align = "center" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
		className: cn("mb-14", align === "center" ? "text-center" : "text-left"),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "glass inline-flex items-center rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-brand-violet",
				children: eyebrow
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-5 text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl",
				children: title
			}),
			subtitle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: cn("mt-4 text-base text-muted-foreground", align === "center" ? "mx-auto max-w-2xl" : "max-w-2xl"),
				children: subtitle
			})
		]
	});
}
function Section({ id, children, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id,
		className: cn("relative mx-auto w-full max-w-6xl px-5 py-24 sm:px-8", className),
		children
	});
}
//#endregion
export { Section as a, Typewriter as c, Reveal as i, cn as l, GlassCard as n, SectionHeading as o, MagneticButton as r, TiltCard as s, CountUp as t };
