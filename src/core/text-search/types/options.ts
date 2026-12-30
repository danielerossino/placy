import type { PrimaryType, TableAPlaceType } from "../../../shared/place-types";
import type {
	FieldPresetName,
	FieldPresets,
	FieldsOf,
	MaskField,
	PlaceResource,
	PlaceWithFields,
	ProxyAuth,
	ProxyOptions,
	Xor,
} from "../../../shared/types";
import type { CircleLocation, RectangleLocation } from "../../../types";

type TextSearchPlaceField = "searchUri" | "darkIconBackgroundColor";

type TextSearchField = MaskField | TextSearchPlaceField;

/**
 * The set of informations to retrieve about each place.
 * Either a preset name, or a list of fields.
 */
type TextSearchFieldMask = FieldPresetName | readonly TextSearchField[];

type TextSearchPlaceResource = PlaceResource & {
	searchUri?: string;
	darkIconBackgroundColor?: string;
};

type TextSearchPlace<F extends string> = PlaceWithFields<F, TextSearchPlaceResource>;

type TextSearchPriceLevel = Exclude<
	NonNullable<PlaceResource["priceLevel"]>,
	"PRICE_LEVEL_FREE" | "PRICE_LEVEL_UNSPECIFIED"
>;

type EvConnectorType =
	| "EV_CONNECTOR_TYPE_UNSPECIFIED"
	| "EV_CONNECTOR_TYPE_OTHER"
	| "EV_CONNECTOR_TYPE_J1772"
	| "EV_CONNECTOR_TYPE_TYPE_2"
	| "EV_CONNECTOR_TYPE_CHADEMO"
	| "EV_CONNECTOR_TYPE_CCS_COMBO_1"
	| "EV_CONNECTOR_TYPE_CCS_COMBO_2"
	| "EV_CONNECTOR_TYPE_TESLA"
	| "EV_CONNECTOR_TYPE_UNSPECIFIED_GB_T"
	| "EV_CONNECTOR_TYPE_UNSPECIFIED_WALL_OUTLET"
	| "EV_CONNECTOR_TYPE_NACS";

type TextSearchLocationOptions = Xor<
	{
		/**
		 * The area results are biased towards. Can be either a rectangle or a circle.
		 * The circle radius is in meters, from 0 to 50000.
		 */
		locationBias?: RectangleLocation | CircleLocation;
	},
	{
		/** The rectangle results must be within. */
		locationRestriction?: RectangleLocation;
	}
>;

type TextSearchTypeOptions =
	| {
			/**
			 * Results are biased towards places of this type. Only one type is allowed.
			 *
			 * @example
			 * ```ts
			 * 'restaurant'
			 * ```
			 *
			 * @see {@link PrimaryType} for types
			 */
			includedType: TableAPlaceType;
			/**
			 * Return only places matching `includedType`.
			 *
			 * @default false
			 */
			strictTypeFiltering?: boolean;
	  }
	| {
			includedType?: undefined;
			strictTypeFiltering?: never;
	  };

type TextSearchBaseOptions<M extends TextSearchFieldMask> = ProxyAuth & {
	/**
	 * The set of informations to retrieve about each place. It also determines
	 * the type of the response: only the requested fields are present in it.
	 *
	 * You can pass a preset name from the library or an array of fields.
	 *
	 * @see {@link FieldPresets} for available presets
	 * @see {@link TextSearchPlaceField} for fields available only in text search
	 */
	fieldMask: M;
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
	 * Whether to include businesses without a physical location.
	 *
	 * @default false
	 */
	includePureServiceAreaBusinesses?: boolean;
	/**
	 * Return only places open at the time of the request.
	 *
	 * @default false
	 */
	openNow?: boolean;
	/** Minimum average rating, from 0 to 5 in steps of 0.5. */
	minRating?: number;
	/** Return only places with one of these price levels. */
	priceLevels?: readonly TextSearchPriceLevel[];
	/** @default 'RELEVANCE' for categorical queries */
	rankPreference?: "RELEVANCE" | "DISTANCE";
	/**
	 * Number of places per page, from 1 to 20.
	 *
	 * @default 20
	 */
	pageSize?: number;
	/**
	 * The `nextPageToken` of the previous response, to get the next page.
	 * All the other options, except `pageSize`, must be the same as the previous request.
	 * With `textSearch` from `placy/client`, use `textSearch` from `placy` (or `debounceMs: 0`) to skip the debounce.
	 */
	pageToken?: string;
	/** Filters places by available EV charging connectors. */
	evOptions?: {
		connectorTypes?: readonly EvConnectorType[];
		/** Minimum charging rate in kW. */
		minimumChargingRateKw?: number;
	};
	/**
	 * Custom headers merged with the headers already set by the library.
	 * Custom values override matching keys, except `X-Goog-Api-Key` and `X-Goog-FieldMask`,
	 * which are always set by the library. With `endpoint` they're sent to your server.
	 */
	headers?: HeadersInit;
};

type TextSearchOptions<M extends TextSearchFieldMask> = TextSearchBaseOptions<M> &
	TextSearchLocationOptions &
	TextSearchTypeOptions;

type TextSearchClientOptions<M extends TextSearchFieldMask> = TextSearchOptions<M> & {
	/**
	 * Delay before the request is sent. Calls made in the meantime replace the
	 * previous one, and every pending promise resolves with the latest result.
	 *
	 * @default 200
	 */
	debounceMs?: number;
	/**
	 * Identifies the text search request. Since the debounce is shared on module level,
	 * a custom id is advised in case of multiple text searches on the page (e.g. React's useId()).
	 * Calls sharing an id should use the same `fieldMask`, since pending promises resolve with the latest result.
	 *
	 * @default null
	 */
	id?: string | null;
};

/** Response type of `textSearch` for the given field mask. */
type TextSearchResponse<M extends TextSearchFieldMask> = {
	places: TextSearchPlace<FieldsOf<M>>[];
	/** Missing on the last page. */
	nextPageToken?: string;
};

type TextSearchFunction = <const M extends TextSearchFieldMask>(
	query: string,
	options: TextSearchOptions<M> & { signal?: AbortSignal }
) => Promise<TextSearchResponse<M>>;

type TextSearchClientFunction = <const M extends TextSearchFieldMask>(
	query: string,
	options: TextSearchClientOptions<M>
) => Promise<TextSearchResponse<M>>;

/**
 * JSON body sent by `textSearch` to `endpoint` in proxy mode.
 * On the server, pass `query` and `options` back to `textSearch` with your `apiKey`.
 */
type TextSearchProxyBody<M extends TextSearchFieldMask = TextSearchFieldMask> = {
	query: string;
	options: ProxyOptions<TextSearchClientOptions<M>>;
};

export type {
	EvConnectorType,
	TextSearchClientFunction,
	TextSearchClientOptions,
	TextSearchField,
	TextSearchFieldMask,
	TextSearchFunction,
	TextSearchOptions,
	TextSearchPlace,
	TextSearchPlaceField,
	TextSearchPriceLevel,
	TextSearchProxyBody,
	TextSearchResponse,
};
