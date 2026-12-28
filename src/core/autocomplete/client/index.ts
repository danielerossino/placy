import { createDebouncer } from "../../../shared/debounce";
import { requestAutocomplete } from "../shared";
import type { AutocompleteFunction, AutocompleteOptions, AutocompleteResponse } from "../types";

const debounce = createDebouncer();

const autocomplete = ((
	search: string,
	{ debounceMs = 200, id = null, ...options }: AutocompleteOptions
): Promise<AutocompleteResponse[]> =>
	debounce(id, debounceMs, (signal) =>
		requestAutocomplete(search, { ...options, signal })
	)) as AutocompleteFunction;

export { autocomplete };
