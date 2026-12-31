import { o as __toESM } from "../_runtime.mjs";
import { c as DEST$4 } from "./router-DgI5LsqH.mjs";
import { n as require_react, t as require_jsx_runtime } from "../_libs/react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-BOd9iJ2p.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Go() {
	import_react.useEffect(() => {
		window.location.replace(DEST$4);
	}, []);
	return /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
		className: "p-6 text-sm",
		children: [
			"Abrindo o OctoCookie… ",
			/* @__PURE__ */ import_jsx_runtime.jsx("a", {
				href: DEST$4,
				className: "underline",
				children: "clique aqui"
			}),
			" se não abrir."
		]
	});
}
export { Go as component };
