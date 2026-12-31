// node_modules/.nitro/vite/services/ssr/index.js
var lastCapturedError;
var TTL_MS = 5e3;
function record(error) {
	lastCapturedError = {
		error,
		at: Date.now()
	};
}
var CAUSE_DEPTH_LIMIT = 5;
var DESCRIPTION_LENGTH_LIMIT = 8e3;
function describeError(error) {
	const parts = [];
	let current = error;
	for (let depth = 0; depth < CAUSE_DEPTH_LIMIT && current != null; depth++) {
		if (!(current instanceof Error)) {
			parts.push(typeof current === "string" ? current : safeStringify(current));
			break;
		}
		const label = depth === 0 ? "" : "caused by: ";
		const status = describeStatus(current);
		parts.push(`${label}${current.stack ?? `${current.name}: ${current.message}`}${status}`);
		current = current.cause;
	}
	return parts.join("\n").slice(0, DESCRIPTION_LENGTH_LIMIT);
}
function describeStatus(error) {
	const { status, statusCode } = error;
	const value = status ?? statusCode;
	return typeof value === "number" ? ` (status ${value})` : "";
}
function safeStringify(value) {
	try {
		return JSON.stringify(value) ?? String(value);
	} catch {
		return String(value);
	}
}
function isErrorLike(value) {
	return value instanceof Error;
}
var originalConsoleError = console.error.bind(console);
console.error = (...args) => {
	originalConsoleError(...args.map((arg) => {
		if (!isErrorLike(arg)) return arg;
		record(arg);
		return describeError(arg);
	}));
};
if (typeof globalThis.addEventListener === "function") {
	globalThis.addEventListener("error", (event) => record(event.error ?? event));
	globalThis.addEventListener("unhandledrejection", (event) => record(event.reason));
}
function consumeLastCapturedError() {
	if (!lastCapturedError) return void 0;
	if (Date.now() - lastCapturedError.at > TTL_MS) {
		lastCapturedError = void 0;
		return;
	}
	const { error } = lastCapturedError;
	lastCapturedError = void 0;
	return error;
}
function renderErrorPage() {
	return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>This page didn't load</title>
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <style>
      body { font: 15px/1.5 system-ui, -apple-system, sans-serif; background: #fafafa; color: #111; display: grid; place-items: center; min-height: 100vh; margin: 0; padding: 1.5rem; }
      .card { max-width: 28rem; width: 100%; text-align: center; padding: 2rem; }
      h1 { font-size: 1.25rem; margin: 0 0 0.5rem; }
      p { color: #4b5563; margin: 0 0 1.5rem; }
      .actions { display: flex; gap: 0.5rem; justify-content: center; flex-wrap: wrap; }
      a, button { padding: 0.5rem 1rem; border-radius: 0.375rem; font: inherit; cursor: pointer; text-decoration: none; border: 1px solid transparent; }
      .primary { background: #111; color: #fff; }
      .secondary { background: #fff; color: #111; border-color: #d1d5db; }
    </style>
  </head>
  <body>
    <div class="card">
      <h1>This page didn't load</h1>
      <p>Something went wrong on our end. You can try refreshing or head back home.</p>
      <div class="actions">
        <button class="primary" onclick="location.reload()">Try again</button>
        <a class="secondary" href="/">Go home</a>
      </div>
    </div>
  </body>
</html>`;
}
var serverEntryPromise;
var apiBuckets = /* @__PURE__ */ new Map();
var API_WINDOW_MS = 6e4;
var API_LIMIT = 90;
var API_WRITE_LIMIT = 18;
var MAX_API_BODY_BYTES = 262144;
function clientKey(request) {
	return (request.headers.get("cf-connecting-ip") || request.headers.get("x-real-ip") || request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown").slice(0, 100);
}
function secureResponse(response, request) {
	const headers = new Headers(response.headers);
	headers.set("X-Content-Type-Options", "nosniff");
	headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
	headers.set("Permissions-Policy", "camera=(), microphone=(self), geolocation=()");
	headers.set("Cross-Origin-Resource-Policy", "same-origin");
	headers.set("X-Frame-Options", "SAMEORIGIN");
	if (new URL(request.url).protocol === "https:") headers.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
	if (new URL(request.url).pathname.startsWith("/api/")) headers.set("Cache-Control", "no-store");
	return new Response(response.body, {
		status: response.status,
		statusText: response.statusText,
		headers
	});
}
function apiGuard(request) {
	const url = new URL(request.url);
	if (!url.pathname.startsWith("/api/")) return null;
	const method = request.method.toUpperCase();
	const isWrite = ![
		"GET",
		"HEAD",
		"OPTIONS"
	].includes(method);
	const contentLength = Number(request.headers.get("content-length") || "0");
	if (Number.isFinite(contentLength) && contentLength > MAX_API_BODY_BYTES) return Response.json({ error: "Corpo da requisição excede o limite permitido." }, { status: 413 });
	const origin = request.headers.get("origin");
	if (isWrite && origin) try {
		if (new URL(origin).origin !== url.origin) return Response.json({ error: "Origem não autorizada." }, { status: 403 });
	} catch {
		return Response.json({ error: "Origem inválida." }, { status: 403 });
	}
	const now = Date.now();
	const key = `${clientKey(request)}:${isWrite ? "write" : "read"}`;
	let bucket = apiBuckets.get(key);
	if (!bucket || bucket.resetAt <= now) bucket = {
		count: 0,
		resetAt: now + API_WINDOW_MS
	};
	bucket.count += 1;
	apiBuckets.set(key, bucket);
	if (apiBuckets.size > 1e4) {
		for (const [k, v] of apiBuckets) if (v.resetAt <= now) apiBuckets.delete(k);
	}
	const limit = isWrite ? API_WRITE_LIMIT : API_LIMIT;
	if (bucket.count > limit) return Response.json({ error: "Muitas tentativas. Aguarde um minuto e tente novamente." }, {
		status: 429,
		headers: {
			"Retry-After": "60",
			"Cache-Control": "no-store"
		}
	});
	return null;
}
async function getServerEntry() {
	if (!serverEntryPromise) serverEntryPromise = import("./server-DJjpWkJA.mjs").then((n) => n.t).then((m) => m.default ?? m);
	return serverEntryPromise;
}
async function normalizeCatastrophicSsrResponse(response) {
	if (response.status < 500) return response;
	if (!(response.headers.get("content-type") ?? "").includes("application/json")) return response;
	const body = await response.clone().text();
	if (!isH3SwallowedErrorBody(body)) return response;
	console.error(consumeLastCapturedError() ?? /* @__PURE__ */ new Error(`h3 swallowed SSR error: ${body}`));
	return new Response(renderErrorPage(), {
		status: 500,
		headers: { "content-type": "text/html; charset=utf-8" }
	});
}
function isH3SwallowedErrorBody(body) {
	try {
		const payload = JSON.parse(body);
		return payload.unhandled === true && payload.message === "HTTPError";
	} catch {
		return false;
	}
}
var server_default = { async fetch(request, env, ctx) {
	try {
		const blocked = apiGuard(request);
		if (blocked) return secureResponse(blocked, request);
		return secureResponse(await normalizeCatastrophicSsrResponse(await (await getServerEntry()).fetch(request, env, ctx)), request);
	} catch (error) {
		console.error(error);
		return secureResponse(new Response(renderErrorPage(), {
			status: 500,
			headers: { "content-type": "text/html; charset=utf-8" }
		}), request);
	}
} };
export { server_default as default, renderErrorPage as t };
