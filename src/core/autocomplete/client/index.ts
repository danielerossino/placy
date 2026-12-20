import { createDebouncer } from "../../../shared/debounce";
import { requestAutocomplete } from "../shared";
import type { AutocompleteFunction, AutocompleteOptions, AutocompleteResponse } from "../types";

export const fetchAutocomplete = requestAutocomplete;

const debounce = createDebouncer();

const autocomplete = ((
	search: string,
	{ debounceMs = 200, id = null, ...options }: AutocompleteOptions
): Promise<AutocompleteResponse[]> =>
	debounce(id, debounceMs, (signal) =>
		fetchAutocomplete(search, { ...options, signal })
	)) as AutocompleteFunction;

export { autocomplete };
