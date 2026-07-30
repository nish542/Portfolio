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
		"etag": "\"1804-dN4jl0eFqass7RCD4czP1+2E0u4\"",
		"mtime": "2026-07-30T14:07:13.600Z",
		"size": 6148,
		"path": "../public/.DS_Store"
	},
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"a0-CKGXSIe7TSsqDTmGm/nY1t/o5d0\"",
		"mtime": "2026-07-30T14:07:13.600Z",
		"size": 160,
		"path": "../public/robots.txt"
	},
	"/assets/Achievements-Cs97H6eA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"41b-V/DX+5tPRze1UDFmpym1TcBYa+U\"",
		"mtime": "2026-07-30T14:07:13.315Z",
		"size": 1051,
		"path": "../public/assets/Achievements-Cs97H6eA.js"
	},
	"/favicon.png": {
		"type": "image/png",
		"etag": "\"25ccb-o883UuQp3vbp5TJg1tN7sWzJtis\"",
		"mtime": "2026-07-30T14:07:13.601Z",
		"size": 154827,
		"path": "../public/favicon.png"
	},
	"/assets/Education-C013-PmZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"63a-1S8zmT7iEp9/LUIY/JdVOkFrn2o\"",
		"mtime": "2026-07-30T14:07:13.316Z",
		"size": 1594,
		"path": "../public/assets/Education-C013-PmZ.js"
	},
	"/assets/Contact-CFtC537M.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"edba-uFjgpLLGZ3re+QOsuiNhkcB1mQU\"",
		"mtime": "2026-07-30T14:07:13.316Z",
		"size": 60858,
		"path": "../public/assets/Contact-CFtC537M.js"
	},
	"/assets/Experience-C5AJ1rOL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b5a-ibfgcwXZTtTcdqcuJ7eoqGF7QSE\"",
		"mtime": "2026-07-30T14:07:13.316Z",
		"size": 2906,
		"path": "../public/assets/Experience-C5AJ1rOL.js"
	},
	"/assets/GitHubSection-DYfTbU3B.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"13fd-9AFXnjbqZcsFdAe+eTN/GwFdD5k\"",
		"mtime": "2026-07-30T14:07:13.316Z",
		"size": 5117,
		"path": "../public/assets/GitHubSection-DYfTbU3B.js"
	},
	"/assets/Footer-CrC6D4zM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5d5-xJyiOBSqC2Po2lzZi8oSMhDTWkU\"",
		"mtime": "2026-07-30T14:07:13.316Z",
		"size": 1493,
		"path": "../public/assets/Footer-CrC6D4zM.js"
	},
	"/assets/Skills-BlfCl-uC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"879-d+NwEz76iwFEbrRzmeydykXaVE4\"",
		"mtime": "2026-07-30T14:07:13.317Z",
		"size": 2169,
		"path": "../public/assets/Skills-BlfCl-uC.js"
	},
	"/assets/code-xml-DLrdwR_7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d0-D49n+Ldba/vMRt+tqnpSmDtEs0k\"",
		"mtime": "2026-07-30T14:07:13.317Z",
		"size": 208,
		"path": "../public/assets/code-xml-DLrdwR_7.js"
	},
	"/Nishant.png": {
		"type": "image/png",
		"etag": "\"475ef-QVg8Pccy9vRs7yRRuobn1P0YDHs\"",
		"mtime": "2026-07-30T14:07:13.601Z",
		"size": 292335,
		"path": "../public/Nishant.png"
	},
	"/assets/Projects-BQcvwQia.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b21-ih91lCBQJ/f0wSnzJnOWk3cUt+U\"",
		"mtime": "2026-07-30T14:07:13.316Z",
		"size": 2849,
		"path": "../public/assets/Projects-BQcvwQia.js"
	},
	"/assets/TechMarquee-BEjIOTOT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2cf-OBIMQrXIQ/bGxpnMpA9e9YSEtBw\"",
		"mtime": "2026-07-30T14:07:13.317Z",
		"size": 719,
		"path": "../public/assets/TechMarquee-BEjIOTOT.js"
	},
	"/assets/graduation-cap-BQfFAUOS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"14c-SFEc21Wm6AUZ9iNrIYK5EIkYbqQ\"",
		"mtime": "2026-07-30T14:07:13.317Z",
		"size": 332,
		"path": "../public/assets/graduation-cap-BQfFAUOS.js"
	},
	"/assets/github-Bj9hn3c6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"197-EZDM8sQgvCEPLlHqvCQGcnu+3UY\"",
		"mtime": "2026-07-30T14:07:13.317Z",
		"size": 407,
		"path": "../public/assets/github-Bj9hn3c6.js"
	},
	"/assets/createLucideIcon-C4uxeD5V.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1ddf6-hqOiXbFr0OZRVEFFiNAEGOztQA0\"",
		"mtime": "2026-07-30T14:07:13.317Z",
		"size": 122358,
		"path": "../public/assets/createLucideIcon-C4uxeD5V.js"
	},
	"/assets/heart-CauI2tMg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"102-LbYNb9np8y6E0AVwfSUd8MXo3Vs\"",
		"mtime": "2026-07-30T14:07:13.317Z",
		"size": 258,
		"path": "../public/assets/heart-CauI2tMg.js"
	},
	"/assets/linkedin-lyhM7vY2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"126-qsjLmceolmOZLkP2HSaqhSZaoN8\"",
		"mtime": "2026-07-30T14:07:13.317Z",
		"size": 294,
		"path": "../public/assets/linkedin-lyhM7vY2.js"
	},
	"/assets/mail-BP1k-oVf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d5-me6/QG1T1eFxkQwqE6XpGNAv2VU\"",
		"mtime": "2026-07-30T14:07:13.318Z",
		"size": 213,
		"path": "../public/assets/mail-BP1k-oVf.js"
	},
	"/assets/map-pin-u5Rr6DqQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"103-WGOoWhUJsRAcHs/xAb+EK5Gv+Bw\"",
		"mtime": "2026-07-30T14:07:13.318Z",
		"size": 259,
		"path": "../public/assets/map-pin-u5Rr6DqQ.js"
	},
	"/assets/primitives-BBNRX5CV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8707-O57z+Za3FwtARlwSduzJp252OCg\"",
		"mtime": "2026-07-30T14:07:13.318Z",
		"size": 34567,
		"path": "../public/assets/primitives-BBNRX5CV.js"
	},
	"/assets/index-DIaxhpHT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"56942-JXg/vBrjXKprTsEaWqjbJEdygns\"",
		"mtime": "2026-07-30T14:07:13.315Z",
		"size": 354626,
		"path": "../public/assets/index-DIaxhpHT.js"
	},
	"/assets/project-autolist-Baz-RlrO.png": {
		"type": "image/png",
		"etag": "\"149c2e-v4XA03IWHTTes06IjZNieohetyM\"",
		"mtime": "2026-07-30T14:07:13.319Z",
		"size": 1350702,
		"path": "../public/assets/project-autolist-Baz-RlrO.png"
	},
	"/assets/project-textify-DE9vrYPX.jpg": {
		"type": "image/jpeg",
		"etag": "\"150730-bEuEJQWgG8NB00hFlUMqzBTDca4\"",
		"mtime": "2026-07-30T14:07:13.322Z",
		"size": 1378096,
		"path": "../public/assets/project-textify-DE9vrYPX.jpg"
	},
	"/assets/resume-BwRTQeH0.pdf": {
		"type": "application/pdf",
		"etag": "\"1f2db-W9H8LsWuyslUc0MSSt7/H8spNW4\"",
		"mtime": "2026-07-30T14:07:13.330Z",
		"size": 127707,
		"path": "../public/assets/resume-BwRTQeH0.pdf"
	},
	"/assets/trophy-ng4jRO2e.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1dc-/izT2Bulk07Sm9z0f8KExolYp7s\"",
		"mtime": "2026-07-30T14:07:13.318Z",
		"size": 476,
		"path": "../public/assets/trophy-ng4jRO2e.js"
	},
	"/assets/routes-Bf1lz1vi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6dde-RE+VAIwGhGjC2N8shfnEi6yRl48\"",
		"mtime": "2026-07-30T14:07:13.318Z",
		"size": 28126,
		"path": "../public/assets/routes-Bf1lz1vi.js"
	},
	"/assets/styles-f0trtaLn.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"15d9a-SHDQzBTpZemfI2XJwCFCyjRvQ3E\"",
		"mtime": "2026-07-30T14:07:13.330Z",
		"size": 89498,
		"path": "../public/assets/styles-f0trtaLn.css"
	},
	"/assets/project-truescan-DNSaR6SZ.png": {
		"type": "image/png",
		"etag": "\"1795b8-euG1Fx8eA1RncMR0bacgQeiNWh0\"",
		"mtime": "2026-07-30T14:07:13.328Z",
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
