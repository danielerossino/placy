import { fetchAutocompleteInternal, parseAutocompleteResponse } from "../shared";
import type { AutocompleteFunction, AutocompleteOptions, AutocompleteResponse } from "../types";
import type {
	OriginalPlacePredictionsResponse,
	OriginalQueryPredictionsResponse,
} from "../types/responses";

// The field mask, picked from `includeQueryPredictions`, decides which suggestions types come back.
const autocomplete = ((
	input: string,
	options: AutocompleteOptions
): Promise<AutocompleteResponse[]> =>
	fetchAutocompleteInternal(input, options)
		.then((response) => {
			if (!response.ok) {
				throw new Error(`Places API responded with status ${response.status}`);
			}
			return response.json() as Promise<
				OriginalPlacePredictionsResponse | OriginalQueryPredictionsResponse
			>;
		})
		.then(parseAutocompleteResponse)
		.catch((error) => {
			throw new Error("Failed to fetch place suggestions", { cause: error });
		})) as AutocompleteFunction;

export { autocomplete };
