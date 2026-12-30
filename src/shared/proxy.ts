import { requestJson } from "./errors";
import { mergeHeaders } from "./headers";
import type { ProxyOptions, TransportOptionKey } from "./types";

const transportKeys = new Set<string>([
	"apiKey",
	"endpoint",
	"headers",
	"debounceMs",
	"id",
	"signal",
] satisfies (TransportOptionKey | "signal")[]);

/** Removes the keys that must never reach a proxy server, `headers` and `apiKey` included. */
const toProxyOptions = <O extends object>(options: O): ProxyOptions<O> =>
	Object.fromEntries(
		Object.entries(options).filter(([key]) => !transportKeys.has(key))
	) as ProxyOptions<O>;

type ProxyRequestInit = {
	body: unknown;
	headers?: HeadersInit;
	signal?: AbortSignal;
};

/** Sends a POST request to a proxy server. The response is already in the Placy output shape. */
const requestProxy = <T>(url: string, { body, headers, signal }: ProxyRequestInit): Promise<T> =>
	requestJson<T>(url, {
		method: "POST",
		signal,
		headers: mergeHeaders({ "Content-Type": "application/json" }, headers),
		body: JSON.stringify(body),
	});

export { requestProxy, toProxyOptions };
