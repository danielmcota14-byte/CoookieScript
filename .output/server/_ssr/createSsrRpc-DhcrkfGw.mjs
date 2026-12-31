import { o as __toESM } from "../_runtime.mjs";
import { n as TSS_SERVER_FUNCTION, o as getServerFnById } from "./server-DJjpWkJA.mjs";
import { n as require_react } from "../_libs/react.mjs";
import { F as isRedirect, i as useRouter } from "../_libs/@tanstack/react-router~_communityId-CRx4rW2c~_postId-CKnWw4Pg~_threadId-D_DyjsEr~anal~n2aal9zm+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/createSsrRpc-DhcrkfGw.js
var import_react = /* @__PURE__ */ __toESM(require_react());
function useServerFn(serverFn) {
	const router = useRouter();
	return import_react.useCallback(async (...args) => {
		try {
			const res = await serverFn(...args);
			if (isRedirect(res)) throw res;
			return res;
		} catch (err) {
			if (isRedirect(err)) {
				err.options._fromLocation = router.stores.location.get();
				return router.navigate(router.resolveRedirect(err).options);
			}
			throw err;
		}
	}, [router, serverFn]);
}
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
export { useServerFn as n, createSsrRpc as t };
