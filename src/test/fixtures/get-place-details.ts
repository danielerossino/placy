import type { GetPlaceDetailsOptions } from "../../core/place-details/types";
import type { GoogleApiError } from "../../types";

const placeDetailsOptions: GetPlaceDetailsOptions<readonly ["id", "displayName"]> = {
	apiKey: "test-key",
	languageCode: "en",
	sessionToken: "test-session-token",
	fieldMask: ["id", "displayName"],
};

const notFoundError: GoogleApiError = {
	code: 404,
	message: "Requested entity was not found.",
	status: "NOT_FOUND",
};

export { notFoundError, placeDetailsOptions };
