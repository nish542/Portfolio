import { a as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { t as motion } from "../_libs/motion.mjs";
import { a as Section, i as Reveal, l as cn, n as GlassCard, o as SectionHeading } from "./primitives-BqT_aJ0J.mjs";
import { m as SKILL_CATEGORIES, p as SKILLS } from "./portfolio-data-Be0SMbXn.mjs";
import { g as CodeXml } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Skills-C2LoVBFY.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Skills() {
	const [filter, setFilter] = (0, import_react.useState)("All");
	const visible = filter === "All" ? SKILLS : SKILLS.filter((s) => s.category === filter);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
		id: "skills",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
				eyebrow: "Skills",
				title: "The toolkit I build with",
				subtitle: "Filter by discipline — proficiency bars reflect how often I reach for each tool."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
				className: "mb-10 flex flex-wrap justify-center gap-2",
				children: ["All", ...SKILL_CATEGORIES].map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setFilter(cat),
					className: cn("rounded-full px-4 py-2 text-sm font-medium transition-all duration-300", filter === cat ? "bg-brand-gradient text-primary-foreground shadow-[var(--shadow-soft)]" : "glass text-muted-foreground hover:text-brand-violet"),
					children: cat
				}, cat))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				layout: true,
				className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
				children: visible.map((skill, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
					layout: true,
					initial: {
						opacity: 0,
						y: 18
					},
					animate: {
						opacity: 1,
						y: 0
					},
					transition: {
						duration: .4,
						delay: Math.min(i * .03, .3)
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, {
						className: "h-full p-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--gradient-soft)] text-brand-violet",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeXml, {
											className: "h-4 w-4",
											"aria-hidden": true
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-display text-sm font-semibold text-foreground",
										children: skill.name
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs font-semibold text-muted-foreground",
									children: [skill.level, "%"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-4 h-2 overflow-hidden rounded-full bg-secondary",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
									className: "h-full rounded-full bg-brand-gradient",
									initial: { width: 0 },
									whileInView: { width: `${skill.level}%` },
									viewport: { once: true },
									transition: {
										duration: 1,
										ease: [
											.22,
											1,
											.36,
											1
										]
									}
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-xs uppercase tracking-wider text-muted-foreground",
								children: skill.category
							})
						]
					})
				}, skill.name))
			})
		]
	});
}
//#endregion
export { Skills };
