import { describe, expect, it, vi } from "vitest";
import { FieldPresets } from "../../shared/types";
import {
	invalidArgumentError,
	rawFirstPageResponse,
	rawLastPageResponse,
	textSearchOptions,
} from "../../test/fixtures/text-search";
import { PlacyError } from "../../types";
import { requestTextSearch } from "./shared";

const mockFetch = (...responses: Response[]) => {
	const fetchMock = vi.fn((_url: string, _init: RequestInit) => {
		const response = responses[fetchMock.mock.calls.length - 1];
		return response ? Promise.resolve(response) : Promise.reject(new Error("Unexpected request"));
	});
	vi.stubGlobal("fetch", fetchMock);
	return fetchMock;
};

const getRequest = (fetchMock: ReturnType<typeof mockFetch>, call = 0) => {
	const [url, init] = fetchMock.mock.calls[call] ?? [];
	return {
		url,
		init,
		headers: init?.headers as Record<string, string | undefined>,
		body: JSON.parse(init?.body as string) as Record<string, unknown>,
	};
};

describe("requestTextSearch", () => {
	describe("request", () => {
		it("sends a POST request to the searchText endpoint", async () => {
			const fetchMock = mockFetch(Response.json(rawLastPageResponse));

			await requestTextSearch("museums in Milan", textSearchOptions);

			const { url, init, headers } = getRequest(fetchMock);
			expect(fetchMock).toHaveBeenCalledOnce();
			expect(url).toBe("https://places.googleapis.com/v1/places:searchText");
			expect(init?.method).toBe("POST");
			expect(headers["Content-Type"]).toBe("application/json");
			expect(headers["X-Goog-Api-Key"]).toBe("test-key");
		});

		it("prefixes every field of the fieldMask with places. and requests nextPageToken", async () => {
			const fetchMock = mockFetch(Response.json(rawLastPageResponse));

			await requestTextSearch("museums in Milan", textSearchOptions);

			expect(getRequest(fetchMock).headers["X-Goog-FieldMask"]).toBe(
				"places.id,places.displayName,nextPageToken"
			);
		});

		it("expands a preset into its fields, without duplicates", async () => {
			const fetchMock = mockFetch(Response.json(rawLastPageResponse));

			await requestTextSearch("museums in Milan", { ...textSearchOptions, fieldMask: "contact" });

			const fields = getRequest(fetchMock).headers["X-Goog-FieldMask"]?.split(",");
			const expected = [...new Set(FieldPresets.contact)].map((field) => `places.${field}`);
			expect(fields).toEqual([...expected, "nextPageToken"]);
		});

		it("accepts fields available only in text search", async () => {
			const fetchMock = mockFetch(Response.json(rawLastPageResponse));

			await requestTextSearch("museums in Milan", {
				...textSearchOptions,
				fieldMask: ["id", "searchUri", "darkIconBackgroundColor"],
			});

			expect(getRequest(fetchMock).headers["X-Goog-FieldMask"]).toBe(
				"places.id,places.searchUri,places.darkIconBackgroundColor,nextPageToken"
			);
		});

		it("sends the query as textQuery and the search options in the body, without apiKey, fieldMask, signal and headers", async () => {
			const fetchMock = mockFetch(Response.json(rawLastPageResponse));
			const { signal } = new AbortController();

			await requestTextSearch("museums in Milan", {
				...textSearchOptions,
				languageCode: "it",
				includedType: "museum",
				strictTypeFiltering: true,
				minRating: 4.5,
				priceLevels: ["PRICE_LEVEL_MODERATE"],
				pageSize: 10,
				locationBias: {
					circle: { center: { latitude: 45.4642, longitude: 9.19 }, radius: 1000 },
				},
				signal,
				headers: { "X-Custom-Header": "custom-value" },
			});

			const { init, body } = getRequest(fetchMock);
			expect(body).toEqual({
				textQuery: "museums in Milan",
				languageCode: "it",
				includedType: "museum",
				strictTypeFiltering: true,
				minRating: 4.5,
				priceLevels: ["PRICE_LEVEL_MODERATE"],
				pageSize: 10,
				locationBias: {
					circle: { center: { latitude: 45.4642, longitude: 9.19 }, radius: 1000 },
				},
			});
			expect(body).not.toHaveProperty("headers");
			expect(init?.signal).toBe(signal);
		});

		it("merges custom headers with the headers already set on the request", async () => {
			const fetchMock = mockFetch(Response.json(rawLastPageResponse));

			await requestTextSearch("museums in Milan", {
				...textSearchOptions,
				headers: { "X-Custom-Header": "custom-value" },
			});

			const { headers } = getRequest(fetchMock);
			expect(headers["Content-Type"]).toBe("application/json");
			expect(headers["X-Goog-Api-Key"]).toBe("test-key");
			expect(headers["X-Goog-FieldMask"]).toBe("places.id,places.displayName,nextPageToken");
			expect(headers["X-Custom-Header"]).toBe("custom-value");
		});
	});

	describe("response", () => {
		it("returns the places and the nextPageToken of the response", async () => {
			mockFetch(Response.json(rawFirstPageResponse));

			await expect(requestTextSearch("museums in Milan", textSearchOptions)).resolves.toEqual({
				places: rawFirstPageResponse.places,
				nextPageToken: "second-page-token",
			});
		});

		it("returns an empty places array and no nextPageToken when the API finds no places", async () => {
			mockFetch(Response.json({}));

			await expect(requestTextSearch("museums in Milan", textSearchOptions)).resolves.toEqual({
				places: [],
				nextPageToken: undefined,
			});
		});
	});

	describe("pagination", () => {
		it("does not send a pageToken on the first request", async () => {
			const fetchMock = mockFetch(Response.json(rawFirstPageResponse));

			await requestTextSearch("museums in Milan", textSearchOptions);

			expect(getRequest(fetchMock).body).not.toHaveProperty("pageToken");
		});

		it("fetches the next page with the nextPageToken of the previous response", async () => {
			const fetchMock = mockFetch(
				Response.json(rawFirstPageResponse),
				Response.json(rawLastPageResponse)
			);

			const firstPage = await requestTextSearch("museums in Milan", textSearchOptions);
			const lastPage = await requestTextSearch("museums in Milan", {
				...textSearchOptions,
				pageToken: firstPage.nextPageToken,
			});

			expect(fetchMock).toHaveBeenCalledTimes(2);
			expect(getRequest(fetchMock, 1).body).toEqual({
				textQuery: "museums in Milan",
				pageToken: "second-page-token",
			});
			expect(lastPage).toEqual({ places: rawLastPageResponse.places, nextPageToken: undefined });
		});

		it("collects all the pages until nextPageToken is missing", async () => {
			const fetchMock = mockFetch(
				Response.json(rawFirstPageResponse),
				Response.json(rawLastPageResponse)
			);

			const places: unknown[] = [];
			let pageToken: string | undefined;
			do {
				// biome-ignore lint/performance/noAwaitInLoops: each page depends on the previous nextPageToken
				const page = await requestTextSearch("museums in Milan", {
					...textSearchOptions,
					pageToken,
				});
				places.push(...page.places);
				pageToken = page.nextPageToken;
			} while (pageToken);

			expect(fetchMock).toHaveBeenCalledTimes(2);
			expect(places).toEqual([...rawFirstPageResponse.places, ...rawLastPageResponse.places]);
		});
	});

	describe("errors", () => {
		it("handles unexpected HTTP errors", async () => {
			const fetchMock = vi.fn(() => Promise.reject(new Error("Test API Error")));
			vi.stubGlobal("fetch", fetchMock);

			const pending = requestTextSearch("museums in Milan", textSearchOptions);

			await expect(pending).rejects.toThrow(PlacyError);
			await expect(pending).rejects.toMatchObject({
				name: "PlacyError",
				kind: "network",
				message: "Network request failed",
				cause: new Error("Test API Error"),
			});
			expect(fetchMock).toHaveBeenCalledOnce();
		});

		it("handles Google API errors when response is not ok", async () => {
			mockFetch(Response.json({ error: invalidArgumentError }, { status: 400 }));

			const pending = requestTextSearch("museums in Milan", {
				...textSearchOptions,
				pageToken: "expired-token",
			});

			await expect(pending).rejects.toThrow(PlacyError);
			await expect(pending).rejects.toMatchObject({
				name: "PlacyError",
				kind: "http",
				message: invalidArgumentError.message,
				status: 400,
				body: { error: invalidArgumentError },
			});
		});

		it("exposes a custom error body returned by a server", async () => {
			mockFetch(Response.json({ message: "Login required" }, { status: 401 }));

			const pending = requestTextSearch("museums in Milan", textSearchOptions);

			await expect(pending).rejects.toMatchObject({
				name: "PlacyError",
				kind: "http",
				message: "Login required",
				status: 401,
				body: { message: "Login required" },
			});
		});

		it("falls back to the HTTP status when the error response has no JSON body", async () => {
			mockFetch(
				new Response("Internal Server Error", { status: 500, statusText: "Internal Server Error" })
			);

			const pending = requestTextSearch("museums in Milan", textSearchOptions);

			await expect(pending).rejects.toThrow(PlacyError);
			await expect(pending).rejects.toMatchObject({
				name: "PlacyError",
				kind: "http",
				message: "Internal Server Error",
				status: 500,
				body: "Internal Server Error",
			});
		});

		it("handles invalid JSON in a successful response", async () => {
			mockFetch(new Response("not json", { status: 200 }));

			const pending = requestTextSearch("museums in Milan", textSearchOptions);

			await expect(pending).rejects.toThrow(PlacyError);
			await expect(pending).rejects.toMatchObject({
				name: "PlacyError",
				kind: "network",
				message: "Invalid JSON response",
				status: 200,
				cause: expect.any(SyntaxError),
			});
		});
	});
});

describe("requestTextSearch (proxy mode)", () => {
	const proxyOptions = {
		endpoint: "/api/places/text-search",
		fieldMask: ["id", "displayName"],
	} as const;
	const proxyResponse = { places: rawFirstPageResponse.places, nextPageToken: "next-page" };

	it("sends the query and the options to endpoint, without Google headers", async () => {
		const fetchMock = mockFetch(Response.json(proxyResponse));

		await requestTextSearch("museums in Milan", {
			...proxyOptions,
			pageSize: 5,
			headers: { Authorization: "Bearer token", "X-Goog-Api-Key": "leaked-key" },
		});

		const { url, init, headers, body } = getRequest(fetchMock);
		expect(url).toBe("/api/places/text-search");
		expect(init?.method).toBe("POST");
		expect(headers).toEqual({ "Content-Type": "application/json", Authorization: "Bearer token" });
		expect(body).toEqual({
			query: "museums in Milan",
			options: { fieldMask: ["id", "displayName"], pageSize: 5 },
		});
	});

	it("returns the response of the proxy as it is", async () => {
		mockFetch(Response.json(proxyResponse));

		await expect(requestTextSearch("museums in Milan", proxyOptions)).resolves.toEqual(
			proxyResponse
		);
	});

	it("turns an error returned by the proxy into a PlacyError", async () => {
		mockFetch(Response.json({ error: { message: "Too many requests" } }, { status: 429 }));

		await expect(requestTextSearch("museums in Milan", proxyOptions)).rejects.toMatchObject({
			name: "PlacyError",
			kind: "http",
			message: "Too many requests",
			status: 429,
		});
	});
});
