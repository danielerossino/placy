import type { PlaceDetailsOptions } from "../../core/place-details/types";

const placeDetailsOptions: PlaceDetailsOptions<readonly ["id", "displayName"]> = {
	apiKey: "test-key",
	languageCode: "en",
	sessionToken: "test-session-token",
	fieldMask: ["id", "displayName"],
};

const notFoundError = {
	code: 404,
	message: "Requested entity was not found.",
	status: "NOT_FOUND",
};

export { notFoundError, placeDetailsOptions };
