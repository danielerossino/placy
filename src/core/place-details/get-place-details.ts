import {
	createHttpError,
	createInvalidResponseError,
	createNetworkError,
} from "../../shared/errors";
import { mergeHeaders } from "../../shared/headers";
import { buildFieldMask } from "../../shared/types";
import type { PlaceFieldMask } from "../../types";
import type { PlaceDetails, PlaceDetailsOptions } from "./types";

const placesApiOrigin = "https://places.googleapis.com/v1";

const placeDetails = async <const M extends PlaceFieldMask>(
	placeId: string,
	options: PlaceDetailsOptions<M>
): Promise<PlaceDetails<M>> => {
	const { languageCode, sessionToken, apiKey, fieldMask, headers } = options;

	const params = new URLSearchParams({ languageCode, sessionToken });

	let response: Response;
	try {
		response = await fetch(`${placesApiOrigin}/places/${encodeURIComponent(placeId)}?${params}`, {
			headers: mergeHeaders(
				{
					"X-Goog-Api-Key": apiKey,
					"X-Goog-FieldMask": buildFieldMask(fieldMask),
				},
				headers
			),
		});
	} catch (error) {
		throw createNetworkError("Place Details request failed", "PlaceDetails", error);
	}

	if (!response.ok) {
		throw await createHttpError(response, "Place Details request failed", "PlaceDetails");
	}

	try {
		return (await response.json()) as PlaceDetails<M>;
	} catch (error) {
		throw createInvalidResponseError(response, "PlaceDetails", error);
	}
};

export { placeDetails };
