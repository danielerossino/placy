import type { PlaceDetailsField } from "./place-details";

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

/** Plain string literal version of {@link PlaceDetailsField}, e.g. `"displayName"`. */
type PlaceDetailsFieldName = `${PlaceDetailsField}`;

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

export type {
	AddressComponent,
	LatLng,
	LocalizedText,
	OpeningHours,
	Photo,
	PlaceDetailsFieldName,
	PlaceResource,
	PlaceWithFields,
	PostalAddress,
	Review,
	Viewport,
};
