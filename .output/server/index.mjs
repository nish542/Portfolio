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
		"etag": "\"1804-PmIxnkH+9btmphe/ycmmm+m+QRQ\"",
		"mtime": "2026-07-30T12:47:39.265Z",
		"size": 6148,
		"path": "../public/.DS_Store"
	},
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"a0-CKGXSIe7TSsqDTmGm/nY1t/o5d0\"",
		"mtime": "2026-07-30T12:47:39.266Z",
		"size": 160,
		"path": "../public/robots.txt"
	},
	"/assets/Achievements-DXHfnFc-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"59e-p/4AcQkBm1syboKvj7PhzSpYeBM\"",
		"mtime": "2026-07-30T12:47:38.818Z",
		"size": 1438,
		"path": "../public/assets/Achievements-DXHfnFc-.js"
	},
	"/assets/Contact-C6eCo92R.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ed2d-L3TagR0mponN2GbWU9lswLzE6/k\"",
		"mtime": "2026-07-30T12:47:38.819Z",
		"size": 60717,
		"path": "../public/assets/Contact-C6eCo92R.js"
	},
	"/assets/Education-mBhDf6Ge.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"73d-Ze/eu+nsVMRItxTyS6BkzlryDh0\"",
		"mtime": "2026-07-30T12:47:38.819Z",
		"size": 1853,
		"path": "../public/assets/Education-mBhDf6Ge.js"
	},
	"/assets/Experience-D4eI2XG0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b5a-0N4gONw57GYHDeIfUaPpXH9jvG4\"",
		"mtime": "2026-07-30T12:47:38.819Z",
		"size": 2906,
		"path": "../public/assets/Experience-D4eI2XG0.js"
	},
	"/assets/Footer-DJFWstwn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"675-t0hlNtcqwwN7iXhXxX2whgg5C2s\"",
		"mtime": "2026-07-30T12:47:38.819Z",
		"size": 1653,
		"path": "../public/assets/Footer-DJFWstwn.js"
	},
	"/assets/GitHubSection-CQU5bm5D.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"13fd-x/me0wmjyCfuBNiwHTBea51twYw\"",
		"mtime": "2026-07-30T12:47:38.820Z",
		"size": 5117,
		"path": "../public/assets/GitHubSection-CQU5bm5D.js"
	},
	"/assets/Projects-gJncYfTb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b21-dyXziajvjm1u3tLFgmpZX2XPPvA\"",
		"mtime": "2026-07-30T12:47:38.820Z",
		"size": 2849,
		"path": "../public/assets/Projects-gJncYfTb.js"
	},
	"/assets/Skills-B_1Ptco8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8df-FILpaxRCdNBB4DdOyiRb9DtpvbQ\"",
		"mtime": "2026-07-30T12:47:38.820Z",
		"size": 2271,
		"path": "../public/assets/Skills-B_1Ptco8.js"
	},
	"/assets/createLucideIcon-URhKeV4-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1ddf6-Jjtg5z+5PtFjufQ830XtdVuFy9U\"",
		"mtime": "2026-07-30T12:47:38.822Z",
		"size": 122358,
		"path": "../public/assets/createLucideIcon-URhKeV4-.js"
	},
	"/assets/TechMarquee-B0p0gCCC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2cf-4srf1m52gYzH0HKVjWsjH3VrQPo\"",
		"mtime": "2026-07-30T12:47:38.821Z",
		"size": 719,
		"path": "../public/assets/TechMarquee-B0p0gCCC.js"
	},
	"/assets/github-BFecJBw3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"197-5oPg1HGjxJ9KDlXOnLPJeK6fjcs\"",
		"mtime": "2026-07-30T12:47:38.822Z",
		"size": 407,
		"path": "../public/assets/github-BFecJBw3.js"
	},
	"/assets/map-pin-Bk_RYMDf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"103-9pCWMBavw67jvxS7MfS6UaKXN/s\"",
		"mtime": "2026-07-30T12:47:38.823Z",
		"size": 259,
		"path": "../public/assets/map-pin-Bk_RYMDf.js"
	},
	"/assets/linkedin-DEgLbA96.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"126-na/bTNQb+CR7v/v8JQaaw5iO/a4\"",
		"mtime": "2026-07-30T12:47:38.823Z",
		"size": 294,
		"path": "../public/assets/linkedin-DEgLbA96.js"
	},
	"/assets/primitives-6SZ3GEvF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8707-NUbxCN/Y5+B/q4VaixJJopY4eYU\"",
		"mtime": "2026-07-30T12:47:38.823Z",
		"size": 34567,
		"path": "../public/assets/primitives-6SZ3GEvF.js"
	},
	"/assets/index-BeWnlEhO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"56895-jI4gNlHxQL/LKU1YElrAvuvmFko\"",
		"mtime": "2026-07-30T12:47:38.818Z",
		"size": 354453,
		"path": "../public/assets/index-BeWnlEhO.js"
	},
	"/assets/mail-DMkdIPqF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d5-fwfVh1sW16VJxhCeWPbBn1kOQek\"",
		"mtime": "2026-07-30T12:47:38.823Z",
		"size": 213,
		"path": "../public/assets/mail-DMkdIPqF.js"
	},
	"/assets/routes-D4VuSdQw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"63fa-09gj4ba9Wisejd/6SMYaqYhLEg4\"",
		"mtime": "2026-07-30T12:47:38.825Z",
		"size": 25594,
		"path": "../public/assets/routes-D4VuSdQw.js"
	},
	"/assets/resume-BwRTQeH0.pdf": {
		"type": "application/pdf",
		"etag": "\"1f2db-W9H8LsWuyslUc0MSSt7/H8spNW4\"",
		"mtime": "2026-07-30T12:47:38.832Z",
		"size": 127707,
		"path": "../public/assets/resume-BwRTQeH0.pdf"
	},
	"/assets/styles-CRhx0EjM.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"1563f-rX0ygsDmXgzPVRxQVQW2keEJ/H0\"",
		"mtime": "2026-07-30T12:47:38.832Z",
		"size": 87615,
		"path": "../public/assets/styles-CRhx0EjM.css"
	},
	"/assets/project-textify-DE9vrYPX.jpg": {
		"type": "image/jpeg",
		"etag": "\"150730-bEuEJQWgG8NB00hFlUMqzBTDca4\"",
		"mtime": "2026-07-30T12:47:38.828Z",
		"size": 1378096,
		"path": "../public/assets/project-textify-DE9vrYPX.jpg"
	},
	"/favicon.ico": {
		"type": "image/vnd.microsoft.icon",
		"etag": "\"14286e-AA9FR/A/79ZzlLWxyAojFZ/kj94\"",
		"mtime": "2026-07-30T12:47:39.269Z",
		"size": 1321070,
		"path": "../public/favicon.ico"
	},
	"/assets/project-autolist-Baz-RlrO.png": {
		"type": "image/png",
		"etag": "\"149c2e-v4XA03IWHTTes06IjZNieohetyM\"",
		"mtime": "2026-07-30T12:47:38.826Z",
		"size": 1350702,
		"path": "../public/assets/project-autolist-Baz-RlrO.png"
	},
	"/assets/project-truescan-DNSaR6SZ.png": {
		"type": "image/png",
		"etag": "\"1795b8-euG1Fx8eA1RncMR0bacgQeiNWh0\"",
		"mtime": "2026-07-30T12:47:38.830Z",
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
