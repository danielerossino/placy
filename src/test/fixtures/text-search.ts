import type { TextSearchOptions } from "../../core/text-search/types";
import type { GoogleApiError } from "../../types";

const textSearchOptions = {
	apiKey: "test-key",
	fieldMask: ["id", "displayName"] as const,
} satisfies TextSearchOptions<readonly ["id", "displayName"]>;

const rawFirstPageResponse = {
	places: [
		{ id: "duomo-id", displayName: { text: "Duomo di Milano", languageCode: "it" } },
		{
			id: "galleria-id",
			displayName: { text: "Galleria Vittorio Emanuele II", languageCode: "it" },
		},
	],
	nextPageToken: "second-page-token",
};

const rawLastPageResponse = {
	places: [{ id: "castello-id", displayName: { text: "Castello Sforzesco", languageCode: "it" } }],
};

const invalidArgumentError: GoogleApiError = {
	code: 400,
	message: "Invalid page token",
	status: "INVALID_ARGUMENT",
};

export { invalidArgumentError, rawFirstPageResponse, rawLastPageResponse, textSearchOptions };
