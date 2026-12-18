import { useEffect, useRef, useSyncExternalStore } from "react";
import type { SessionTokenInput, SessionTokenStore } from "../../shared/session-token";
import { createSessionTokenStore } from "../../shared/session-token";

/**
 * React / Preact / Next.js adapter for the session token store.
 * Rotation rules: see `createSessionTokenStore`.
 * @param searchQuery - The value of the search query.
 * @param placeDetailsId - The id of the place that was selected by the user.
 */
const useSessionToken = ({ searchQuery, placeDetailsId }: SessionTokenInput) => {
	const storeRef = useRef<SessionTokenStore | null>(null);
	if (storeRef.current === null) {
		storeRef.current = createSessionTokenStore();
	}
	const store = storeRef.current;

	useEffect(() => {
		store.update({ searchQuery, placeDetailsId });
	}, [store, searchQuery, placeDetailsId]);

	// The server snapshot is '' to avoid hydration mismatches.
	const sessionToken = useSyncExternalStore(store.subscribe, store.getToken, () => "");

	return { sessionToken };
};

export { useSessionToken };
