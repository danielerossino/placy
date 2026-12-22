import type { FieldsOf, PlaceWithFields } from "../../../shared/types";
import type { PlaceFieldMask } from "../../../types";

/** Response type of {@link placeDetails} for the given field mask. */
type PlaceDetails<M extends PlaceFieldMask> = PlaceWithFields<FieldsOf<M>>;

type PlaceDetailsOptions<M extends PlaceFieldMask> = {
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
	 * @see {@link PlacePreset} for available presets
	 * @see {@link https://developers.google.com/maps/documentation/places/web-service/choose-fields|X-Goog-FieldMask Docs }
	 */
	fieldMask: M;
	/**
	 * Custom headers merged with the headers already set by the library.
	 * Prefer passing only additional custom fields.
	 */
	headers?: HeadersInit;
};

export type { PlaceDetails, PlaceDetailsOptions };
