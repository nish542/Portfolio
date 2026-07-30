import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { _ as TECH_MARQUEE_BOTTOM, v as TECH_MARQUEE_TOP } from "./portfolio-data-Be0SMbXn.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/TechMarquee-DPdkmxh4.js
var import_jsx_runtime = require_jsx_runtime();
function Row({ items, reverse }) {
	const doubled = [...items, ...items];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex w-max gap-4",
		style: { animation: `${reverse ? "marquee-rev" : "marquee"} 38s linear infinite` },
		children: doubled.map((t, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "glass rounded-2xl px-6 py-3 font-display text-sm font-semibold text-foreground/80",
			children: t
		}, `${t}-${i}`))
	});
}
function TechMarquee() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"aria-hidden": true,
		className: "relative overflow-hidden py-10",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-4 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, { items: TECH_MARQUEE_TOP }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
				items: TECH_MARQUEE_BOTTOM,
				reverse: true
			})]
		})
	});
}
//#endregion
export { TechMarquee };
