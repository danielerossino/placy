import { requestJson } from "../../shared/errors";
import { mergeHeaders } from "../../shared/headers";
import { buildFieldMask } from "../../shared/types";
import type { TextSearchFunction, TextSearchResponse } from "./types";

const placesApiOrigin = "https://places.googleapis.com/v1";

const requestTextSearch: TextSearchFunction = async (
	query,
	{ apiKey, fieldMask, signal, headers, ...body }
) => {
	const data = await requestJson<Partial<TextSearchResponse<typeof fieldMask>>>(
		`${placesApiOrigin}/places:searchText`,
		{
			method: "POST",
			signal,
			headers: mergeHeaders(
				{
					"Content-Type": "application/json",
					"X-Goog-Api-Key": apiKey,
					"X-Goog-FieldMask": `${buildFieldMask(fieldMask, "places.")},nextPageToken`,
				},
				headers
			),
			body: JSON.stringify({ textQuery: query, ...body }),
		}
	);
	return { places: data.places ?? [], nextPageToken: data.nextPageToken };
};

export { requestTextSearch };
