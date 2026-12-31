import { o as __toESM } from "../_runtime.mjs";
import { n as require_react, t as require_jsx_runtime } from "../_libs/react.mjs";
import { n as TrendingDown, t as TrendingUp } from "../_libs/lucide-react2.mjs";
import { n as useServerFn, t as createSsrRpc } from "./createSsrRpc-DhcrkfGw.mjs";
import { a as createServerFn } from "./server-DJjpWkJA.mjs";
import { t as cn } from "./utils-DWGjSd5x.mjs";
// node_modules/.nitro/vite/services/ssr/assets/stock-ticker-2ECP2LL6.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/** Cotações reais (Yahoo Finance) para a barra de ações. Sem dados inventados: o que falhar é omitido. */
var getTickerQuotes = createServerFn({ method: "GET" }).handler(createSsrRpc("5647a098ba84483fdd6b5e9fcc14f659a477bb5936b229ac3dfa6797edcefd5c"));
function MiniSparkline({ data, positive }) {
	if (!data || data.length < 2) return null;
	const w = 64;
	const h = 24;
	const min = Math.min(...data);
	const range = Math.max(...data) - min || 1;
	const points = data.map((v, i) => {
		return `${i / (data.length - 1) * w},${h - (v - min) / range * 20 - 2}`;
	}).join(" ");
	return /* @__PURE__ */ import_jsx_runtime.jsx("svg", {
		width: w,
		height: h,
		className: "shrink-0 opacity-90",
		children: /* @__PURE__ */ import_jsx_runtime.jsx("polyline", {
			fill: "none",
			stroke: positive ? "#22c55e" : "#ef4444",
			strokeWidth: "1.5",
			points
		})
	});
}
function formatPrice(n) {
	return n.toLocaleString("en-US", {
		minimumFractionDigits: 2,
		maximumFractionDigits: 2
	});
}
function StockTicker() {
	const [stocks, setStocks] = import_react.useState([]);
	const trackRef = import_react.useRef(null);
	const load = useServerFn(getTickerQuotes);
	import_react.useEffect(() => {
		let cancelled = false;
		async function fetchPrices() {
			try {
				const results = await load();
				if (!cancelled && results.length) setStocks(results);
			} catch {}
		}
		fetchPrices();
		const id = setInterval(fetchPrices, 6e4);
		return () => {
			cancelled = true;
			clearInterval(id);
		};
	}, [load]);
	const display = stocks.length ? [...stocks, ...stocks] : [];
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "relative overflow-hidden border-b border-border bg-background/80 backdrop-blur",
		children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
			ref: trackRef,
			className: "ticker-track flex w-max items-center gap-6 py-2",
			style: { animation: display.length ? "ticker-scroll 40s linear infinite" : void 0 },
			children: display.map((s, i) => {
				const pos = (s.changePercent ?? 0) >= 0;
				return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex shrink-0 items-center gap-2 px-1 text-xs",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "font-semibold uppercase text-foreground",
							children: s.symbol
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
							className: "tabular-nums text-muted-foreground",
							children: ["$", formatPrice(s.price)]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
							className: cn("flex items-center gap-0.5 tabular-nums font-medium", pos ? "text-green-500" : "text-red-500"),
							children: [
								pos ? /* @__PURE__ */ import_jsx_runtime.jsx(TrendingUp, { className: "h-3 w-3" }) : /* @__PURE__ */ import_jsx_runtime.jsx(TrendingDown, { className: "h-3 w-3" }),
								Math.abs(s.changePercent ?? 0).toFixed(2),
								"%"
							]
						}),
						s.sparkline?.length > 1 && /* @__PURE__ */ import_jsx_runtime.jsx(MiniSparkline, {
							data: s.sparkline,
							positive: pos
						})
					]
				}, `${s.symbol}-${i}`);
			})
		}), /* @__PURE__ */ import_jsx_runtime.jsx("style", { children: `
        @keyframes ticker-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .ticker-track:hover {
          animation-play-state: paused;
        }
      ` })]
	});
}
export { StockTicker as t };
