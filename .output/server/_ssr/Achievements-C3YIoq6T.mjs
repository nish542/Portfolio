import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { t as motion } from "../_libs/motion.mjs";
import { a as Section, i as Reveal, n as GlassCard, o as SectionHeading } from "./primitives-BqT_aJ0J.mjs";
import { t as ACHIEVEMENTS } from "./portfolio-data-Byxck0PQ.mjs";
import { n as Trophy } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Achievements-C3YIoq6T.js
var import_jsx_runtime = require_jsx_runtime();
function Achievements() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
		id: "achievements",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
			eyebrow: "Achievements",
			title: "Wins worth mentioning",
			subtitle: "Competitions, consistency and the habits behind them."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-5 sm:grid-cols-2",
			children: ACHIEVEMENTS.map((a, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
				delay: i * .09,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, {
					className: "group h-full p-7",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
							whileHover: {
								rotate: 12,
								scale: 1.1
							},
							className: "mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-gradient text-primary-foreground shadow-[var(--shadow-glow)]",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, {
								className: "h-5 w-5",
								"aria-hidden": true
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-lg font-bold text-foreground",
							children: a.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm leading-relaxed text-muted-foreground",
							children: a.detail
						})
					]
				})
			}, a.title))
		})]
	});
}
//#endregion
export { Achievements };
