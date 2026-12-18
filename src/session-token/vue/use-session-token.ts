import type { MaybeRefOrGetter } from "vue";
import { onMounted, onScopeDispose, readonly, ref, toValue, watch } from "vue";
import { createSessionTokenStore } from "../../shared/session-token";

interface UseSessionTokenProps {
	placeDetailsId: MaybeRefOrGetter<string | null>;
	searchQuery: MaybeRefOrGetter<string | null>;
}

/**
 * Vue 3 / Nuxt adapter for the session token store.
 * Pass refs, computed or getters to preserve reactivity.
 */
const useSessionToken = ({ searchQuery, placeDetailsId }: UseSessionTokenProps) => {
	const store = createSessionTokenStore();
	const sessionToken = ref(store.getToken());

	onScopeDispose(
		store.subscribe((token) => {
			sessionToken.value = token;
		})
	);

	const sync = () =>
		store.update({ searchQuery: toValue(searchQuery), placeDetailsId: toValue(placeDetailsId) });

	onMounted(sync);
	watch(() => [toValue(searchQuery), toValue(placeDetailsId)], sync);

	return { sessionToken: readonly(sessionToken) };
};

export { useSessionToken };
