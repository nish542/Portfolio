import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { t as motion } from "../_libs/motion.mjs";
import { a as GITHUB_URL, c as LINKEDIN_URL, r as EMAIL } from "./portfolio-data-Bml8V9iL.mjs";
import { c as Mail, f as Github, l as Linkedin, u as Heart } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Footer-xdLWQEiA.js
var import_jsx_runtime = require_jsx_runtime();
var SOCIALS = [
	{
		icon: Github,
		href: GITHUB_URL,
		label: "GitHub"
	},
	{
		icon: Linkedin,
		href: LINKEDIN_URL,
		label: "LinkedIn"
	},
	{
		icon: Mail,
		href: `mailto:${EMAIL}`,
		label: "Email"
	}
];
function Footer() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
		className: "relative mx-auto w-full max-w-6xl px-5 pb-12 pt-6 sm:px-8",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "glass flex flex-col items-center gap-6 rounded-3xl px-6 py-10 text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex gap-3",
					children: SOCIALS.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.a, {
						href: s.href,
						"aria-label": s.label,
						target: s.href.startsWith("http") ? "_blank" : void 0,
						rel: "noreferrer noopener",
						whileHover: {
							y: -5,
							scale: 1.1
						},
						transition: {
							type: "spring",
							stiffness: 320,
							damping: 16
						},
						className: "flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--gradient-soft)] text-brand-violet",
						style: { animationDelay: `${i * .2}s` },
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(s.icon, {
							className: "h-5 w-5",
							"aria-hidden": true
						})
					}, s.label))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "flex items-center gap-1.5 text-sm text-muted-foreground",
					children: [
						"Built with",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, {
							className: "h-4 w-4 animate-pulse text-brand-violet",
							"aria-hidden": true
						}),
						"by Nishant Anand"
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs text-muted-foreground",
					children: [
						"© ",
						(/* @__PURE__ */ new Date()).getFullYear(),
						" Nishant Anand · Bengaluru, India"
					]
				})
			]
		})
	});
}
//#endregion
export { Footer };
