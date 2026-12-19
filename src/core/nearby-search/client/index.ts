import { createDebouncer } from "../../../shared/debounce";
import { requestNearbySearch } from "../shared";
import type { NearbySearchClientFunction } from "../types";

export const fetchNearbySearch = requestNearbySearch;

const debounce = createDebouncer();

const nearbySearch: NearbySearchClientFunction = ({ debounceMs = 200, id = null, ...options }) =>
	debounce(id, debounceMs, (signal) => fetchNearbySearch({ ...options, signal }));

export { nearbySearch };
