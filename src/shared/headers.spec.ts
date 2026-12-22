import { describe, expect, it } from "vitest";
import { mergeHeaders } from "./headers";

const defaults = {
	"Content-Type": "application/json",
	"X-Goog-Api-Key": "test-key",
};

describe("mergeHeaders", () => {
	it("returns the default headers when custom headers are omitted", () => {
		expect(mergeHeaders(defaults)).toEqual(defaults);
	});

	it("merges a plain object of custom headers", () => {
		expect(mergeHeaders(defaults, { "X-Custom-Header": "custom-value" })).toEqual({
			...defaults,
			"X-Custom-Header": "custom-value",
		});
	});

	it("merges custom headers passed as a Headers instance", () => {
		expect(mergeHeaders(defaults, new Headers({ "X-Custom-Header": "custom-value" }))).toEqual({
			...defaults,
			"x-custom-header": "custom-value",
		});
	});

	it("merges custom headers passed as tuples", () => {
		expect(mergeHeaders(defaults, [["X-Custom-Header", "custom-value"]])).toEqual({
			...defaults,
			"X-Custom-Header": "custom-value",
		});
	});
});
