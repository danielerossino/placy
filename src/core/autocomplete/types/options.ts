import type { IncludedPrimaryTypes, PrimaryType, PrimaryTypes } from "../../../shared/place-types";
import type { ProxyAuth, ProxyOptions, Xor } from "../../../shared/types";
import type { CircleLocation, LatLng, RectangleLocation } from "../../../types";
import type { AutocompleteResponse, PlacePredictionResponse } from "./responses";

type LocationArea = Xor<RectangleLocation, CircleLocation>;
type LocationsOptions = Xor<
	{
		/**
		 * The location bias to use for the suggestions. Can be either a square or a circle location, not both.
		 * Results will be biased towards the location area.
		 *
		 */
		locationBias?: LocationArea;
	},
	{
		/**
		 * The location restriction to use for the suggestions. Can be either a square or a circle location, not both.
		 * Results will be restricted to the location area.
		 *
		 */
		locationRestriction?: LocationArea;
	}
>;

/**
 * Region codes for Autocomplete `includedRegionCodes`.
 * One to fifteen codes, as enforced by the Places API.
 */
type IncludedRegionCodes = readonly [
	string,
	string?,
	string?,
	string?,
	string?,
	string?,
	string?,
	string?,
	string?,
	string?,
	string?,
	string?,
	string?,
	string?,
	string?,
];

type BaseAutocompleteOptions = ProxyAuth & {
	/**
	 * Delay before the request is sent. Calls made in the meantime replace the
	 * previous one, and every pending promise resolves with the latest result.
	 * Debounce is useful to improve performance and for billing reduction purposes.
	 *
	 * @default 200
	 */
	debounceMs?: number;
	/**
	 * Identifies the autocomplete request. Since the debounce is shared on module level,
	 * a custom id is advised in case of multiple autocomplete requests on the page (e.g. React's useId()). With single request, the default null is fine.
	 *
	 * @default null
	 */
	id?: string | null;
	/**
	 * The session token to use for the autocomplete request. It's used to track sessions and improve billing.
	 *
	 *
	 * @see {@link useSessionToken} hook for automatically session token management.
	 * @see {@link https://developers.google.com/maps/documentation/places/web-service/place-session-tokens}
	 */
	sessionToken?: string;
	/**
	 * The language used for results localization.
	 *
	 * @default 'en'
	 */
	languageCode?: string;
	/**
	 * Origin point used to calculate the straight-line distance (`distanceMeters`) to each place prediction.
	 */
	origin?: LatLng;
	/**
	 * Whether to include businesses without a physical legal location
	 *
	 * @default false
	 */
	includePureServiceAreaBusinesses?: boolean;
	/**
	 * The offset of the input value to start from for the suggestions.
	 *
	 * @example
	 * ```txt
	 * If the value is 'berl', with offset 2, the suggestions will look for 'be'
	 * ```
	 *
	 * @default
	 * ```txt
	 * The input value length
	 * ```
	 */
	inputOffset?: number;
	/**
	 * **ccTLD** (country code top-level domain, e.g. 'uk' for United Kingdom). The region code it's used to:
	 * - Language localization
	 * - Region-specific ranking
	 * - Address formatting results
	 *
	 *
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

/** Place predictions only, optionally filtered by region and/or primary type. */
type PlacePredictionsOptions = {
	/**
	 * The region codes to include in the results. Max 15 codes.
	 * Not available with `includeQueryPredictions`.
	 *
	 * @example ['de','it']
	 *
	 */
	includedRegionCodes?: IncludedRegionCodes;
	/**
	 * The types of businesses to include for the suggestions.
	 * Not available with `includeQueryPredictions`.
	 *
	 * @example
	 * ```ts
	 * ['business', 'place', 'atm'] // single types strictly typed
	 * PrimaryTypes.Attraction.Museum // Location type preset
	 * ```
	 *
	 * @see {@link PrimaryType} for single types
	 * @see {@link PrimaryTypes} for presets
	 */
	includedPrimaryTypes?: IncludedPrimaryTypes;
	includeQueryPredictions?: false;
};

/** Place and query predictions mixed. The Places API ignores query predictions when results are filtered. */
type QueryPredictionsOptions = {
	/**
	 * Whether to include query predictions (e.g. "pizza near me") together with place predictions.
	 * Can't be combined with `includedRegionCodes` or `includedPrimaryTypes`: the Places API
	 * returns only place predictions when they are set. Use `locationBias` to localize results instead.
	 *
	 * @default false
	 */
	includeQueryPredictions: true;
	includedRegionCodes?: never;
	includedPrimaryTypes?: never;
};

type PlacePredictionsAutocompleteOptions = BaseAutocompleteOptions &
	LocationsOptions &
	PlacePredictionsOptions;
type QueryPredictionsAutocompleteOptions = BaseAutocompleteOptions &
	LocationsOptions &
	QueryPredictionsOptions;
type AutocompleteOptions =
	PlacePredictionsAutocompleteOptions | QueryPredictionsAutocompleteOptions;

/**
 * Signature of `autocomplete`: the suggestions type follows the options.
 * - without `includeQueryPredictions`: place predictions only
 * - with `includeQueryPredictions: true`: place and query predictions mixed, narrow them with `type`
 */
type AutocompleteFunction = {
	(
		search: string,
		options: PlacePredictionsAutocompleteOptions & { signal?: AbortSignal }
	): Promise<PlacePredictionResponse[]>;
	/** `includeQueryPredictions: true`, or known only at runtime (e.g. a `boolean` variable). */
	(
		search: string,
		options: AutocompleteOptions & { signal?: AbortSignal }
	): Promise<AutocompleteResponse[]>;
};

/** Signature of `autocomplete` from `placy/client`: same as {@link AutocompleteFunction}, without `signal`. */
type AutocompleteClientFunction = {
	(
		search: string,
		options: PlacePredictionsAutocompleteOptions
	): Promise<PlacePredictionResponse[]>;
	/** `includeQueryPredictions: true`, or known only at runtime (e.g. a `boolean` variable). */
	(search: string, options: AutocompleteOptions): Promise<AutocompleteResponse[]>;
};

/**
 * JSON body sent by `autocomplete` to `endpoint` in proxy mode.
 * On the server, pass `input` and `options` back to `autocomplete` with your `apiKey`.
 */
type AutocompleteProxyBody = {
	input: string;
	options: ProxyOptions<AutocompleteOptions>;
};

export type {
	AutocompleteClientFunction,
	AutocompleteFunction,
	AutocompleteOptions,
	AutocompleteProxyBody,
	PlacePredictionsAutocompleteOptions,
	QueryPredictionsAutocompleteOptions,
};
