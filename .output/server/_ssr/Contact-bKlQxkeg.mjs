import { a as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { t as motion } from "../_libs/motion.mjs";
import { a as Section, i as Reveal, n as GlassCard, o as SectionHeading, r as MagneticButton } from "./primitives-BqT_aJ0J.mjs";
import { a as GITHUB_URL, c as LINKEDIN_URL, l as LOCATION, r as EMAIL, s as LEETCODE_URL } from "./portfolio-data-Bml8V9iL.mjs";
import { c as Mail, f as Github, g as Code, i as Send, l as Linkedin, s as MapPin, v as Check } from "../_libs/lucide-react.mjs";
import { n as stringType, t as objectType } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Contact-bKlQxkeg.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var schema = objectType({
	name: stringType().trim().min(2, "Please enter your name").max(100, "Name is too long"),
	email: stringType().trim().email("Enter a valid email address").max(255),
	subject: stringType().trim().min(3, "Add a short subject").max(150),
	message: stringType().trim().min(10, "Tell me a little more (10+ characters)").max(2e3)
});
var RAIL = [
	{
		icon: Mail,
		label: EMAIL,
		href: `mailto:${EMAIL}`
	},
	{
		icon: Linkedin,
		label: "LinkedIn",
		href: LINKEDIN_URL
	},
	{
		icon: Github,
		label: "GitHub",
		href: GITHUB_URL
	},
	{
		icon: MapPin,
		label: LOCATION,
		href: null
	},
	{
		icon: Code,
		label: "LeetCode",
		href: LEETCODE_URL
	}
];
function Contact() {
	const [values, setValues] = (0, import_react.useState)({
		name: "",
		email: "",
		subject: "",
		message: ""
	});
	const [errors, setErrors] = (0, import_react.useState)({});
	const [sent, setSent] = (0, import_react.useState)(false);
	const submit = (e) => {
		e.preventDefault();
		const parsed = schema.safeParse(values);
		if (!parsed.success) {
			const next = {};
			parsed.error.issues.forEach((i) => {
				const key = i.path[0];
				if (!next[key]) next[key] = i.message;
			});
			setErrors(next);
			return;
		}
		setErrors({});
		const d = parsed.data;
		const body = `Hi Nishant,\n\n${d.message}\n\n— ${d.name} (${d.email})`;
		window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(body)}`;
		setSent(true);
		setTimeout(() => setSent(false), 4e3);
	};
	const field = (name, label, type = "text") => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
			htmlFor: name,
			className: "mb-2 block text-sm font-medium text-foreground",
			children: label
		}),
		name === "message" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
			id: name,
			rows: 5,
			value: values[name],
			onChange: (e) => setValues((v) => ({
				...v,
				[name]: e.target.value
			})),
			className: "w-full rounded-2xl border border-border bg-card/70 px-4 py-3 text-sm text-foreground outline-none transition-shadow focus:border-brand-violet focus:shadow-[var(--shadow-soft)]"
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			id: name,
			type,
			value: values[name],
			onChange: (e) => setValues((v) => ({
				...v,
				[name]: e.target.value
			})),
			className: "w-full rounded-2xl border border-border bg-card/70 px-4 py-3 text-sm text-foreground outline-none transition-shadow focus:border-brand-violet focus:shadow-[var(--shadow-soft)]"
		}),
		errors[name] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1.5 text-xs text-destructive",
			children: errors[name]
		})
	] });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
		id: "contact",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
			eyebrow: "Contact",
			title: "Let's build something together",
			subtitle: "Open to internships, full-time roles and interesting collaborations."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-6 lg:grid-cols-[1fr_1.4fr]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, {
				className: "h-full p-7",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display text-lg font-bold text-foreground",
					children: "Reach me directly"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-6 space-y-3",
					children: RAIL.map((item) => {
						const content = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center gap-3 rounded-2xl px-3 py-3 text-sm text-foreground/85 transition-colors hover:bg-accent",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--gradient-soft)] text-brand-violet",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, {
									className: "h-4 w-4",
									"aria-hidden": true
								})
							}), item.label]
						});
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: item.href ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: item.href,
							...item.href.startsWith("http") ? {
								target: "_blank",
								rel: "noreferrer noopener"
							} : {},
							children: content
						}) : content }, item.label);
					})
				})]
			}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
				delay: .1,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GlassCard, {
					className: "p-7 sm:p-9",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: submit,
						noValidate: true,
						className: "space-y-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-5 sm:grid-cols-2",
								children: [field("name", "Name"), field("email", "Email", "email")]
							}),
							field("subject", "Subject"),
							field("message", "Message"),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MagneticButton, {
								type: "submit",
								className: "w-full sm:w-auto",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.span, {
									initial: {
										opacity: 0,
										y: 6
									},
									animate: {
										opacity: 1,
										y: 0
									},
									className: "inline-flex items-center gap-2",
									children: [sent ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
										className: "h-4 w-4",
										"aria-hidden": true
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, {
										className: "h-4 w-4",
										"aria-hidden": true
									}), sent ? "Draft opened" : "Send message"]
								}, sent ? "sent" : "idle")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-muted-foreground",
								children: [
									"Submitting opens a prefilled draft in your mail client addressed to ",
									EMAIL,
									"."
								]
							})
						]
					})
				})
			})]
		})]
	});
}
//#endregion
export { Contact };
