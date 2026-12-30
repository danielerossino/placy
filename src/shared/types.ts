import type {
	AddressComponent,
	LatLng,
	OpeningHours,
	Photo,
	PostalAddress,
	Review,
	Viewport,
} from "../types";

/**
 * Fields accepted by the Place Details (New) `X-Goog-FieldMask` header.
 * The request is billed at the highest SKU among the requested fields.
 *
 * @see https://developers.google.com/maps/documentation/places/web-service/data-fields
 */
type PlaceField =
	| "accessibilityOptions"
	| "addressComponents"
	| "addressDescriptor"
	| "adrFormatAddress"
	| "allowsDogs"
	| "attributions"
	| "businessStatus"
	| "consumerAlert"
	| "containingPlaces"
	| "curbsidePickup"
	| "currentOpeningHours"
	| "currentSecondaryOpeningHours"
	| "delivery"
	| "dineIn"
	| "displayName"
	| "editorialSummary"
	| "entrances"
	| "evChargeAmenitySummary"
	| "evChargeOptions"
	| "formattedAddress"
	| "fuelOptions"
	| "generativeSummary"
	| "goodForChildren"
	| "goodForGroups"
	| "goodForWatchingSports"
	| "googleMapsLinks"
	| "googleMapsTypeLabel"
	| "googleMapsUri"
	| "iconBackgroundColor"
	| "iconMaskBaseUri"
	| "internationalPhoneNumber"
	| "liveMusic"
	| "location"
	| "menuForChildren"
	| "movedPlace"
	| "movedPlaceId"
	| "name"
	| "nationalPhoneNumber"
	| "navigationPoints"
	| "neighborhoodSummary"
	| "openingDate"
	| "outdoorSeating"
	| "parkingOptions"
	| "paymentOptions"
	| "photos"
	| "id"
	| "plusCode"
	| "postalAddress"
	| "priceLevel"
	| "priceRange"
	| "primaryType"
	| "primaryTypeDisplayName"
	| "pureServiceAreaBusiness"
	| "rating"
	| "regularOpeningHours"
	| "regularSecondaryOpeningHours"
	| "reservable"
	| "restroom"
	| "reviews"
	| "reviewSummary"
	| "routingSummaries"
	| "servesBeer"
	| "servesBreakfast"
	| "servesBrunch"
	| "servesCocktails"
	| "servesCoffee"
	| "servesDessert"
	| "servesDinner"
	| "servesLunch"
	| "servesVegetarianFood"
	| "servesWine"
	| "shortFormattedAddress"
	| "subDestinations"
	| "types"
	| "takeout"
	| "timeZone"
	| "transitStation"
	| "userRatingCount"
	| "utcOffsetMinutes"
	| "viewport"
	| "websiteUri";

/**
 * Shape of the JSON returned by the Places API (New) `places.get` endpoint.
 * Google doesn't publish these types for the REST API, so they're mirrored here.
 *
 * Every property except `id` and `name` is optional because Google omits
 * fields for which it has no data, even when they were requested.
 *
 * @see https://developers.google.com/maps/documentation/places/web-service/reference/rest/v1/places#Place
 */

type LocalizedText = { text: string; languageCode: string };
type Money = { currencyCode: string; units?: string; nanos?: number };

type PlaceSummary = {
	text?: LocalizedText;
	disclosureText?: LocalizedText;
	flagContentUri?: string;
};

type PlaceReference = { name: string; id: string; displayName?: LocalizedText };

type PlaceResource = {
	/** Always returned */
	id: string;
	/** Always returned. Resource name in the form `places/{placeId}` */
	name: string;
	accessibilityOptions?: {
		wheelchairAccessibleParking?: boolean;
		wheelchairAccessibleEntrance?: boolean;
		wheelchairAccessibleRestroom?: boolean;
		wheelchairAccessibleSeating?: boolean;
	};
	addressComponents?: AddressComponent[];
	addressDescriptor?: {
		landmarks?: Record<string, unknown>[];
		areas?: Record<string, unknown>[];
	};
	adrFormatAddress?: string;
	allowsDogs?: boolean;
	attributions?: { provider: string; providerUri: string }[];
	businessStatus?:
		| "OPERATIONAL"
		| "CLOSED_TEMPORARILY"
		| "CLOSED_PERMANENTLY"
		| "FUTURE_OPENING"
		| "BUSINESS_STATUS_UNSPECIFIED";
	consumerAlert?: Record<string, unknown>;
	containingPlaces?: PlaceReference[];
	curbsidePickup?: boolean;
	currentOpeningHours?: OpeningHours;
	currentSecondaryOpeningHours?: OpeningHours[];
	delivery?: boolean;
	dineIn?: boolean;
	displayName?: LocalizedText;
	editorialSummary?: LocalizedText;
	entrances?: Record<string, unknown>[];
	evChargeAmenitySummary?: Record<string, unknown>;
	evChargeOptions?: {
		connectorCount?: number;
		connectorAggregation?: Record<string, unknown>[];
	};
	formattedAddress?: string;
	fuelOptions?: { fuelPrices?: Record<string, unknown>[] };
	generativeSummary?: {
		overview?: LocalizedText;
		description?: LocalizedText;
		references?: Record<string, unknown>;
	};
	goodForChildren?: boolean;
	goodForGroups?: boolean;
	goodForWatchingSports?: boolean;
	googleMapsLinks?: {
		directionsUri?: string;
		placeUri?: string;
		writeAReviewUri?: string;
		reviewsUri?: string;
		photosUri?: string;
	};
	googleMapsTypeLabel?: LocalizedText;
	googleMapsUri?: string;
	iconBackgroundColor?: string;
	iconMaskBaseUri?: string;
	internationalPhoneNumber?: string;
	liveMusic?: boolean;
	location?: LatLng;
	menuForChildren?: boolean;
	movedPlace?: string;
	movedPlaceId?: string;
	nationalPhoneNumber?: string;
	navigationPoints?: {
		location?: LatLng;
		currentTime?: string;
		restrictedTravelModes?: string[];
	}[];
	neighborhoodSummary?: PlaceSummary;
	openingDate?: { year: number; month: number; day: number };
	outdoorSeating?: boolean;
	parkingOptions?: {
		freeParkingLot?: boolean;
		paidParkingLot?: boolean;
		freeStreetParking?: boolean;
		paidStreetParking?: boolean;
		valetParking?: boolean;
		freeGarageParking?: boolean;
		paidGarageParking?: boolean;
	};
	paymentOptions?: {
		acceptsCreditCards?: boolean;
		acceptsDebitCards?: boolean;
		acceptsCashOnly?: boolean;
		acceptsNfc?: boolean;
	};
	photos?: Photo[];
	plusCode?: { globalCode: string; compoundCode?: string };
	postalAddress?: PostalAddress;
	priceLevel?:
		| "PRICE_LEVEL_UNSPECIFIED"
		| "PRICE_LEVEL_FREE"
		| "PRICE_LEVEL_INEXPENSIVE"
		| "PRICE_LEVEL_MODERATE"
		| "PRICE_LEVEL_EXPENSIVE"
		| "PRICE_LEVEL_VERY_EXPENSIVE";
	priceRange?: { startPrice?: Money; endPrice?: Money };
	primaryType?: string;
	primaryTypeDisplayName?: LocalizedText;
	pureServiceAreaBusiness?: boolean;
	rating?: number;
	regularOpeningHours?: OpeningHours;
	regularSecondaryOpeningHours?: OpeningHours[];
	reservable?: boolean;
	restroom?: boolean;
	reviews?: Review[];
	reviewSummary?: PlaceSummary;
	routingSummaries?: Record<string, unknown>[];
	servesBeer?: boolean;
	servesBreakfast?: boolean;
	servesBrunch?: boolean;
	servesCocktails?: boolean;
	servesCoffee?: boolean;
	servesDessert?: boolean;
	servesDinner?: boolean;
	servesLunch?: boolean;
	servesVegetarianFood?: boolean;
	servesWine?: boolean;
	shortFormattedAddress?: string;
	subDestinations?: PlaceReference[];
	takeout?: boolean;
	timeZone?: { id: string; version?: string };
	transitStation?: Record<string, unknown>;
	types?: string[];
	userRatingCount?: number;
	utcOffsetMinutes?: number;
	viewport?: Viewport;
	websiteUri?: string;
};

/**
 * Narrows {@link PlaceResource} to the requested fields only.
 *
 * Every requested field is a required key whose value may be `undefined`
 * (Google omits fields it has no data for).
 */
type PlaceWithFields<F extends string, R = PlaceResource> = {
	[K in Extract<keyof R, `${F}`>]: R[K];
};

/*
 * Presets are kept as readonly tuples of fields (never joined into a string)
 * so that their exact members can be used at type level to infer the shape of
 * the response. The `join(",")` happens only when the request is built.
 */

const coordinates = ["id", "location", "viewport"] as const;

const address = [
	...coordinates,
	"formattedAddress",
	"shortFormattedAddress",
	"addressComponents",
	"postalAddress",
	"plusCode",
	"types",
] as const;

const place = [
	...address,
	"displayName",
	"primaryType",
	"primaryTypeDisplayName",
	"googleMapsTypeLabel",
	"iconMaskBaseUri",
	"iconBackgroundColor",
	"businessStatus",
	"googleMapsUri",
	"photos",
	"utcOffsetMinutes",
	"timeZone",
] as const;

const navigation = [
	"id",
	"displayName",
	"location",
	"postalAddress",
	"navigationPoints",
	"entrances",
	"addressDescriptor",
	"subDestinations",
	"googleMapsLinks",
] as const;

const contact = [
	...place,
	"nationalPhoneNumber",
	"internationalPhoneNumber",
	"websiteUri",
	"regularOpeningHours",
	"currentOpeningHours",
	"rating",
	"userRatingCount",
] as const;

const secondaryOpeningHours = [
	"regularSecondaryOpeningHours",
	"currentSecondaryOpeningHours",
] as const;

/**
 * Ready-made field masks for common use cases.
 * Each preset is a readonly tuple of {@link PlaceField}.
 */
const FieldPresets = {
	/** Coordinates information */
	coordinates,
	/** Adress information */
	address,
	/** Generic place information */
	place,
	/** Navigation information */
	navigation,
	/** Contact information */
	contact,
	restaurant: [
		...contact,
		"priceLevel",
		"priceRange",
		"reservable",
		"dineIn",
		"takeout",
		"delivery",
		"curbsidePickup",
		"outdoorSeating",
		"servesBreakfast",
		"servesBrunch",
		"servesLunch",
		"servesDinner",
		"servesCoffee",
		"servesDessert",
		"servesBeer",
		"servesWine",
		"servesCocktails",
		"servesVegetarianFood",
		"menuForChildren",
		"goodForChildren",
		"goodForGroups",
		"goodForWatchingSports",
		"liveMusic",
		"allowsDogs",
		"paymentOptions",
		"parkingOptions",
		"editorialSummary",
		"reviews",
	],
	publicVenue: [
		...contact,
		...secondaryOpeningHours,
		"editorialSummary",
		"accessibilityOptions",
		"restroom",
		"goodForChildren",
		"allowsDogs",
		"parkingOptions",
		"paymentOptions",
		"entrances",
		"containingPlaces",
		"subDestinations",
		"reviews",
	],
	gym: [
		...contact,
		...secondaryOpeningHours,
		"accessibilityOptions",
		"parkingOptions",
		"paymentOptions",
		"restroom",
		"goodForChildren",
		"openingDate",
	],
	retail: [
		...contact,
		...secondaryOpeningHours,
		"priceLevel",
		"paymentOptions",
		"parkingOptions",
		"accessibilityOptions",
		"curbsidePickup",
		"delivery",
		"containingPlaces",
		"restroom",
	],
	lodging: [
		...contact,
		"priceLevel",
		"priceRange",
		"allowsDogs",
		"parkingOptions",
		"paymentOptions",
		"accessibilityOptions",
		"goodForChildren",
		"editorialSummary",
		"reviews",
		"entrances",
	],
	health: [
		...contact,
		...secondaryOpeningHours,
		"accessibilityOptions",
		"parkingOptions",
		"paymentOptions",
	],
	fuel: [
		...contact,
		"fuelOptions",
		"evChargeOptions",
		"evChargeAmenitySummary",
		"paymentOptions",
		"restroom",
		"navigationPoints",
	],
	transit: [
		...place,
		"transitStation",
		"regularOpeningHours",
		"entrances",
		"navigationPoints",
		"accessibilityOptions",
		"restroom",
		"subDestinations",
	],
	/** Reviews information for a specific place */
	reviews: [
		"id",
		"displayName",
		"rating",
		"userRatingCount",
		"reviews",
		"reviewSummary",
		"photos",
		"googleMapsLinks",
	],
	/** AI summary information for a specific place */
	aiSummary: [
		"id",
		"displayName",
		"generativeSummary",
		"reviewSummary",
		"neighborhoodSummary",
		"editorialSummary",
	],
} as const satisfies Record<string, readonly PlaceField[]>;

type FieldPresetName = keyof typeof FieldPresets;

/** Fields that can be requested in a field mask. */
type MaskField = Exclude<PlaceField, "routingSummaries">;

/** Extracts the union of requested fields from a field mask. */
type FieldsOf<M extends FieldPresetName | readonly string[]> = M extends FieldPresetName
	? (typeof FieldPresets)[M] extends readonly (infer F)[]
		? F
		: never
	: M extends readonly (infer F)[]
		? F
		: never;

const buildFieldMask = (fieldMask: FieldPresetName | readonly string[], prefix = ""): string => {
	const fields: readonly string[] =
		typeof fieldMask === "string" ? FieldPresets[fieldMask] : fieldMask;
	return [...new Set(fields)].map((field) => `${prefix}${field}`).join(",");
};

type Without<T, U> = Partial<Record<Exclude<keyof U, keyof T>, never>>;
type Xor<T, U> = (T & Without<T, U>) | (U & Without<U, T>);

type DistributiveOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;

/**
 * Either call the Places API directly with an `apiKey` (server side),
 * or call your own server with an `endpoint` (proxy mode), keeping the key hidden.
 */
type ProxyAuth = Xor<
	{
		/** Google Maps Platform API key. Keep it on the server when the function runs in the browser. */
		apiKey: string;
	},
	{
		/**
		 * URL of your own server, used instead of the Places API (proxy mode).
		 * The request carries the options (without `apiKey` and `headers`) and the response
		 * must be the output of the same function called on the server with an `apiKey`.
		 *
		 * It's the full URL of the route, except in `placeDetails`, where the place id is appended to it.
		 * Ignored when an `apiKey` is set at runtime, so the server always calls the Places API.
		 */
		endpoint: string;
	}
>;

/** Options keys that only shape the request and are never sent to a proxy server. */
type TransportOptionKey = "apiKey" | "endpoint" | "headers" | "debounceMs" | "id";

/** Options received by a proxy server: the original options without the transport keys. */
type ProxyOptions<O> = DistributiveOmit<O, TransportOptionKey>;

export type {
	DistributiveOmit,
	FieldPresetName,
	FieldsOf,
	LocalizedText,
	MaskField,
	PlaceField,
	PlaceResource,
	PlaceWithFields,
	ProxyAuth,
	ProxyOptions,
	TransportOptionKey,
	Xor,
};
export { buildFieldMask, FieldPresets };
