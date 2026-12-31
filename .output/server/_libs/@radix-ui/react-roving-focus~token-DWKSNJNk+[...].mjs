import { o as __toESM } from "../../_runtime.mjs";
import { n as require_react, t as require_jsx_runtime } from "../react.mjs";
import { t as require_react_dom } from "../react-dom.mjs";
import { E as getRootActiveElement, S as composeEventHandlers, T as getOwnerWindow, b as useId, g as wrapArray, j as Primitive, v as useCallbackRef, y as useControllableState } from "./react-dialog~_communityId-CRx4rW2c~_postId-CKnWw4Pg~community-8NswTNY2~toke~jfljrobs+[...].mjs";
import { t as createCollection } from "../radix-ui__react-collection.mjs";
import { i as useComposedRefs } from "./react-collection~_communityId-CRx4rW2c~_postId-CKnWw4Pg~community-8NswTNY2~~jbuz6vqp+[...].mjs";
import { n as createContextScope, t as useLayoutEffect2 } from "./react-collection~_communityId-CRx4rW2c~_postId-CKnWw4Pg~community-8NswTNY2~~pefyo4hx+[...].mjs";
import { t as useDirection } from "../radix-ui__react-direction.mjs";
// node_modules/@radix-ui/react-use-is-hydrated/dist/index.mjs
var import_react_dom = /* @__PURE__ */ __toESM(require_react_dom(), 1);
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var __defProp$1 = Object.defineProperty;
var __name$1 = (target, value) => __defProp$1(target, "name", {
	value,
	configurable: true
});
var _isHydrated = false;
function useIsHydrated() {
	const [isHydrated, setIsHydrated] = import_react.useState(_isHydrated);
	import_react.useEffect(() => {
		if (!_isHydrated) {
			_isHydrated = true;
			setIsHydrated(true);
		}
	}, []);
	return isHydrated;
}
__name$1(useIsHydrated, "useIsHydrated");
var useReactSyncExternalStore = import_react[" useSyncExternalStore ".trim().toString()];
function subscribe() {
	return () => {};
}
__name$1(subscribe, "subscribe");
function useIsHydratedModern() {
	return useReactSyncExternalStore(subscribe, () => true, () => false);
}
__name$1(useIsHydratedModern, "useIsHydratedModern");
var useIsHydrated2 = typeof useReactSyncExternalStore === "function" ? useIsHydratedModern : useIsHydrated;
// node_modules/@radix-ui/react-roving-focus/dist/index.mjs
var import_jsx_runtime = require_jsx_runtime();
var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", {
	value,
	configurable: true
});
var ENTRY_FOCUS = "rovingFocusGroup.onEntryFocus";
var EVENT_OPTIONS = {
	bubbles: false,
	cancelable: true
};
var GROUP_NAME = "RovingFocusGroup";
var [Collection, useCollection, createCollectionScope] = createCollection(GROUP_NAME);
var [createRovingFocusGroupContext, createRovingFocusGroupScope] = createContextScope(GROUP_NAME, [createCollectionScope]);
var Orientation = {
	Vertical: "vertical",
	Horizontal: "horizontal"
};
var Direction = {
	LTR: "ltr",
	RTL: "rtl"
};
var [RovingFocusProvider, useRovingFocusContext] = createRovingFocusGroupContext(GROUP_NAME);
var RovingFocusGroup = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name(function RovingFocusGroup2(props, forwardedRef) {
	return /* @__PURE__ */ import_jsx_runtime.jsx(Collection.Provider, {
		scope: props.__scopeRovingFocusGroup,
		children: /* @__PURE__ */ import_jsx_runtime.jsx(Collection.Slot, {
			scope: props.__scopeRovingFocusGroup,
			children: /* @__PURE__ */ import_jsx_runtime.jsx(RovingFocusGroupImpl, {
				...props,
				ref: forwardedRef
			})
		})
	});
}, "RovingFocusGroup"));
var RovingFocusGroupImpl = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name(function RovingFocusGroupImpl2(props, forwardedRef) {
	const { __scopeRovingFocusGroup, orientation, loop = false, dir, currentTabStopId: currentTabStopIdProp, defaultCurrentTabStopId, onCurrentTabStopIdChange, onEntryFocus, preventScrollOnEntryFocus = false, ...groupProps } = props;
	const ref = import_react.useRef(null);
	const composedRefs = useComposedRefs(forwardedRef, ref);
	const direction = useDirection(dir);
	const [currentTabStopId, setCurrentTabStopId] = useControllableState({
		prop: currentTabStopIdProp,
		defaultProp: defaultCurrentTabStopId ?? null,
		onChange: onCurrentTabStopIdChange,
		caller: GROUP_NAME
	});
	const [isTabbingBackOut, setIsTabbingBackOut] = import_react.useState(false);
	const handleEntryFocus = useCallbackRef(onEntryFocus);
	const getItems = useCollection(__scopeRovingFocusGroup);
	const isClickFocusRef = import_react.useRef(false);
	const isFocusedWhileDocumentBlurredRef = import_react.useRef(false);
	const [focusableItemsCount, setFocusableItemsCount] = import_react.useState(0);
	const pendingFocusMoveRef = import_react.useRef(null);
	const pendingTimersRef = import_react.useRef(/* @__PURE__ */ new Set());
	const focusMoveCountRef = import_react.useRef(0);
	const loopRef = import_react.useRef(loop);
	useLayoutEffect2(() => {
		loopRef.current = loop;
	}, [loop]);
	const clearPendingFocusMoves = import_react.useCallback(() => {
		for (const timerId of pendingTimersRef.current) clearTimeout(timerId);
		pendingTimersRef.current.clear();
	}, []);
	import_react.useEffect(() => clearPendingFocusMoves, [clearPendingFocusMoves]);
	const scheduleFocusMove = import_react.useCallback((origin, intent) => {
		const scheduledAtMoveCount = focusMoveCountRef.current;
		let fallbackCandidates = null;
		if (intent === "prev" || intent === "next") {
			const focusableNodes = getFocusableNodes(getItems());
			fallbackCandidates = getDirectionalCandidates(focusableNodes, intent, origin, loopRef.current) ?? (intent === "prev" ? [...focusableNodes].reverse() : focusableNodes);
		}
		const timerId = setTimeout(() => {
			pendingTimersRef.current.delete(timerId);
			const liveNodes = getFocusableNodes(getItems());
			let candidateNodes = [];
			switch (intent) {
				case "first":
					candidateNodes = liveNodes;
					break;
				case "last":
					candidateNodes = [...liveNodes].reverse();
					break;
				case "prev":
				case "next": {
					const activeElement = focusMoveCountRef.current !== scheduledAtMoveCount ? getRootActiveElement(ref.current ?? origin) : null;
					const resolved = (activeElement ? getDirectionalCandidates(liveNodes, intent, activeElement, loopRef.current) : null) ?? getDirectionalCandidates(liveNodes, intent, origin, loopRef.current);
					if (resolved !== null) candidateNodes = resolved;
					else {
						const liveNodeSet = new Set(liveNodes);
						candidateNodes = (fallbackCandidates ?? []).filter((node) => liveNodeSet.has(node));
					}
					break;
				}
			}
			if (focusFirst(candidateNodes, false, (candidate) => {
				pendingFocusMoveRef.current = {
					target: candidate,
					intent
				};
				return () => {
					pendingFocusMoveRef.current = null;
				};
			})) focusMoveCountRef.current += 1;
		});
		pendingTimersRef.current.add(timerId);
	}, [getItems]);
	const consumeFocusIntent = import_react.useCallback((target) => {
		const pending = pendingFocusMoveRef.current;
		if (pending && pending.target === target) {
			pendingFocusMoveRef.current = null;
			return pending.intent;
		}
	}, []);
	import_react.useEffect(() => {
		const node = ref.current;
		if (node) {
			node.addEventListener(ENTRY_FOCUS, handleEntryFocus);
			return () => node.removeEventListener(ENTRY_FOCUS, handleEntryFocus);
		}
	}, [handleEntryFocus]);
	import_react.useEffect(() => {
		const node = ref.current;
		if (node) {
			const ownerWindow = getOwnerWindow(node);
			const handleWindowFocus = /* @__PURE__ */ __name(() => {
				if (getRootActiveElement(node) !== node) isFocusedWhileDocumentBlurredRef.current = false;
			}, "handleWindowFocus");
			ownerWindow.addEventListener("focus", handleWindowFocus);
			return () => ownerWindow.removeEventListener("focus", handleWindowFocus);
		}
	}, []);
	return /* @__PURE__ */ import_jsx_runtime.jsx(RovingFocusProvider, {
		scope: __scopeRovingFocusGroup,
		orientation,
		dir: direction,
		loop,
		currentTabStopId,
		onItemFocus: import_react.useCallback((tabStopId) => setCurrentTabStopId(tabStopId), [setCurrentTabStopId]),
		onItemShiftTab: import_react.useCallback(() => {
			clearPendingFocusMoves();
			import_react_dom.flushSync(() => setIsTabbingBackOut(true));
		}, [clearPendingFocusMoves]),
		onFocusableItemAdd: import_react.useCallback(() => setFocusableItemsCount((prevCount) => prevCount + 1), []),
		onFocusableItemRemove: import_react.useCallback(() => setFocusableItemsCount((prevCount) => prevCount - 1), []),
		scheduleFocusMove,
		consumeFocusIntent,
		children: /* @__PURE__ */ import_jsx_runtime.jsx(Primitive.div, {
			tabIndex: isTabbingBackOut || focusableItemsCount === 0 ? -1 : 0,
			"data-orientation": orientation,
			...groupProps,
			ref: composedRefs,
			style: {
				outline: "none",
				...props.style
			},
			onMouseDownCapture: composeEventHandlers(props.onMouseDownCapture, () => {
				isClickFocusRef.current = true;
			}),
			onMouseDown: composeEventHandlers(props.onMouseDown, (event) => {
				if (event.defaultPrevented) isClickFocusRef.current = false;
				else if (event.button === 0) clearPendingFocusMoves();
			}, { checkForDefaultPrevented: false }),
			onFocus: composeEventHandlers(props.onFocus, (event) => {
				const isKeyboardFocus = !isClickFocusRef.current;
				const isFocusRestoration = isFocusedWhileDocumentBlurredRef.current && event.relatedTarget === null;
				if (event.target === event.currentTarget && isKeyboardFocus && !isTabbingBackOut && !isFocusRestoration) {
					const entryFocusEvent = new CustomEvent(ENTRY_FOCUS, EVENT_OPTIONS);
					event.currentTarget.dispatchEvent(entryFocusEvent);
					if (!entryFocusEvent.defaultPrevented) {
						const items = getItems().filter((item) => item.focusable);
						focusFirst([
							items.find((item) => item.active),
							items.find((item) => item.id === currentTabStopId),
							...items
						].filter(Boolean).map((item) => item.ref.current), preventScrollOnEntryFocus);
					}
				}
				isClickFocusRef.current = false;
				isFocusedWhileDocumentBlurredRef.current = false;
			}),
			onBlur: composeEventHandlers(props.onBlur, (event) => {
				isFocusedWhileDocumentBlurredRef.current = event.target === event.currentTarget && getRootActiveElement(event.currentTarget) === event.currentTarget;
				setIsTabbingBackOut(false);
			})
		})
	});
}, "RovingFocusGroupImpl"));
var ITEM_NAME = "RovingFocusGroupItem";
var RovingFocusGroupItem = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name(function RovingFocusGroupItem2(props, forwardedRef) {
	const { __scopeRovingFocusGroup, focusable = true, active = false, tabStopId, onRovingFocus, children, ...itemProps } = props;
	const autoId = useId();
	const id = tabStopId || autoId;
	const context = useRovingFocusContext(ITEM_NAME, __scopeRovingFocusGroup);
	const isCurrentTabStop = context.currentTabStopId === id;
	const { onFocusableItemAdd, onFocusableItemRemove, currentTabStopId } = context;
	const isHydrated = useIsHydrated2();
	useLayoutEffect2(() => {
		if (!isHydrated || !focusable) return;
		onFocusableItemAdd();
		return () => onFocusableItemRemove();
	}, [
		isHydrated,
		focusable,
		onFocusableItemAdd,
		onFocusableItemRemove
	]);
	import_react.useEffect(() => {
		if (isHydrated || !focusable) return;
		onFocusableItemAdd();
		return () => onFocusableItemRemove();
	}, [
		isHydrated,
		focusable,
		onFocusableItemAdd,
		onFocusableItemRemove
	]);
	return /* @__PURE__ */ import_jsx_runtime.jsx(Collection.ItemSlot, {
		scope: __scopeRovingFocusGroup,
		id,
		focusable,
		active,
		children: /* @__PURE__ */ import_jsx_runtime.jsx(Primitive.span, {
			tabIndex: isCurrentTabStop ? 0 : -1,
			"data-orientation": context.orientation,
			...itemProps,
			ref: forwardedRef,
			onMouseDown: composeEventHandlers(props.onMouseDown, (event) => {
				if (!focusable) event.preventDefault();
				else context.onItemFocus(id);
			}),
			onFocus: composeEventHandlers(props.onFocus, (event) => {
				context.onItemFocus(id);
				if (event.target === event.currentTarget) {
					const focusIntent = context.consumeFocusIntent(event.currentTarget);
					if (focusIntent !== void 0) onRovingFocus?.(focusIntent);
				}
			}),
			onKeyDown: composeEventHandlers(props.onKeyDown, (event) => {
				if (event.key === "Tab" && event.shiftKey) {
					context.onItemShiftTab();
					return;
				}
				if (event.target !== event.currentTarget) return;
				const focusIntent = getFocusIntent(event, context.orientation, context.dir);
				if (focusIntent !== void 0) {
					if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
					event.preventDefault();
					context.scheduleFocusMove(event.currentTarget, focusIntent);
				}
			}),
			children: typeof children === "function" ? children({
				isCurrentTabStop,
				hasTabStop: currentTabStopId != null
			}) : children
		})
	});
}, "RovingFocusGroupItem"));
var MAP_KEY_TO_FOCUS_INTENT = {
	ArrowLeft: "prev",
	ArrowUp: "prev",
	ArrowRight: "next",
	ArrowDown: "next",
	PageUp: "first",
	Home: "first",
	PageDown: "last",
	End: "last"
};
function getDirectionAwareKey(key, dir) {
	if (dir !== Direction.RTL) return key;
	return key === "ArrowLeft" ? "ArrowRight" : key === "ArrowRight" ? "ArrowLeft" : key;
}
__name(getDirectionAwareKey, "getDirectionAwareKey");
function getFocusIntent(event, orientation, dir) {
	const key = getDirectionAwareKey(event.key, dir);
	if (orientation === Orientation.Vertical && ["ArrowLeft", "ArrowRight"].includes(key)) return;
	if (orientation === Orientation.Horizontal && ["ArrowUp", "ArrowDown"].includes(key)) return;
	return MAP_KEY_TO_FOCUS_INTENT[key];
}
__name(getFocusIntent, "getFocusIntent");
function getFocusableNodes(items) {
	return items.filter((item) => item.focusable).map((item) => item.ref.current).filter((node) => node !== null);
}
__name(getFocusableNodes, "getFocusableNodes");
function getDirectionalCandidates(focusableNodes, intent, currentNode, loop) {
	const orderedNodes = intent === "prev" ? [...focusableNodes].reverse() : focusableNodes;
	const currentIndex = orderedNodes.indexOf(currentNode);
	if (currentIndex === -1) return null;
	return loop ? wrapArray(orderedNodes, currentIndex + 1) : orderedNodes.slice(currentIndex + 1);
}
__name(getDirectionalCandidates, "getDirectionalCandidates");
function focusFirst(candidates, preventScroll = false, onBeforeCandidateFocus) {
	for (const candidate of candidates) {
		const previouslyFocusedElement = getRootActiveElement(candidate);
		if (candidate === previouslyFocusedElement) return false;
		const cleanup = onBeforeCandidateFocus?.(candidate);
		try {
			candidate.focus({ preventScroll });
		} finally {
			cleanup?.();
		}
		if (getRootActiveElement(candidate) !== previouslyFocusedElement) return true;
	}
	return false;
}
__name(focusFirst, "focusFirst");
export { RovingFocusGroupItem as n, createRovingFocusGroupScope as r, RovingFocusGroup as t };
