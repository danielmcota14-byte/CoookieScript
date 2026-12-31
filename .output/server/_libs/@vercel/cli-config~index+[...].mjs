import { t as __commonJSMin } from "../../_runtime.mjs";
import { createRequire as __createRequire } from "node:module";
function __require() {
	const require = __createRequire(import.meta.url);
	__require = () => require;
	return require;
}
// node_modules/os-paths/src/lib/index.js
var require_lib$1 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var os = (/* @__PURE__ */ __require())("os");
	var paths = (/* @__PURE__ */ __require())("path");
	var isWinOS = /^win/i.test(process.platform);
	function normalize_path(path) {
		return paths.normalize(paths.join(path, "."));
	}
	var base = () => {
		const { env } = process;
		const object = {};
		object.home = () => normalize_path(os.homedir ? os.homedir() : env.HOME);
		object.temp = () => normalize_path(os.tmpdir ? os.tmpdir() : env.TMPDIR || env.TEMP || env.TMP);
		return object;
	};
	var windows = () => {
		const { env } = process;
		const object = {};
		object.home = () => normalize_path(os.homedir ? os.homedir() : env.USERPROFILE || paths.join(env.HOMEDRIVE, env.HOMEPATH) || env.HOME);
		object.temp = () => normalize_path(os.tmpdir ? os.tmpdir() : env.TEMP || env.TMP || paths.join(env.LOCALAPPDATA || env.SystemRoot || env.windir, "Temp"));
		return object;
	};
	module.exports = new class _OSPaths {
		constructor() {
			const OSPaths = function() {
				return new _OSPaths();
			};
			this._fn = OSPaths;
			const extension = isWinOS ? windows() : base();
			Object.keys(extension).forEach((key) => {
				this._fn[key] = extension[key];
			});
			return this._fn;
		}
	}();
}));
// node_modules/xdg-portable/src/lib/index.js
var require_lib = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var path = (/* @__PURE__ */ __require())("path");
	var osPaths = require_lib$1();
	var linux = () => {
		const object = {};
		object.cache = () => process.env.XDG_CACHE_HOME || path.join(osPaths.home() || osPaths.temp(), ".cache");
		object.config = () => process.env.XDG_CONFIG_HOME || path.join(osPaths.home() || osPaths.temp(), ".config");
		object.data = () => process.env.XDG_DATA_HOME || path.join(osPaths.home() || osPaths.temp(), ".local", "share");
		object.runtime = () => process.env.XDG_RUNTIME_DIR || void 0;
		object.state = () => process.env.XDG_STATE_HOME || path.join(osPaths.home() || osPaths.temp(), ".local", "state");
		return object;
	};
	var macos = () => {
		const object = {};
		object.cache = () => process.env.XDG_CACHE_HOME || path.join(path.join(osPaths.home() || osPaths.temp(), "Library"), "Caches");
		object.config = () => process.env.XDG_CONFIG_HOME || path.join(path.join(osPaths.home() || osPaths.temp(), "Library"), "Preferences");
		object.data = () => process.env.XDG_DATA_HOME || path.join(path.join(osPaths.home() || osPaths.temp(), "Library"), "Application Support");
		object.runtime = () => process.env.XDG_RUNTIME_DIR || void 0;
		object.state = () => process.env.XDG_STATE_HOME || path.join(path.join(osPaths.home() || osPaths.temp(), "Library"), "State");
		return object;
	};
	var windows = () => {
		const object = {};
		object.cache = () => {
			const localAppData = process.env.LOCALAPPDATA || path.join(osPaths.home() || osPaths.temp(), "AppData", "Local");
			return process.env.XDG_CACHE_HOME || path.join(localAppData, "xdg.cache");
		};
		object.config = () => {
			const appData = process.env.APPDATA || path.join(osPaths.home() || osPaths.temp(), "AppData", "Roaming");
			return process.env.XDG_CONFIG_HOME || path.join(appData, "xdg.config");
		};
		object.data = () => {
			const appData = process.env.APPDATA || path.join(osPaths.home() || osPaths.temp(), "AppData", "Roaming");
			return process.env.XDG_DATA_HOME || path.join(appData, "xdg.data");
		};
		object.runtime = () => process.env.XDG_RUNTIME_DIR || void 0;
		object.state = () => {
			const localAppData = process.env.LOCALAPPDATA || path.join(osPaths.home() || osPaths.temp(), "AppData", "Local");
			return process.env.XDG_STATE_HOME || path.join(localAppData, "xdg.state");
		};
		return object;
	};
	var _XDGPortable = () => {
		const XDGPortable = function() {
			return _XDGPortable();
		};
		let extension = {};
		if (/^darwin$/i.test(process.platform)) extension = macos();
		else if (/^win/i.test(process.platform)) extension = windows();
		else extension = linux();
		extension.configDirs = () => {
			const dirs = [];
			dirs.push(extension.config());
			if (process.env.XDG_CONFIG_DIRS) dirs.push(...process.env.XDG_CONFIG_DIRS.split(path.delimiter));
			return dirs;
		};
		extension.dataDirs = () => {
			const dirs = [];
			dirs.push(extension.data());
			if (process.env.XDG_DATA_DIRS) dirs.push(...process.env.XDG_DATA_DIRS.split(path.delimiter));
			return dirs;
		};
		Object.keys(extension).forEach((key) => {
			XDGPortable[key] = extension[key];
		});
		return XDGPortable;
	};
	module.exports = _XDGPortable();
}));
// node_modules/xdg-app-paths/index.js
var require_xdg_app_paths = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var path = (/* @__PURE__ */ __require())("path");
	var os = (/* @__PURE__ */ __require())("os");
	var xdg = require_lib();
	var isWinOS = /^win/i.test(process.platform);
	function _normalizeOptions(options, isolated) {
		options = options || {};
		if (typeof options !== "object") options = { isolated: options };
		options.isolated = options.isolated === void 0 || options.isolated === null ? isolated : options.isolated;
		if (typeof options.isolated !== "boolean") throw new TypeError(`Expected boolean for "isolated" argument, got ${typeof options.isolated}`);
		return options;
	}
	var base = (name, isolated) => {
		const object = {};
		object.cache = (options = { isolated: null }) => {
			options = _normalizeOptions(options, isolated);
			return path.join(xdg.cache(), options.isolated ? name : "");
		};
		object.config = (options = { isolated: null }) => {
			options = _normalizeOptions(options, isolated);
			return path.join(xdg.config(), options.isolated ? name : "");
		};
		object.data = (options = { isolated: null }) => {
			options = _normalizeOptions(options, isolated);
			return path.join(xdg.data(), options.isolated ? name : "");
		};
		object.runtime = (options = { isolated: null }) => {
			options = _normalizeOptions(options, isolated);
			return xdg.runtime() ? path.join(xdg.runtime(), options.isolated ? name : "") : void 0;
		};
		object.state = (options = { isolated: null }) => {
			options = _normalizeOptions(options, isolated);
			return path.join(xdg.state(), options.isolated ? name : "");
		};
		object.configDirs = (options = { isolated: null }) => {
			options = _normalizeOptions(options, isolated);
			return xdg.configDirs().map((s) => path.join(s, options.isolated ? name : ""));
		};
		object.dataDirs = (options = { isolated: null }) => {
			options = _normalizeOptions(options, isolated);
			return xdg.dataDirs().map((s) => path.join(s, options.isolated ? name : ""));
		};
		return object;
	};
	var windows = (name, isolated) => {
		const { env } = process;
		const homedir = os.homedir();
		const tmpdir = os.tmpdir();
		const appData = env.APPDATA || path.join(homedir || tmpdir, "AppData", "Roaming");
		const localAppData = env.LOCALAPPDATA || path.join(homedir || tmpdir, "AppData", "Local");
		const object = {};
		object.cache = (options = { isolated: null }) => {
			options = _normalizeOptions(options, isolated);
			return !options.isolated || env.XDG_CACHE_HOME ? path.join(xdg.cache(), options.isolated ? name : "") : path.join(localAppData, options.isolated ? name : "", "Cache");
		};
		object.config = (options = { isolated: null }) => {
			options = _normalizeOptions(options, isolated);
			return !options.isolated || env.XDG_CONFIG_HOME ? path.join(xdg.config(), options.isolated ? name : "") : path.join(appData, options.isolated ? name : "", "Config");
		};
		object.data = (options = { isolated: null }) => {
			options = _normalizeOptions(options, isolated);
			return !options.isolated || env.XDG_DATA_HOME ? path.join(xdg.data(), options.isolated ? name : "") : path.join(appData, options.isolated ? name : "", "Data");
		};
		object.runtime = (options = { isolated: null }) => {
			options = _normalizeOptions(options, isolated);
			return xdg.runtime() ? path.join(xdg.runtime(), options.isolated ? name : "") : void 0;
		};
		object.state = (options = { isolated: null }) => {
			options = _normalizeOptions(options, isolated);
			return !options.isolated || env.XDG_STATE_HOME ? path.join(xdg.state(), options.isolated ? name : "") : path.join(localAppData, options.isolated ? name : "", "State");
		};
		object.configDirs = (options = { isolated: null }) => {
			options = _normalizeOptions(options, isolated);
			const dirs = [object.config(options)];
			if (env.XDG_CONFIG_DIRS) dirs.push(...env.XDG_CONFIG_DIRS.split(path.delimiter).map((s) => path.join(s, options.isolated ? name : "")));
			return dirs;
		};
		object.dataDirs = (options = { isolated: null }) => {
			options = _normalizeOptions(options, isolated);
			const dirs = [object.data(options)];
			if (env.XDG_DATA_DIRS) dirs.push(...env.XDG_DATA_DIRS.split(path.delimiter).map((s) => path.join(s, options.isolated ? name : "")));
			return dirs;
		};
		return object;
	};
	module.exports = new class _XDGAppPaths {
		constructor(options = {
			name: null,
			suffix: null,
			isolated: true
		}) {
			const XDGAppPaths = function(options = {
				name: null,
				suffix: null,
				isolated: true
			}) {
				return new _XDGAppPaths(options);
			};
			this._fn = XDGAppPaths;
			options = options || {};
			if (typeof options !== "object") options = { name: options };
			let name = options.name || "";
			if (typeof name !== "string") throw new TypeError(`Expected string for "name" argument, got ${typeof name}`);
			const suffix = options.suffix || "";
			if (typeof suffix !== "string") throw new TypeError(`Expected string for "suffix" argument, got ${typeof suffix}`);
			const isolated = options.isolated === void 0 || options.isolated === null ? true : options.isolated;
			if (typeof isolated !== "boolean") throw new TypeError(`Expected boolean for "isolated" argument, got ${typeof isolated}`);
			if (!name) name = path.parse(process.pkg ? process.execPath : (/* @__PURE__ */ __require()).main ? (/* @__PURE__ */ __require()).main.filename : process.argv[0]).name;
			if (suffix) name += suffix;
			this._fn.$name = () => name;
			this._fn.$isolated = () => isolated;
			const extension = isWinOS ? windows(name, isolated) : base(name, isolated);
			Object.keys(extension).forEach((key) => {
				this._fn[key] = extension[key];
			});
			return this._fn;
		}
	}();
}));
// node_modules/@vercel/cli-config/dist/paths.js
var require_paths = /* @__PURE__ */ __commonJSMin(((exports, module, this$1) => {
	var __importDefault = this$1 && this$1.__importDefault || function(mod) {
		return mod && mod.__esModule ? mod : { "default": mod };
	};
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.getDataPath = getDataPath;
	exports.getCachePath = getCachePath;
	exports.getGlobalPathConfig = getGlobalPathConfig;
	exports.getConfigFilePath = getConfigFilePath;
	exports.getAuthConfigFilePath = getAuthConfigFilePath;
	exports.getDpopAuthConfigFilePath = getDpopAuthConfigFilePath;
	exports.readGlobalConfigFlag = readGlobalConfigFlag;
	var node_fs_1 = __importDefault((/* @__PURE__ */ __require())("node:fs"));
	var node_path_1 = __importDefault((/* @__PURE__ */ __require())("node:path"));
	var node_os_1 = (/* @__PURE__ */ __require())("node:os");
	function isReadableDirectory(targetPath) {
		try {
			return node_fs_1.default.lstatSync(targetPath).isDirectory();
		} catch (_) {
			return false;
		}
	}
	function getAppPaths(appName) {
		return require_xdg_app_paths()(appName);
	}
	function getDataDirectories(appName) {
		return getAppPaths(appName).dataDirs();
	}
	/** Canonical platform application-data directory for the Vercel CLI. */
	function getDataPath() {
		return getDataDirectories("com.vercel.cli")[0];
	}
	/** Canonical platform cache directory for the Vercel CLI. */
	function getCachePath() {
		const xdgCacheHome = process.env.XDG_CACHE_HOME;
		if (xdgCacheHome) return node_path_1.default.join(xdgCacheHome, "com.vercel.cli");
		return getAppPaths("com.vercel.cli").cache();
	}
	/**
	* The Windows data directory of xdg-app-paths 5.5, which installs resolved
	* from this package's earlier `5` range: `%APPDATA%\xdg.data\com.vercel.cli`
	* instead of 5.1.0's `%APPDATA%\com.vercel.cli\Data`. With XDG_DATA_HOME set,
	* both versions use it, so there is nothing to fall back to.
	*/
	function getLegacyWindowsDataDirectory() {
		if (process.platform !== "win32" || process.env.XDG_DATA_HOME) return;
		const appData = process.env.APPDATA || node_path_1.default.join((0, node_os_1.homedir)(), "AppData", "Roaming");
		return node_path_1.default.join(appData, "xdg.data", "com.vercel.cli");
	}
	function getGlobalPathConfig() {
		const vercelDirectories = getDataDirectories("com.vercel.cli");
		const legacyWindowsDirectory = getLegacyWindowsDataDirectory();
		return [
			...vercelDirectories,
			...legacyWindowsDirectory ? [legacyWindowsDirectory] : [],
			node_path_1.default.join((0, node_os_1.homedir)(), ".now"),
			...getDataDirectories("now")
		].find((configPath) => isReadableDirectory(configPath)) || vercelDirectories[0];
	}
	function getConfigFilePath(configDir) {
		return node_path_1.default.join(configDir, "config.json");
	}
	function getAuthConfigFilePath(configDir) {
		return node_path_1.default.join(configDir, "auth.json");
	}
	/** Where a DPoP login is saved, apart from `auth.json` so older CLIs never read it. */
	function getDpopAuthConfigFilePath(configDir) {
		return node_path_1.default.join(configDir, "credentials.json");
	}
	function readGlobalConfigFlag(configPath, key) {
		try {
			const content = node_fs_1.default.readFileSync(configPath, "utf8").replace(/^\uFEFF/, "");
			const parsed = JSON.parse(content);
			if (parsed && typeof parsed === "object") return parsed[key];
		} catch {}
	}
}));
export { require_paths as t };
