import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { a as Section, i as Reveal, n as GlassCard, o as SectionHeading } from "./primitives-BqT_aJ0J.mjs";
import { n as EDUCATION } from "./portfolio-data-Byxck0PQ.mjs";
import { d as GraduationCap } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Education-xOX7q3pr.js
var import_jsx_runtime = require_jsx_runtime();
function Education() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
		id: "education",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
			eyebrow: "Education",
			title: "Academic foundation",
			subtitle: "Consistent results from school through engineering."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative pl-8 sm:pl-12",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute left-2 top-2 h-[calc(100%-1rem)] w-[2px] rounded-full bg-brand-gradient opacity-60 sm:left-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-6",
				children: EDUCATION.map((e, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
					delay: i * .1,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute -left-[1.65rem] top-8 h-5 w-5 rounded-full bg-brand-gradient shadow-[var(--shadow-soft)] sm:-left-[2.4rem]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, {
							className: "flex flex-wrap items-center justify-between gap-4 p-7",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--gradient-soft)] text-brand-violet",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, {
										className: "h-5 w-5",
										"aria-hidden": true
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-lg font-bold text-foreground",
									children: e.school
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-sm text-muted-foreground",
									children: [
										e.detail,
										" · ",
										e.period
									]
								})] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded-full bg-secondary px-4 py-2 font-display text-sm font-bold text-gradient",
								children: e.score
							})]
						})]
					})
				}, e.school))
			})]
		})]
	});
}
//#endregion
export { Education };
