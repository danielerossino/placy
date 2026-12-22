const toHeaderRecord = (headers: HeadersInit): Record<string, string> => {
	if (headers instanceof Headers) {
		return Object.fromEntries(headers.entries());
	}

	if (Array.isArray(headers)) {
		return Object.fromEntries(headers);
	}

	return { ...headers };
};

/**
 * Merges custom headers onto the headers already set by the library.
 * Custom values override matching keys.
 */
const mergeHeaders = (
	defaults: Record<string, string>,
	custom?: HeadersInit
): Record<string, string> => (custom ? { ...defaults, ...toHeaderRecord(custom) } : defaults);

export { mergeHeaders };
