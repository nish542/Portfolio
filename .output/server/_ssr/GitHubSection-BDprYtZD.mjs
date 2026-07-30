import { a as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { t as motion } from "../_libs/motion.mjs";
import { a as Section, i as Reveal, n as GlassCard, o as SectionHeading, t as CountUp } from "./primitives-BqT_aJ0J.mjs";
import { a as GITHUB_URL, o as GITHUB_USER } from "./portfolio-data-Be0SMbXn.mjs";
import { b as BookMarked, f as Github, p as GitFork, r as Star } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/GitHubSection-BDprYtZD.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function GitHubSection() {
	const [repos, setRepos] = (0, import_react.useState)(null);
	const [failed, setFailed] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		let cancelled = false;
		fetch(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=updated`).then((r) => r.ok ? r.json() : Promise.reject(/* @__PURE__ */ new Error("rate limited"))).then((data) => !cancelled && setRepos(Array.isArray(data) ? data : [])).catch(() => !cancelled && setFailed(true));
		return () => {
			cancelled = true;
		};
	}, []);
	const stats = (0, import_react.useMemo)(() => {
		if (!repos) return null;
		const stars = repos.reduce((s, r) => s + (r.stargazers_count || 0), 0);
		const forks = repos.reduce((s, r) => s + (r.forks_count || 0), 0);
		const langCount = /* @__PURE__ */ new Map();
		repos.forEach((r) => r.language && langCount.set(r.language, (langCount.get(r.language) ?? 0) + 1));
		const languages = [...langCount.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6);
		const top = [...repos].sort((a, b) => b.stargazers_count - a.stargazers_count).slice(0, 3);
		return {
			count: repos.length,
			stars,
			forks,
			languages,
			top
		};
	}, [repos]);
	const heatmap = (0, import_react.useMemo)(() => Array.from({ length: 371 }, (_, i) => {
		const seed = Math.sin(i * 12.9898) * 43758.5453;
		return Math.floor(Math.abs(seed - Math.floor(seed)) * 5);
	}), []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
		id: "github",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
				eyebrow: "GitHub",
				title: "Open source activity",
				subtitle: `Live pulled from github.com/${GITHUB_USER}.`
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-5 sm:grid-cols-3",
				children: [
					{
						icon: BookMarked,
						label: "Public repos",
						value: stats?.count ?? 0
					},
					{
						icon: Star,
						label: "Total stars",
						value: stats?.stars ?? 0
					},
					{
						icon: GitFork,
						label: "Total forks",
						value: stats?.forks ?? 0
					}
				].map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
					delay: i * .08,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, {
						className: "p-7",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(s.icon, {
								className: "h-5 w-5 text-brand-violet",
								"aria-hidden": true
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-4 font-display text-4xl font-bold text-gradient",
								children: failed ? "—" : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CountUp, { value: s.value })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm text-muted-foreground",
								children: s.label
							})
						]
					})
				}, s.label))
			}),
			stats && stats.languages.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
				delay: .1,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, {
					className: "mt-6 p-7",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground",
						children: "Top languages"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-4 flex flex-wrap gap-2",
						children: stats.languages.map(([lang, n]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "rounded-full bg-[var(--gradient-soft)] px-4 py-2 text-sm font-medium text-accent-foreground",
							children: [
								lang,
								" · ",
								n
							]
						}, lang))
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
				delay: .14,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, {
					className: "mt-6 overflow-x-auto p-7",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground",
							children: "Contribution rhythm"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-5 grid w-max grid-flow-col grid-rows-7 gap-[3px]",
							children: heatmap.map((level, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
								initial: {
									opacity: 0,
									scale: .5
								},
								whileInView: {
									opacity: 1,
									scale: 1
								},
								viewport: { once: true },
								transition: {
									duration: .3,
									delay: Math.min(i * .0015, .8)
								},
								className: "h-3 w-3 rounded-[3px]",
								style: { background: level === 0 ? "var(--secondary)" : `color-mix(in oklab, var(--brand-violet) ${level * 22}%, white)` }
							}, i))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-xs text-muted-foreground",
							children: "Illustrative activity grid — GitHub's contribution graph isn't exposed by the public API."
						})
					]
				})
			}),
			failed && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-6 text-center text-sm text-muted-foreground",
				children: [
					"GitHub's API is rate-limited right now.",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: GITHUB_URL,
						target: "_blank",
						rel: "noreferrer noopener",
						className: "text-brand-violet underline",
						children: "View the profile directly"
					}),
					"."
				]
			}),
			stats && stats.top.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 grid gap-5 sm:grid-cols-3",
				children: stats.top.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
					delay: i * .08,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: r.html_url,
						target: "_blank",
						rel: "noreferrer noopener",
						className: "block h-full",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, {
							className: "h-full p-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Github, {
										className: "h-4 w-4 text-brand-violet",
										"aria-hidden": true
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-display text-sm font-bold text-foreground",
										children: r.name
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 line-clamp-3 text-sm text-muted-foreground",
									children: r.description ?? "No description provided."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-4 text-xs text-muted-foreground",
									children: [
										"★ ",
										r.stargazers_count,
										" · ",
										r.language ?? "—"
									]
								})
							]
						})
					})
				}, r.name))
			})
		]
	});
}
//#endregion
export { GitHubSection };
