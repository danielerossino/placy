import { createGlocusError, GlocusError } from "../../shared/errors";
import { buildFieldMask } from "../../shared/types";
import type { TextSearchFunction, TextSearchResponse } from "./types";

const placesApiOrigin = "https://places.googleapis.com/v1";

const requestTextSearch: TextSearchFunction = async (
	query,
	{ apiKey, fieldMask, signal, ...body }
) => {
	let response: Response;
	try {
		response = await fetch(`${placesApiOrigin}/places:searchText`, {
			method: "POST",
			signal,
			headers: {
				"Content-Type": "application/json",
				"X-Goog-Api-Key": apiKey,
				"X-Goog-FieldMask": `${buildFieldMask(fieldMask, "places.")},nextPageToken`,
			},
			body: JSON.stringify({ textQuery: query, ...body }),
		});
	} catch (error) {
		throw new GlocusError("Failed to search places", { name: "TextSearch", cause: error });
	}

	if (!response.ok) {
		throw await createGlocusError(response, `Places API responded with status ${response.status}`, {
			name: "TextSearch",
		});
	}

	try {
		const data = (await response.json()) as Partial<TextSearchResponse<typeof fieldMask>>;
		return { places: data.places ?? [], nextPageToken: data.nextPageToken };
	} catch (error) {
		throw new GlocusError("Invalid response from Places API", {
			name: "TextSearch",
			cause: error,
			status: response.status,
		});
	}
};

export { requestTextSearch };
