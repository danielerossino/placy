import type { MaybeRefOrGetter } from "vue";
import { onMounted, onScopeDispose, readonly, ref, toValue, watch } from "vue";
import { createSessionTokenStore } from "../../shared/session-token";

interface UseSessionTokenProps {
	placeId: MaybeRefOrGetter<string | null>;
	query: MaybeRefOrGetter<string | null>;
}

/**
 * Vue 3 / Nuxt adapter for the session token store.
 * Pass refs, computed or getters to preserve reactivity.
 */
const useSessionToken = ({ query, placeId }: UseSessionTokenProps) => {
	const store = createSessionTokenStore();
	const sessionToken = ref(store.getToken());

	onScopeDispose(
		store.subscribe((token) => {
			sessionToken.value = token;
		})
	);

	const sync = () => store.update({ query: toValue(query), placeId: toValue(placeId) });

	onMounted(sync);
	watch(() => [toValue(query), toValue(placeId)], sync);

	return { sessionToken: readonly(sessionToken) };
};

export { useSessionToken };
