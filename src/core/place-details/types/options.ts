import type { PlaceDetailsPreset, PlaceDetailsPresetName } from "./mask-preset";
import type { PlaceDetailsField } from "./place-details";
import type { PlaceDetailsFieldName, PlaceWithFields } from "./responses";

/**
 * The set of informations to retrieve about the place.
 * Either a preset name, or a list of fields (enum members or their string values).
 */
type PlaceDetailsFieldMask =
	| PlaceDetailsPresetName
	| readonly (PlaceDetailsField | PlaceDetailsFieldName)[];

/** Extracts the union of requested fields from a field mask. */
type FieldsOf<M extends PlaceDetailsFieldMask> = M extends PlaceDetailsPresetName
	? (typeof PlaceDetailsPreset)[M] extends readonly (infer F)[]
		? F
		: never
	: M extends readonly (infer F)[]
		? F
		: never;

/** Response type of {@link getPlaceDetails} for the given field mask. */
type PlaceDetails<M extends PlaceDetailsFieldMask> = PlaceWithFields<FieldsOf<M>>;

type GetPlaceDetailsOptions<M extends PlaceDetailsFieldMask> = {
	/**
	 * The language used for results localization.
	 */
	languageCode: string;
	sessionToken: string;
	apiKey: string;
	/**
	 * The set of informations to retrieve about the place. It also determines
	 * the type of the response: only the requested fields are present in it.
	 *
	 * You can pass a preset name from the library or an array of fields.
	 * It's passed to the **X-Goog-FieldMask** header.
	 *
	 * @see {@link PlaceDetailsPreset} for available presets
	 * @see {@link https://developers.google.com/maps/documentation/places/web-service/choose-fields|X-Goog-FieldMask Docs }
	 */
	fieldMask: M;
};

export type { GetPlaceDetailsOptions, PlaceDetails, PlaceDetailsFieldMask };
