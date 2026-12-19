/** Error body returned by Google on non-2xx responses. */
type GoogleApiError = {
	code: number;
	message: string;
	status: string;
	details?: unknown[];
};

class GlocusError extends Error {
	/** HTTP status code, when a response was received. */
	readonly status?: number;

	constructor(message: string, options: { name: string; cause: unknown; status?: number }) {
		super(message, { cause: options.cause });
		this.name = options.name;
		this.status = options.status;
	}
}

const createGlocusError = async (
	response: Response,
	message: string,
	options: { name: string }
) => {
	const body: { error?: GoogleApiError } | null = await response.json().catch(() => null);
	const cause = body?.error ?? { code: response.status, message: response.statusText };
	return new GlocusError(message, { name: options.name, cause, status: response.status });
};

export { createGlocusError, GlocusError, type GoogleApiError };
