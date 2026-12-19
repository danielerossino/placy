import { createGlocusError, GlocusError } from "../../shared/errors";
import type { GetPlaceDetailsOptions, PlaceDetails, PlaceDetailsFieldMask } from "./types";
import { PlaceDetailsPreset } from "./types";

const placesApiOrigin = "https://places.googleapis.com/v1";

const buildMask = (fieldMask: PlaceDetailsFieldMask): string => {
	const fields: readonly string[] =
		typeof fieldMask === "string" ? PlaceDetailsPreset[fieldMask] : fieldMask;
	return [...new Set(fields)].join(",");
};

const getPlaceDetails = async <const M extends PlaceDetailsFieldMask>(
	placeId: string,
	options: GetPlaceDetailsOptions<M>
): Promise<PlaceDetails<M>> => {
	const { languageCode, sessionToken, apiKey, fieldMask } = options;

	const params = new URLSearchParams({ languageCode, sessionToken });

	let response: Response;
	try {
		response = await fetch(`${placesApiOrigin}/places/${encodeURIComponent(placeId)}?${params}`, {
			headers: {
				"X-Goog-Api-Key": apiKey,
				"X-Goog-FieldMask": buildMask(fieldMask),
			},
		});
	} catch (error) {
		throw new GlocusError("Place Details request failed", { name: "PlaceDetails", cause: error });
	}

	if (!response.ok) {
		throw await createGlocusError(response, "Place Details request failed", {
			name: "PlaceDetails",
		});
	}

	return response.json();
};

export { getPlaceDetails };
