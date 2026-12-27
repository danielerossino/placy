import { describe, expect, it, vi } from "vitest";
import { notFoundError, placeDetailsOptions } from "../../test/fixtures/get-place-details";
import { PlacyError } from "../../types";
import { placeDetails } from "./get-place-details";

const mockFetch = (response: Response) => {
	const fetchMock = vi.fn((_url: string, _init: RequestInit) => Promise.resolve(response));
	vi.stubGlobal("fetch", fetchMock);
	return fetchMock;
};

const getRequest = (fetchMock: ReturnType<typeof mockFetch>) => {
	const [url, init] = fetchMock.mock.calls[0] ?? [];
	return {
		url,
		init,
		headers: init?.headers as Record<string, string | undefined>,
	};
};

describe("placeDetails", () => {
	it("sends a GET request with the default headers", async () => {
		const fetchMock = mockFetch(
			Response.json({ id: "berlin-id", displayName: { text: "Berlin" } })
		);

		await placeDetails("berlin-id", placeDetailsOptions);

		const { url, headers } = getRequest(fetchMock);
		expect(fetchMock).toHaveBeenCalledOnce();
		expect(url).toBe(
			"https://places.googleapis.com/v1/places/berlin-id?languageCode=en&sessionToken=test-session-token"
		);
		expect(headers["X-Goog-Api-Key"]).toBe("test-key");
		expect(headers["X-Goog-FieldMask"]).toBe("id,displayName");
	});

	it("merges custom headers with the headers already set on the request", async () => {
		const fetchMock = mockFetch(
			Response.json({ id: "berlin-id", displayName: { text: "Berlin" } })
		);

		await placeDetails("berlin-id", {
			...placeDetailsOptions,
			headers: { "X-Custom-Header": "custom-value" },
		});

		const { headers } = getRequest(fetchMock);
		expect(headers["X-Goog-Api-Key"]).toBe("test-key");
		expect(headers["X-Goog-FieldMask"]).toBe("id,displayName");
		expect(headers["X-Custom-Header"]).toBe("custom-value");
	});

	it("handles unexpected Google API errors", async () => {
		const fetchMock = vi.fn(() => Promise.reject(new Error("Test API Error")));
		vi.stubGlobal("fetch", fetchMock);

		const pending = placeDetails("berlin-id", placeDetailsOptions);

		await expect(pending).rejects.toThrow(PlacyError);
		await expect(pending).rejects.toMatchObject({
			name: "PlacyError",
			operation: "PlaceDetails",
			kind: "network",
			cause: new Error("Test API Error"),
		});
		expect(fetchMock).toHaveBeenCalledOnce();
	});

	it("handles expected Google API errors when response is not ok", async () => {
		const fetchMock = mockFetch(Response.json({ error: notFoundError }, { status: 404 }));

		const pending = placeDetails("unknown-id", placeDetailsOptions);

		await expect(pending).rejects.toThrow(PlacyError);
		await expect(pending).rejects.toMatchObject({
			name: "PlacyError",
			operation: "PlaceDetails",
			kind: "http",
			status: 404,
			cause: notFoundError,
			details: notFoundError,
			body: { error: notFoundError },
		});
		expect(fetchMock).toHaveBeenCalledOnce();
	});

	it("exposes a custom error body returned by a server", async () => {
		mockFetch(Response.json({ message: "Login required" }, { status: 401 }));

		const pending = placeDetails("berlin-id", placeDetailsOptions);

		await expect(pending).rejects.toMatchObject({
			name: "PlacyError",
			operation: "PlaceDetails",
			kind: "http",
			status: 401,
			details: undefined,
			body: { message: "Login required" },
		});
	});

	it("falls back to the HTTP status when the error response has no JSON body", async () => {
		const fetchMock = mockFetch(
			new Response("Internal Server Error", { status: 500, statusText: "Internal Server Error" })
		);

		const pending = placeDetails("berlin-id", placeDetailsOptions);

		await expect(pending).rejects.toThrow(PlacyError);
		await expect(pending).rejects.toMatchObject({
			name: "PlacyError",
			operation: "PlaceDetails",
			kind: "http",
			status: 500,
			cause: { code: 500, message: "Internal Server Error" },
			details: undefined,
			body: "Internal Server Error",
		});
		expect(fetchMock).toHaveBeenCalledOnce();
	});

	it("handles invalid JSON in a successful response", async () => {
		mockFetch(new Response("not json", { status: 200 }));

		const pending = placeDetails("berlin-id", placeDetailsOptions);

		await expect(pending).rejects.toMatchObject({
			name: "PlacyError",
			operation: "PlaceDetails",
			kind: "invalid_response",
			status: 200,
			cause: expect.any(SyntaxError),
		});
	});
});
