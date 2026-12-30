import { describe, expect, it } from "vitest";
import { toProxyOptions } from "./proxy";

describe("toProxyOptions", () => {
	it("removes the transport keys and keeps the request options", () => {
		const { signal } = new AbortController();

		expect(
			toProxyOptions({
				apiKey: "test-key",
				endpoint: "/api/places",
				headers: { Authorization: "Bearer token" },
				debounceMs: 200,
				id: "search",
				signal,
				languageCode: "it",
				fieldMask: ["id"],
			})
		).toEqual({ languageCode: "it", fieldMask: ["id"] });
	});
});
