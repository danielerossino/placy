import { requestAutocomplete } from "./shared";
import type { AutocompleteFunction } from "./types";

const autocomplete = requestAutocomplete as AutocompleteFunction;

export * from "./types";
export { autocomplete };
