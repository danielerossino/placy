import { requestJson } from "../../shared/errors";
import { mergeHeaders } from "../../shared/headers";
import { buildFieldMask } from "../../shared/types";
import type { FieldMask } from "../../types";
import type { PlaceDetails, PlaceDetailsOptions } from "./types";

const placesApiOrigin = "https://places.googleapis.com/v1";
const trailingSlash = /\/+$/u;

const placeDetails = <const M extends FieldMask>(
	placeId: string,
	options: PlaceDetailsOptions<M>
): Promise<PlaceDetails<M>> => {
	const { languageCode, sessionToken, fieldMask, headers } = options;

	if (typeof options.apiKey !== "string") {
		const params = new URLSearchParams({
			languageCode,
			sessionToken,
			fieldMask: typeof fieldMask === "string" ? fieldMask : fieldMask.join(","),
		});
		return requestJson<PlaceDetails<M>>(
			`${options.endpoint.replace(trailingSlash, "")}/${encodeURIComponent(placeId)}?${params}`,
			{ headers: mergeHeaders({}, headers) }
		);
	}

	const params = new URLSearchParams({ languageCode, sessionToken });

	return requestJson<PlaceDetails<M>>(
		`${placesApiOrigin}/places/${encodeURIComponent(placeId)}?${params}`,
		{
			headers: mergeHeaders(
				{
					"X-Goog-Api-Key": options.apiKey,
					"X-Goog-FieldMask": buildFieldMask(fieldMask),
				},
				headers
			),
		}
	);
};

export { placeDetails };
