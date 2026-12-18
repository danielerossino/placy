import {
	PlaceDetailsPreset,
	type PlaceDetailsField,
	type PlaceDetailsFieldName,
	type PlaceDetailsPresetName,
	type PlaceWithFields,
} from "./types";

const placesApiOrigin = "https://places.googleapis.com/v1";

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
	langCode: string;
	sessionToken: string;
	apiKey: string;
	/**
	 * The set of informations to retrieve about the place. It also determines
	 * the type of the response: only the requested fields are present in it.
	 * You can pass a preset name from the library or an array of fields.
	 * It's passed to the **X-Goog-FieldMask** header.
	 *
	 * @see {@link PlaceDetailsPreset} for available presets
	 * @see {@link https://developers.google.com/maps/documentation/places/web-service/choose-fields|X-Goog-FieldMask Docs }
	 */
	fieldMask: M;
};

/** Error body returned by Google on non-2xx responses. */
type GoogleApiError = {
	code: number;
	message: string;
	status: string;
	details?: unknown[];
};

/**
 * Thrown when the Place Details request fails.
 * `cause` is the Google error body for API errors, or the original
 * error thrown by `fetch` for network failures.
 */
class PlaceDetailsError extends Error {
	/** HTTP status code, when a response was received. */
	readonly status?: number;

	constructor(message: string, options: { cause: unknown; status?: number }) {
		super(message, { cause: options.cause });
		this.name = "PlaceDetailsError";
		this.status = options.status;
	}
}

const buildMask = (fieldMask: PlaceDetailsFieldMask): string => {
	const fields: readonly string[] =
		typeof fieldMask === "string" ? PlaceDetailsPreset[fieldMask] : fieldMask;

	// Presets can overlap (they are built by spreading each other)
	return [...new Set(fields)].join(",");
};

const getPlaceDetails = async <const M extends PlaceDetailsFieldMask>(
	placeId: string,
	options: GetPlaceDetailsOptions<M>,
): Promise<PlaceDetails<M>> => {
	const { langCode, sessionToken, apiKey, fieldMask } = options;

	const params = new URLSearchParams({ languageCode: langCode, sessionToken });

	let response: Response;
	try {
		response = await fetch(
			`${placesApiOrigin}/places/${encodeURIComponent(placeId)}?${params}`,
			{
				headers: {
					"X-Goog-Api-Key": apiKey,
					"X-Goog-FieldMask": buildMask(fieldMask),
				},
			},
		);
	} catch (error) {
		throw new PlaceDetailsError("Place Details request failed", { cause: error });
	}

	if (!response.ok) {
		const body: { error?: GoogleApiError } | null = await response.json().catch(() => null);
		const cause = body?.error ?? { code: response.status, message: response.statusText };

		throw new PlaceDetailsError(`Place Details request failed: ${cause.message}`, {
			cause,
			status: response.status,
		});
	}

	return response.json();
};

export { getPlaceDetails, PlaceDetailsError };
export type {
	GetPlaceDetailsOptions,
	PlaceDetails,
	PlaceDetailsFieldMask,
	GoogleApiError,
};
