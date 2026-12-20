import { createPlaclyError, PlaclyError } from "../../shared/errors";
import { buildFieldMask } from "../../shared/types";
import type { NearbySearchFunction, NearbySearchResponse } from "./types";

const placesApiOrigin = "https://places.googleapis.com/v1";

const requestNearbySearch: NearbySearchFunction = async ({
	apiKey,
	fieldMask,
	signal,
	...body
}) => {
	let response: Response;
	try {
		response = await fetch(`${placesApiOrigin}/places:searchNearby`, {
			method: "POST",
			signal,
			headers: {
				"Content-Type": "application/json",
				"X-Goog-Api-Key": apiKey,
				"X-Goog-FieldMask": buildFieldMask(fieldMask, "places."),
			},
			body: JSON.stringify(body),
		});
	} catch (error) {
		throw new PlaclyError("Failed to fetch nearby places", { name: "NearbySearch", cause: error });
	}

	if (!response.ok) {
		throw await createPlaclyError(response, `Places API responded with status ${response.status}`, {
			name: "NearbySearch",
		});
	}

	try {
		const data = (await response.json()) as { places?: NearbySearchResponse<typeof fieldMask> };
		return data.places ?? [];
	} catch (error) {
		throw new PlaclyError("Invalid response from Places API", {
			name: "NearbySearch",
			cause: error,
			status: response.status,
		});
	}
};

export { requestNearbySearch };
