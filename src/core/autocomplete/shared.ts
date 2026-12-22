import {
	createHttpError,
	createInvalidResponseError,
	createNetworkError,
} from "../../shared/errors";
import { mergeHeaders } from "../../shared/headers";
import type { AutocompleteOptions, AutocompleteResponse } from "./types";
import type {
	OriginalPlacePredictionsResponse,
	OriginalQueryPredictionsResponse,
} from "./types/responses";

const placesApiOrigin = "https://places.googleapis.com/v1";

const placePredictionFields = [
	"suggestions.placePrediction.text.text",
	"suggestions.placePrediction.placeId",
	"suggestions.placePrediction.structuredFormat.mainText.text",
	"suggestions.placePrediction.structuredFormat.mainText.matches",
	"suggestions.placePrediction.structuredFormat.secondaryText.text",
];

const queryPredictionFields = [
	"suggestions.queryPrediction.text.text",
	"suggestions.queryPrediction.structuredFormat.mainText.text",
	"suggestions.queryPrediction.structuredFormat.mainText.matches",
	"suggestions.queryPrediction.structuredFormat.secondaryText.text",
];

const placePredictionsMask = placePredictionFields.join(",");
// Query predictions come mixed with place predictions, so both field sets are needed.
const queryPredictionsMask = [...placePredictionFields, ...queryPredictionFields].join(",");

const parseMatches = (matches?: { startOffset?: number; endOffset: number }[]) =>
	(matches ?? []).map((m) => ({
		startOffset: m.startOffset ?? 0,
		endOffset: m.endOffset,
	}));

const parseAutocompleteResponse = (
	response: OriginalPlacePredictionsResponse | OriginalQueryPredictionsResponse
): AutocompleteResponse[] =>
	(response.suggestions ?? []).flatMap((item): AutocompleteResponse[] => {
		if (item.placePrediction) {
			const { placeId, text, structuredFormat } = item.placePrediction;
			return [
				{
					type: "place",
					placeId,
					text: text.text,
					structuredFormat: {
						mainText: structuredFormat.mainText.text,
						mainTextMatches: parseMatches(structuredFormat.mainText.matches),
						secondaryText: structuredFormat.secondaryText?.text ?? "",
					},
				},
			];
		}
		if (item.queryPrediction) {
			const { text, structuredFormat } = item.queryPrediction;
			return [
				{
					type: "query",
					text: text.text,
					structuredFormat: {
						mainText: structuredFormat.mainText.text,
						mainTextMatches: parseMatches(structuredFormat.mainText.matches),
						secondaryText: structuredFormat.secondaryText?.text ?? "",
					},
				},
			];
		}
		return [];
	});

const fetchAutocompleteInternal = (
	input: string,
	options: AutocompleteOptions & { signal?: AbortSignal }
) =>
	fetch(`${placesApiOrigin}/places:autocomplete`, {
		method: "POST",
		signal: options.signal,
		headers: mergeHeaders(
			{
				"Content-Type": "application/json",
				"X-Goog-Api-Key": options.apiKey,
				"X-Goog-FieldMask": options.includeQueryPredictions
					? queryPredictionsMask
					: placePredictionsMask,
			},
			options.headers
		),
		body: JSON.stringify({
			input,
			sessionToken: options.sessionToken ?? "",
			languageCode: options.languageCode ?? "en",
			includedRegionCodes: options.includedRegionCodes,
			includedPrimaryTypes: options.includedPrimaryTypes,
			includeFutureOpeningBusinesses: options.includeFutureOpeningBusinesses ?? false,
			includeQueryPredictions: options.includeQueryPredictions ?? false,
			locationBias: options.locationBias,
			locationRestriction: options.locationRestriction,
			inputOffset: options.inputOffset,
			regionCode: options.regionCode,
			includePureServiceAreaBusinesses: options.includePureServiceAreaBusinesses ?? false,
			origin: options.origin,
		}),
	});

const requestAutocomplete = async (
	input: string,
	options: AutocompleteOptions & { signal?: AbortSignal }
): Promise<AutocompleteResponse[]> => {
	let response: Response;
	try {
		response = await fetchAutocompleteInternal(input, options);
	} catch (error) {
		throw createNetworkError("Failed to fetch place suggestions", "Autocomplete", error);
	}

	if (!response.ok) {
		throw await createHttpError(
			response,
			`Places API responded with status ${response.status}`,
			"Autocomplete"
		);
	}

	try {
		const data = (await response.json()) as
			| OriginalPlacePredictionsResponse
			| OriginalQueryPredictionsResponse;
		return parseAutocompleteResponse(data);
	} catch (error) {
		throw createInvalidResponseError(response, "Autocomplete", error);
	}
};

export { requestAutocomplete };
