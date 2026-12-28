import type { LocalizedText, MaskField, PlacePresetName } from "../shared/types";

type LatLng = { latitude: number; longitude: number };

type Viewport = { low: LatLng; high: LatLng };

type CircleLocation = {
	circle: {
		center: LatLng;
		radius: number;
	};
};

type RectangleLocation = {
	rectangle: Viewport;
};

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

/**
 * The set of informations to retrieve about the place.
 * Either a preset name, or a list of fields.
 */
type PlaceFieldMask = PlacePresetName | readonly MaskField[];

/** Error body returned by Google on non-2xx responses. */
type GoogleApiError = {
	code: number;
	message: string;
	status: string;
	details?: unknown[];
};

export {
	isPlacyError,
	PlacyError,
	type PlacyErrorKind,
	type PlacyOperation,
} from "../shared/errors";
export * from "../shared/place-types";
export type { PlaceField } from "../shared/types";
export { PlacePreset } from "../shared/types";
export type {
	AddressComponent,
	CircleLocation,
	GoogleApiError,
	LatLng,
	OpeningHours,
	Photo,
	PlaceFieldMask,
	PostalAddress,
	RectangleLocation,
	Review,
	Viewport,
};
