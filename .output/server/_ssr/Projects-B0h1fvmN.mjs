import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { a as Section, i as Reveal, o as SectionHeading, s as TiltCard } from "./primitives-BqT_aJ0J.mjs";
import { d as PROJECTS } from "./portfolio-data-Bml8V9iL.mjs";
import { f as Github, m as ExternalLink } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Projects-B0h1fvmN.js
var import_jsx_runtime = require_jsx_runtime();
function Projects() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
		id: "projects",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
			eyebrow: "Projects",
			title: "Things I've designed, built and deployed",
			subtitle: "Each one started as a problem I wanted solved, then turned into a shipped product."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-8 lg:grid-cols-3",
			children: PROJECTS.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
				delay: i * .12,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TiltCard, {
					className: "h-full",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "group relative h-full overflow-hidden rounded-3xl p-[1.5px]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inset-0 rounded-3xl bg-brand-gradient opacity-45 transition-opacity duration-500 group-hover:opacity-100" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "glass-strong relative flex h-full flex-col overflow-hidden rounded-3xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative overflow-hidden",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: p.image,
									alt: p.alt,
									loading: "lazy",
									width: 1024,
									height: 640,
									className: "h-48 w-full object-cover transition-transform duration-700 group-hover:scale-105"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inset-0 bg-[var(--gradient-soft)] opacity-60" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-1 flex-col p-7",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-display text-2xl font-bold text-foreground",
										children: p.name
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-sm font-medium text-brand-violet",
										children: p.tagline
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-4 flex-1 text-sm leading-relaxed text-muted-foreground",
										children: p.description
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
										className: "mt-5 flex flex-wrap gap-2",
										children: p.tech.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
											className: "rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground",
											children: t
										}, t))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-6 flex gap-3",
										children: [p.demo && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: p.demo,
											target: "_blank",
											rel: "noreferrer noopener",
											className: "inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-brand-gradient px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, {
												className: "h-4 w-4",
												"aria-hidden": true
											}), "Live Demo"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: p.repo,
											target: "_blank",
											rel: "noreferrer noopener",
											"aria-label": `${p.name} source on GitHub`,
											className: "inline-flex items-center justify-center gap-2 rounded-full border border-border px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-accent",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Github, {
												className: "h-4 w-4",
												"aria-hidden": true
											}), "Code"]
										})]
									})
								]
							})]
						})]
					})
				})
			}, p.name))
		})]
	});
}
//#endregion
export { Projects };
