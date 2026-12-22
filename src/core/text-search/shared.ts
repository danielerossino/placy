import {
	createHttpError,
	createInvalidResponseError,
	createNetworkError,
} from "../../shared/errors";
import { mergeHeaders } from "../../shared/headers";
import { buildFieldMask } from "../../shared/types";
import type { TextSearchFunction, TextSearchResponse } from "./types";

const placesApiOrigin = "https://places.googleapis.com/v1";

const requestTextSearch: TextSearchFunction = async (
	query,
	{ apiKey, fieldMask, signal, headers, ...body }
) => {
	let response: Response;
	try {
		response = await fetch(`${placesApiOrigin}/places:searchText`, {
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
		});
	} catch (error) {
		throw createNetworkError("Failed to search places", "TextSearch", error);
	}

	if (!response.ok) {
		throw await createHttpError(
			response,
			`Places API responded with status ${response.status}`,
			"TextSearch"
		);
	}

	try {
		const data = (await response.json()) as Partial<TextSearchResponse<typeof fieldMask>>;
		return { places: data.places ?? [], nextPageToken: data.nextPageToken };
	} catch (error) {
		throw createInvalidResponseError(response, "TextSearch", error);
	}
};

export { requestTextSearch };
