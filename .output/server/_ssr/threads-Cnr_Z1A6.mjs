import { o as __toESM } from "../_runtime.mjs";
import { n as require_react, t as require_jsx_runtime } from "../_libs/react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/threads-Cnr_Z1A6.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var HOME = "/octocookie-app/cryptex.html";
function AppSidebar(_props) {
	const [standalone, setStandalone] = import_react.useState(false);
	import_react.useEffect(() => {
		try {
			setStandalone(window.self === window.top);
		} catch {
			setStandalone(false);
		}
	}, []);
	if (!standalone) return null;
	return /* @__PURE__ */ import_jsx_runtime.jsx("a", {
		href: HOME,
		className: "fixed left-3 top-3 z-30 rounded-full border bg-background/90 px-3 py-2 text-xs font-semibold shadow-sm backdrop-blur hover:bg-muted",
		children: "← OctoCookie"
	});
}
var KEY = "octocookie.threads.v1";
function loadThreads() {
	if (typeof window === "undefined") return [];
	try {
		const raw = window.localStorage.getItem(KEY);
		if (!raw) return [];
		const parsed = JSON.parse(raw);
		return Array.isArray(parsed) ? parsed : [];
	} catch {
		return [];
	}
}
function saveThreads(threads) {
	if (typeof window === "undefined") return;
	window.localStorage.setItem(KEY, JSON.stringify(threads));
}
function newThread() {
	return {
		id: crypto.randomUUID?.() ?? Math.random().toString(36).slice(2),
		title: "Novo chat",
		updatedAt: Date.now(),
		messages: []
	};
}
function deriveTitle(messages) {
	const first = messages.find((m) => m.role === "user");
	if (!first) return "Novo chat";
	const text = first.parts.map((p) => p.type === "text" ? p.text : "").join(" ").trim();
	return text.length > 40 ? text.slice(0, 40) + "…" : text || "Novo chat";
}
export { saveThreads as a, newThread as i, deriveTitle as n, loadThreads as r, AppSidebar as t };
