const toHeaderRecord = (headers: HeadersInit): Record<string, string> => {
	if (headers instanceof Headers) {
		return Object.fromEntries(headers.entries());
	}

	if (Array.isArray(headers)) {
		return Object.fromEntries(headers);
	}

	return { ...headers };
};

/** Always set by the library: they carry the API key and the billed field mask. */
const protectedHeaders = new Set(["x-goog-api-key", "x-goog-fieldmask"]);

/**
 * Merges custom headers into the headers already set by the library.
 * Custom values override matching keys, compared case-insensitively,
 * except the protected ones (`X-Goog-Api-Key`, `X-Goog-FieldMask`), which are dropped.
 */
const mergeHeaders = (
	defaults: Record<string, string>,
	custom?: HeadersInit
): Record<string, string> => {
	if (!custom) {
		return defaults;
	}

	const merged = { ...defaults };
	for (const [key, value] of Object.entries(toHeaderRecord(custom))) {
		const name = key.toLowerCase();
		if (protectedHeaders.has(name)) {
			continue;
		}
		for (const existing of Object.keys(merged)) {
			if (existing.toLowerCase() === name) {
				delete merged[existing];
			}
		}
		merged[key] = value;
	}
	return merged;
};

export { mergeHeaders };
