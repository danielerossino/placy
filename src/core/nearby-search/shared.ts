import { requestJson } from "../../shared/errors";
import { mergeHeaders } from "../../shared/headers";
import { requestProxy, toProxyOptions } from "../../shared/proxy";
import { buildFieldMask } from "../../shared/types";
import type { NearbySearchFunction, NearbySearchProxyBody, NearbySearchResponse } from "./types";

const placesApiOrigin = "https://places.googleapis.com/v1";

const requestNearbySearch: NearbySearchFunction = async (options) => {
	if (typeof options.apiKey !== "string") {
		return requestProxy<NearbySearchResponse<typeof options.fieldMask>>(options.endpoint, {
			body: { options: toProxyOptions(options) } satisfies NearbySearchProxyBody,
			headers: options.headers,
			signal: options.signal,
		});
	}

	const { apiKey, fieldMask, signal, headers, ...body } = options;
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
