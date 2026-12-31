import type { PlacePhoto, PlacePhotoOptions } from "../../core/place-photos/types";

const photoName =
	"places/ChIJ2fzCmcW7j4AR2JzfXBBoh6E/photos/AUacShh3_Dd8yvV2JZMtNjjbbSbFhSv-0VmUN-uasQ2Oj00XB63irPTks0";

const secondPhotoName =
	"places/ChIJ2fzCmcW7j4AR2JzfXBBoh6E/photos/ATKogpeivkIjQ1FT7QmbeT33nBSwqLhdPvIWHfrG1WfmgrFjeZYpS";

const placePhotoOptions: PlacePhotoOptions = {
	apiKey: "test-key",
	maxHeightPx: 400,
	maxWidthPx: 400,
};

const placePhotoResponse: PlacePhoto = {
	name: `${photoName}/media`,
	photoUri: "https://lh3.googleusercontent.com/a-/AD_cFT-b=s400-p-k-no-mo",
};

const secondPlacePhotoResponse: PlacePhoto = {
	name: `${secondPhotoName}/media`,
	photoUri: "https://lh3.googleusercontent.com/a-/AD_cFT-b=s400-p-k-no",
};

const invalidArgumentError = {
	code: 400,
	message: "Request contains an invalid argument.",
	status: "INVALID_ARGUMENT",
};

const quotaExceededError = {
	code: 403,
	message: "Quota exceeded.",
	status: "RESOURCE_EXHAUSTED",
};

const tooManyRequestsError = {
	code: 429,
	message: "Too many requests.",
	status: "RESOURCE_EXHAUSTED",
};

export {
	invalidArgumentError,
	photoName,
	placePhotoOptions,
	placePhotoResponse,
	quotaExceededError,
	secondPhotoName,
	secondPlacePhotoResponse,
	tooManyRequestsError,
};
