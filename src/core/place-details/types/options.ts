import type { FieldsOf, PlaceWithFields, ProxyAuth } from "../../../shared/types";
import type { FieldMask } from "../../../types";

/** Response type of {@link placeDetails} for the given field mask. */
type PlaceDetails<M extends FieldMask> = PlaceWithFields<FieldsOf<M>>;

type PlaceDetailsOptions<M extends FieldMask> = ProxyAuth & {
	/**
	 * The language used for results localization.
	 */
	languageCode: string;
	sessionToken: string;
	/**
	 * The set of informations to retrieve about the place. It also determines
	 * the type of the response: only the requested fields are present in it.
	 *
	 * You can pass a preset name from the library or an array of fields.
	 * It's passed to the **X-Goog-FieldMask** header.
	 *
	 * @see {@link FieldPresets} for available presets
	 * @see {@link https://developers.google.com/maps/documentation/places/web-service/choose-fields|X-Goog-FieldMask Docs }
	 */
	fieldMask: M;
	/**
	 * Custom headers merged with the headers already set by the library.
	 * Custom values override matching keys, except `X-Goog-Api-Key` and `X-Goog-FieldMask`,
	 * which are always set by the library. With `endpoint` they're sent to your server.
	 */
	headers?: HeadersInit;
};

export type { PlaceDetails, PlaceDetailsOptions };
