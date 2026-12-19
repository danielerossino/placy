/**
 * Fields accepted by the Place Details (New) `X-Goog-FieldMask` header.
 * The request is billed at the highest SKU among the requested fields.
 *
 * @see https://developers.google.com/maps/documentation/places/web-service/data-fields
 */
enum PlaceField {
	/** Pro */
	AccessibilityOptions = "accessibilityOptions",
	/** Essentials */
	AddressComponents = "addressComponents",
	/** Essentials */
	AddressDescriptor = "addressDescriptor",
	/** Essentials */
	AdrFormatAddress = "adrFormatAddress",
	/** Enterprise + Atmosphere */
	AllowsDogs = "allowsDogs",
	/** Essentials (IDs Only) */
	Attributions = "attributions",
	/** Pro */
	BusinessStatus = "businessStatus",
	/** Essentials (IDs Only) */
	ConsumerAlert = "consumerAlert",
	/** Pro */
	ContainingPlaces = "containingPlaces",
	/** Enterprise + Atmosphere */
	CurbsidePickup = "curbsidePickup",
	/** Enterprise */
	CurrentOpeningHours = "currentOpeningHours",
	/** Enterprise */
	CurrentSecondaryOpeningHours = "currentSecondaryOpeningHours",
	/** Enterprise + Atmosphere */
	Delivery = "delivery",
	/** Enterprise + Atmosphere */
	DineIn = "dineIn",
	/** Pro */
	DisplayName = "displayName",
	/** Enterprise + Atmosphere */
	EditorialSummary = "editorialSummary",
	/** Pro */
	Entrances = "entrances",
	/** Enterprise + Atmosphere */
	EvChargeAmenitySummary = "evChargeAmenitySummary",
	/** Enterprise + Atmosphere */
	EvChargeOptions = "evChargeOptions",
	/** Essentials */
	FormattedAddress = "formattedAddress",
	/** Enterprise + Atmosphere */
	FuelOptions = "fuelOptions",
	/** Enterprise + Atmosphere */
	GenerativeSummary = "generativeSummary",
	/** Enterprise + Atmosphere */
	GoodForChildren = "goodForChildren",
	/** Enterprise + Atmosphere */
	GoodForGroups = "goodForGroups",
	/** Enterprise + Atmosphere */
	GoodForWatchingSports = "goodForWatchingSports",
	/** Pro */
	GoogleMapsLinks = "googleMapsLinks",
	/** Pro */
	GoogleMapsTypeLabel = "googleMapsTypeLabel",
	/** Pro */
	GoogleMapsUri = "googleMapsUri",
	/** Pro */
	IconBackgroundColor = "iconBackgroundColor",
	/** Pro */
	IconMaskBaseUri = "iconMaskBaseUri",
	/** Enterprise */
	InternationalPhoneNumber = "internationalPhoneNumber",
	/** Enterprise + Atmosphere */
	LiveMusic = "liveMusic",
	/** Essentials */
	Location = "location",
	/** Enterprise + Atmosphere */
	MenuForChildren = "menuForChildren",
	/** Essentials (IDs Only) */
	MovedPlace = "movedPlace",
	/** Essentials (IDs Only) */
	MovedPlaceId = "movedPlaceId",
	/** Essentials (IDs Only) */
	Name = "name",
	/** Enterprise */
	NationalPhoneNumber = "nationalPhoneNumber",
	/** Pro */
	NavigationPoints = "navigationPoints",
	/** Enterprise + Atmosphere */
	NeighborhoodSummary = "neighborhoodSummary",
	/** Pro */
	OpeningDate = "openingDate",
	/** Enterprise + Atmosphere */
	OutdoorSeating = "outdoorSeating",
	/** Enterprise + Atmosphere */
	ParkingOptions = "parkingOptions",
	/** Enterprise + Atmosphere */
	PaymentOptions = "paymentOptions",
	/** Essentials (IDs Only) */
	Photos = "photos",
	/** Essentials (IDs Only) */
	Id = "id",
	/** Essentials */
	PlusCode = "plusCode",
	/** Essentials */
	PostalAddress = "postalAddress",
	/** Enterprise */
	PriceLevel = "priceLevel",
	/** Enterprise */
	PriceRange = "priceRange",
	/** Pro */
	PrimaryType = "primaryType",
	/** Pro */
	PrimaryTypeDisplayName = "primaryTypeDisplayName",
	/** Pro */
	PureServiceAreaBusiness = "pureServiceAreaBusiness",
	/** Enterprise */
	Rating = "rating",
	/** Enterprise */
	RegularOpeningHours = "regularOpeningHours",
	/** Enterprise */
	RegularSecondaryOpeningHours = "regularSecondaryOpeningHours",
	/** Enterprise + Atmosphere */
	Reservable = "reservable",
	/** Enterprise + Atmosphere */
	Restroom = "restroom",
	/** Enterprise + Atmosphere */
	Reviews = "reviews",
	/** Enterprise + Atmosphere */
	ReviewSummary = "reviewSummary",
	/** Enterprise + Atmosphere */
	RoutingSummaries = "routingSummaries",
	/** Enterprise + Atmosphere */
	ServesBeer = "servesBeer",
	/** Enterprise + Atmosphere */
	ServesBreakfast = "servesBreakfast",
	/** Enterprise + Atmosphere */
	ServesBrunch = "servesBrunch",
	/** Enterprise + Atmosphere */
	ServesCocktails = "servesCocktails",
	/** Enterprise + Atmosphere */
	ServesCoffee = "servesCoffee",
	/** Enterprise + Atmosphere */
	ServesDessert = "servesDessert",
	/** Enterprise + Atmosphere */
	ServesDinner = "servesDinner",
	/** Enterprise + Atmosphere */
	ServesLunch = "servesLunch",
	/** Enterprise + Atmosphere */
	ServesVegetarianFood = "servesVegetarianFood",
	/** Enterprise + Atmosphere */
	ServesWine = "servesWine",
	/** Essentials */
	ShortFormattedAddress = "shortFormattedAddress",
	/** Pro */
	SubDestinations = "subDestinations",
	/** Essentials */
	Types = "types",
	/** Enterprise + Atmosphere */
	Takeout = "takeout",
	/** Pro */
	TimeZone = "timeZone",
	/** Enterprise */
	TransitStation = "transitStation",
	/** Enterprise */
	UserRatingCount = "userRatingCount",
	/** Pro */
	UtcOffsetMinutes = "utcOffsetMinutes",
	/** Essentials */
	Viewport = "viewport",
	/** Enterprise */
	WebsiteUri = "websiteUri",
}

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
type LatLng = { latitude: number; longitude: number };
type Viewport = { low: LatLng; high: LatLng };
type Money = { currencyCode: string; units?: string; nanos?: number };

/** Google omits empty fields: `types` is missing for unclassified components (e.g. a shopping centre name). */
type AddressComponent = {
	longText?: string;
	shortText?: string;
	types?: string[];
	languageCode?: string;
};

type PostalAddress = {
	revision?: number;
	regionCode: string;
	languageCode?: string;
	postalCode?: string;
	sortingCode?: string;
	administrativeArea?: string;
	locality?: string;
	sublocality?: string;
	addressLines?: string[];
	recipients?: string[];
	organization?: string;
};

type OpeningHoursPoint = {
	day: number;
	hour: number;
	minute: number;
	date?: { year: number; month: number; day: number };
	truncated?: boolean;
};

type OpeningHours = {
	openNow?: boolean;
	periods?: { open: OpeningHoursPoint; close?: OpeningHoursPoint }[];
	weekdayDescriptions?: string[];
	secondaryHoursType?: string;
	specialDays?: { date: { year: number; month: number; day: number } }[];
	nextOpenTime?: string;
	nextCloseTime?: string;
};

type Photo = {
	name: string;
	widthPx: number;
	heightPx: number;
	authorAttributions: { displayName: string; uri: string; photoUri: string }[];
	flagContentUri?: string;
	googleMapsUri?: string;
};

type Review = {
	name: string;
	relativePublishTimeDescription: string;
	rating: number;
	text?: LocalizedText;
	originalText?: LocalizedText;
	authorAttribution: { displayName: string; uri: string; photoUri: string };
	publishTime: string;
	flagContentUri?: string;
	googleMapsUri?: string;
};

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

/** Plain string literal version of {@link PlaceField}, e.g. `"displayName"`. */
type PlaceFieldName = `${PlaceField}`;

/**
 * Narrows {@link PlaceResource} to the requested fields only.
 * Accepts both enum members and their string values.
 *
 * Every requested field is a required key whose value may be `undefined`
 * (Google omits fields it has no data for).
 */
type PlaceWithFields<F extends string> = {
	[K in Extract<keyof PlaceResource, `${F}`>]: PlaceResource[K];
};

/*
 * Presets are kept as readonly tuples of fields (never joined into a string)
 * so that their exact members can be used at type level to infer the shape of
 * the response. The `join(",")` happens only when the request is built.
 */

const coordinates = [PlaceField.Id, PlaceField.Location, PlaceField.Viewport] as const;

const address = [
	...coordinates,
	PlaceField.FormattedAddress,
	PlaceField.ShortFormattedAddress,
	PlaceField.AddressComponents,
	PlaceField.PostalAddress,
	PlaceField.PlusCode,
	PlaceField.Types,
] as const;

const place = [
	...address,
	PlaceField.DisplayName,
	PlaceField.PrimaryType,
	PlaceField.PrimaryTypeDisplayName,
	PlaceField.GoogleMapsTypeLabel,
	PlaceField.IconMaskBaseUri,
	PlaceField.IconBackgroundColor,
	PlaceField.BusinessStatus,
	PlaceField.GoogleMapsUri,
	PlaceField.Photos,
	PlaceField.UtcOffsetMinutes,
	PlaceField.TimeZone,
] as const;

const navigation = [
	PlaceField.Id,
	PlaceField.DisplayName,
	PlaceField.Location,
	PlaceField.PostalAddress,
	PlaceField.NavigationPoints,
	PlaceField.Entrances,
	PlaceField.AddressDescriptor,
	PlaceField.SubDestinations,
	PlaceField.GoogleMapsLinks,
] as const;

const contact = [
	...place,
	PlaceField.NationalPhoneNumber,
	PlaceField.InternationalPhoneNumber,
	PlaceField.WebsiteUri,
	PlaceField.RegularOpeningHours,
	PlaceField.CurrentOpeningHours,
	PlaceField.Rating,
	PlaceField.UserRatingCount,
] as const;

const secondaryOpeningHours = [
	PlaceField.RegularSecondaryOpeningHours,
	PlaceField.CurrentSecondaryOpeningHours,
] as const;

/**
 * Ready-made field masks for common use cases.
 * Each preset is a readonly tuple of {@link PlaceField}.
 */
const PlacePreset = {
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
		PlaceField.PriceLevel,
		PlaceField.PriceRange,
		PlaceField.Reservable,
		PlaceField.DineIn,
		PlaceField.Takeout,
		PlaceField.Delivery,
		PlaceField.CurbsidePickup,
		PlaceField.OutdoorSeating,
		PlaceField.ServesBreakfast,
		PlaceField.ServesBrunch,
		PlaceField.ServesLunch,
		PlaceField.ServesDinner,
		PlaceField.ServesCoffee,
		PlaceField.ServesDessert,
		PlaceField.ServesBeer,
		PlaceField.ServesWine,
		PlaceField.ServesCocktails,
		PlaceField.ServesVegetarianFood,
		PlaceField.MenuForChildren,
		PlaceField.GoodForChildren,
		PlaceField.GoodForGroups,
		PlaceField.GoodForWatchingSports,
		PlaceField.LiveMusic,
		PlaceField.AllowsDogs,
		PlaceField.PaymentOptions,
		PlaceField.ParkingOptions,
		PlaceField.EditorialSummary,
		PlaceField.Reviews,
	],
	publicVenue: [
		...contact,
		...secondaryOpeningHours,
		PlaceField.EditorialSummary,
		PlaceField.AccessibilityOptions,
		PlaceField.Restroom,
		PlaceField.GoodForChildren,
		PlaceField.AllowsDogs,
		PlaceField.ParkingOptions,
		PlaceField.PaymentOptions,
		PlaceField.Entrances,
		PlaceField.ContainingPlaces,
		PlaceField.SubDestinations,
		PlaceField.Reviews,
	],
	gym: [
		...contact,
		...secondaryOpeningHours,
		PlaceField.AccessibilityOptions,
		PlaceField.ParkingOptions,
		PlaceField.PaymentOptions,
		PlaceField.Restroom,
		PlaceField.GoodForChildren,
		PlaceField.OpeningDate,
	],
	retail: [
		...contact,
		...secondaryOpeningHours,
		PlaceField.PriceLevel,
		PlaceField.PaymentOptions,
		PlaceField.ParkingOptions,
		PlaceField.AccessibilityOptions,
		PlaceField.CurbsidePickup,
		PlaceField.Delivery,
		PlaceField.ContainingPlaces,
		PlaceField.Restroom,
	],
	lodging: [
		...contact,
		PlaceField.PriceLevel,
		PlaceField.PriceRange,
		PlaceField.AllowsDogs,
		PlaceField.ParkingOptions,
		PlaceField.PaymentOptions,
		PlaceField.AccessibilityOptions,
		PlaceField.GoodForChildren,
		PlaceField.EditorialSummary,
		PlaceField.Reviews,
		PlaceField.Entrances,
	],
	health: [
		...contact,
		...secondaryOpeningHours,
		PlaceField.AccessibilityOptions,
		PlaceField.ParkingOptions,
		PlaceField.PaymentOptions,
	],
	fuel: [
		...contact,
		PlaceField.FuelOptions,
		PlaceField.EvChargeOptions,
		PlaceField.EvChargeAmenitySummary,
		PlaceField.PaymentOptions,
		PlaceField.Restroom,
		PlaceField.NavigationPoints,
	],
	transit: [
		...place,
		PlaceField.TransitStation,
		PlaceField.RegularOpeningHours,
		PlaceField.Entrances,
		PlaceField.NavigationPoints,
		PlaceField.AccessibilityOptions,
		PlaceField.Restroom,
		PlaceField.SubDestinations,
	],
	/** Reviews information for a specific place */
	reviews: [
		PlaceField.Id,
		PlaceField.DisplayName,
		PlaceField.Rating,
		PlaceField.UserRatingCount,
		PlaceField.Reviews,
		PlaceField.ReviewSummary,
		PlaceField.Photos,
		PlaceField.GoogleMapsLinks,
	],
	/** AI summary information for a specific place */
	aiSummary: [
		PlaceField.Id,
		PlaceField.DisplayName,
		PlaceField.GenerativeSummary,
		PlaceField.ReviewSummary,
		PlaceField.NeighborhoodSummary,
		PlaceField.EditorialSummary,
	],
} as const satisfies Record<string, readonly PlaceField[]>;

type PlacePresetName = keyof typeof PlacePreset;

/**
 * The set of informations to retrieve about the place.
 * Either a preset name, or a list of fields (enum members or their string values).
 */
type PlaceFieldMask = PlacePresetName | readonly (PlaceField | PlaceFieldName)[];

/** Extracts the union of requested fields from a field mask. */
type FieldsOf<M extends PlaceFieldMask> = M extends PlacePresetName
	? (typeof PlacePreset)[M] extends readonly (infer F)[]
		? F
		: never
	: M extends readonly (infer F)[]
		? F
		: never;

const buildFieldMask = (fieldMask: PlaceFieldMask, prefix = ""): string => {
	const fields: readonly string[] =
		typeof fieldMask === "string" ? PlacePreset[fieldMask] : fieldMask;
	return [...new Set(fields)].map((field) => `${prefix}${field}`).join(",");
};

type GeoCoordinates = {
	latitude: number;
	longitude: number;
};

type CircleLocation = {
	circle: {
		center: GeoCoordinates;
		radius: number;
	};
};

export type {
	AddressComponent,
	CircleLocation,
	FieldsOf,
	GeoCoordinates,
	LatLng,
	LocalizedText,
	OpeningHours,
	Photo,
	PlaceFieldMask,
	PlaceFieldName,
	PlacePresetName,
	PlaceResource,
	PlaceWithFields,
	PostalAddress,
	Review,
	Viewport,
};
export { buildFieldMask, PlaceField, PlacePreset };
