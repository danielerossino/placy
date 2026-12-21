import type { GoogleApiError } from "../types";

type PlacyErrorKind = "network" | "http" | "invalid_response";

type PlacyOperation = "Autocomplete" | "NearbySearch" | "PlaceDetails" | "TextSearch";

type PlacyErrorOptions = {
	kind: PlacyErrorKind;
	operation: PlacyOperation;
	cause: unknown;
	status?: number;
	details?: GoogleApiError;
};

const brand = Symbol.for("placy.error");

class PlacyError extends Error {
	override readonly name = "PlacyError";
	readonly kind: PlacyErrorKind;
	readonly operation: PlacyOperation;
	/** HTTP status code, when a response was received. */
	readonly status?: number;
	readonly details?: GoogleApiError;
	readonly [brand] = true;

	constructor(message: string, options: PlacyErrorOptions) {
		super(message, { cause: options.cause });
		this.kind = options.kind;
		this.operation = options.operation;
		this.status = options.status;
		this.details = options.details;
	}
}

const isPlacyError = (error: unknown): error is PlacyError =>
	typeof error === "object" && error !== null && (error as { [brand]?: unknown })[brand] === true;

const createNetworkError = (message: string, operation: PlacyOperation, cause: unknown) =>
	new PlacyError(message, { kind: "network", operation, cause });

const createHttpError = async (response: Response, message: string, operation: PlacyOperation) => {
	const body: { error?: GoogleApiError } | null = await response.json().catch(() => null);
	const details = body?.error;
	const cause = details ?? { code: response.status, message: response.statusText };
	return new PlacyError(message, {
		kind: "http",
		operation,
		cause,
		status: response.status,
		details,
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
