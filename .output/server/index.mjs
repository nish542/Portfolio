globalThis.__nitro_main__ = import.meta.url;
import { n as HTTPError, r as defineLazyEventHandler, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
import { t as HookableCore } from "./_libs/hookable.mjs";
import { r as FastResponse } from "./_libs/h3-v2+rou3+srvx.mjs";
//#region #nitro-vite-setup
function lazyService(loader) {
	let promise, mod;
	return { fetch(req) {
		if (mod) return mod.fetch(req);
		if (!promise) promise = loader().then((_mod) => mod = _mod.default || _mod);
		return promise.then((mod) => mod.fetch(req));
	} };
}
var services = { ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs")) };
globalThis.__nitro_vite_envs__ = services;
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/.DS_Store": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"1804-/Q5uD4FczzdXcgyJ0m3DXORETus\"",
		"mtime": "2026-07-30T15:27:36.066Z",
		"size": 6148,
		"path": "../public/.DS_Store"
	},
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"a0-CKGXSIe7TSsqDTmGm/nY1t/o5d0\"",
		"mtime": "2026-07-30T15:27:36.066Z",
		"size": 160,
		"path": "../public/robots.txt"
	},
	"/assets/Achievements-C-qgi0J7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"41b-R1wL9mlIEP3O36uTvm6JK3W4Vfg\"",
		"mtime": "2026-07-30T15:27:35.432Z",
		"size": 1051,
		"path": "../public/assets/Achievements-C-qgi0J7.js"
	},
	"/favicon.png": {
		"type": "image/png",
		"etag": "\"25ccb-o883UuQp3vbp5TJg1tN7sWzJtis\"",
		"mtime": "2026-07-30T15:27:36.067Z",
		"size": 154827,
		"path": "../public/favicon.png"
	},
	"/assets/Contact-DvCQfa_d.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"edba-naNrWvt5mxemTZwIkPNBLEIaIhE\"",
		"mtime": "2026-07-30T15:27:35.432Z",
		"size": 60858,
		"path": "../public/assets/Contact-DvCQfa_d.js"
	},
	"/assets/Education-DDddJNiS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"63a-k09zZA1/+9epaQEfA+70HN6YiCo\"",
		"mtime": "2026-07-30T15:27:35.432Z",
		"size": 1594,
		"path": "../public/assets/Education-DDddJNiS.js"
	},
	"/assets/Experience-DijFWeE3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b5a-O14CPB8+Kx/o7s2IN3x8gXhKhFY\"",
		"mtime": "2026-07-30T15:27:35.433Z",
		"size": 2906,
		"path": "../public/assets/Experience-DijFWeE3.js"
	},
	"/assets/Footer-DpRaEjyq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5d5-1Nyw22kw5LGrTugJ2K0152eZiIk\"",
		"mtime": "2026-07-30T15:27:35.433Z",
		"size": 1493,
		"path": "../public/assets/Footer-DpRaEjyq.js"
	},
	"/assets/GitHubSection-B9lJORzn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"13fd-QtME6GixXUzMgTZ7uxfn3yJBWog\"",
		"mtime": "2026-07-30T15:27:35.434Z",
		"size": 5117,
		"path": "../public/assets/GitHubSection-B9lJORzn.js"
	},
	"/assets/Projects-EveZ9eC7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b21-NLqN1BLjrI7dGHGrxrUH4Sj4q0A\"",
		"mtime": "2026-07-30T15:27:35.434Z",
		"size": 2849,
		"path": "../public/assets/Projects-EveZ9eC7.js"
	},
	"/assets/Skills-DoTgMU0m.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"879-2apt4wCD4mdlG8qBmJ7nzQugj5I\"",
		"mtime": "2026-07-30T15:27:35.434Z",
		"size": 2169,
		"path": "../public/assets/Skills-DoTgMU0m.js"
	},
	"/assets/TechMarquee-BMB3KCh2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2cf-ljf7PkSDw/ojri7wVpHl6IEaUo0\"",
		"mtime": "2026-07-30T15:27:35.434Z",
		"size": 719,
		"path": "../public/assets/TechMarquee-BMB3KCh2.js"
	},
	"/assets/github-CBNRC7dz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"197-hISuGMD7bC7bbYq8sKlekBeYVkA\"",
		"mtime": "2026-07-30T15:27:35.435Z",
		"size": 407,
		"path": "../public/assets/github-CBNRC7dz.js"
	},
	"/assets/createLucideIcon-5v1eBJe3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1ddf6-zGflnGupuXLp34XYRVy+i2cfBTA\"",
		"mtime": "2026-07-30T15:27:35.435Z",
		"size": 122358,
		"path": "../public/assets/createLucideIcon-5v1eBJe3.js"
	},
	"/assets/graduation-cap-CpcHQAS9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"14c-o3Ek/ul++fRL+BV2HXXFr1SQ7Ec\"",
		"mtime": "2026-07-30T15:27:35.436Z",
		"size": 332,
		"path": "../public/assets/graduation-cap-CpcHQAS9.js"
	},
	"/assets/heart-Dr3wWYnC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"102-93tdupz8ms9ZwR/M5vterImDQRY\"",
		"mtime": "2026-07-30T15:27:35.436Z",
		"size": 258,
		"path": "../public/assets/heart-Dr3wWYnC.js"
	},
	"/assets/linkedin-CwdPUAQ2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"126-nUtFunwSX0UqRxH59eFBhCPICGw\"",
		"mtime": "2026-07-30T15:27:35.436Z",
		"size": 294,
		"path": "../public/assets/linkedin-CwdPUAQ2.js"
	},
	"/assets/mail-PUgGWHpp.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d5-aPzsBD2DRv5HKjPwWTYpfxbNuds\"",
		"mtime": "2026-07-30T15:27:35.436Z",
		"size": 213,
		"path": "../public/assets/mail-PUgGWHpp.js"
	},
	"/assets/index-CxPwNzXD.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"56942-S1yiTUthB/WgrYK+nBdq+GMrZ1M\"",
		"mtime": "2026-07-30T15:27:35.432Z",
		"size": 354626,
		"path": "../public/assets/index-CxPwNzXD.js"
	},
	"/assets/primitives-DKBo6jbq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8707-K43me8lCZ4bTuoCmhEgTaweZTY4\"",
		"mtime": "2026-07-30T15:27:35.436Z",
		"size": 34567,
		"path": "../public/assets/primitives-DKBo6jbq.js"
	},
	"/assets/map-pin-sC5LkrRZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"103-Wc9norC7R+Hu4qy4AE0qYdxXkmI\"",
		"mtime": "2026-07-30T15:27:35.436Z",
		"size": 259,
		"path": "../public/assets/map-pin-sC5LkrRZ.js"
	},
	"/assets/code-xml-XiBFrW3x.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d0-2L8bahLHIl0pAeNYFHbOqZj2tok\"",
		"mtime": "2026-07-30T15:27:35.434Z",
		"size": 208,
		"path": "../public/assets/code-xml-XiBFrW3x.js"
	},
	"/assets/project-autolist-Baz-RlrO.png": {
		"type": "image/png",
		"etag": "\"149c2e-v4XA03IWHTTes06IjZNieohetyM\"",
		"mtime": "2026-07-30T15:27:35.437Z",
		"size": 1350702,
		"path": "../public/assets/project-autolist-Baz-RlrO.png"
	},
	"/Nishant.png": {
		"type": "image/png",
		"etag": "\"12e3ae-ZLUp2gtnARz/ITaKtzhgonwkMqw\"",
		"mtime": "2026-07-30T15:27:36.068Z",
		"size": 1237934,
		"path": "../public/Nishant.png"
	},
	"/assets/project-textify-DE9vrYPX.jpg": {
		"type": "image/jpeg",
		"etag": "\"150730-bEuEJQWgG8NB00hFlUMqzBTDca4\"",
		"mtime": "2026-07-30T15:27:35.439Z",
		"size": 1378096,
		"path": "../public/assets/project-textify-DE9vrYPX.jpg"
	},
	"/assets/resume-BwRTQeH0.pdf": {
		"type": "application/pdf",
		"etag": "\"1f2db-W9H8LsWuyslUc0MSSt7/H8spNW4\"",
		"mtime": "2026-07-30T15:27:35.445Z",
		"size": 127707,
		"path": "../public/assets/resume-BwRTQeH0.pdf"
	},
	"/assets/styles-DiQ2yfWN.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"16029-yc0A4Kr0WtqVBc9y+ndX9QNwmHE\"",
		"mtime": "2026-07-30T15:27:35.445Z",
		"size": 90153,
		"path": "../public/assets/styles-DiQ2yfWN.css"
	},
	"/assets/trophy-el0FZv9_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1dc-l2fpqg6Kj+710OoBKuJ06/U0L60\"",
		"mtime": "2026-07-30T15:27:35.437Z",
		"size": 476,
		"path": "../public/assets/trophy-el0FZv9_.js"
	},
	"/assets/routes-BPjMFp6z.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7286-AShNVv3aPARK/mK1JycOLYwo+A4\"",
		"mtime": "2026-07-30T15:27:35.437Z",
		"size": 29318,
		"path": "../public/assets/routes-BPjMFp6z.js"
	},
	"/assets/project-truescan-DNSaR6SZ.png": {
		"type": "image/png",
		"etag": "\"1795b8-euG1Fx8eA1RncMR0bacgQeiNWh0\"",
		"mtime": "2026-07-30T15:27:35.444Z",
		"size": 1545656,
		"path": "../public/assets/project-truescan-DNSaR6SZ.png"
	}
};
//#endregion
//#region #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy_NxdtBj = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_NxdtBj
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
[].filter(Boolean);
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new FastResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
//#endregion
//#region #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function useNitroHooks() {
	const nitroApp = useNitroApp();
	const hooks = nitroApp.hooks;
	if (hooks) return hooks;
	return nitroApp.hooks = new HookableCore();
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/_module-handler.mjs
function createHandler(hooks) {
	const nitroApp = useNitroApp();
	const nitroHooks = useNitroHooks();
	return {
		async fetch(request, env, context) {
			globalThis.__env__ = env;
			augmentReq(request, {
				env,
				context
			});
			const ctxExt = {};
			const url = new URL(request.url);
			if (hooks.fetch) {
				const res = await hooks.fetch(request, env, context, url, ctxExt);
				if (res) return res;
			}
			return await nitroApp.fetch(request);
		},
		scheduled(controller, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:scheduled", {
				controller,
				env,
				context
			}) || Promise.resolve());
		},
		email(message, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:email", {
				message,
				event: message,
				env,
				context
			}) || Promise.resolve());
		},
		queue(batch, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:queue", {
				batch,
				event: batch,
				env,
				context
			}) || Promise.resolve());
		},
		tail(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:tail", {
				traces,
				env,
				context
			}) || Promise.resolve());
		},
		trace(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:trace", {
				traces,
				env,
				context
			}) || Promise.resolve());
		}
	};
}
function augmentReq(cfReq, ctx) {
	const req = cfReq;
	req.ip = cfReq.headers.get("cf-connecting-ip") || void 0;
	req.runtime ??= { name: "cloudflare" };
	req.runtime.cloudflare = {
		...req.runtime.cloudflare,
		...ctx
	};
	req.waitUntil = ctx.context?.waitUntil.bind(ctx.context);
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/cloudflare-module.mjs
var cloudflare_module_default = createHandler({ fetch(cfRequest, env, context, url) {
	if (env.ASSETS && isPublicAssetURL(url.pathname)) return env.ASSETS.fetch(cfRequest);
} });
//#endregion
export { cloudflare_module_default as default };
