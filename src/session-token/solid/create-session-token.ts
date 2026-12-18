import { createEffect, createSignal, onCleanup } from "solid-js";
import type { SessionTokenInput } from "../../shared/session-token";
import { createSessionTokenStore } from "../../shared/session-token";

/**
 * SolidJS adapter for the session token store.
 * Pass an accessor so reactivity is preserved: `createSessionToken(() => ({ searchQuery: q(), placeDetailsId: id() }))`.
 * @returns An accessor returning the current session token.
 */
const createSessionToken = (input: () => SessionTokenInput) => {
	const store = createSessionTokenStore();
	const [sessionToken, setSessionToken] = createSignal(store.getToken());

	onCleanup(store.subscribe(setSessionToken));
	createEffect(
		() => input(),
		(value) => store.update(value)
	);

	return sessionToken;
};

export { createSessionToken };
