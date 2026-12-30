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

	it("overrides a default header with a custom value, regardless of the case", () => {
		expect(mergeHeaders(defaults, { "content-type": "text/plain" })).toEqual({
			"X-Goog-Api-Key": "test-key",
			"content-type": "text/plain",
		});
	});

	it("never overrides X-Goog-Api-Key and X-Goog-FieldMask", () => {
		const withMask = { ...defaults, "X-Goog-FieldMask": "id" };

		expect(
			mergeHeaders(withMask, {
				"X-Goog-Api-Key": "other-key",
				"X-Goog-FieldMask": "reviews",
			})
		).toEqual(withMask);
	});

	it("never overrides the protected headers with a different case", () => {
		const withMask = { ...defaults, "X-Goog-FieldMask": "id" };

		expect(
			mergeHeaders(withMask, {
				"x-goog-api-key": "other-key",
				"X-GOOG-FIELDMASK": "reviews",
			})
		).toEqual(withMask);
		expect(
			mergeHeaders(withMask, new Headers({ "X-Goog-FieldMask": "reviews", "X-Custom": "value" }))
		).toEqual({ ...withMask, "x-custom": "value" });
	});

	it("drops the protected headers even when the defaults don't set them", () => {
		expect(
			mergeHeaders({ "Content-Type": "application/json" }, { "X-Goog-Api-Key": "other-key" })
		).toEqual({ "Content-Type": "application/json" });
	});
});
