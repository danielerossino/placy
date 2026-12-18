/*
 * Simplified, serializable shapes returned by the formatters in `utilities/formatters.ts`.
 * Missing data is always `undefined` (never an empty string); lists default to `[]`.
 */

type Coordinates = {
	lat: number;
	lng: number;
};

type PlaceDetailCoordinates = Coordinates & {
	/** Bounding box suggested for displaying the place on a map. */
	bounds?: {
		southwest: Coordinates;
		northeast: Coordinates;
	};
};

type PlaceDetailAddress = {
	formattedAddress?: string;
	streetNumber?: string;
	route?: string;
	city?: string;
	/** Level 2 administrative area, short code when available (e.g. `MI` in Italy). */
	province?: string;
	/** Level 1 administrative area, full name (e.g. `Lombardia`, `California`). */
	region?: string;
	/** Level 1 administrative area, short code (e.g. `25`, `CA`). */
	state?: string;
	postalCode?: string;
	/** Full country name. */
	country?: string;
	/** ISO 3166-1 alpha-2 country code. */
	countryCode?: string;
	location?: Coordinates;
	/** Components Google doesn't classify (no `types`), e.g. a shopping centre or building name. Defaults to `[]`. */
	extraComponents: { longText: string; shortText?: string }[];
};

type PlaceDetailPostalAddress = {
	recipients?: string[];
	organization?: string;
	addressLines: string[];
	sublocality?: string;
	city?: string;
	region?: string;
	postalCode?: string;
	countryCode: string;
};

type PlaceDetailContact = {
	phone?: string;
	internationalPhone?: string;
	website?: string;
};

/** `HH:MM`, 24h. */
type TimeOfDay = string;

type OpeningInterval = {
	open: TimeOfDay;
	/** `24:00` when the place is always open. */
	close: TimeOfDay;
	/** The interval ends after midnight, on the following day. */
	closesNextDay: boolean;
};

type DayOpeningHours = {
	/** 0 = Sunday ... 6 = Saturday */
	day: number;
	/** Empty when the place is closed that day. */
	intervals: OpeningInterval[];
	/** Localized description provided by Google (e.g. `Monday: 9:00 AM – 5:00 PM`). */
	description?: string;
};

type PlaceDetailOpeningHours = {
	isOpenNow?: boolean;
	alwaysOpen: boolean;
	/** Always 7 entries, indexed by `day`, when weekly hours are known. */
	weekly: DayOpeningHours[];
};

type PlaceDetailRestaurant = {
	id?: string;
	name?: string;
	/** e.g. `Italian Restaurant` */
	category?: string;
	address: PlaceDetailAddress;
	contact: PlaceDetailContact;
	openingHours?: PlaceDetailOpeningHours;
	rating?: number;
	ratingCount?: number;
	/** 0 (free) to 4 (very expensive). */
	priceLevel?: number;
	priceRange?: { min?: number; max?: number; currency: string };
	/** Meals and drinks served, e.g. `["breakfast", "lunch", "wine"]`. */
	serves: string[];
	/** Ways to order, e.g. `["dineIn", "takeout", "delivery"]`. */
	services: string[];
	/** e.g. `["children", "groups", "watchingSports"]`. */
	goodFor: string[];
	/** e.g. `["outdoorSeating", "liveMusic", "dogsAllowed"]`. */
	amenities: string[];
	paymentOptions: string[];
	parkingOptions: string[];
	summary?: string;
};

type PlaceDetailReview = {
	author?: string;
	authorUrl?: string;
	authorPhotoUrl?: string;
	rating: number;
	text?: string;
	/** ISO 8601 */
	publishedAt?: string;
	/** Localized, e.g. `2 months ago` */
	relativeTime?: string;
};

type PlaceDetailReviews = {
	rating?: number;
	count?: number;
	summary?: string;
	reviews: PlaceDetailReview[];
};

export type {
	Coordinates,
	DayOpeningHours,
	OpeningInterval,
	PlaceDetailAddress,
	PlaceDetailContact,
	PlaceDetailCoordinates,
	PlaceDetailOpeningHours,
	PlaceDetailPostalAddress,
	PlaceDetailRestaurant,
	PlaceDetailReview,
	PlaceDetailReviews,
	TimeOfDay,
};
