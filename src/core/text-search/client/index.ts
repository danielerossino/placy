import { createDebouncer } from "../../../shared/debounce";
import { requestTextSearch } from "../shared";
import type { TextSearchClientFunction } from "../types";

export const fetchTextSearch = requestTextSearch;

const debounce = createDebouncer();

const textSearch: TextSearchClientFunction = (query, { debounceMs = 200, id = null, ...options }) =>
	debounce(id, debounceMs, (signal) => fetchTextSearch(query, { ...options, signal }));

export { textSearch };
