import { describe, expect, it } from "vitest";
import { isPlacyError, PlacyError } from "./errors";

describe("isPlacyError", () => {
	it("recognizes a PlacyError", () => {
		const error = new PlacyError("boom", { kind: "network", operation: "TextSearch", cause: null });

		expect(isPlacyError(error)).toBe(true);
	});

	it("recognizes a PlacyError created by another copy of the library", () => {
		const foreign = Object.assign(new Error("boom"), { [Symbol.for("placy.error")]: true });

		expect(foreign).not.toBeInstanceOf(PlacyError);
		expect(isPlacyError(foreign)).toBe(true);
	});

	it.each([new Error("boom"), { name: "PlacyError" }, null, undefined, "PlacyError"])(
		"rejects %o",
		(value) => {
			expect(isPlacyError(value)).toBe(false);
		}
	);
});
