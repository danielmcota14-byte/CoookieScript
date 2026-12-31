import { o as __toESM, t as __commonJSMin } from "../_runtime.mjs";
import { f as DefaultChatTransport, t as AbstractChat } from "./ai.mjs";
import { n as require_react, t as require_jsx_runtime } from "./react.mjs";
// node_modules/throttleit/index.js
var require_throttleit = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	function throttle(function_, wait) {
		if (typeof function_ !== "function") throw new TypeError(`Expected the first argument to be a \`function\`, got \`${typeof function_}\`.`);
		let timeoutId;
		let lastCallTime = 0;
		return function throttled(...arguments_) {
			clearTimeout(timeoutId);
			const now = Date.now();
			const delayForNextCall = wait - (now - lastCallTime);
			if (delayForNextCall <= 0) {
				lastCallTime = now;
				function_.apply(this, arguments_);
			} else timeoutId = setTimeout(() => {
				lastCallTime = Date.now();
				function_.apply(this, arguments_);
			}, delayForNextCall);
		};
	}
	module.exports = throttle;
}));
// node_modules/@ai-sdk/react/dist/index.js
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_throttleit = /* @__PURE__ */ __toESM(require_throttleit(), 1);
require_jsx_runtime();
function throttle(fn, waitMs) {
	return waitMs != null ? (0, import_throttleit.default)(fn, waitMs) : fn;
}
function cloneMetadata(metadata) {
	if (Array.isArray(metadata)) return [...metadata];
	if (metadata != null && typeof metadata === "object" && (Object.getPrototypeOf(metadata) === Object.prototype || Object.getPrototypeOf(metadata) === null)) return { ...metadata };
	return metadata;
}
var ReactChatState = class {
	#messages;
	#status;
	#error;
	#queuedMessages;
	#messagesCallbacks;
	#queuedMessagesCallbacks;
	#statusCallbacks;
	#errorCallbacks;
	constructor(initialMessages = []) {
		this.#status = "ready";
		this.#error = void 0;
		this.#queuedMessages = [];
		this.#messagesCallbacks = /* @__PURE__ */ new Set();
		this.#queuedMessagesCallbacks = /* @__PURE__ */ new Set();
		this.#statusCallbacks = /* @__PURE__ */ new Set();
		this.#errorCallbacks = /* @__PURE__ */ new Set();
		this.pushMessage = (message) => {
			this.#messages = this.#messages.concat(message);
			this.#callMessagesCallbacks();
		};
		this.popMessage = () => {
			this.#messages = this.#messages.slice(0, -1);
			this.#callMessagesCallbacks();
		};
		this.replaceMessage = (index, message) => {
			this.#messages = [
				...this.#messages.slice(0, index),
				this.snapshot(message),
				...this.#messages.slice(index + 1)
			];
			this.#callMessagesCallbacks();
		};
		this.snapshot = (value) => {
			if (value == null || typeof value !== "object" || !("parts" in value) || !Array.isArray(value.parts)) return value;
			const message = value;
			const snapshot = {
				...message,
				parts: message.parts.map((part) => ({ ...part }))
			};
			if ("metadata" in message) snapshot.metadata = cloneMetadata(message.metadata);
			return snapshot;
		};
		this["~registerMessagesCallback"] = (onChange, throttleWaitMs) => {
			const callback = throttleWaitMs ? throttle(onChange, throttleWaitMs) : onChange;
			this.#messagesCallbacks.add(callback);
			return () => {
				this.#messagesCallbacks.delete(callback);
			};
		};
		this["~registerStatusCallback"] = (onChange) => {
			this.#statusCallbacks.add(onChange);
			return () => {
				this.#statusCallbacks.delete(onChange);
			};
		};
		this["~registerErrorCallback"] = (onChange) => {
			this.#errorCallbacks.add(onChange);
			return () => {
				this.#errorCallbacks.delete(onChange);
			};
		};
		this["~registerQueuedMessagesCallback"] = (onChange) => {
			this.#queuedMessagesCallbacks.add(onChange);
			return () => {
				this.#queuedMessagesCallbacks.delete(onChange);
			};
		};
		this.#callMessagesCallbacks = () => {
			this.#messagesCallbacks.forEach((callback) => callback());
		};
		this.#callStatusCallbacks = () => {
			this.#statusCallbacks.forEach((callback) => callback());
		};
		this.#callErrorCallbacks = () => {
			this.#errorCallbacks.forEach((callback) => callback());
		};
		this.#messages = initialMessages;
	}
	get status() {
		return this.#status;
	}
	set status(newStatus) {
		this.#status = newStatus;
		this.#callStatusCallbacks();
	}
	get error() {
		return this.#error;
	}
	set error(newError) {
		this.#error = newError;
		this.#callErrorCallbacks();
	}
	get experimental_queuedMessages() {
		return this.#queuedMessages;
	}
	set experimental_queuedMessages(newQueuedMessages) {
		this.#queuedMessages = newQueuedMessages;
		this.#queuedMessagesCallbacks.forEach((callback) => callback());
	}
	get messages() {
		return this.#messages;
	}
	set messages(newMessages) {
		this.#messages = [...newMessages];
		this.#callMessagesCallbacks();
	}
	#callMessagesCallbacks;
	#callStatusCallbacks;
	#callErrorCallbacks;
};
var Chat = class extends AbstractChat {
	#state;
	constructor({ messages, ...init }) {
		const state = new ReactChatState(messages);
		super({
			...init,
			state
		});
		this["~registerMessagesCallback"] = (onChange, throttleWaitMs) => this.#state["~registerMessagesCallback"](onChange, throttleWaitMs);
		this["~registerStatusCallback"] = (onChange) => this.#state["~registerStatusCallback"](onChange);
		this["~registerErrorCallback"] = (onChange) => this.#state["~registerErrorCallback"](onChange);
		this["~registerQueuedMessagesCallback"] = (onChange) => this.#state["~registerQueuedMessagesCallback"](onChange);
		this.#state = state;
	}
};
var automaticResumeStates = /* @__PURE__ */ new WeakMap();
/**
* When the document becomes visible again, resume the chat stream if it was
* interrupted by a network disconnect while the page was in the background.
*/
function resumeOnVisible({ chat, state }) {
	if (document.visibilityState !== "visible" || state.pendingVisibilityResume != null) return;
	const isRegistered = () => automaticResumeStates.get(chat) === state && state.registrations.size > 0;
	const clearPendingResume = () => {
		state.pendingVisibilityResume = void 0;
	};
	state.pendingVisibilityResume = chat["~resumeStreamIfDisconnected"]({ shouldResume: () => isRegistered() && document.visibilityState === "visible" }).then(clearPendingResume, clearPendingResume);
}
function registerAutomaticResume({ chat, registration }) {
	let state = automaticResumeStates.get(chat);
	if (state == null) {
		const newState = { registrations: /* @__PURE__ */ new Set() };
		automaticResumeStates.set(chat, newState);
		state = newState;
		if (typeof document !== "undefined") {
			const onVisibilityChange = () => resumeOnVisible({
				chat,
				state: newState
			});
			document.addEventListener("visibilitychange", onVisibilityChange);
			newState.cleanupVisibilityListener = () => {
				document.removeEventListener("visibilitychange", onVisibilityChange);
			};
		}
	}
	const { registrations } = state;
	const shouldResume = registrations.size === 0;
	registrations.add(registration);
	if (shouldResume && chat.status !== "submitted" && chat.status !== "streaming") chat.resumeStream();
	return () => {
		registrations.delete(registration);
		if (registrations.size === 0) {
			state.cleanupVisibilityListener?.();
			automaticResumeStates.delete(chat);
		}
	};
}
function readChatSnapshot(chat) {
	return {
		chat,
		messages: chat.messages,
		status: chat.status,
		error: chat.error,
		experimental_queuedMessages: chat.experimental_queuedMessages
	};
}
function equalChatSnapshots(current, next) {
	return current.chat === next.chat && current.messages === next.messages && current.status === next.status && current.error === next.error && current.experimental_queuedMessages === next.experimental_queuedMessages;
}
function useChat({ throttle, experimental_throttle, resume = false, ...options } = {}) {
	const throttleWaitMs = throttle ?? experimental_throttle;
	const automaticResumeRegistration = import_react.useRef({});
	const latestRef = import_react.useRef({});
	if (!("chat" in options)) latestRef.current = {
		onToolCall: options.onToolCall,
		onData: options.onData,
		onFinish: options.onFinish,
		onError: options.onError,
		sendAutomaticallyWhen: options.sendAutomaticallyWhen,
		transport: options.transport
	};
	let defaultTransport;
	const getTransport = () => latestRef.current.transport ?? (defaultTransport ??= new DefaultChatTransport());
	const chatOptions = {
		...options,
		transport: {
			get resumeStreamIsReplay() {
				return getTransport().resumeStreamIsReplay;
			},
			sendMessages: (sendOptions) => getTransport().sendMessages(sendOptions),
			reconnectToStream: (reconnectOptions) => getTransport().reconnectToStream(reconnectOptions)
		},
		onToolCall: (arg) => latestRef.current.onToolCall?.(arg),
		onData: (arg) => latestRef.current.onData?.(arg),
		onFinish: (arg) => latestRef.current.onFinish?.(arg),
		onError: (arg) => latestRef.current.onError?.(arg),
		sendAutomaticallyWhen: (arg) => latestRef.current.sendAutomaticallyWhen?.(arg) ?? false
	};
	const chatKey = "chat" in options ? options.chat : options.id;
	const { chat, isExternallyManaged } = import_react.useMemo(() => ({
		chat: "chat" in options ? options.chat : new Chat(chatOptions),
		isExternallyManaged: "chat" in options
	}), [chatKey]);
	import_react.useEffect(() => {
		if (isExternallyManaged) return;
		return () => {
			chat.stop();
		};
	}, [chat, isExternallyManaged]);
	const [snapshot, setSnapshot] = import_react.useState(() => readChatSnapshot(chat));
	if (snapshot.chat !== chat) setSnapshot(readChatSnapshot(chat));
	import_react.useEffect(() => {
		let isSubscribed = true;
		const publishSnapshot = () => {
			if (!isSubscribed) return;
			const nextSnapshot = readChatSnapshot(chat);
			setSnapshot((current) => current.chat !== chat || equalChatSnapshots(current, nextSnapshot) ? current : nextSnapshot);
		};
		const unsubscribes = [
			chat["~registerMessagesCallback"](publishSnapshot, throttleWaitMs),
			chat["~registerStatusCallback"](publishSnapshot),
			chat["~registerErrorCallback"](publishSnapshot),
			chat["~registerQueuedMessagesCallback"](publishSnapshot)
		];
		const nextSnapshot = readChatSnapshot(chat);
		setSnapshot((current) => equalChatSnapshots(current, nextSnapshot) ? current : nextSnapshot);
		return () => {
			isSubscribed = false;
			unsubscribes.forEach((unsubscribe) => unsubscribe());
		};
	}, [chat, throttleWaitMs]);
	const { messages, status, error, experimental_queuedMessages } = snapshot;
	const setMessages = import_react.useCallback((messagesParam) => {
		if (typeof messagesParam === "function") messagesParam = messagesParam(chat.messages);
		chat.messages = messagesParam;
	}, [chat]);
	import_react.useEffect(() => {
		if (resume) return registerAutomaticResume({
			chat,
			registration: automaticResumeRegistration.current
		});
	}, [resume, chat]);
	return {
		get id() {
			return chat.id;
		},
		messages,
		setMessages,
		sendMessage: chat.sendMessage,
		regenerate: chat.regenerate,
		clearError: chat.clearError,
		stop: chat.stop,
		error,
		resumeStream: chat.resumeStream,
		status,
		/**
		* @deprecated Use `addToolOutput` instead.
		*/
		addToolResult: chat.addToolOutput,
		addToolOutput: chat.addToolOutput,
		addToolApprovalResponse: chat.addToolApprovalResponse,
		experimental_queuedMessages,
		experimental_removeQueuedMessage: chat.experimental_removeQueuedMessage,
		experimental_sendQueuedMessageNow: chat.experimental_sendQueuedMessageNow
	};
}
export { useChat as t };
