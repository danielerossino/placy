type PlacyErrorKind = "network" | "http" | "abort";

type PlacyErrorOptions = {
	kind: PlacyErrorKind;
	status?: number;
	body?: unknown;
	cause?: unknown;
};

class PlacyError extends Error {
	override readonly name = "PlacyError";
	readonly kind: PlacyErrorKind;
	/** HTTP status code, when a response was received. */
	readonly status?: number;
	/** Body of the error response: the parsed JSON, or the raw text when it is not JSON. */
	readonly body?: unknown;

	constructor(message: string, options: PlacyErrorOptions) {
		super(message, { cause: options.cause });
		this.kind = options.kind;
		this.status = options.status;
		this.body = options.body;
	}
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
	typeof value === "object" && value !== null;

const readMessage = (body: unknown): string | undefined => {
	if (!isRecord(body)) {
		return;
	}
	if (isRecord(body.error) && typeof body.error.message === "string") {
		return body.error.message;
	}
	if (typeof body.message === "string") {
		return body.message;
	}
	if (typeof body.error === "string") {
		return body.error;
	}
};

const readBody = async (response: Response): Promise<unknown> => {
	const text = await response.text();
	if (!text) {
		return;
	}
	try {
		return JSON.parse(text);
	} catch {
		return text;
	}
};

const createAbortError = (cause: unknown) =>
	new PlacyError("Request was aborted", { kind: "abort", cause });

const requestJson = async <T>(url: string, init: RequestInit): Promise<T> => {
	const { signal } = init;

	let response: Response;
	try {
		response = await fetch(url, init);
	} catch (error) {
		if (signal?.aborted) {
			throw createAbortError(error);
		}
		throw new PlacyError("Network request failed", { kind: "network", cause: error });
	}

	if (!response.ok) {
		let body: unknown;
		try {
			body = await readBody(response);
		} catch (error) {
			if (signal?.aborted) {
				throw createAbortError(error);
			}
		}
		const message =
			readMessage(body) || response.statusText || `Request failed with status ${response.status}`;
		throw new PlacyError(message, { kind: "http", status: response.status, body });
	}

	try {
		return (await response.json()) as T;
	} catch (error) {
		if (signal?.aborted) {
			throw createAbortError(error);
		}
		throw new PlacyError("Invalid response from Places API", {
			kind: "network",
			status: response.status,
			cause: error,
		});
	}
};

export { PlacyError, requestJson };
