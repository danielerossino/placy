import type {
	OriginalPlacePredictionsResponse,
	OriginalQueryPredictionsResponse,
	PlacePredictionResponse,
	QueryPredictionResponse,
} from "../../core/autocomplete/types/responses";

// Raw Places API payloads, returned by the mocked fetch.
const rawPlacesResponse: OriginalPlacePredictionsResponse = {
	suggestions: [
		{
			placePrediction: {
				placeId: "berlin-id",
				text: { text: "Berlin, Germany" },
				structuredFormat: {
					mainText: { text: "Berlin", matches: [{ endOffset: 4 }] },
					secondaryText: { text: "Germany" },
				},
			},
		},
	],
};

const rawPlacesResponseWithDistance: OriginalPlacePredictionsResponse = {
	suggestions: [
		{
			placePrediction: {
				placeId: "berlin-id",
				text: { text: "Berlin, Germany" },
				structuredFormat: {
					mainText: { text: "Berlin", matches: [{ endOffset: 4 }] },
					secondaryText: { text: "Germany" },
				},
				distanceMeters: 3012,
			},
		},
	],
};

const rawQueryPredictionsResponse: OriginalQueryPredictionsResponse = {
	suggestions: [
		{
			queryPrediction: {
				text: { text: "Berlin" },
				structuredFormat: {
					mainText: { text: "Berlin", matches: [{ endOffset: 4 }] },
					secondaryText: { text: "Germany" },
				},
			},
		},
	],
};

// Parsed results, returned by `autocomplete`.
const placePrediction: PlacePredictionResponse = {
	type: "place",
	placeId: "berlin-id",
	text: "Berlin, Germany",
	structuredFormat: {
		mainText: "Berlin",
		mainTextMatches: [{ startOffset: 0, endOffset: 4 }],
		secondaryText: "Germany",
	},
};

const placePredictionWithDistance: PlacePredictionResponse = {
	...placePrediction,
	distanceMeters: 3012,
};

const queryPrediction: QueryPredictionResponse = {
	type: "query",
	text: "Berlin",
	structuredFormat: {
		mainText: "Berlin",
		mainTextMatches: [{ startOffset: 0, endOffset: 4 }],
		secondaryText: "Germany",
	},
};

const rawMinimalPlacesResponse: OriginalPlacePredictionsResponse = {
	suggestions: [
		{
			placePrediction: {
				placeId: "berlin-id",
				text: { text: "Berlin" },
				structuredFormat: { mainText: { text: "Berlin" } },
			},
		},
	],
};

const minimalPlacePrediction: PlacePredictionResponse = {
	type: "place",
	placeId: "berlin-id",
	text: "Berlin",
	structuredFormat: { mainText: "Berlin", mainTextMatches: [], secondaryText: "" },
};

const invalidArgumentError = {
	code: 400,
	message: "Invalid input",
	status: "INVALID_ARGUMENT",
};

export {
	invalidArgumentError,
	minimalPlacePrediction,
	placePrediction,
	placePredictionWithDistance,
	queryPrediction,
	rawMinimalPlacesResponse,
	rawPlacesResponse,
	rawPlacesResponseWithDistance,
	rawQueryPredictionsResponse,
};
