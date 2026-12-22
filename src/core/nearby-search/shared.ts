import {
	createHttpError,
	createInvalidResponseError,
	createNetworkError,
} from "../../shared/errors";
import { mergeHeaders } from "../../shared/headers";
import { buildFieldMask } from "../../shared/types";
import type { NearbySearchFunction, NearbySearchResponse } from "./types";

const placesApiOrigin = "https://places.googleapis.com/v1";

const requestNearbySearch: NearbySearchFunction = async ({
	apiKey,
	fieldMask,
	signal,
	headers,
	...body
}) => {
	let response: Response;
	try {
		response = await fetch(`${placesApiOrigin}/places:searchNearby`, {
			method: "POST",
			signal,
			headers: mergeHeaders(
				{
					"Content-Type": "application/json",
					"X-Goog-Api-Key": apiKey,
					"X-Goog-FieldMask": buildFieldMask(fieldMask, "places."),
				},
				headers
			),
			body: JSON.stringify(body),
		});
	} catch (error) {
		throw createNetworkError("Failed to fetch nearby places", "NearbySearch", error);
	}

	if (!response.ok) {
		throw await createHttpError(
			response,
			`Places API responded with status ${response.status}`,
			"NearbySearch"
		);
	}

	try {
		const data = (await response.json()) as { places?: NearbySearchResponse<typeof fieldMask> };
		return data.places ?? [];
	} catch (error) {
		throw createInvalidResponseError(response, "NearbySearch", error);
	}
};

export { requestNearbySearch };
