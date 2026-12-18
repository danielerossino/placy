import { fetchAutocompleteInternal, parseAutocompleteResponse } from "../shared";
import type { AutocompleteFunction, AutocompleteOptions, AutocompleteResponse } from "../types";



export const fetchAutocomplete = (
	input: string,
	options: AutocompleteOptions & { signal?: AbortSignal }
): Promise<AutocompleteResponse[]> =>
	fetchAutocompleteInternal(input, options)
	.then((response) => {
		if (!response.ok) {
			throw new Error(`Places API responded with status ${response.status}`);
		}
		return response.json();
	})
    .then(parseAutocompleteResponse)
    .catch((error) => {
        throw new Error('Failed to fetch place suggestions', { cause: error });
    });

type PendingSuggestion = {
	resolve: (value: AutocompleteResponse[]) => void;
	reject: (reason: unknown) => void;
};


type AutocompleteState = {
	timer?: ReturnType<typeof setTimeout>;
	controller: AbortController | null;
	pending: PendingSuggestion[];
};

const states = new Map<string | null, AutocompleteState>();

// The field mask, picked from `isQueryPredictions`, decides which suggestions types come back.
const autocomplete = ((
	search: string,
	{ debounceMs = 200, id = null, ...options }: AutocompleteOptions
): Promise<AutocompleteResponse[]> => {
	let state = states.get(id);
	if (!state) {
		state = { controller: null, pending: [] };
		states.set(id, state);
	}
	const currentState = state;

	clearTimeout(currentState.timer);
	currentState.controller?.abort();

	return new Promise((resolve, reject) => {
		currentState.pending.push({ resolve, reject });

		currentState.timer = setTimeout(() => {
			const controller = new AbortController();
			currentState.controller = controller;

			const settle = (callback: (entry: PendingSuggestion) => void) => {
				if (controller.signal.aborted) {
					return;
				}
				const entries = currentState.pending;
				states.delete(id);
				for (const entry of entries) {
					callback(entry);
				}
			};

			fetchAutocomplete(search, { ...options, signal: controller.signal }).then(
				(result) => settle((entry) => entry.resolve(result)),
				(error: unknown) => settle((entry) => entry.reject(error))
			);
		}, debounceMs);
	});
}) as AutocompleteFunction;

export { autocomplete };
