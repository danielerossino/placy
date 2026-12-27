import type { GoogleApiError } from "../types";

type PlacyErrorKind = "network" | "http" | "invalid_response";

type PlacyOperation = "Autocomplete" | "NearbySearch" | "PlaceDetails" | "TextSearch";

type PlacyErrorOptions = {
	kind: PlacyErrorKind;
	operation: PlacyOperation;
	cause: unknown;
	status?: number;
	details?: GoogleApiError;
	body?: unknown;
};

const brand = Symbol.for("placy.error");

class PlacyError extends Error {
	override readonly name = "PlacyError";
	readonly kind: PlacyErrorKind;
	readonly operation: PlacyOperation;
	/** HTTP status code, when a response was received. */
	readonly status?: number;
	/** Error returned by Google, when the response body has the Google error shape. */
	readonly details?: GoogleApiError;
	/** Body of the error response: the parsed JSON, or the raw text when it is not JSON. */
	readonly body?: unknown;
	readonly [brand] = true;

	constructor(message: string, options: PlacyErrorOptions) {
		super(message, { cause: options.cause });
		this.kind = options.kind;
		this.operation = options.operation;
		this.status = options.status;
		this.details = options.details;
		this.body = options.body;
	}
}

const isPlacyError = (error: unknown): error is PlacyError =>
	typeof error === "object" && error !== null && (error as { [brand]?: unknown })[brand] === true;

const createNetworkError = (message: string, operation: PlacyOperation, cause: unknown) =>
	new PlacyError(message, { kind: "network", operation, cause });

const isRecord = (value: unknown): value is Record<string, unknown> =>
	typeof value === "object" && value !== null;

const isGoogleApiError = (value: unknown): value is GoogleApiError =>
	isRecord(value) &&
	typeof value.code === "number" &&
	typeof value.message === "string" &&
	typeof value.status === "string";

const readBody = async (response: Response): Promise<unknown> => {
	const text = await response.text().catch(() => "");
	if (!text) {
		return;
	}
	try {
		return JSON.parse(text);
	} catch {
		return text;
	}
};

const createHttpError = async (response: Response, message: string, operation: PlacyOperation) => {
	const body = await readBody(response);
	const details = isRecord(body) && isGoogleApiError(body.error) ? body.error : undefined;
	const cause = details ?? { code: response.status, message: response.statusText };
	return new PlacyError(message, {
		kind: "http",
		operation,
		cause,
		status: response.status,
		details,
		body,
	});
};

const createInvalidResponseError = (
	response: Response,
	operation: PlacyOperation,
	cause: unknown
) =>
	new PlacyError("Invalid response from Places API", {
		kind: "invalid_response",
		operation,
		cause,
		status: response.status,
	});

export {
	createHttpError,
	createInvalidResponseError,
	createNetworkError,
	isPlacyError,
	PlacyError,
	type PlacyErrorKind,
	type PlacyOperation,
};
