import { DestroyRef, effect, inject, signal } from "@angular/core";
import type { SessionTokenInput } from "../../shared/session-token";
import { createSessionTokenStore } from "../../shared/session-token";

/**
 * Angular adapter for the session token store.
 * Must be called in an injection context. Pass a getter so reactivity is preserved:
 *
 * ```ts
 * sessionToken = createSessionToken(() => ({
 *   searchQuery: this.query(),
 *   placeDetailsId: this.placeId(),
 * }));
 * ```
 *
 * @returns A readonly signal returning the current session token.
 */
const createSessionToken = (input: () => SessionTokenInput) => {
	const store = createSessionTokenStore();
	const sessionToken = signal(store.getToken());

	inject(DestroyRef).onDestroy(store.subscribe((token) => sessionToken.set(token)));

	effect(() => {
		store.update(input());
	});

	return sessionToken.asReadonly();
};

export { createSessionToken };
