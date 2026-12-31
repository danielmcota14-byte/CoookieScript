import { o as __toESM$1, t as __commonJSMin } from "../_runtime.mjs";
import { t as require_dist$1 } from "./@vercel/cli-exec~index+[...].mjs";
import { t as require_paths } from "./@vercel/cli-config~index+[...].mjs";
import { createRequire as __createRequire } from "node:module";
function __require() {
	const require = __createRequire(import.meta.url);
	__require = () => require;
	return require;
}
// node_modules/@vercel/oidc/dist/version.js
var require_version = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var __defProp = Object.defineProperty;
	var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
	var __getOwnPropNames = Object.getOwnPropertyNames;
	var __hasOwnProp = Object.prototype.hasOwnProperty;
	var __export = (target, all) => {
		for (var name in all) __defProp(target, name, {
			get: all[name],
			enumerable: true
		});
	};
	var __copyProps = (to, from, except, desc) => {
		if (from && typeof from === "object" || typeof from === "function") {
			for (let key of __getOwnPropNames(from)) if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
				get: () => from[key],
				enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
			});
		}
		return to;
	};
	var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
	var version_exports = {};
	__export(version_exports, { version: () => version });
	module.exports = __toCommonJS(version_exports);
	var version = "6.0.4";
	0 && (module.exports = { version });
}));
// node_modules/@vercel/oidc/dist/exchange-vercel-oidc-token.js
var require_exchange_vercel_oidc_token = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var __defProp = Object.defineProperty;
	var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
	var __getOwnPropNames = Object.getOwnPropertyNames;
	var __hasOwnProp = Object.prototype.hasOwnProperty;
	var __export = (target, all) => {
		for (var name in all) __defProp(target, name, {
			get: all[name],
			enumerable: true
		});
	};
	var __copyProps = (to, from, except, desc) => {
		if (from && typeof from === "object" || typeof from === "function") {
			for (let key of __getOwnPropNames(from)) if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
				get: () => from[key],
				enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
			});
		}
		return to;
	};
	var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
	var exchange_vercel_oidc_token_exports = {};
	__export(exchange_vercel_oidc_token_exports, { exchangeVercelOidcToken: () => exchangeVercelOidcToken });
	module.exports = __toCommonJS(exchange_vercel_oidc_token_exports);
	var import_version = require_version();
	var TokenCache = class {
		constructor(maxEntries) {
			this.maxEntries = maxEntries;
			this.entries = /* @__PURE__ */ new Map();
		}
		/**
		* Returns a cached token for the key when present and unexpired, refreshing
		* its recency for LRU eviction. Expired entries are removed on access.
		*/
		get(key) {
			const entry = this.entries.get(key);
			if (entry === void 0) return;
			if (entry.expiresAt <= Date.now()) {
				this.entries.delete(key);
				return;
			}
			this.entries.delete(key);
			this.entries.set(key, entry);
			return entry.token;
		}
		/**
		* Stores a token under the key and evicts the least-recently-used entries
		* once the cache exceeds its size limit.
		*/
		set({ key, token, expiresAt }) {
			this.entries.delete(key);
			this.entries.set(key, {
				token,
				expiresAt
			});
			while (this.entries.size > this.maxEntries) {
				const oldest = this.entries.keys().next().value;
				if (oldest === void 0) break;
				this.entries.delete(oldest);
			}
		}
	};
	var tokenCache = new TokenCache(1e3);
	async function getCacheKey(options) {
		const input = JSON.stringify([
			options.token,
			options.audience,
			options.jti
		]);
		const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(input));
		return Array.from(new Uint8Array(digest)).map((byte) => byte.toString(16).padStart(2, "0")).join("");
	}
	async function exchangeVercelOidcToken(options) {
		const cacheKey = await getCacheKey(options);
		if (!options.skipCache) {
			const cached = tokenCache.get(cacheKey);
			if (cached !== void 0) return cached;
		}
		const response = await fetch("https://oidc.vercel.com/~token", {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				Accept: "application/json",
				"User-Agent": `@vercel/oidc@${import_version.version}`
			},
			body: JSON.stringify({
				token: options.token,
				aud: options.audience,
				...options.jti ? { jti: options.jti } : void 0
			})
		});
		if (!response.ok) throw new Error(`Failed to exchange token: ${await readErrorMessage(response)}`);
		let data;
		try {
			data = await response.json();
		} catch (_error) {
			throw new Error("Failed to exchange token: response was not valid JSON");
		}
		if (!data || typeof data !== "object" || !("token" in data) || typeof data.token !== "string") throw new Error("Failed to exchange token: response did not contain a token");
		const { token } = data;
		const expiry = "expiry" in data && typeof data.expiry === "number" ? data.expiry : void 0;
		if (expiry !== void 0) {
			const expiresAt = expiry * 1e3;
			if (expiresAt > Date.now()) tokenCache.set({
				key: cacheKey,
				token,
				expiresAt
			});
		}
		return token;
	}
	async function readErrorMessage(response) {
		try {
			const data = await response.json();
			if (data && typeof data === "object" && "error" in data && typeof data.error === "string") return data.error;
		} catch (_error) {}
		return response.statusText || `HTTP ${response.status}`;
	}
	0 && (module.exports = { exchangeVercelOidcToken });
}));
// node_modules/@vercel/oidc/dist/get-context.js
var require_get_context = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var __defProp = Object.defineProperty;
	var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
	var __getOwnPropNames = Object.getOwnPropertyNames;
	var __hasOwnProp = Object.prototype.hasOwnProperty;
	var __export = (target, all) => {
		for (var name in all) __defProp(target, name, {
			get: all[name],
			enumerable: true
		});
	};
	var __copyProps = (to, from, except, desc) => {
		if (from && typeof from === "object" || typeof from === "function") {
			for (let key of __getOwnPropNames(from)) if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
				get: () => from[key],
				enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
			});
		}
		return to;
	};
	var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
	var get_context_exports = {};
	__export(get_context_exports, {
		SYMBOL_FOR_REQ_CONTEXT: () => SYMBOL_FOR_REQ_CONTEXT,
		getContext: () => getContext
	});
	module.exports = __toCommonJS(get_context_exports);
	var SYMBOL_FOR_REQ_CONTEXT = Symbol.for("@vercel/request-context");
	function getContext() {
		return globalThis[SYMBOL_FOR_REQ_CONTEXT]?.get?.() ?? {};
	}
	0 && (module.exports = {
		SYMBOL_FOR_REQ_CONTEXT,
		getContext
	});
}));
// node_modules/@vercel/oidc/dist/get-vercel-oidc-token-sync.js
var require_get_vercel_oidc_token_sync = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var __defProp = Object.defineProperty;
	var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
	var __getOwnPropNames = Object.getOwnPropertyNames;
	var __hasOwnProp = Object.prototype.hasOwnProperty;
	var __export = (target, all) => {
		for (var name in all) __defProp(target, name, {
			get: all[name],
			enumerable: true
		});
	};
	var __copyProps = (to, from, except, desc) => {
		if (from && typeof from === "object" || typeof from === "function") {
			for (let key of __getOwnPropNames(from)) if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
				get: () => from[key],
				enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
			});
		}
		return to;
	};
	var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
	var get_vercel_oidc_token_sync_exports = {};
	__export(get_vercel_oidc_token_sync_exports, { getVercelOidcTokenSync: () => getVercelOidcTokenSync });
	module.exports = __toCommonJS(get_vercel_oidc_token_sync_exports);
	var import_get_context = require_get_context();
	function getVercelOidcTokenSync() {
		const token = (0, import_get_context.getContext)().headers?.["x-vercel-oidc-token"] ?? process.env.VERCEL_OIDC_TOKEN;
		if (!token) throw new Error(`The 'x-vercel-oidc-token' header is missing from the request.`);
		return token;
	}
	0 && (module.exports = { getVercelOidcTokenSync });
}));
// node_modules/@vercel/oidc/dist/token-error.js
var require_token_error = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var __defProp = Object.defineProperty;
	var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
	var __getOwnPropNames = Object.getOwnPropertyNames;
	var __hasOwnProp = Object.prototype.hasOwnProperty;
	var __export = (target, all) => {
		for (var name in all) __defProp(target, name, {
			get: all[name],
			enumerable: true
		});
	};
	var __copyProps = (to, from, except, desc) => {
		if (from && typeof from === "object" || typeof from === "function") {
			for (let key of __getOwnPropNames(from)) if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
				get: () => from[key],
				enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
			});
		}
		return to;
	};
	var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
	var token_error_exports = {};
	__export(token_error_exports, { VercelOidcTokenError: () => VercelOidcTokenError });
	module.exports = __toCommonJS(token_error_exports);
	var VercelOidcTokenError = class extends Error {
		constructor(message, cause) {
			super(message);
			this.name = "VercelOidcTokenError";
			this.cause = cause;
		}
		toString() {
			if (this.cause) return `${this.name}: ${this.message}: ${this.cause}`;
			return `${this.name}: ${this.message}`;
		}
	};
	0 && (module.exports = { VercelOidcTokenError });
}));
// node_modules/@vercel/oidc/dist/get-vercel-oidc-token-with-refresh.js
var require_get_vercel_oidc_token_with_refresh = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var __defProp = Object.defineProperty;
	var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
	var __getOwnPropNames = Object.getOwnPropertyNames;
	var __hasOwnProp = Object.prototype.hasOwnProperty;
	var __export = (target, all) => {
		for (var name in all) __defProp(target, name, {
			get: all[name],
			enumerable: true
		});
	};
	var __copyProps = (to, from, except, desc) => {
		if (from && typeof from === "object" || typeof from === "function") {
			for (let key of __getOwnPropNames(from)) if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
				get: () => from[key],
				enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
			});
		}
		return to;
	};
	var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
	var get_vercel_oidc_token_with_refresh_exports = {};
	__export(get_vercel_oidc_token_with_refresh_exports, { getVercelOidcToken: () => getVercelOidcToken });
	module.exports = __toCommonJS(get_vercel_oidc_token_with_refresh_exports);
	var import_promises = (/* @__PURE__ */ __require())("node:fs/promises");
	var import_exchange_vercel_oidc_token = require_exchange_vercel_oidc_token();
	var import_get_context = require_get_context();
	var import_get_vercel_oidc_token_sync = require_get_vercel_oidc_token_sync();
	var import_token_error = require_token_error();
	async function getVercelOidcToken(options) {
		let token = "";
		let err;
		const tokenFromFile = (0, import_get_context.getContext)().headers?.["x-vercel-oidc-token"] ? null : await tryOidcTokenFromFile();
		try {
			token = tokenFromFile ?? (0, import_get_vercel_oidc_token_sync.getVercelOidcTokenSync)();
		} catch (error) {
			err = error;
		}
		try {
			const [{ getTokenPayload, isExpired }, { refreshToken }] = await Promise.all([await Promise.resolve().then(() => /* @__PURE__ */ __toESM$1(require_token_util())), await import("./vercel__oidc2.mjs").then((m) => /* @__PURE__ */ __toESM$1(m.default))]);
			if (!token || isExpired(getTokenPayload(token), options?.expirationBufferMs)) {
				await refreshToken(options);
				token = (0, import_get_vercel_oidc_token_sync.getVercelOidcTokenSync)();
			}
		} catch (error) {
			let message = err instanceof Error ? err.message : "";
			if (error instanceof Error) message = `${message}
${error.message}`;
			if (message) throw new import_token_error.VercelOidcTokenError(message);
			throw error;
		}
		if (options?.audience) token = await (0, import_exchange_vercel_oidc_token.exchangeVercelOidcToken)({
			token,
			audience: options.audience,
			jti: options.jti,
			skipCache: options.skipCache
		});
		return token;
	}
	async function tryOidcTokenFromFile() {
		const tokenFile = process.env.VERCEL_OIDC_TOKEN_FILE;
		if (!tokenFile) return null;
		const token = (await (0, import_promises.readFile)(tokenFile, "utf8")).trim();
		if (!token) throw new import_token_error.VercelOidcTokenError(`The Vercel OIDC token file is empty: ${tokenFile}`);
		return token;
	}
	0 && (module.exports = { getVercelOidcToken });
}));
// node_modules/@vercel/oidc/dist/auth-errors.js
var require_auth_errors = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var __defProp = Object.defineProperty;
	var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
	var __getOwnPropNames = Object.getOwnPropertyNames;
	var __hasOwnProp = Object.prototype.hasOwnProperty;
	var __export = (target, all) => {
		for (var name in all) __defProp(target, name, {
			get: all[name],
			enumerable: true
		});
	};
	var __copyProps = (to, from, except, desc) => {
		if (from && typeof from === "object" || typeof from === "function") {
			for (let key of __getOwnPropNames(from)) if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
				get: () => from[key],
				enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
			});
		}
		return to;
	};
	var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
	var auth_errors_exports = {};
	__export(auth_errors_exports, {
		AccessTokenMissingError: () => AccessTokenMissingError,
		RefreshAccessTokenFailedError: () => RefreshAccessTokenFailedError,
		VercelAppTokenError: () => VercelAppTokenError
	});
	module.exports = __toCommonJS(auth_errors_exports);
	var AccessTokenMissingError = class extends Error {
		constructor() {
			super("No authentication found. Please log in with the Vercel CLI (vercel login).");
			this.name = "AccessTokenMissingError";
		}
	};
	var RefreshAccessTokenFailedError = class extends Error {
		constructor(cause) {
			super("Failed to refresh authentication token.");
			this.name = "RefreshAccessTokenFailedError";
			if (cause !== void 0) this.cause = cause;
		}
	};
	var VercelAppTokenError = class extends Error {
		constructor(message, options = {}) {
			super(message);
			this.name = "VercelAppTokenError";
			this.code = options.code;
			this.status = options.status;
			this.retryAfterMs = options.retryAfterMs;
		}
	};
	0 && (module.exports = {
		AccessTokenMissingError,
		RefreshAccessTokenFailedError,
		VercelAppTokenError
	});
}));
// node_modules/@vercel/oidc/dist/cli-files.js
var require_cli_files = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var __create = Object.create;
	var __defProp = Object.defineProperty;
	var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
	var __getOwnPropNames = Object.getOwnPropertyNames;
	var __getProtoOf = Object.getPrototypeOf;
	var __hasOwnProp = Object.prototype.hasOwnProperty;
	var __export = (target, all) => {
		for (var name in all) __defProp(target, name, {
			get: all[name],
			enumerable: true
		});
	};
	var __copyProps = (to, from, except, desc) => {
		if (from && typeof from === "object" || typeof from === "function") {
			for (let key of __getOwnPropNames(from)) if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
				get: () => from[key],
				enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
			});
		}
		return to;
	};
	var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", {
		value: mod,
		enumerable: true
	}) : target, mod));
	var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
	var cli_files_exports = {};
	__export(cli_files_exports, {
		CRED_STORAGE_VALUES: () => CRED_STORAGE_VALUES,
		getConfigFilePath: () => getConfigFilePath,
		getGlobalPathConfig: () => getGlobalPathConfig,
		getLikelyEffectiveCredStorage: () => getLikelyEffectiveCredStorage,
		readGlobalConfigFile: () => readGlobalConfigFile,
		tryReadAuthConfig: () => tryReadAuthConfig,
		writeAuthConfig: () => writeAuthConfig
	});
	module.exports = __toCommonJS(cli_files_exports);
	var import_node_fs = __toESM((/* @__PURE__ */ __require())("node:fs"));
	var import_node_path = __toESM((/* @__PURE__ */ __require())("node:path"));
	var cliConfigPaths = require_paths();
	var CRED_STORAGE_VALUES = [
		"auto",
		"file",
		"keyring"
	];
	var DEFAULT_CRED_STORAGE = "file";
	var TOKEN_STORAGE_ENV = "VERCEL_TOKEN_STORAGE";
	function getGlobalPathConfig() {
		return cliConfigPaths.getGlobalPathConfig();
	}
	function getConfigFilePath(configDir) {
		return cliConfigPaths.getConfigFilePath(configDir);
	}
	var BYTE_ORDER_MARK = String.fromCharCode(65279);
	function readJsonFile(filePath) {
		const content = import_node_fs.default.readFileSync(filePath, "utf8");
		return JSON.parse(content.startsWith(BYTE_ORDER_MARK) ? content.slice(1) : content);
	}
	function isRecord(value) {
		return typeof value === "object" && value !== null && !Array.isArray(value);
	}
	function isOptionalString(value) {
		return typeof value === "undefined" || typeof value === "string";
	}
	function hasValidTokenFields(value) {
		return isOptionalString(value.token) && isOptionalString(value.refreshToken) && (typeof value.expiresAt === "undefined" || typeof value.expiresAt === "number" && Number.isFinite(value.expiresAt));
	}
	function isErrnoException(error) {
		return typeof error === "object" && error !== null && "code" in error;
	}
	function tryReadAuthConfig(configDir) {
		try {
			const value = readJsonFile(cliConfigPaths.getAuthConfigFilePath(configDir));
			return isRecord(value) && hasValidTokenFields(value) ? value : null;
		} catch {
			return null;
		}
	}
	function writeAuthConfig(configDir, authConfig) {
		if (!hasValidTokenFields({ ...authConfig })) throw new TypeError("The login to save has a field of the wrong type.");
		const content = {
			token: authConfig.token,
			refreshToken: authConfig.refreshToken,
			expiresAt: authConfig.expiresAt
		};
		const filePath = cliConfigPaths.getAuthConfigFilePath(configDir);
		const tempFilePath = import_node_path.default.join(configDir, `.${import_node_path.default.basename(filePath)}.${process.pid}.${Date.now()}.tmp`);
		import_node_fs.default.mkdirSync(configDir, { recursive: true });
		try {
			import_node_fs.default.writeFileSync(tempFilePath, `${JSON.stringify(content, null, 2)}
`, {
				encoding: "utf8",
				mode: 384
			});
			import_node_fs.default.renameSync(tempFilePath, filePath);
		} catch (error) {
			try {
				import_node_fs.default.rmSync(tempFilePath, { force: true });
			} catch {}
			throw error;
		}
	}
	function readGlobalConfigFile(configPath) {
		const value = readJsonFile(configPath);
		if (!isRecord(value)) throw new TypeError("Expected the CLI config file to hold a JSON object.");
		if (typeof value.dpopLogin !== "undefined" && typeof value.dpopLogin !== "boolean") throw new TypeError(`Invalid value for \`dpopLogin\`: ${JSON.stringify(value.dpopLogin)}. Expected a boolean.`);
		return value;
	}
	function parseCredStorage(value, source) {
		if (typeof value === "undefined") return;
		if (CRED_STORAGE_VALUES.includes(value)) return value;
		throw new Error(`Invalid value for \`${source}\`: ${JSON.stringify(value)}. Expected one of: ${CRED_STORAGE_VALUES.map((storage) => JSON.stringify(storage)).join(", ")}.`);
	}
	function hasUsableTokenData(authConfig) {
		return Boolean(authConfig?.token || authConfig?.refreshToken);
	}
	function getLikelyEffectiveCredStorage(configDir) {
		let credStorage = parseCredStorage(process.env[TOKEN_STORAGE_ENV], TOKEN_STORAGE_ENV);
		if (typeof process.env[TOKEN_STORAGE_ENV] === "undefined") try {
			credStorage = parseCredStorage(readGlobalConfigFile(getConfigFilePath(configDir)).credStorage, "credStorage");
		} catch (error) {
			if (!(isErrnoException(error) && error.code === "ENOENT")) throw error;
		}
		if (credStorage === "keyring") return "keyring";
		if (credStorage !== "auto") return DEFAULT_CRED_STORAGE;
		return hasUsableTokenData(tryReadAuthConfig(configDir)) ? "file" : "keyring";
	}
	0 && (module.exports = {
		CRED_STORAGE_VALUES,
		getConfigFilePath,
		getGlobalPathConfig,
		getLikelyEffectiveCredStorage,
		readGlobalConfigFile,
		tryReadAuthConfig,
		writeAuthConfig
	});
}));
// node_modules/@vercel/oidc/dist/token-io.js
var require_token_io = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var __create = Object.create;
	var __defProp = Object.defineProperty;
	var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
	var __getOwnPropNames = Object.getOwnPropertyNames;
	var __getProtoOf = Object.getPrototypeOf;
	var __hasOwnProp = Object.prototype.hasOwnProperty;
	var __export = (target, all) => {
		for (var name in all) __defProp(target, name, {
			get: all[name],
			enumerable: true
		});
	};
	var __copyProps = (to, from, except, desc) => {
		if (from && typeof from === "object" || typeof from === "function") {
			for (let key of __getOwnPropNames(from)) if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
				get: () => from[key],
				enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
			});
		}
		return to;
	};
	var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", {
		value: mod,
		enumerable: true
	}) : target, mod));
	var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
	var token_io_exports = {};
	__export(token_io_exports, {
		findRootDir: () => findRootDir,
		getUserDataDir: () => getUserDataDir
	});
	module.exports = __toCommonJS(token_io_exports);
	var import_path = __toESM((/* @__PURE__ */ __require())("path"));
	var import_fs = __toESM((/* @__PURE__ */ __require())("fs"));
	var import_os = __toESM((/* @__PURE__ */ __require())("os"));
	var import_token_error = require_token_error();
	function findRootDir() {
		try {
			let dir = process.cwd();
			while (dir !== import_path.default.dirname(dir)) {
				const pkgPath = import_path.default.join(dir, ".vercel");
				if (import_fs.default.existsSync(pkgPath)) return dir;
				dir = import_path.default.dirname(dir);
			}
		} catch (_e) {
			throw new import_token_error.VercelOidcTokenError("Token refresh only supported in node server environments");
		}
		return null;
	}
	function getUserDataDir() {
		if (process.env.XDG_DATA_HOME) return process.env.XDG_DATA_HOME;
		switch (import_os.default.platform()) {
			case "darwin": return import_path.default.join(import_os.default.homedir(), "Library/Application Support");
			case "linux": return import_path.default.join(import_os.default.homedir(), ".local/share");
			case "win32":
				if (process.env.LOCALAPPDATA) return process.env.LOCALAPPDATA;
				return null;
			default: return null;
		}
	}
	0 && (module.exports = {
		findRootDir,
		getUserDataDir
	});
}));
// node_modules/@vercel/oidc/dist/oauth.js
var require_oauth = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var __defProp = Object.defineProperty;
	var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
	var __getOwnPropNames = Object.getOwnPropertyNames;
	var __hasOwnProp = Object.prototype.hasOwnProperty;
	var __export = (target, all) => {
		for (var name in all) __defProp(target, name, {
			get: all[name],
			enumerable: true
		});
	};
	var __copyProps = (to, from, except, desc) => {
		if (from && typeof from === "object" || typeof from === "function") {
			for (let key of __getOwnPropNames(from)) if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
				get: () => from[key],
				enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
			});
		}
		return to;
	};
	var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
	var oauth_exports = {};
	__export(oauth_exports, {
		processTokenResponse: () => processTokenResponse,
		refreshTokenRequest: () => refreshTokenRequest
	});
	module.exports = __toCommonJS(oauth_exports);
	var import_os = (/* @__PURE__ */ __require())("os");
	var VERCEL_ISSUER = "https://vercel.com";
	var VERCEL_CLI_CLIENT_ID = "cl_HYyOPBNtFMfHhaUn9L4QPfTZz6TP47bp";
	var userAgent = `@vercel/oidc node-${process.version} ${(0, import_os.platform)()} (${(0, import_os.arch)()}) ${(0, import_os.hostname)()}`;
	var _tokenEndpoint = null;
	async function getTokenEndpoint() {
		if (_tokenEndpoint) return _tokenEndpoint;
		const response = await fetch(`${VERCEL_ISSUER}/.well-known/openid-configuration`, { headers: { "user-agent": userAgent } });
		if (!response.ok) throw new Error("Failed to discover OAuth endpoints");
		const metadata = await response.json();
		if (!metadata || typeof metadata.token_endpoint !== "string") throw new Error("Invalid OAuth discovery response");
		const endpoint = metadata.token_endpoint;
		_tokenEndpoint = endpoint;
		return endpoint;
	}
	async function refreshTokenRequest(options) {
		const tokenEndpoint = await getTokenEndpoint();
		return await fetch(tokenEndpoint, {
			method: "POST",
			headers: {
				"Content-Type": "application/x-www-form-urlencoded",
				"user-agent": userAgent
			},
			body: new URLSearchParams({
				client_id: VERCEL_CLI_CLIENT_ID,
				grant_type: "refresh_token",
				...options
			})
		});
	}
	async function processTokenResponse(response) {
		const json = await response.json();
		if (!response.ok) {
			const errorMsg = typeof json === "object" && json && "error" in json ? String(json.error) : "Token refresh failed";
			return [new Error(errorMsg)];
		}
		if (typeof json !== "object" || json === null) return [/* @__PURE__ */ new Error("Invalid token response")];
		if (typeof json.access_token !== "string") return [/* @__PURE__ */ new Error("Missing access_token in response")];
		if (json.token_type !== "Bearer") return [/* @__PURE__ */ new Error("Invalid token_type in response")];
		if (typeof json.expires_in !== "number") return [/* @__PURE__ */ new Error("Missing expires_in in response")];
		return [null, json];
	}
	0 && (module.exports = {
		processTokenResponse,
		refreshTokenRequest
	});
}));
// node_modules/@vercel/oidc/dist/token-util.js
var require_token_util = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var __create = Object.create;
	var __defProp = Object.defineProperty;
	var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
	var __getOwnPropNames = Object.getOwnPropertyNames;
	var __getProtoOf = Object.getPrototypeOf;
	var __hasOwnProp = Object.prototype.hasOwnProperty;
	var __export = (target, all) => {
		for (var name in all) __defProp(target, name, {
			get: all[name],
			enumerable: true
		});
	};
	var __copyProps = (to, from, except, desc) => {
		if (from && typeof from === "object" || typeof from === "function") {
			for (let key of __getOwnPropNames(from)) if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
				get: () => from[key],
				enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
			});
		}
		return to;
	};
	var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", {
		value: mod,
		enumerable: true
	}) : target, mod));
	var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
	var token_util_exports = {};
	__export(token_util_exports, {
		assertVercelOidcTokenResponse: () => assertVercelOidcTokenResponse,
		findProjectInfo: () => findProjectInfo,
		getTokenPayload: () => getTokenPayload,
		getVercelOidcToken: () => getVercelOidcToken,
		getVercelOidcTokenFromCli: () => getVercelOidcTokenFromCli,
		getVercelToken: () => getVercelToken,
		isExpired: () => isExpired,
		loadToken: () => loadToken,
		saveToken: () => saveToken
	});
	module.exports = __toCommonJS(token_util_exports);
	var path = __toESM((/* @__PURE__ */ __require())("path"));
	var fs = __toESM((/* @__PURE__ */ __require())("fs"));
	var import_cli_exec = require_dist$1();
	var import_cli_files = require_cli_files();
	var import_token_error = require_token_error();
	var import_token_io = require_token_io();
	var import_oauth = require_oauth();
	var import_auth_errors = require_auth_errors();
	async function getVercelToken(options) {
		const configDir = (0, import_cli_files.getGlobalPathConfig)();
		const authConfig = (0, import_cli_files.tryReadAuthConfig)(configDir);
		if (!authConfig || !authConfig.token && !authConfig.refreshToken) throw new import_auth_errors.AccessTokenMissingError();
		if (isValidAccessToken(authConfig, options?.expirationBufferMs)) return authConfig.token;
		if (!authConfig.refreshToken) {
			(0, import_cli_files.writeAuthConfig)(configDir, {});
			throw new import_auth_errors.RefreshAccessTokenFailedError("No refresh token available");
		}
		try {
			const tokenResponse = await (0, import_oauth.refreshTokenRequest)({ refresh_token: authConfig.refreshToken });
			const [tokensError, tokens] = await (0, import_oauth.processTokenResponse)(tokenResponse);
			if (tokensError || !tokens) {
				(0, import_cli_files.writeAuthConfig)(configDir, {});
				throw new import_auth_errors.RefreshAccessTokenFailedError(tokensError);
			}
			const updatedConfig = {
				token: tokens.access_token,
				expiresAt: Math.floor(Date.now() / 1e3) + tokens.expires_in,
				refreshToken: tokens.refresh_token || authConfig.refreshToken
			};
			(0, import_cli_files.writeAuthConfig)(configDir, updatedConfig);
			return updatedConfig.token;
		} catch (error) {
			(0, import_cli_files.writeAuthConfig)(configDir, {});
			if (error instanceof import_auth_errors.AccessTokenMissingError || error instanceof import_auth_errors.RefreshAccessTokenFailedError) throw error;
			throw new import_auth_errors.RefreshAccessTokenFailedError(error);
		}
	}
	function isValidAccessToken(authConfig, expirationBufferMs = 0) {
		if (!authConfig.token) return false;
		if (typeof authConfig.expiresAt !== "number") return true;
		const nowInSeconds = Math.floor(Date.now() / 1e3);
		const bufferInSeconds = expirationBufferMs / 1e3;
		return authConfig.expiresAt >= nowInSeconds + bufferInSeconds;
	}
	var CLI_ID_PATTERN = /^[A-Za-z0-9][A-Za-z0-9._-]*$/;
	function assertCliId(value, kind) {
		if (!CLI_ID_PATTERN.test(value)) throw new import_token_error.VercelOidcTokenError(`Failed to refresh OIDC token: ${JSON.stringify(value)} is not a valid ${kind} ID or name. Try re-linking your project with \`vc link\``);
	}
	async function getVercelOidcTokenFromCli(projectId, teamId) {
		assertCliId(projectId, "project");
		if (teamId) assertCliId(teamId, "team");
		const args = [
			"project",
			"token",
			projectId,
			"--format=json"
		];
		if (teamId) args.push("--scope", teamId);
		try {
			const { stdout } = await (0, import_cli_exec.execVercelCli)(args, { localBin: false });
			let parsedOutput;
			if (typeof stdout !== "string") throw new import_token_error.VercelOidcTokenError("Failed to refresh OIDC token: `vercel project token` did not return stdout");
			try {
				parsedOutput = JSON.parse(stdout);
			} catch {
				throw new import_token_error.VercelOidcTokenError("Failed to refresh OIDC token: `vercel project token` returned invalid JSON: " + stdout);
			}
			assertVercelOidcTokenResponse(parsedOutput);
			return parsedOutput;
		} catch (error) {
			if (error instanceof import_token_error.VercelOidcTokenError) throw error;
			let message = error instanceof Error ? error.message : "";
			const stderr = error instanceof import_cli_exec.VercelCliError ? error.stderr?.trim() : void 0;
			if (stderr && !message.includes(stderr)) message = `${message}
${stderr}`.trim();
			throw new import_token_error.VercelOidcTokenError(message ? `Failed to refresh OIDC token with the Vercel CLI: ${message}` : "Failed to refresh OIDC token with the Vercel CLI", error);
		}
	}
	async function getVercelOidcToken(authToken, projectId, teamId) {
		const url = `https://api.vercel.com/v1/projects/${projectId}/token?source=vercel-oidc-refresh${teamId ? `&teamId=${teamId}` : ""}`;
		const res = await fetch(url, {
			method: "POST",
			headers: { Authorization: `Bearer ${authToken}` }
		});
		if (!res.ok) throw new import_token_error.VercelOidcTokenError(`Failed to refresh OIDC token: ${res.statusText}`);
		const tokenRes = await res.json();
		assertVercelOidcTokenResponse(tokenRes);
		return tokenRes;
	}
	function assertVercelOidcTokenResponse(res) {
		if (!res || typeof res !== "object") throw new TypeError("Vercel OIDC token is malformed. Expected an object.");
		if (!("token" in res) || typeof res.token !== "string") throw new TypeError("Vercel OIDC token is malformed. Expected a string-valued token property.");
	}
	function findProjectInfo() {
		const dir = (0, import_token_io.findRootDir)();
		if (!dir) throw new import_token_error.VercelOidcTokenError("Unable to find project root directory. Have you linked your project with `vc link?`");
		const prjPath = path.join(dir, ".vercel", "project.json");
		if (!fs.existsSync(prjPath)) throw new import_token_error.VercelOidcTokenError("project.json not found, have you linked your project with `vc link?`");
		const prj = JSON.parse(fs.readFileSync(prjPath, "utf8"));
		if (typeof prj.projectId !== "string" && typeof prj.orgId !== "string") throw new TypeError("Expected a string-valued projectId property. Try running `vc link` to re-link your project.");
		return {
			projectId: prj.projectId,
			teamId: prj.orgId
		};
	}
	function getTokenCachePath(dir, projectId) {
		assertCliId(projectId, "project");
		return path.join(dir, "com.vercel.token", `${projectId}.json`);
	}
	function saveToken(token, projectId) {
		const dir = (0, import_token_io.getUserDataDir)();
		if (!dir) throw new import_token_error.VercelOidcTokenError("Unable to find user data directory. Please reach out to Vercel support.");
		const tokenPath = getTokenCachePath(dir, projectId);
		const tokenJson = JSON.stringify(token);
		fs.mkdirSync(path.dirname(tokenPath), {
			mode: 504,
			recursive: true
		});
		fs.writeFileSync(tokenPath, tokenJson);
		fs.chmodSync(tokenPath, 432);
	}
	function loadToken(projectId) {
		const dir = (0, import_token_io.getUserDataDir)();
		if (!dir) throw new import_token_error.VercelOidcTokenError("Unable to find user data directory. Please reach out to Vercel support.");
		const tokenPath = getTokenCachePath(dir, projectId);
		if (!fs.existsSync(tokenPath)) return null;
		const token = JSON.parse(fs.readFileSync(tokenPath, "utf8"));
		assertVercelOidcTokenResponse(token);
		return token;
	}
	function getTokenPayload(token) {
		const tokenParts = token.split(".");
		if (tokenParts.length !== 3) throw new import_token_error.VercelOidcTokenError("Invalid token.");
		const base64 = tokenParts[1].replace(/-/g, "+").replace(/_/g, "/");
		const padded = base64.padEnd(base64.length + (4 - base64.length % 4) % 4, "=");
		return JSON.parse(Buffer.from(padded, "base64").toString("utf8"));
	}
	function isExpired(token, bufferMs = 0) {
		return token.exp * 1e3 < Date.now() + bufferMs;
	}
	0 && (module.exports = {
		assertVercelOidcTokenResponse,
		findProjectInfo,
		getTokenPayload,
		getVercelOidcToken,
		getVercelOidcTokenFromCli,
		getVercelToken,
		isExpired,
		loadToken,
		saveToken
	});
}));
// node_modules/@vercel/oidc/dist/create-vercel-app-token-provider.js
var require_create_vercel_app_token_provider = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var __defProp = Object.defineProperty;
	var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
	var __getOwnPropNames = Object.getOwnPropertyNames;
	var __hasOwnProp = Object.prototype.hasOwnProperty;
	var __export = (target, all) => {
		for (var name in all) __defProp(target, name, {
			get: all[name],
			enumerable: true
		});
	};
	var __copyProps = (to, from, except, desc) => {
		if (from && typeof from === "object" || typeof from === "function") {
			for (let key of __getOwnPropNames(from)) if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
				get: () => from[key],
				enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
			});
		}
		return to;
	};
	var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
	var create_vercel_app_token_provider_exports = {};
	__export(create_vercel_app_token_provider_exports, {
		createVercelAppAuthHeaders: () => createVercelAppAuthHeaders,
		createVercelAppTokenProvider: () => createVercelAppTokenProvider
	});
	module.exports = __toCommonJS(create_vercel_app_token_provider_exports);
	var import_auth_errors = require_auth_errors();
	var import_version = require_version();
	var TOKEN_ENDPOINT = "https://api.vercel.com/login/oauth/token";
	var OIDC_BEARER_ASSERTION_TYPE = "urn:vercel:params:oauth:client-assertion-type:oidc-bearer";
	var DEFAULT_EXPIRATION_BUFFER_MS = 6e4;
	var REQUEST_TIMEOUT_MS = 3e4;
	var RETRY_DELAY_MS = 5e3;
	var MAX_RETRY_DELAY_MS = 3e4;
	var MAX_RETRY_AFTER_MS = 3e5;
	function createVercelAppTokenProvider(options) {
		const { clientId, teamId } = options;
		if (!clientId) throw new TypeError("`clientId` is required.");
		if (options.oidcToken === void 0 === (options.clientSecret === void 0)) throw new TypeError("Pass exactly one of `oidcToken` or `clientSecret`.");
		if (options.clientSecret !== void 0 && !options.clientSecret) throw new TypeError("`clientSecret` must not be empty.");
		if (options.oidcToken === "") throw new TypeError("`oidcToken` must not be empty.");
		const bufferMs = options.expirationBufferMs ?? DEFAULT_EXPIRATION_BUFFER_MS;
		if (!(bufferMs >= 0)) throw new TypeError("`expirationBufferMs` must be 0 or more.");
		let cached;
		let pending;
		let failure;
		let failures = 0;
		async function getNewToken() {
			try {
				const signal = AbortSignal.timeout(REQUEST_TIMEOUT_MS);
				const auth = options.clientSecret !== void 0 ? { clientSecret: options.clientSecret } : { oidcToken: await untilAborted(readOidcToken(options.oidcToken), signal) };
				const requestedAt = Date.now();
				const { accessToken, expiresIn } = await requestVercelAppToken({
					clientId,
					teamId: teamId || ("oidcToken" in auth ? getOwnerId(auth.oidcToken) : void 0),
					auth,
					signal
				});
				const lifetimeMs = expiresIn * 1e3;
				const expiresAt = requestedAt + lifetimeMs;
				const refreshMs = Math.min(bufferMs, lifetimeMs / 2);
				cached = {
					token: accessToken,
					expiresAt,
					refreshAt: expiresAt - refreshMs,
					waitAt: expiresAt - refreshMs / 2
				};
				failure = void 0;
				failures = 0;
				return accessToken;
			} catch (error) {
				failures += 1;
				failure = {
					error,
					retryAt: Date.now() + getRetryDelayMs(failures, error)
				};
				if (cached !== void 0 && Date.now() < cached.expiresAt) return cached.token;
				throw error;
			}
		}
		return () => {
			const now = Date.now();
			if (cached !== void 0 && now < cached.refreshAt) return Promise.resolve(cached.token);
			const validToken = cached !== void 0 && now < cached.expiresAt ? cached.token : void 0;
			if (pending === void 0 && failure !== void 0 && now < failure.retryAt) return validToken !== void 0 ? Promise.resolve(validToken) : Promise.reject(failure.error);
			if (pending === void 0) {
				pending = getNewToken().finally(() => {
					pending = void 0;
				});
				pending.catch(() => {});
			}
			if (cached === void 0 || now >= cached.expiresAt) return pending;
			if (now < cached.waitAt) return Promise.resolve(cached.token);
			return waitAtMost(pending, (cached.expiresAt - now) / 2, cached.token);
		};
	}
	function createVercelAppAuthHeaders(options) {
		const getVercelAppToken = createVercelAppTokenProvider(options);
		return async () => ({ authorization: `Bearer ${await getVercelAppToken()}` });
	}
	function getRetryDelayMs(failures, error) {
		const backoffMs = Math.min(RETRY_DELAY_MS * 2 ** (failures - 1), MAX_RETRY_DELAY_MS) * (.5 + Math.random());
		const retryAfterMs = error instanceof import_auth_errors.VercelAppTokenError && error.retryAfterMs !== void 0 ? Math.min(error.retryAfterMs, MAX_RETRY_AFTER_MS) : 0;
		return Math.max(backoffMs, retryAfterMs);
	}
	function parseRetryAfterMs(value) {
		if (value === null || !value.trim()) return;
		const seconds = Number(value);
		if (Number.isFinite(seconds)) return Math.max(0, seconds * 1e3);
		const date = Date.parse(value);
		return Number.isNaN(date) ? void 0 : Math.max(0, date - Date.now());
	}
	var VERCEL_OIDC_ISSUER = "https://oidc.vercel.com";
	function getOwnerId(oidcToken) {
		const payload = oidcToken.split(".")[1];
		if (!payload) return;
		try {
			const claims = asRecord(JSON.parse(atob(payload.replace(/-/g, "+").replace(/_/g, "/"))));
			const iss = asString(claims?.iss);
			if (iss !== VERCEL_OIDC_ISSUER && !iss?.startsWith(`${VERCEL_OIDC_ISSUER}/`)) return;
			const ownerId = asString(claims?.owner_id);
			return ownerId?.startsWith("team_") ? ownerId : void 0;
		} catch {
			return;
		}
	}
	function untilAborted(promise, signal) {
		return new Promise((resolve, reject) => {
			const onAbort = () => reject(signal.reason);
			if (signal.aborted) {
				onAbort();
				return;
			}
			signal.addEventListener("abort", onAbort, { once: true });
			promise.then((value) => {
				signal.removeEventListener("abort", onAbort);
				resolve(value);
			}, (error) => {
				signal.removeEventListener("abort", onAbort);
				reject(error);
			});
		});
	}
	function waitAtMost(promise, ms, fallback) {
		return new Promise((resolve, reject) => {
			const timer = setTimeout(() => resolve(fallback), ms);
			promise.then((value) => {
				clearTimeout(timer);
				resolve(value);
			}, (error) => {
				clearTimeout(timer);
				reject(error);
			});
		});
	}
	async function readOidcToken(oidcToken) {
		const token = typeof oidcToken === "function" ? await oidcToken() : oidcToken;
		if (typeof token !== "string" || !token.trim()) throw new import_auth_errors.VercelAppTokenError("The OIDC token is empty.");
		return token.trim();
	}
	async function requestVercelAppToken({ clientId, teamId, auth, signal }) {
		const form = new URLSearchParams({
			grant_type: "client_credentials",
			client_id: clientId
		});
		if ("clientSecret" in auth) form.set("client_secret", auth.clientSecret);
		else {
			form.set("client_assertion_type", OIDC_BEARER_ASSERTION_TYPE);
			form.set("client_assertion", auth.oidcToken);
		}
		if (teamId) form.set("team_id", teamId);
		const response = await fetch(TOKEN_ENDPOINT, {
			method: "POST",
			headers: {
				"Content-Type": "application/x-www-form-urlencoded",
				Accept: "application/json",
				"User-Agent": `@vercel/oidc@${import_version.version}`
			},
			body: form,
			signal
		});
		let data;
		try {
			data = await response.json();
		} catch (error) {
			if (response.ok && !(error instanceof SyntaxError)) throw error;
			data = void 0;
		}
		if (!response.ok) throw createErrorFromResponse(response, data);
		if (!data || typeof data !== "object") throw new import_auth_errors.VercelAppTokenError("Failed to get a Vercel App token: response was not a JSON object", { status: response.status });
		const body = data;
		if (typeof body.access_token !== "string" || !body.access_token) throw new import_auth_errors.VercelAppTokenError("Failed to get a Vercel App token: response did not contain an access token", { status: response.status });
		if (typeof body.token_type !== "string" || body.token_type.toLowerCase() !== "bearer") throw new import_auth_errors.VercelAppTokenError("Failed to get a Vercel App token: response did not contain a Bearer token", { status: response.status });
		const expiresIn = typeof body.expires_in === "number" && Number.isFinite(body.expires_in) && body.expires_in > 0 ? body.expires_in : 0;
		return {
			accessToken: body.access_token,
			expiresIn
		};
	}
	function createErrorFromResponse(response, data) {
		const body = asRecord(data);
		const apiError = asRecord(body?.error);
		const code = asString(body?.error) ?? asString(apiError?.code);
		const reason = [code, asString(body?.error_description) ?? asString(apiError?.message)].filter(Boolean).join(": ") || response.statusText || "unknown error";
		return new import_auth_errors.VercelAppTokenError(`Failed to get a Vercel App token (HTTP ${response.status}): ${reason}`, {
			code,
			status: response.status,
			retryAfterMs: parseRetryAfterMs(response.headers.get("retry-after"))
		});
	}
	function asRecord(value) {
		return value && typeof value === "object" ? value : void 0;
	}
	function asString(value) {
		return typeof value === "string" ? value : void 0;
	}
	0 && (module.exports = {
		createVercelAppAuthHeaders,
		createVercelAppTokenProvider
	});
}));
// node_modules/@vercel/oidc/dist/oidc-token-from-file.js
var require_oidc_token_from_file = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var __defProp = Object.defineProperty;
	var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
	var __getOwnPropNames = Object.getOwnPropertyNames;
	var __hasOwnProp = Object.prototype.hasOwnProperty;
	var __export = (target, all) => {
		for (var name in all) __defProp(target, name, {
			get: all[name],
			enumerable: true
		});
	};
	var __copyProps = (to, from, except, desc) => {
		if (from && typeof from === "object" || typeof from === "function") {
			for (let key of __getOwnPropNames(from)) if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
				get: () => from[key],
				enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
			});
		}
		return to;
	};
	var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
	var oidc_token_from_file_exports = {};
	__export(oidc_token_from_file_exports, { oidcTokenFromFile: () => oidcTokenFromFile });
	module.exports = __toCommonJS(oidc_token_from_file_exports);
	var import_promises = (/* @__PURE__ */ __require())("node:fs/promises");
	var import_auth_errors = require_auth_errors();
	function oidcTokenFromFile(filePath) {
		if (!filePath) throw new TypeError("`filePath` is required.");
		let pendingRead;
		return () => {
			pendingRead ??= readTokenFile(filePath).finally(() => {
				pendingRead = void 0;
			});
			return pendingRead;
		};
	}
	async function readTokenFile(filePath) {
		const token = (await (0, import_promises.readFile)(filePath, "utf8")).trim();
		if (!token) throw new import_auth_errors.VercelAppTokenError(`The OIDC token file is empty: ${filePath}`);
		return token;
	}
	0 && (module.exports = { oidcTokenFromFile });
}));
// node_modules/@vercel/oidc/dist/index.js
var require_dist = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var __defProp = Object.defineProperty;
	var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
	var __getOwnPropNames = Object.getOwnPropertyNames;
	var __hasOwnProp = Object.prototype.hasOwnProperty;
	var __export = (target, all) => {
		for (var name in all) __defProp(target, name, {
			get: all[name],
			enumerable: true
		});
	};
	var __copyProps = (to, from, except, desc) => {
		if (from && typeof from === "object" || typeof from === "function") {
			for (let key of __getOwnPropNames(from)) if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
				get: () => from[key],
				enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
			});
		}
		return to;
	};
	var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
	var src_exports = {};
	__export(src_exports, {
		AccessTokenMissingError: () => import_auth_errors.AccessTokenMissingError,
		RefreshAccessTokenFailedError: () => import_auth_errors.RefreshAccessTokenFailedError,
		VercelAppTokenError: () => import_auth_errors.VercelAppTokenError,
		createVercelAppAuthHeaders: () => import_create_vercel_app_token_provider.createVercelAppAuthHeaders,
		createVercelAppTokenProvider: () => import_create_vercel_app_token_provider.createVercelAppTokenProvider,
		exchangeVercelOidcToken: () => import_exchange_vercel_oidc_token.exchangeVercelOidcToken,
		getContext: () => import_get_context.getContext,
		getVercelOidcToken: () => import_get_vercel_oidc_token_with_refresh.getVercelOidcToken,
		getVercelOidcTokenSync: () => import_get_vercel_oidc_token_sync.getVercelOidcTokenSync,
		getVercelToken: () => import_token_util.getVercelToken,
		oidcTokenFromFile: () => import_oidc_token_from_file.oidcTokenFromFile
	});
	module.exports = __toCommonJS(src_exports);
	var import_get_vercel_oidc_token_with_refresh = require_get_vercel_oidc_token_with_refresh();
	var import_get_vercel_oidc_token_sync = require_get_vercel_oidc_token_sync();
	var import_get_context = require_get_context();
	var import_auth_errors = require_auth_errors();
	var import_exchange_vercel_oidc_token = require_exchange_vercel_oidc_token();
	var import_token_util = require_token_util();
	var import_create_vercel_app_token_provider = require_create_vercel_app_token_provider();
	var import_oidc_token_from_file = require_oidc_token_from_file();
	0 && (module.exports = {
		AccessTokenMissingError,
		RefreshAccessTokenFailedError,
		VercelAppTokenError,
		createVercelAppAuthHeaders,
		createVercelAppTokenProvider,
		exchangeVercelOidcToken,
		getContext,
		getVercelOidcToken,
		getVercelOidcTokenSync,
		getVercelToken,
		oidcTokenFromFile
	});
}));
export { require_token_error as i, require_token_util as n, require_cli_files as r, require_dist as t };
