import type { GoogleApiError } from "../types";

class PlacyError extends Error {
	/** HTTP status code, when a response was received. */
	readonly status?: number;

	constructor(message: string, options: { name: string; cause: unknown; status?: number }) {
		super(message, { cause: options.cause });
		this.name = options.name;
		this.status = options.status;
	}
}

const createPlacyError = async (response: Response, message: string, options: { name: string }) => {
	const body: { error?: GoogleApiError } | null = await response.json().catch(() => null);
	const cause = body?.error ?? { code: response.status, message: response.statusText };
	return new PlacyError(message, { name: options.name, cause, status: response.status });
};

export { createPlacyError, PlacyError };
