import type { NearbySearchOptions } from "../../core/nearby-search/types";
import type { GoogleApiError } from "../../types";

const nearbySearchOptions: NearbySearchOptions<readonly ["id", "displayName"]> = {
	apiKey: "test-key",
	fieldMask: ["id", "displayName"],
	locationRestriction: {
		circle: { center: { latitude: 45.4642, longitude: 9.19 }, radius: 500 },
	},
};

const rawNearbySearchResponse = {
	places: [
		{ id: "duomo-id", displayName: { text: "Duomo di Milano", languageCode: "it" } },
		{
			id: "galleria-id",
			displayName: { text: "Galleria Vittorio Emanuele II", languageCode: "it" },
		},
	],
};

const invalidArgumentError: GoogleApiError = {
	code: 400,
	message: "Invalid radius",
	status: "INVALID_ARGUMENT",
};

export { invalidArgumentError, nearbySearchOptions, rawNearbySearchResponse };
