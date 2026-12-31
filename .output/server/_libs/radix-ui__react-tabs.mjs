import { o as __toESM } from "../_runtime.mjs";
import { n as require_react, t as require_jsx_runtime } from "./react.mjs";
import { S as composeEventHandlers, b as useId, d as Presence, j as Primitive, k as isNode, y as useControllableState } from "./@radix-ui/react-dialog~_communityId-CRx4rW2c~_postId-CKnWw4Pg~community-8NswTNY2~toke~jfljrobs+[...].mjs";
import { n as createContextScope } from "./@radix-ui/react-collection~_communityId-CRx4rW2c~_postId-CKnWw4Pg~community-8NswTNY2~~pefyo4hx+[...].mjs";
import { n as RovingFocusGroupItem, r as createRovingFocusGroupScope, t as RovingFocusGroup } from "./@radix-ui/react-roving-focus~token-DWKSNJNk+[...].mjs";
import { t as useDirection } from "./radix-ui__react-direction.mjs";
// node_modules/@radix-ui/react-tabs/dist/index.mjs
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", {
	value,
	configurable: true
});
var ActivationMode = {
	Automatic: "automatic",
	Manual: "manual"
};
var TABS_NAME = "Tabs";
var [createTabsContext, createTabsScope] = createContextScope(TABS_NAME, [createRovingFocusGroupScope]);
var useRovingFocusGroupScope = createRovingFocusGroupScope();
var [TabsProvider, useTabsContext] = createTabsContext(TABS_NAME);
var Tabs = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name(function Tabs2(props, forwardedRef) {
	const { __scopeTabs, value: valueProp, onValueChange, defaultValue, orientation = "horizontal", dir, activationMode = ActivationMode.Automatic, ...tabsProps } = props;
	const direction = useDirection(dir);
	const [value, setValue] = useControllableState({
		prop: valueProp,
		onChange: onValueChange,
		defaultProp: defaultValue ?? "",
		caller: TABS_NAME
	});
	return /* @__PURE__ */ import_jsx_runtime.jsx(TabsProvider, {
		scope: __scopeTabs,
		baseId: useId(),
		value,
		onValueChange: setValue,
		orientation,
		dir: direction,
		activationMode,
		children: /* @__PURE__ */ import_jsx_runtime.jsx(Primitive.div, {
			dir: direction,
			"data-orientation": orientation,
			...tabsProps,
			ref: forwardedRef
		})
	});
}, "Tabs"));
var TAB_LIST_NAME = "TabsList";
var TabsList = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name(function TabsList2(props, forwardedRef) {
	const { __scopeTabs, loop = true, ...listProps } = props;
	const context = useTabsContext(TAB_LIST_NAME, __scopeTabs);
	const rovingFocusGroupScope = useRovingFocusGroupScope(__scopeTabs);
	return /* @__PURE__ */ import_jsx_runtime.jsx(RovingFocusGroup, {
		asChild: true,
		...rovingFocusGroupScope,
		orientation: context.orientation,
		dir: context.dir,
		loop,
		children: /* @__PURE__ */ import_jsx_runtime.jsx(Primitive.div, {
			role: "tablist",
			"aria-orientation": context.orientation,
			...listProps,
			ref: forwardedRef
		})
	});
}, "TabsList"));
var TRIGGER_NAME = "TabsTrigger";
var TabsTrigger = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name(function TabsTrigger2(props, forwardedRef) {
	const { __scopeTabs, value, disabled = false, ...triggerProps } = props;
	const context = useTabsContext(TRIGGER_NAME, __scopeTabs);
	const rovingFocusGroupScope = useRovingFocusGroupScope(__scopeTabs);
	const triggerId = makeTriggerId(context.baseId, value);
	const contentId = makeContentId(context.baseId, value);
	const isSelected = value === context.value;
	const isKeyboardActivatingRef = import_react.useRef(false);
	return /* @__PURE__ */ import_jsx_runtime.jsx(RovingFocusGroupItem, {
		asChild: true,
		...rovingFocusGroupScope,
		focusable: !disabled,
		active: isSelected,
		onRovingFocus: (intent) => {
			if (isSelected || disabled || context.activationMode === ActivationMode.Manual) return;
			switch (intent) {
				case "prev":
				case "next":
				case "first":
				case "last": context.onValueChange(value);
			}
		},
		children: /* @__PURE__ */ import_jsx_runtime.jsx(Primitive.button, {
			type: "button",
			role: "tab",
			"aria-selected": isSelected,
			"aria-controls": contentId,
			"data-state": isSelected ? "active" : "inactive",
			"data-disabled": disabled ? "" : void 0,
			disabled,
			id: triggerId,
			...triggerProps,
			ref: forwardedRef,
			onMouseDown: composeEventHandlers(props.onMouseDown, (event) => {
				if (!disabled && event.button === 0 && event.ctrlKey === false) {
					event.currentTarget.focus({ focusVisible: false });
					context.onValueChange(value);
				} else event.preventDefault();
			}),
			onBlur: composeEventHandlers(props.onBlur, () => {
				isKeyboardActivatingRef.current = false;
			}, { checkForDefaultPrevented: false }),
			onClick: composeEventHandlers(props.onClick, (event) => {
				if (isKeyboardActivatingRef.current) {
					isKeyboardActivatingRef.current = false;
					return;
				}
				if (!disabled && !isSelected && event.detail === 0 && event.button === 0 && !event.ctrlKey && isNode(event.target) && event.currentTarget.contains(event.target)) {
					event.currentTarget.focus({ focusVisible: false });
					context.onValueChange(value);
				}
			}),
			onKeyDown: composeEventHandlers(props.onKeyDown, (event) => {
				if (disabled || event.target !== event.currentTarget) return;
				if ([" ", "Enter"].includes(event.key)) {
					isKeyboardActivatingRef.current = true;
					context.onValueChange(value);
				}
			}),
			onKeyUp: composeEventHandlers(props.onKeyUp, (event) => {
				if (event.target === event.currentTarget && [" ", "Enter"].includes(event.key)) setTimeout(() => {
					isKeyboardActivatingRef.current = false;
				});
			}, { checkForDefaultPrevented: false })
		})
	});
}, "TabsTrigger"));
var CONTENT_NAME = "TabsContent";
var TabsContent = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name(function TabsContent2(props, forwardedRef) {
	const { __scopeTabs, value, forceMount, children, ...contentProps } = props;
	const context = useTabsContext(CONTENT_NAME, __scopeTabs);
	const triggerId = makeTriggerId(context.baseId, value);
	const contentId = makeContentId(context.baseId, value);
	const isSelected = value === context.value;
	const isMountAnimationPreventedRef = import_react.useRef(isSelected);
	import_react.useEffect(() => {
		const rAF = requestAnimationFrame(() => isMountAnimationPreventedRef.current = false);
		return () => {
			cancelAnimationFrame(rAF);
			isMountAnimationPreventedRef.current = true;
		};
	}, []);
	return /* @__PURE__ */ import_jsx_runtime.jsx(Presence, {
		present: forceMount || isSelected,
		children: ({ present }) => /* @__PURE__ */ import_jsx_runtime.jsx(Primitive.div, {
			"data-state": isSelected ? "active" : "inactive",
			"data-orientation": context.orientation,
			role: "tabpanel",
			"aria-labelledby": triggerId,
			hidden: !present,
			id: contentId,
			tabIndex: 0,
			...contentProps,
			ref: forwardedRef,
			style: {
				...props.style,
				animationDuration: isMountAnimationPreventedRef.current ? "0s" : void 0
			},
			children: present && children
		})
	});
}, "TabsContent"));
function makeTriggerId(baseId, value) {
	return `${baseId}-trigger-${value}`;
}
__name(makeTriggerId, "makeTriggerId");
function makeContentId(baseId, value) {
	return `${baseId}-content-${value}`;
}
__name(makeContentId, "makeContentId");
export { TabsTrigger as i, TabsContent as n, TabsList as r, Tabs as t };
