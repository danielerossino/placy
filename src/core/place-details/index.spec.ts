import { describe, expect, it, vi } from "vitest";
import { notFoundError, placeDetailsOptions } from "../../test/fixtures/get-place-details";
import { GlocusError } from "../../types";
import { getPlaceDetails } from "./get-place-details";

const mockFetch = (response: Response) => {
	const fetchMock = vi.fn((_url: string, _init: RequestInit) => Promise.resolve(response));
	vi.stubGlobal("fetch", fetchMock);
	return fetchMock;
};

describe("getPlaceDetails", () => {
	it("handles unexpected Google API errors", async () => {
		const fetchMock = vi.fn(() => Promise.reject(new Error("Test API Error")));
		vi.stubGlobal("fetch", fetchMock);

		const pending = getPlaceDetails("berlin-id", placeDetailsOptions);

		await expect(pending).rejects.toThrow(GlocusError);
		await expect(pending).rejects.toMatchObject({
			name: "PlaceDetails",
			cause: new Error("Test API Error"),
		});
		expect(fetchMock).toHaveBeenCalledOnce();
	});

	it("handles expected Google API errors when response is not ok", async () => {
		const fetchMock = mockFetch(Response.json({ error: notFoundError }, { status: 404 }));

		const pending = getPlaceDetails("unknown-id", placeDetailsOptions);

		await expect(pending).rejects.toThrow(GlocusError);
		await expect(pending).rejects.toMatchObject({
			name: "PlaceDetails",
			status: 404,
			cause: notFoundError,
		});
		expect(fetchMock).toHaveBeenCalledOnce();
	});

	it("falls back to the HTTP status when the error response has no JSON body", async () => {
		const fetchMock = mockFetch(
			new Response("Internal Server Error", { status: 500, statusText: "Internal Server Error" })
		);

		const pending = getPlaceDetails("berlin-id", placeDetailsOptions);

		await expect(pending).rejects.toThrow(GlocusError);
		await expect(pending).rejects.toMatchObject({
			name: "PlaceDetails",
			status: 500,
			cause: { code: 500, message: "Internal Server Error" },
		});
		expect(fetchMock).toHaveBeenCalledOnce();
	});
});
