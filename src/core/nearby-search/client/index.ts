import { createDebouncer } from "../../../shared/debounce";
import { requestNearbySearch } from "../shared";
import type { NearbySearchClientFunction } from "../types";

const debounce = createDebouncer();

const nearbySearch: NearbySearchClientFunction = ({ debounceMs = 200, id = null, ...options }) =>
	debounce(id, debounceMs, (signal) => requestNearbySearch({ ...options, signal }));

export { nearbySearch };
