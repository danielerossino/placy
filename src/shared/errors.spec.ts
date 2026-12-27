import { describe, expect, it } from "vitest";
import { createHttpError, isPlacyError, PlacyError } from "./errors";

const googleError = { code: 404, message: "Requested entity was not found.", status: "NOT_FOUND" };

describe("createHttpError", () => {
	it("exposes a Google error body as details and body", async () => {
		const error = await createHttpError(
			Response.json({ error: googleError }, { status: 404 }),
			"boom",
			"PlaceDetails"
		);

		expect(error).toMatchObject({
			kind: "http",
			status: 404,
			details: googleError,
			body: { error: googleError },
			cause: googleError,
		});
	});

	it("exposes a custom JSON body without details", async () => {
		const error = await createHttpError(
			Response.json({ message: "Login required" }, { status: 401, statusText: "Unauthorized" }),
			"boom",
			"PlaceDetails"
		);

		expect(error.details).toBeUndefined();
		expect(error.body).toEqual({ message: "Login required" });
		expect(error.cause).toEqual({ code: 401, message: "Unauthorized" });
	});

	it.each([
		["a string error", { error: "Unauthorized" }],
		["an incomplete Google error", { error: { code: 401 } }],
		["an error with wrong field types", { error: { code: "401", message: "x", status: "x" } }],
	])("does not treat %s as Google details", async (_label, payload) => {
		const error = await createHttpError(
			Response.json(payload, { status: 401 }),
			"boom",
			"PlaceDetails"
		);

		expect(error.details).toBeUndefined();
		expect(error.body).toEqual(payload);
	});

	it("exposes a plain text body as a string", async () => {
		const error = await createHttpError(
			new Response("Unauthorized", { status: 401 }),
			"boom",
			"PlaceDetails"
		);

		expect(error.details).toBeUndefined();
		expect(error.body).toBe("Unauthorized");
	});

	it("leaves body undefined when the response has no body", async () => {
		const error = await createHttpError(
			new Response(null, { status: 401, statusText: "Unauthorized" }),
			"boom",
			"PlaceDetails"
		);

		expect(error.body).toBeUndefined();
		expect(error.details).toBeUndefined();
		expect(error.cause).toEqual({ code: 401, message: "Unauthorized" });
	});
});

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
