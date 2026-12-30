import { describe, expect, it, vi } from "vitest";
import { FieldPresets } from "../../shared/types";
import {
	invalidArgumentError,
	nearbySearchOptions,
	rawNearbySearchResponse,
} from "../../test/fixtures/nearby-search";
import { PlacyError } from "../../types";
import { requestNearbySearch } from "./shared";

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
		body: JSON.parse(init?.body as string) as Record<string, unknown>,
	};
};

describe("requestNearbySearch", () => {
	describe("request", () => {
		it("sends a POST request to the searchNearby endpoint", async () => {
			const fetchMock = mockFetch(Response.json(rawNearbySearchResponse));

			await requestNearbySearch(nearbySearchOptions);

			const { url, init, headers } = getRequest(fetchMock);
			expect(fetchMock).toHaveBeenCalledOnce();
			expect(url).toBe("https://places.googleapis.com/v1/places:searchNearby");
			expect(init?.method).toBe("POST");
			expect(headers["Content-Type"]).toBe("application/json");
			expect(headers["X-Goog-Api-Key"]).toBe("test-key");
		});

		it("prefixes every field of the fieldMask with places.", async () => {
			const fetchMock = mockFetch(Response.json(rawNearbySearchResponse));

			await requestNearbySearch(nearbySearchOptions);

			expect(getRequest(fetchMock).headers["X-Goog-FieldMask"]).toBe(
				"places.id,places.displayName"
			);
		});

		it("expands a preset into its fields, without duplicates", async () => {
			const fetchMock = mockFetch(Response.json(rawNearbySearchResponse));

			await requestNearbySearch({ ...nearbySearchOptions, fieldMask: "contact" });

			const fields = getRequest(fetchMock).headers["X-Goog-FieldMask"]?.split(",");
			const expected = [...new Set(FieldPresets.contact)].map((field) => `places.${field}`);
			expect(fields).toEqual(expected);
		});

		it("sends the search options in the body, without apiKey, fieldMask, signal and headers", async () => {
			const fetchMock = mockFetch(Response.json(rawNearbySearchResponse));
			const options = {
				...nearbySearchOptions,
				includedTypes: ["restaurant", "cafe"],
				maxResultCount: 5,
				rankPreference: "DISTANCE",
				languageCode: "it",
				signal: new AbortController().signal,
				headers: { "X-Custom-Header": "custom-value" },
			} as const;

			await requestNearbySearch(options);

			const { init, body } = getRequest(fetchMock);
			expect(body).toEqual({
				locationRestriction: nearbySearchOptions.locationRestriction,
				includedTypes: ["restaurant", "cafe"],
				maxResultCount: 5,
				rankPreference: "DISTANCE",
				languageCode: "it",
			});
			expect(body).not.toHaveProperty("headers");
			expect(init?.signal).toBe(options.signal);
		});

		it("merges custom headers with the headers already set on the request", async () => {
			const fetchMock = mockFetch(Response.json(rawNearbySearchResponse));

			await requestNearbySearch({
				...nearbySearchOptions,
				headers: { "X-Custom-Header": "custom-value" },
			});

			const { headers } = getRequest(fetchMock);
			expect(headers["Content-Type"]).toBe("application/json");
			expect(headers["X-Goog-Api-Key"]).toBe("test-key");
			expect(headers["X-Goog-FieldMask"]).toBe("places.id,places.displayName");
			expect(headers["X-Custom-Header"]).toBe("custom-value");
		});
	});

	describe("response", () => {
		it("returns the places of the response", async () => {
			mockFetch(Response.json(rawNearbySearchResponse));

			await expect(requestNearbySearch(nearbySearchOptions)).resolves.toEqual(
				rawNearbySearchResponse.places
			);
		});

		it("returns an empty array when the API finds no places", async () => {
			mockFetch(Response.json({}));

			await expect(requestNearbySearch(nearbySearchOptions)).resolves.toEqual([]);
		});
	});

	describe("errors", () => {
		it("handles unexpected HTTP errors", async () => {
			const fetchMock = vi.fn(() => Promise.reject(new Error("Test API Error")));
			vi.stubGlobal("fetch", fetchMock);

			const pending = requestNearbySearch(nearbySearchOptions);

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

			const pending = requestNearbySearch(nearbySearchOptions);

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

			const pending = requestNearbySearch(nearbySearchOptions);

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

			const pending = requestNearbySearch(nearbySearchOptions);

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

			const pending = requestNearbySearch(nearbySearchOptions);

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

describe("requestNearbySearch (proxy mode)", () => {
	const { apiKey: _, ...requestOptions } = nearbySearchOptions;
	const proxyOptions = { ...requestOptions, endpoint: "/api/places/nearby-search" };

	it("sends the options to endpoint, without Google headers", async () => {
		const fetchMock = mockFetch(Response.json(rawNearbySearchResponse.places));

		await requestNearbySearch({
			...proxyOptions,
			headers: { Authorization: "Bearer token", "X-Goog-FieldMask": "*" },
		});

		const { url, init, headers, body } = getRequest(fetchMock);
		expect(url).toBe("/api/places/nearby-search");
		expect(init?.method).toBe("POST");
		expect(headers).toEqual({ "Content-Type": "application/json", Authorization: "Bearer token" });
		expect(body).toEqual({ options: requestOptions });
	});

	it("returns the response of the proxy without parsing it again", async () => {
		mockFetch(Response.json(rawNearbySearchResponse.places));

		await expect(requestNearbySearch(proxyOptions)).resolves.toEqual(
			rawNearbySearchResponse.places
		);
	});

	it("turns an error returned by the proxy into a PlacyError", async () => {
		mockFetch(Response.json({ error: { message: "Unauthorized" } }, { status: 401 }));

		await expect(requestNearbySearch(proxyOptions)).rejects.toMatchObject({
			name: "PlacyError",
			kind: "http",
			message: "Unauthorized",
			status: 401,
		});
	});
});
