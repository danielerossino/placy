interface PlacePredictionResponse {
	distanceMeters?: number;
	placeId: string;
	structuredFormat: {
		mainText: string;
		mainTextMatches?: { startOffset: number; endOffset: number }[];
		secondaryText?: string;
	};
	text: string;
	type: "place";
}

interface QueryPredictionResponse {
	structuredFormat: {
		mainText: string;
		mainTextMatches?: { startOffset: number; endOffset: number }[];
		secondaryText?: string;
	};
	text: string;
	type: "query";
}

/** Any suggestion returned by `autocomplete`. Narrow it with `type`. */
type AutocompleteResponse = PlacePredictionResponse | QueryPredictionResponse;

interface OriginalPlacePrediction {
	placePrediction: {
		distanceMeters?: number;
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
	placePrediction?: never;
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
	OriginalPlacePredictionsResponse,
	OriginalQueryPredictionsResponse,
	PlacePredictionResponse,
	QueryPredictionResponse,
};
