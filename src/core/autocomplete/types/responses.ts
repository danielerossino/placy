interface PlacePredictionResponse {
	type: "place";
	placeId: string;
	text: string;
	structuredFormat: {
		mainText: string
		mainTextMatches?: { startOffset: number; endOffset: number }[]
		secondaryText?: string
	};
}

interface QueryPredictionResponse {
	type: "query";
	text: string;
	structuredFormat: {
		mainText: string
		mainTextMatches?: { startOffset: number; endOffset: number }[]
		secondaryText?: string
	};
}

/** Any suggestion returned by `autocomplete`. Narrow it with `type`. */
type AutocompleteResponse = PlacePredictionResponse | QueryPredictionResponse;

interface OriginalPlacePrediction {
	placePrediction: {
		placeId: string;
		text: {
			text: string;
		};
		structuredFormat: {
			mainText: {
				text: string;
				matches?: { startOffset?: number; endOffset: number }[];
			};
			secondaryText?: {
				text: string;
			};
		};
	};
	queryPrediction?: never;
}

interface OriginalQueryPrediction {
	queryPrediction: {
		text: {
			text: string;
			matches?: { startOffset?: number; endOffset: number }[];
		};
		structuredFormat: {
			mainText: {
				text: string;
				matches?: { startOffset?: number; endOffset: number }[];
			};
			secondaryText?: {
				text: string;
			};
		};
	};
	placePrediction?: never;
}

/** Raw response of Google Places API (New) `places:autocomplete` without `includeQueryPredictions`. */
interface OriginalPlacePredictionsResponse {
	suggestions?: OriginalPlacePrediction[];
}

/** Raw response of Google Places API (New) `places:autocomplete` with `includeQueryPredictions`: place and query predictions mixed. */
interface OriginalQueryPredictionsResponse {
	suggestions?: (OriginalPlacePrediction | OriginalQueryPrediction)[];
}

export type {
	AutocompleteResponse,
	PlacePredictionResponse,
	QueryPredictionResponse,
	OriginalPlacePredictionsResponse,
	OriginalQueryPredictionsResponse,
};
