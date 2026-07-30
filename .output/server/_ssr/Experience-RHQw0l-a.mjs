import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { t as motion } from "../_libs/motion.mjs";
import { a as Section, i as Reveal, n as GlassCard, o as SectionHeading } from "./primitives-BqT_aJ0J.mjs";
import { i as EXPERIENCE } from "./portfolio-data-Be0SMbXn.mjs";
import { s as MapPin, v as CalendarClock, y as Briefcase } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Experience-RHQw0l-a.js
var import_jsx_runtime = require_jsx_runtime();
function Experience() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
		id: "experience",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
			eyebrow: "Experience",
			title: "Where I've shipped real work",
			subtitle: "Industry time spent building, reviewing and deploying alongside senior engineers."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative pl-8 sm:pl-12",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				className: "absolute left-2 top-0 w-[2px] origin-top rounded-full bg-brand-gradient sm:left-4",
				initial: { scaleY: 0 },
				whileInView: { scaleY: 1 },
				viewport: {
					once: true,
					margin: "-100px"
				},
				transition: {
					duration: 1.1,
					ease: "easeOut"
				},
				style: { height: "100%" }
			}), EXPERIENCE.map((job, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
				delay: i * .1,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "absolute -left-[1.65rem] top-8 flex h-5 w-5 items-center justify-center rounded-full bg-brand-gradient shadow-[var(--shadow-glow)] sm:-left-[2.4rem]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2 w-2 rounded-full bg-background" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, {
						className: "p-7 sm:p-9",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--gradient-soft)] text-brand-violet",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Briefcase, {
									className: "h-5 w-5",
									"aria-hidden": true
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "font-display text-xl font-bold text-foreground",
								children: [
									job.role,
									" · ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-gradient",
										children: job.company
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 flex flex-wrap items-center gap-4 text-sm text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarClock, {
										className: "h-4 w-4",
										"aria-hidden": true
									}), job.period]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {
										className: "h-4 w-4",
										"aria-hidden": true
									}), job.location]
								})]
							})] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-6 space-y-3",
							children: job.bullets.map((b, bi) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.li, {
								initial: {
									opacity: 0,
									x: -12
								},
								whileInView: {
									opacity: 1,
									x: 0
								},
								viewport: { once: true },
								transition: {
									duration: .5,
									delay: bi * .08
								},
								className: "flex gap-3 text-sm leading-relaxed text-foreground/85",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-gradient" }), b]
							}, b))
						})]
					})]
				})
			}, job.company))]
		})]
	});
}
//#endregion
export { Experience };
