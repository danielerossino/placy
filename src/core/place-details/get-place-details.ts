import { requestJson } from "../../shared/errors";
import { mergeHeaders } from "../../shared/headers";
import { buildFieldMask } from "../../shared/types";
import type { FieldMask } from "../../types";
import type { PlaceDetails, PlaceDetailsOptions } from "./types";

const placesApiOrigin = "https://places.googleapis.com/v1";

const placeDetails = <const M extends FieldMask>(
	placeId: string,
	options: PlaceDetailsOptions<M>
): Promise<PlaceDetails<M>> => {
	const { languageCode, sessionToken, apiKey, fieldMask, headers } = options;

	const params = new URLSearchParams({ languageCode, sessionToken });

	return requestJson<PlaceDetails<M>>(
		`${placesApiOrigin}/places/${encodeURIComponent(placeId)}?${params}`,
		{
			headers: mergeHeaders(
				{
					"X-Goog-Api-Key": apiKey,
					"X-Goog-FieldMask": buildFieldMask(fieldMask),
				},
				headers
			),
		}
	);
};

export { placeDetails };
