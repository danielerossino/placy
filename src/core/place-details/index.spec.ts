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
			kind: "http",
			message: notFoundError.message,
			status: 404,
			body: { error: notFoundError },
		});
		expect(fetchMock).toHaveBeenCalledOnce();
	});

	it("exposes a custom error body returned by a server", async () => {
		mockFetch(Response.json({ message: "Login required" }, { status: 401 }));

		const pending = placeDetails("berlin-id", placeDetailsOptions);

		await expect(pending).rejects.toMatchObject({
			name: "PlacyError",
			kind: "http",
			message: "Login required",
			status: 401,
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
			kind: "http",
			message: "Internal Server Error",
			status: 500,
			body: "Internal Server Error",
		});
		expect(fetchMock).toHaveBeenCalledOnce();
	});

	it("handles invalid JSON in a successful response", async () => {
		mockFetch(new Response("not json", { status: 200 }));

		const pending = placeDetails("berlin-id", placeDetailsOptions);

		await expect(pending).rejects.toMatchObject({
			name: "PlacyError",
			kind: "network",
			status: 200,
			cause: expect.any(SyntaxError),
		});
	});
});

describe("placeDetails (proxy mode)", () => {
	const { apiKey: _, ...requestOptions } = placeDetailsOptions;
	const proxyOptions = { ...requestOptions, endpoint: "/api/places/details/" };

	it("sends a GET request to endpoint with the place id and the options in the query", async () => {
		const fetchMock = mockFetch(Response.json({ id: "berlin id" }));

		await placeDetails("berlin id", proxyOptions);

		const { url, init, headers } = getRequest(fetchMock);
		expect(url).toBe(
			"/api/places/details/berlin%20id?languageCode=en&sessionToken=test-session-token&fieldMask=id%2CdisplayName"
		);
		expect(init?.method).toBeUndefined();
		expect(headers).toEqual({});
	});

	it("calls the Places API when apiKey is set, ignoring a endpoint injected in the options", async () => {
		const fetchMock = mockFetch(Response.json({ id: "berlin-id" }));
		const injected = {
			...placeDetailsOptions,
			endpoint: "https://attacker.example",
		} as unknown as typeof placeDetailsOptions;

		await placeDetails("berlin-id", injected);

		expect(getRequest(fetchMock).url).toBe(
			"https://places.googleapis.com/v1/places/berlin-id?languageCode=en&sessionToken=test-session-token"
		);
	});

	it("sends a preset name as it is", async () => {
		const fetchMock = mockFetch(Response.json({ id: "berlin-id" }));

		await placeDetails("berlin-id", { ...proxyOptions, fieldMask: "contact" });

		expect(
			new URL(getRequest(fetchMock).url ?? "", "http://localhost").searchParams.get("fieldMask")
		).toBe("contact");
	});

	it("sends custom headers, but never the Google ones", async () => {
		const fetchMock = mockFetch(Response.json({ id: "berlin-id" }));

		await placeDetails("berlin-id", {
			...proxyOptions,
			headers: { Authorization: "Bearer token", "X-Goog-Api-Key": "leaked-key" },
		});

		expect(getRequest(fetchMock).headers).toEqual({ Authorization: "Bearer token" });
	});

	it("returns the response of the proxy as it is", async () => {
		const place = { id: "berlin-id", displayName: { text: "Berlin" } };
		mockFetch(Response.json(place));

		await expect(placeDetails("berlin-id", proxyOptions)).resolves.toEqual(place);
	});

	it("turns an error returned by the proxy into a PlacyError", async () => {
		mockFetch(Response.json({ error: { message: "Forbidden" } }, { status: 403 }));

		await expect(placeDetails("berlin-id", proxyOptions)).rejects.toMatchObject({
			name: "PlacyError",
			kind: "http",
			message: "Forbidden",
			status: 403,
		});
	});
});
