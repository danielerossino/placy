import { requestJson } from "../../shared/errors";
import { mergeHeaders } from "../../shared/headers";
import { requestProxy, toProxyOptions } from "../../shared/proxy";
import type {
	AutocompleteOptions,
	AutocompleteProxyBody,
	AutocompleteResponse,
	PlacePredictionResponse,
} from "./types";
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

const distanceMetersField = "suggestions.placePrediction.distanceMeters";

const queryPredictionFields = [
	"suggestions.queryPrediction.text.text",
	"suggestions.queryPrediction.structuredFormat.mainText.text",
	"suggestions.queryPrediction.structuredFormat.mainText.matches",
	"suggestions.queryPrediction.structuredFormat.secondaryText.text",
];

const buildFieldMask = (includeQueryPredictions: boolean, includeDistance: boolean) => {
	const placeFields = includeDistance
		? [...placePredictionFields, distanceMetersField]
		: placePredictionFields;
	// Query predictions come mixed with place predictions, so both field sets are needed.
	return (includeQueryPredictions ? [...placeFields, ...queryPredictionFields] : placeFields).join(
		","
	);
};

const parseMatches = (matches?: { startOffset?: number; endOffset: number }[]) =>
	(matches ?? []).map((m) => ({
		startOffset: m.startOffset ?? 0,
		endOffset: m.endOffset,
	}));

const parseAutocompleteResponse = (
	response: OriginalPlacePredictionsResponse | OriginalQueryPredictionsResponse,
	includeDistance: boolean
): AutocompleteResponse[] =>
	(response.suggestions ?? []).flatMap((item): AutocompleteResponse[] => {
		if (item.placePrediction) {
			const { placeId, text, structuredFormat, distanceMeters } = item.placePrediction;
			const prediction: PlacePredictionResponse = {
				type: "place",
				placeId,
				text: text.text,
				structuredFormat: {
					mainText: structuredFormat.mainText.text,
					mainTextMatches: parseMatches(structuredFormat.mainText.matches),
					secondaryText: structuredFormat.secondaryText?.text ?? "",
				},
			};
			if (includeDistance && distanceMeters !== undefined) {
				prediction.distanceMeters = distanceMeters;
			}
			return [prediction];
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

const requestAutocomplete = async (
	input: string,
	options: AutocompleteOptions & { signal?: AbortSignal }
): Promise<AutocompleteResponse[]> => {
	if (typeof options.apiKey !== "string") {
		return requestProxy<AutocompleteResponse[]>(options.endpoint, {
			body: { input, options: toProxyOptions(options) } satisfies AutocompleteProxyBody,
			headers: options.headers,
			signal: options.signal,
		});
	}

	const data = await requestJson<
		OriginalPlacePredictionsResponse | OriginalQueryPredictionsResponse
	>(`${placesApiOrigin}/places:autocomplete`, {
		method: "POST",
		signal: options.signal,
		headers: mergeHeaders(
			{
				"Content-Type": "application/json",
				"X-Goog-Api-Key": options.apiKey,
				"X-Goog-FieldMask": buildFieldMask(
					options.includeQueryPredictions ?? false,
					options.origin !== undefined
				),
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
	return parseAutocompleteResponse(data, options.origin !== undefined);
};

export { requestAutocomplete };
