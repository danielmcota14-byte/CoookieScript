globalThis.__nitro_main__ = import.meta.url;
import { n as serve, t as NodeResponse } from "./_libs/srvx.mjs";
import { i as toEventHandler, n as defineHandler, o as HTTPError, r as defineLazyEventHandler, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
import { i as withoutTrailingSlash, n as joinURL, r as withLeadingSlash, t as decodePath } from "./_libs/ufo.mjs";
import { promises } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
// #nitro-vite-setup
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
// node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
// #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/ad.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"bcb-FmwkSixuYLSjoXP/M6Zja25YA9Q\"",
		"mtime": "2026-12-31T00:24:21.443Z",
		"size": 3019,
		"path": "../public/ad.html"
	},
	"/adm.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"7197-CNNaB0fldRpCpWbPpcIZjK+coeI\"",
		"mtime": "2026-12-30T21:17:41.322Z",
		"size": 29079,
		"path": "../public/adm.html"
	},
	"/favicon.ico": {
		"type": "image/vnd.microsoft.icon",
		"etag": "\"4f95-3RXc3p2mhEAs1WBwaIvE0Y0uu0Y\"",
		"mtime": "2026-12-30T21:17:41.289Z",
		"size": 20373,
		"path": "../public/favicon.ico"
	},
	"/cookie-ui.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"3110-mwag0H61HVzcD3JQzZLMcU2pfy4\"",
		"mtime": "2026-12-30T21:17:41.276Z",
		"size": 12560,
		"path": "../public/cookie-ui.css"
	},
	"/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"29165-cGVEKw5DvEmFXNXTZ1REucFv+zQ\"",
		"mtime": "2026-12-31T00:24:21.500Z",
		"size": 168293,
		"path": "../public/index.html"
	},
	"/sw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"127-fkj3G+YT1lfpisx4un9mXUPuHno\"",
		"mtime": "2026-12-30T21:17:41.261Z",
		"size": 295,
		"path": "../public/sw.js"
	},
	"/octo-legacy.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"87f-9g6OZSmukIfgy0WDt/+UsvFEIUs\"",
		"mtime": "2026-12-30T21:17:41.380Z",
		"size": 2175,
		"path": "../public/octo-legacy.css"
	},
	"/manifest.webmanifest": {
		"type": "application/manifest+json",
		"etag": "\"2b8-v9E7vay6kP0xMjaVCVTcbmyEcYU\"",
		"mtime": "2026-12-31T00:24:21.575Z",
		"size": 696,
		"path": "../public/manifest.webmanifest"
	},
	"/octo.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"2141-HclmxUuXoEUwHoFetHK7tkejsGM\"",
		"mtime": "2026-12-31T00:24:21.541Z",
		"size": 8513,
		"path": "../public/octo.css"
	},
	"/fonts/jetbrains.woff2": {
		"type": "font/woff2",
		"etag": "\"9dd4-5yd+cUUhzrXxdMyYebUeD0qml1M\"",
		"mtime": "2026-12-30T21:17:41.797Z",
		"size": 40404,
		"path": "../public/fonts/jetbrains.woff2"
	},
	"/octo.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3d8-zXpFbfxPQHTKcYR6sA2Yewtng9c\"",
		"mtime": "2026-12-30T21:17:41.366Z",
		"size": 984,
		"path": "../public/octo.js"
	},
	"/assets/ad-slot-D7w1ROtD.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"685-YLg/0oix9fSxRKG5NdQOZtKiWXQ\"",
		"mtime": "2026-12-31T00:25:52.513Z",
		"size": 1669,
		"path": "../public/assets/ad-slot-D7w1ROtD.js"
	},
	"/assets/adm-BhKA1OFa.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"16a-j88YWknsPdHE03PNnX6jnWgcmqs\"",
		"mtime": "2026-12-31T00:25:52.513Z",
		"size": 362,
		"path": "../public/assets/adm-BhKA1OFa.js"
	},
	"/assets/analyzer-BdMxskDc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"14f5-baUII4AAllvQe8jK7rcagoOsvAo\"",
		"mtime": "2026-12-31T00:25:52.514Z",
		"size": 5365,
		"path": "../public/assets/analyzer-BdMxskDc.js"
	},
	"/assets/arrow-up-DIBEnT8g.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1c9db-Y4Xuj0uS7q4jdaB6ttYDzxu3iSE\"",
		"mtime": "2026-12-31T00:25:52.514Z",
		"size": 117211,
		"path": "../public/assets/arrow-up-DIBEnT8g.js"
	},
	"/assets/assistant-Bi60nfeU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"14b-9tXTXDa90gbdOg2RiXUv6YxorOI\"",
		"mtime": "2026-12-31T00:25:52.515Z",
		"size": 331,
		"path": "../public/assets/assistant-Bi60nfeU.js"
	},
	"/assets/bot-24x7-BZ7Q5Yyk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"119c-zugQ6+Pb0g0QBMN0tMZ9AqCxtJM\"",
		"mtime": "2026-12-31T00:25:52.516Z",
		"size": 4508,
		"path": "../public/assets/bot-24x7-BZ7Q5Yyk.js"
	},
	"/assets/carteira-kU2s8Som.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"14b-qlDsA0C+hEL4jZwhctydbju9jXU\"",
		"mtime": "2026-12-31T00:25:52.516Z",
		"size": 331,
		"path": "../public/assets/carteira-kU2s8Som.js"
	},
	"/assets/auth-modal-Crvq4bB0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e2fa-1TLG4DP8Fp1O2H04+9xWkCyJ/oE\"",
		"mtime": "2026-12-31T00:25:52.515Z",
		"size": 58106,
		"path": "../public/assets/auth-modal-Crvq4bB0.js"
	},
	"/assets/cookiescript-D9N75Od0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"855-n8BFg/2jeu0ijE2cZW7mBohnDMw\"",
		"mtime": "2026-12-31T00:25:52.517Z",
		"size": 2133,
		"path": "../public/assets/cookiescript-D9N75Od0.js"
	},
	"/assets/create-post-form-TihzQ_kf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e960-GtGFlSM/kybEQomSTOXPM3POXvQ\"",
		"mtime": "2026-12-31T00:25:52.518Z",
		"size": 59744,
		"path": "../public/assets/create-post-form-TihzQ_kf.js"
	},
	"/assets/community-DBvecMFD.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"185b-XYMAeBBfE41D7n1iw+bBp04uiok\"",
		"mtime": "2026-12-31T00:25:52.517Z",
		"size": 6235,
		"path": "../public/assets/community-DBvecMFD.js"
	},
	"/fonts/source-serif.woff2": {
		"type": "font/woff2",
		"etag": "\"c6f8-+A6smTCatZwVECawxeDj8l7njmQ\"",
		"mtime": "2026-12-30T21:17:41.785Z",
		"size": 50936,
		"path": "../public/fonts/source-serif.woff2"
	},
	"/fonts/source-serif-italic.woff2": {
		"type": "font/woff2",
		"etag": "\"c978-dkTqMwcjq7D/4Z5kdKkvyM6F80Q\"",
		"mtime": "2026-12-30T21:17:41.807Z",
		"size": 51576,
		"path": "../public/fonts/source-serif-italic.woff2"
	},
	"/fonts/bricolage.woff2": {
		"type": "font/woff2",
		"etag": "\"a180-mwP5/+0FoCUlVDqMGMRbxwMsdys\"",
		"mtime": "2026-12-30T21:17:41.817Z",
		"size": 41344,
		"path": "../public/fonts/bricolage.woff2"
	},
	"/assets/createLucideIcon-CR18Lr9R.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"47d-YXroL65wHHzFjaaAkPz9Cv0w4kg\"",
		"mtime": "2026-12-31T00:25:52.518Z",
		"size": 1149,
		"path": "../public/assets/createLucideIcon-CR18Lr9R.js"
	},
	"/assets/createServerFn-j8Ve9lvi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1075-sbTo6S62kRr9qKAQz4Wp+S7akP0\"",
		"mtime": "2026-12-31T00:25:52.519Z",
		"size": 4213,
		"path": "../public/assets/createServerFn-j8Ve9lvi.js"
	},
	"/assets/edu-chat-C1oyivqh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1181-DPM2H2nSO5XGVXjcB3UmWflSpX0\"",
		"mtime": "2026-12-31T00:25:52.520Z",
		"size": 4481,
		"path": "../public/assets/edu-chat-C1oyivqh.js"
	},
	"/assets/dist-BD0oyN5d.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"220c-RnVcio5H4iOf6Q5LPY+lgDyELKw\"",
		"mtime": "2026-12-31T00:25:52.519Z",
		"size": 8716,
		"path": "../public/assets/dist-BD0oyN5d.js"
	},
	"/assets/finance-9mD8IBmr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"90-fkKXbqQmOTwo2nJw3KlkY7k1jK8\"",
		"mtime": "2026-12-31T00:25:52.520Z",
		"size": 144,
		"path": "../public/assets/finance-9mD8IBmr.js"
	},
	"/assets/ide-DqHEZMFr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1638-bF1D5DstkMufdTFCR4jksieTeHY\"",
		"mtime": "2026-12-31T00:25:52.521Z",
		"size": 5688,
		"path": "../public/assets/ide-DqHEZMFr.js"
	},
	"/assets/input-wu5FzzBC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"16d1-5JpuN8qKJ45fLcr03uyeZtNfY7s\"",
		"mtime": "2026-12-31T00:25:52.521Z",
		"size": 5841,
		"path": "../public/assets/input-wu5FzzBC.js"
	},
	"/assets/launch-C0RXQvyI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c42-ONntkAgzaIvM7GLptDcx9PsEvtY\"",
		"mtime": "2026-12-31T00:25:52.522Z",
		"size": 3138,
		"path": "../public/assets/launch-C0RXQvyI.js"
	},
	"/assets/octo-app-B8sN6dWN.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"146-yS2AIMQvTiRbUykhZib5BiifQhs\"",
		"mtime": "2026-12-31T00:25:52.522Z",
		"size": 326,
		"path": "../public/assets/octo-app-B8sN6dWN.js"
	},
	"/assets/octocookie-mascot-Coi-3vbt.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3e-DG0Mbb48hCfoqBzQrELd1zs7K5k\"",
		"mtime": "2026-12-31T00:25:52.523Z",
		"size": 62,
		"path": "../public/assets/octocookie-mascot-Coi-3vbt.js"
	},
	"/assets/octocookie-mascot-D6JIE0Rx.png": {
		"type": "image/png",
		"etag": "\"1227d-lgNZj/cA9WiQ5XPyNCzVp/g6hDU\"",
		"mtime": "2026-12-31T00:25:52.531Z",
		"size": 74365,
		"path": "../public/assets/octocookie-mascot-D6JIE0Rx.png"
	},
	"/assets/pesquisa-DrQygn-5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"385-KUEIrYunbOl8Yhgfy9ieYqeLBXw\"",
		"mtime": "2026-12-31T00:25:52.524Z",
		"size": 901,
		"path": "../public/assets/pesquisa-DrQygn-5.js"
	},
	"/assets/parse-FBB6qMCa.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e5a3-knZP9Y9TZ5sxO53khvhsGQP4lG8\"",
		"mtime": "2026-12-31T00:25:52.523Z",
		"size": 58787,
		"path": "../public/assets/parse-FBB6qMCa.js"
	},
	"/assets/play-BgElAGCR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"be-J0hQCy1CZlh7t2rkVzFc90KrEoQ\"",
		"mtime": "2026-12-31T00:25:52.524Z",
		"size": 190,
		"path": "../public/assets/play-BgElAGCR.js"
	},
	"/assets/routes-d06A-beZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"14b-+YVSM0FJX14j7Y8Tp1CAOuWy8s8\"",
		"mtime": "2026-12-31T00:25:52.525Z",
		"size": 331,
		"path": "../public/assets/routes-d06A-beZ.js"
	},
	"/assets/schemas-DQ-9mBP0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7a72-HpY9vwso4NYmcEy+3nqdqpQJ3F8\"",
		"mtime": "2026-12-31T00:25:52.525Z",
		"size": 31346,
		"path": "../public/assets/schemas-DQ-9mBP0.js"
	},
	"/assets/settings-Dw5JHiMU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6c5-F/s0LItB5UnlHOwKU4VHHKsWvGM\"",
		"mtime": "2026-12-31T00:25:52.526Z",
		"size": 1733,
		"path": "../public/assets/settings-Dw5JHiMU.js"
	},
	"/assets/start-C4vWJj8Y.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"90-LjX7zUtsjgo7ZCzrViWrtpE2yMU\"",
		"mtime": "2026-12-31T00:25:52.527Z",
		"size": 144,
		"path": "../public/assets/start-C4vWJj8Y.js"
	},
	"/assets/tecnico-ia-DCaPZFLY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"146-p45CtcA6qNJje1ZMMlqkHJtT4lQ\"",
		"mtime": "2026-12-31T00:25:52.530Z",
		"size": 326,
		"path": "../public/assets/tecnico-ia-DCaPZFLY.js"
	},
	"/assets/simulator-A7zmnSpg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"20b0-ElqVJan9puV5B6gJi0qfW+2ta9s\"",
		"mtime": "2026-12-31T00:25:52.526Z",
		"size": 8368,
		"path": "../public/assets/simulator-A7zmnSpg.js"
	},
	"/assets/stock-ticker-CULNWder.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"46b6-ePdi+ovutkoTPp/lCAiu/O7Be4A\"",
		"mtime": "2026-12-31T00:25:52.527Z",
		"size": 18102,
		"path": "../public/assets/stock-ticker-CULNWder.js"
	},
	"/assets/threads-BleRArt4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"424-Cq57xrP7QXQcvre1VkYjmRmJOG4\"",
		"mtime": "2026-12-31T00:25:52.528Z",
		"size": 1060,
		"path": "../public/assets/threads-BleRArt4.js"
	},
	"/assets/styles-BUg2EIqF.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"17db2-zKqpQveO5P1hhksqpEL36uxgo6o\"",
		"mtime": "2026-12-31T00:25:52.533Z",
		"size": 97714,
		"path": "../public/assets/styles-BUg2EIqF.css"
	},
	"/assets/token-CCH2u2yW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"49581-jCPAg/XJFZe5sbP9eRER131dHPA\"",
		"mtime": "2026-12-31T00:25:52.530Z",
		"size": 300417,
		"path": "../public/assets/token-CCH2u2yW.js"
	},
	"/assets/index-CKZMO-q9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"baf42-6ITGI/6Fxo9abVRyWHYyySEqkT4\"",
		"mtime": "2026-12-31T00:25:52.511Z",
		"size": 765762,
		"path": "../public/assets/index-CKZMO-q9.js"
	},
	"/assets/_postId-CVfUBYcj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"14e7-4KxGJgnp6r0LDIsLylYS6ia9BR0\"",
		"mtime": "2026-12-31T00:25:52.513Z",
		"size": 5351,
		"path": "../public/assets/_postId-CVfUBYcj.js"
	},
	"/assets/utils-BwnMrWFT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"73bf-zv7s/dKVMgWwsTp48S5S7K6AKg4\"",
		"mtime": "2026-12-31T00:25:52.531Z",
		"size": 29631,
		"path": "../public/assets/utils-BwnMrWFT.js"
	},
	"/assets/triangle-alert-CRiqmJms.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"109-7NWgdsPRmeNwj+tEEtsZ7F1VyYU\"",
		"mtime": "2026-12-31T00:25:52.530Z",
		"size": 265,
		"path": "../public/assets/triangle-alert-CRiqmJms.js"
	},
	"/assets/_communityId-eB6-A-Ca.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fb0-/mU0iMAVuJYpBJL2vRT8Yez1/LE\"",
		"mtime": "2026-12-31T00:25:52.511Z",
		"size": 4016,
		"path": "../public/assets/_communityId-eB6-A-Ca.js"
	},
	"/assets/_threadId-C3h65CaO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ffe9-Er/BoPktNC5DjpXM49JhbON9Ujc\"",
		"mtime": "2026-12-31T00:25:52.512Z",
		"size": 65513,
		"path": "../public/assets/_threadId-C3h65CaO.js"
	},
	"/icons/icon-192.png": {
		"type": "image/png",
		"etag": "\"2a62-8KJ38Nb+QDQNI7wFkdDdxld1qDQ\"",
		"mtime": "2026-12-30T21:17:41.752Z",
		"size": 10850,
		"path": "../public/icons/icon-192.png"
	},
	"/icons/icon-512.png": {
		"type": "image/png",
		"etag": "\"b3c1-+a6ONc8FXbvbmqZCn6wJEhHBmZM\"",
		"mtime": "2026-12-30T21:17:41.766Z",
		"size": 46017,
		"path": "../public/icons/icon-512.png"
	},
	"/octocookie-app/.env.example": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"741-aqgCjKlvMzLpYMwCzEVyaNbQvog\"",
		"mtime": "2026-12-30T21:17:41.639Z",
		"size": 1857,
		"path": "../public/octocookie-app/.env.example"
	},
	"/octocookie-app/app.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4b29-e/OCr8+DPewp75sTu5MyONsjYso\"",
		"mtime": "2026-12-30T21:17:41.410Z",
		"size": 19241,
		"path": "../public/octocookie-app/app.js"
	},
	"/octocookie-app/ads.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"17e8-usXkY1bcThQ29SnttWDFAaC1SDg\"",
		"mtime": "2026-12-30T21:17:41.400Z",
		"size": 6120,
		"path": "../public/octocookie-app/ads.js"
	},
	"/octocookie-app/analisador.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a965-c9JOX8Vrl5m4kpWVQEbKXytvenE\"",
		"mtime": "2026-12-31T00:24:21.609Z",
		"size": 43365,
		"path": "../public/octocookie-app/analisador.js"
	},
	"/icons/maskable-512.png": {
		"type": "image/png",
		"etag": "\"7834-e+bSK1Skyb8FzamtABM13l+6kec\"",
		"mtime": "2026-12-30T21:17:41.735Z",
		"size": 30772,
		"path": "../public/icons/maskable-512.png"
	},
	"/octocookie-app/bot-config.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"eb-5CehksOVJREmqFffUTtF/LzYy2E\"",
		"mtime": "2026-12-30T21:17:41.533Z",
		"size": 235,
		"path": "../public/octocookie-app/bot-config.js"
	},
	"/octocookie-app/dashboard_analisador.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b41c-UyEY9IwDCJ+5ZRxTvWDyRTXccyI\"",
		"mtime": "2026-12-30T21:17:41.585Z",
		"size": 46108,
		"path": "../public/octocookie-app/dashboard_analisador.html"
	},
	"/octocookie-app/cryptex.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"31a50-WWyK2Q7pJMsBlquZ8qESUZwUpQY\"",
		"mtime": "2026-12-31T00:24:21.650Z",
		"size": 203344,
		"path": "../public/octocookie-app/cryptex.html"
	},
	"/octocookie-app/Termo_de_Uso_OctoCookie.docx": {
		"type": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
		"etag": "\"2d93-ilNL79IdhTKLtq2W1KutvXw0HNs\"",
		"mtime": "2026-12-30T21:17:41.519Z",
		"size": 11667,
		"path": "../public/octocookie-app/Termo_de_Uso_OctoCookie.docx"
	},
	"/octocookie-app/env.example.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"544-keUCVzAU64SmyVg5MEAa5vLzpA4\"",
		"mtime": "2026-12-30T21:17:41.437Z",
		"size": 1348,
		"path": "../public/octocookie-app/env.example.txt"
	},
	"/octocookie-app/moonpay-backend-app.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4eb5-nwe+rtLf2EB0Lpkpb7I6yPvXIPU\"",
		"mtime": "2026-12-30T21:17:41.673Z",
		"size": 20149,
		"path": "../public/octocookie-app/moonpay-backend-app.js"
	},
	"/octocookie-app/README-pagamento.md": {
		"type": "text/markdown; charset=utf-8",
		"etag": "\"a53-bUoYBIZ9fg9ai6PEvtqhvIYwWdY\"",
		"mtime": "2026-12-30T21:17:41.660Z",
		"size": 2643,
		"path": "../public/octocookie-app/README-pagamento.md"
	},
	"/octocookie-app/modo247.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7e4c-NgXxu9jyWJ/bMEnTvnHaqlXcA8g\"",
		"mtime": "2026-12-30T21:17:41.483Z",
		"size": 32332,
		"path": "../public/octocookie-app/modo247.js"
	},
	"/octocookie-app/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"36f65-cZIOOLmJlXuiVuwIgkzoPJzTg0M\"",
		"mtime": "2026-12-30T21:17:41.471Z",
		"size": 225125,
		"path": "../public/octocookie-app/index.html"
	},
	"/octocookie-app/perfis.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5180-U27J/eK9EwaY+ZLCUDbQITBsGlI\"",
		"mtime": "2026-12-30T21:17:41.499Z",
		"size": 20864,
		"path": "../public/octocookie-app/perfis.js"
	},
	"/octocookie-app/mascot.png": {
		"type": "image/png",
		"etag": "\"1227d-lgNZj/cA9WiQ5XPyNCzVp/g6hDU\"",
		"mtime": "2026-12-30T21:17:41.567Z",
		"size": 74365,
		"path": "../public/octocookie-app/mascot.png"
	},
	"/octocookie-app/octocookie.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"28a22-9Ay8ET8XUyf0AqmYguJAVWDUMJk\"",
		"mtime": "2026-12-30T21:17:41.627Z",
		"size": 166434,
		"path": "../public/octocookie-app/octocookie.html"
	},
	"/octocookie-app/verificar-pagamento.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f30-1GWaDdV6gViOrtQryEunKCp0BoE\"",
		"mtime": "2026-12-30T21:17:41.547Z",
		"size": 3888,
		"path": "../public/octocookie-app/verificar-pagamento.js"
	},
	"/octocookie-app/netlify-reference/functions/app.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4b29-e/OCr8+DPewp75sTu5MyONsjYso\"",
		"mtime": "2026-12-30T21:17:41.708Z",
		"size": 19241,
		"path": "../public/octocookie-app/netlify-reference/functions/app.js"
	},
	"/octocookie-app/xstocks-tokens.json": {
		"type": "application/json",
		"etag": "\"73591-hxYT9iHwG2i9t8KqtmWDEoDOcO8\"",
		"mtime": "2026-12-30T21:17:41.606Z",
		"size": 472465,
		"path": "../public/octocookie-app/xstocks-tokens.json"
	}
};
// #nitro/virtual/public-assets-node
function readAsset(id) {
	const serverDir = dirname(fileURLToPath(globalThis.__nitro_main__));
	return promises.readFile(resolve(serverDir, public_assets_data_default[id].path));
}
// #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
function getAsset(id) {
	return public_assets_data_default[id];
}
// node_modules/nitro/dist/runtime/internal/static.mjs
var METHODS = /* @__PURE__ */ new Set(["HEAD", "GET"]);
var EncodingMap = {
	gzip: ".gz",
	br: ".br",
	zstd: ".zst"
};
var static_default = defineHandler((event) => {
	if (event.req.method && !METHODS.has(event.req.method)) return;
	let id = decodePath(withLeadingSlash(withoutTrailingSlash(event.url.pathname)));
	let asset;
	const encodings = [...(event.req.headers.get("accept-encoding") || "").split(",").map((e) => EncodingMap[e.trim()]).filter(Boolean).sort(), ""];
	for (const encoding of encodings) for (const _id of [id + encoding, joinURL(id, "index.html" + encoding)]) {
		const _asset = getAsset(_id);
		if (_asset) {
			asset = _asset;
			id = _id;
			break;
		}
	}
	if (!asset) {
		if (isPublicAssetURL(id)) {
			event.res.headers.delete("Cache-Control");
			throw new HTTPError({ status: 404 });
		}
		return;
	}
	if (encodings.length > 1) event.res.headers.append("Vary", "Accept-Encoding");
	if (event.req.headers.get("if-none-match") === asset.etag) {
		event.res.status = 304;
		event.res.statusText = "Not Modified";
		return "";
	}
	const ifModifiedSinceH = event.req.headers.get("if-modified-since");
	const mtimeDate = new Date(asset.mtime);
	if (ifModifiedSinceH && asset.mtime && new Date(ifModifiedSinceH) >= mtimeDate) {
		event.res.status = 304;
		event.res.statusText = "Not Modified";
		return "";
	}
	if (asset.type) event.res.headers.set("Content-Type", asset.type);
	if (asset.etag && !event.res.headers.has("ETag")) event.res.headers.set("ETag", asset.etag);
	if (asset.mtime && !event.res.headers.has("Last-Modified")) event.res.headers.set("Last-Modified", mtimeDate.toUTCString());
	if (asset.encoding && !event.res.headers.has("Content-Encoding")) event.res.headers.set("Content-Encoding", asset.encoding);
	if (asset.size > 0 && !event.res.headers.has("Content-Length")) event.res.headers.set("Content-Length", asset.size.toString());
	return readAsset(id);
});
// #nitro/virtual/routing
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
var _lazy_LZOi0P = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_LZOi0P
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
var globalMiddleware = [toEventHandler(static_default)].filter(Boolean);
// node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new NodeResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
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
// #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
// #nitro/virtual/app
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
	h3App["~middleware"].push(...globalMiddleware);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		middleware.push(...h3App["~middleware"]);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
// node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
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
// node_modules/nitro/dist/runtime/internal/error/hooks.mjs
function _captureError(error, type) {
	console.error(`[${type}]`, error);
	useNitroApp().captureError?.(error, { tags: [type] });
}
function trapUnhandledErrors() {
	process.on("unhandledRejection", (error) => _captureError(error, "unhandledRejection"));
	process.on("uncaughtException", (error) => _captureError(error, "uncaughtException"));
}
// #nitro/virtual/tracing
var tracingSrvxPlugins = [];
// node_modules/nitro/dist/presets/node/runtime/node-server.mjs
var _parsedPort = Number.parseInt(process.env.NITRO_PORT ?? process.env.PORT ?? "");
var port = Number.isNaN(_parsedPort) ? 3e3 : _parsedPort;
var host = process.env.NITRO_HOST || process.env.HOST;
var cert = process.env.NITRO_SSL_CERT;
var key = process.env.NITRO_SSL_KEY;
var nitroApp = useNitroApp();
serve({
	port,
	hostname: host,
	tls: cert && key ? {
		cert,
		key
	} : void 0,
	fetch: nitroApp.fetch,
	plugins: [...tracingSrvxPlugins]
});
trapUnhandledErrors();
var node_server_default = {};
export { node_server_default as default };
