import { createDebouncer } from "../../../shared/debounce";
import { requestAutocomplete } from "../shared";
import type { AutocompleteFunction, AutocompleteOptions, AutocompleteResponse } from "../types";

export const fetchAutocomplete = requestAutocomplete;

const debounce = createDebouncer();

// The field mask, picked from `includeQueryPredictions`, decides which suggestions types come back.
const autocomplete = ((
	search: string,
	{ debounceMs = 200, id = null, ...options }: AutocompleteOptions
): Promise<AutocompleteResponse[]> =>
	debounce(id, debounceMs, (signal) =>
		fetchAutocomplete(search, { ...options, signal })
	)) as AutocompleteFunction;

export { autocomplete };
