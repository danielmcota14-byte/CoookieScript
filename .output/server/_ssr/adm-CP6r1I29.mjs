import { o as __toESM } from "../_runtime.mjs";
import { n as require_react, t as require_jsx_runtime } from "../_libs/react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/adm-CP6r1I29.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function AdmRedirect() {
	import_react.useEffect(() => {
		window.location.replace("/adm.html");
	}, []);
	return /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
		className: "p-6 text-sm text-muted-foreground",
		children: [
			"Abrindo o painel… ",
			/* @__PURE__ */ import_jsx_runtime.jsx("a", {
				href: "/adm.html",
				className: "underline",
				children: "clique aqui"
			}),
			" se não abrir."
		]
	});
}
export { AdmRedirect as component };
