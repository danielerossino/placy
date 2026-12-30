import type { PrimaryTypes, TableAPlaceType } from "../../../shared/place-types";
import type {
	FieldPresets,
	FieldsOf,
	PlaceWithFields,
	ProxyAuth,
	ProxyOptions,
} from "../../../shared/types";
import type { CircleLocation, FieldMask } from "../../../types";

type PlaceTypeFilter = readonly TableAPlaceType[];

type NearbySearchOptions<M extends FieldMask> = ProxyAuth & {
	/**
	 * The set of informations to retrieve about each place. It also determines
	 * the type of the response: only the requested fields are present in it.
	 *
	 * You can pass a preset name from the library or an array of fields.
	 *
	 * @see {@link FieldPresets} for available presets
	 */
	fieldMask: M;
	/**
	 * The area to search in. The radius is in meters, greater than 0 and up to 50000.
	 *
	 * @example
	 * ```ts
	 * { circle: { center: { latitude: 45.4642, longitude: 9.19 }, radius: 500 } }
	 * ```
	 */
	locationRestriction: CircleLocation;
	/**
	 * Places matching at least one of these types.
	 *
	 * @example
	 * ```ts
	 * ['restaurant', 'cafe'] // passed as string
	 * PrimaryTypes.Attraction.Museum // Location type preset
	 * ```
	 *
	 * @see {@link PrimaryTypes} for presets
	 */
	includedTypes?: PlaceTypeFilter;
	/** Places matching none of these types. */
	excludedTypes?: PlaceTypeFilter;
	/** Places whose primary type is one of these. */
	includedPrimaryTypes?: PlaceTypeFilter;
	/** Places whose primary type is none of these. */
	excludedPrimaryTypes?: PlaceTypeFilter;
	/**
	 * Maximum number of places to return, from 1 to 20.
	 *
	 * @default 20
	 */
	maxResultCount?: number;
	/**
	 * @default 'POPULARITY'
	 */
	rankPreference?: "POPULARITY" | "DISTANCE";
	/**
	 * The language used for results localization.
	 *
	 * @default 'en'
	 */
	languageCode?: string;
	/**
	 * **ccTLD** (country code top-level domain, e.g. 'uk' for United Kingdom), used to format the results.
	 *
	 * @example 'uk', 'it', 'us'
	 */
	regionCode?: string;
	/**
	 * Whether to include businesses that are not yet open but are scheduled to open in the future.
	 *
	 * @default false
	 */
	includeFutureOpeningBusinesses?: boolean;
	/**
	 * Custom headers merged with the headers already set by the library.
	 * Custom values override matching keys, except `X-Goog-Api-Key` and `X-Goog-FieldMask`,
	 * which are always set by the library. With `endpoint` they're sent to your server.
	 */
	headers?: HeadersInit;
};

type NearbySearchClientOptions<M extends FieldMask> = NearbySearchOptions<M> & {
	/**
	 * Delay before the request is sent. Calls made in the meantime replace the
	 * previous one, and every pending promise resolves with the latest result.
	 *
	 * @default 200
	 */
	debounceMs?: number;
	/**
	 * Identifies the nearby search request. Since the debounce is shared on module level,
	 * a custom id is advised in case of multiple nearby searches on the page (e.g. React's useId()).
	 * Calls sharing an id should use the same `fieldMask`, since pending promises resolve with the latest result.
	 *
	 * @default null
	 */
	id?: string | null;
};

/** Response type of `nearbySearch` for the given field mask. */
type NearbySearchResponse<M extends FieldMask> = PlaceWithFields<FieldsOf<M>>[];

type NearbySearchFunction = <const M extends FieldMask>(
	options: NearbySearchOptions<M> & { signal?: AbortSignal }
) => Promise<NearbySearchResponse<M>>;

type NearbySearchClientFunction = <const M extends FieldMask>(
	options: NearbySearchClientOptions<M>
) => Promise<NearbySearchResponse<M>>;

/**
 * JSON body sent by `nearbySearch` to `endpoint` in proxy mode.
 * On the server, pass `options` back to `nearbySearch` with your `apiKey`.
 */
type NearbySearchProxyBody<M extends FieldMask = FieldMask> = {
	options: ProxyOptions<NearbySearchClientOptions<M>>;
};

export type {
	NearbySearchClientFunction,
	NearbySearchClientOptions,
	NearbySearchFunction,
	NearbySearchOptions,
	NearbySearchProxyBody,
	NearbySearchResponse,
};
