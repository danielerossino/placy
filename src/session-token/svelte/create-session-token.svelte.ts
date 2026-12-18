/// <reference types="svelte" />
import type { SessionTokenInput } from "../../shared/session-token";
import { createSessionTokenStore } from "../../shared/session-token";

/**
 * Svelte 5 adapter for the session token store.
 * Must be called during component initialization. Pass a getter so reactivity is preserved:
 *
 * ```svelte
 * const session = createSessionToken(() => ({ searchQuery: query, placeDetailsId: placeId }));
 * // session.sessionToken
 * ```
 */
const createSessionToken = (input: () => SessionTokenInput) => {
	const store = createSessionTokenStore();
	let token = $state(store.getToken());

	$effect(() =>
		store.subscribe((next) => {
			token = next;
		})
	);

	$effect(() => {
		store.update(input());
	});

	return {
		get sessionToken() {
			return token;
		},
	};
};

export { createSessionToken };
