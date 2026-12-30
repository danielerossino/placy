import { requestJson } from "../../shared/errors";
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
	const data = await requestJson<{ places?: NearbySearchResponse<typeof fieldMask> }>(
		`${placesApiOrigin}/places:searchNearby`,
		{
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
		}
	);
	return data.places ?? [];
};

export { requestNearbySearch };
