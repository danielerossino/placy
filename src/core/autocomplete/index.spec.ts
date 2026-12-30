import { describe, expect, it, vi } from "vitest";
import {
	invalidArgumentError,
	minimalPlacePrediction,
	placePrediction,
	placePredictionWithDistance,
	queryPrediction,
	rawMinimalPlacesResponse,
	rawPlacesResponse,
	rawPlacesResponseWithDistance,
	rawQueryPredictionsResponse,
} from "../../test/fixtures/autocomplete";
import { PlacyError } from "../../types";
import { requestAutocomplete } from "./shared";

const options = { apiKey: "test-key" };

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

describe("requestAutocomplete", () => {
	describe("request", () => {
		it("sends a POST request to the autocomplete endpoint", async () => {
			const fetchMock = mockFetch(Response.json(rawPlacesResponse));

			await requestAutocomplete("Berlin", options);

			const { url, init, headers } = getRequest(fetchMock);
			expect(fetchMock).toHaveBeenCalledOnce();
			expect(url).toBe("https://places.googleapis.com/v1/places:autocomplete");
			expect(init?.method).toBe("POST");
			expect(headers["Content-Type"]).toBe("application/json");
			expect(headers["X-Goog-Api-Key"]).toBe("test-key");
		});

		it("requests only place prediction fields by default", async () => {
			const fetchMock = mockFetch(Response.json(rawPlacesResponse));

			await requestAutocomplete("Berlin", options);

			const fields = getRequest(fetchMock).headers["X-Goog-FieldMask"]?.split(",");
			expect(fields?.length).toBeGreaterThan(0);
			expect(fields?.every((field) => field.startsWith("suggestions.placePrediction."))).toBe(true);
			expect(fields).not.toContain("suggestions.placePrediction.distanceMeters");
		});

		it("requests distanceMeters when origin is set", async () => {
			const fetchMock = mockFetch(Response.json(rawPlacesResponseWithDistance));

			await requestAutocomplete("Berlin", {
				...options,
				origin: { latitude: 52.52, longitude: 13.405 },
			});

			const fields = getRequest(fetchMock).headers["X-Goog-FieldMask"]?.split(",");
			expect(fields).toContain("suggestions.placePrediction.distanceMeters");
		});

		it("requests both place and query prediction fields when includeQueryPredictions is true", async () => {
			const fetchMock = mockFetch(Response.json(rawQueryPredictionsResponse));

			await requestAutocomplete("Berlin", { ...options, includeQueryPredictions: true });

			const fields = getRequest(fetchMock).headers["X-Goog-FieldMask"]?.split(",");
			expect(fields?.some((field) => field.startsWith("suggestions.placePrediction."))).toBe(true);
			expect(fields?.some((field) => field.startsWith("suggestions.queryPrediction."))).toBe(true);
		});

		it("sends the input and the default options in the body", async () => {
			const fetchMock = mockFetch(Response.json(rawPlacesResponse));

			await requestAutocomplete("Berlin", options);

			expect(getRequest(fetchMock).body).toEqual({
				input: "Berlin",
				sessionToken: "",
				languageCode: "en",
				includeFutureOpeningBusinesses: false,
				includeQueryPredictions: false,
				includePureServiceAreaBusinesses: false,
			});
		});

		it("sends the search options in the body, without apiKey, signal and headers", async () => {
			const fetchMock = mockFetch(Response.json(rawPlacesResponse));
			const { signal } = new AbortController();

			await requestAutocomplete("Berlin", {
				...options,
				sessionToken: "test-session-token",
				languageCode: "de",
				regionCode: "de",
				includedRegionCodes: ["de"],
				inputOffset: 3,
				origin: { latitude: 52.52, longitude: 13.405 },
				signal,
				headers: { "X-Custom-Header": "custom-value" },
			});

			const { init, body } = getRequest(fetchMock);
			expect(body).toMatchObject({
				input: "Berlin",
				sessionToken: "test-session-token",
				languageCode: "de",
				regionCode: "de",
				includedRegionCodes: ["de"],
				inputOffset: 3,
				origin: { latitude: 52.52, longitude: 13.405 },
			});
			expect(body).not.toHaveProperty("apiKey");
			expect(body).not.toHaveProperty("signal");
			expect(body).not.toHaveProperty("headers");
			expect(init?.signal).toBe(signal);
		});

		it("merges custom headers with the headers already set on the request", async () => {
			const fetchMock = mockFetch(Response.json(rawPlacesResponse));

			await requestAutocomplete("Berlin", {
				...options,
				headers: { "X-Custom-Header": "custom-value" },
			});

			const { headers } = getRequest(fetchMock);
			expect(headers["Content-Type"]).toBe("application/json");
			expect(headers["X-Goog-Api-Key"]).toBe("test-key");
			expect(headers["X-Goog-FieldMask"]).toBeDefined();
			expect(headers["X-Custom-Header"]).toBe("custom-value");
		});

		it("does not let custom headers override the API key and the field mask", async () => {
			const fetchMock = mockFetch(Response.json(rawPlacesResponse));

			await requestAutocomplete("Berlin", {
				...options,
				headers: { "x-goog-api-key": "other-key", "X-Goog-FieldMask": "*" },
			});

			const { headers } = getRequest(fetchMock);
			expect(headers["X-Goog-Api-Key"]).toBe("test-key");
			expect(headers["X-Goog-FieldMask"]?.startsWith("suggestions.placePrediction.")).toBe(true);
			expect(headers).not.toHaveProperty("x-goog-api-key");
		});
	});

	describe("response", () => {
		it("parses place predictions", async () => {
			mockFetch(Response.json(rawPlacesResponse));

			await expect(requestAutocomplete("Berlin", options)).resolves.toEqual([placePrediction]);
		});

		it("parses query predictions", async () => {
			mockFetch(Response.json(rawQueryPredictionsResponse));

			await expect(
				requestAutocomplete("Berlin", { ...options, includeQueryPredictions: true })
			).resolves.toEqual([queryPrediction]);
		});

		it("keeps the order of mixed place and query predictions", async () => {
			mockFetch(
				Response.json({
					suggestions: [
						...(rawQueryPredictionsResponse.suggestions ?? []),
						...(rawPlacesResponse.suggestions ?? []),
					],
				})
			);

			await expect(
				requestAutocomplete("Berlin", { ...options, includeQueryPredictions: true })
			).resolves.toEqual([queryPrediction, placePrediction]);
		});

		it("defaults missing matches and secondary text", async () => {
			mockFetch(Response.json(rawMinimalPlacesResponse));

			await expect(requestAutocomplete("Berlin", options)).resolves.toEqual([
				minimalPlacePrediction,
			]);
		});

		it("returns an empty array when the API finds no suggestions", async () => {
			mockFetch(Response.json({}));

			await expect(requestAutocomplete("Berlin", options)).resolves.toEqual([]);
		});

		it("parses distanceMeters when origin is set", async () => {
			mockFetch(Response.json(rawPlacesResponseWithDistance));

			await expect(
				requestAutocomplete("Berlin", {
					...options,
					origin: { latitude: 52.52, longitude: 13.405 },
				})
			).resolves.toEqual([placePredictionWithDistance]);
		});

		it("omits distanceMeters when origin is set but the API does not return it", async () => {
			mockFetch(Response.json(rawPlacesResponse));

			await expect(
				requestAutocomplete("Berlin", {
					...options,
					origin: { latitude: 52.52, longitude: 13.405 },
				})
			).resolves.toEqual([placePrediction]);
		});

		it("ignores distanceMeters when origin is not set", async () => {
			mockFetch(Response.json(rawPlacesResponseWithDistance));

			await expect(requestAutocomplete("Berlin", options)).resolves.toEqual([placePrediction]);
		});
	});

	describe("errors", () => {
		it("handles unexpected HTTP errors", async () => {
			const fetchMock = vi.fn(() => Promise.reject(new Error("Test API Error")));
			vi.stubGlobal("fetch", fetchMock);

			const pending = requestAutocomplete("Berlin", options);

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

			const pending = requestAutocomplete("Berlin", options);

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

			const pending = requestAutocomplete("Berlin", options);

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

			const pending = requestAutocomplete("Berlin", options);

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

			const pending = requestAutocomplete("Berlin", options);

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

describe("requestAutocomplete (proxy mode)", () => {
	const proxyOptions = { endpoint: "/api/places/autocomplete" };

	it("sends a POST request to endpoint instead of the Places API", async () => {
		const fetchMock = mockFetch(Response.json([placePrediction]));

		await requestAutocomplete("Berlin", proxyOptions);

		const { url, init, headers } = getRequest(fetchMock);
		expect(fetchMock).toHaveBeenCalledOnce();
		expect(url).toBe("/api/places/autocomplete");
		expect(init?.method).toBe("POST");
		expect(headers).toEqual({ "Content-Type": "application/json" });
	});

	it("sends the input and the options, without transport keys and defaults", async () => {
		const fetchMock = mockFetch(Response.json([placePrediction]));
		const { signal } = new AbortController();

		await requestAutocomplete("Berlin", {
			...proxyOptions,
			sessionToken: "test-session-token",
			includeQueryPredictions: true,
			signal,
			headers: { Authorization: "Bearer token" },
		});

		const { init, headers, body } = getRequest(fetchMock);
		expect(body).toEqual({
			input: "Berlin",
			options: { sessionToken: "test-session-token", includeQueryPredictions: true },
		});
		expect(headers.Authorization).toBe("Bearer token");
		expect(init?.signal).toBe(signal);
	});

	it("never sends the Google headers to the proxy", async () => {
		const fetchMock = mockFetch(Response.json([placePrediction]));

		await requestAutocomplete("Berlin", {
			...proxyOptions,
			headers: { "X-Goog-Api-Key": "leaked-key", "X-Goog-FieldMask": "*" },
		});

		expect(getRequest(fetchMock).headers).toEqual({ "Content-Type": "application/json" });
	});

	it("calls the Places API when apiKey is set, ignoring a endpoint injected in the options", async () => {
		const fetchMock = mockFetch(Response.json(rawPlacesResponse));
		const injected = {
			...options,
			endpoint: "https://attacker.example",
		} as unknown as typeof options;

		await requestAutocomplete("Berlin", injected);

		const { url, headers } = getRequest(fetchMock);
		expect(url).toBe("https://places.googleapis.com/v1/places:autocomplete");
		expect(headers["X-Goog-Api-Key"]).toBe("test-key");
	});

	it("returns the response of the proxy without parsing it again", async () => {
		mockFetch(Response.json([placePrediction, queryPrediction]));

		await expect(requestAutocomplete("Berlin", proxyOptions)).resolves.toEqual([
			placePrediction,
			queryPrediction,
		]);
	});

	it("turns an error returned by the proxy into a PlacyError", async () => {
		mockFetch(Response.json({ error: { message: "Forbidden", code: "LIMIT" } }, { status: 403 }));

		await expect(requestAutocomplete("Berlin", proxyOptions)).rejects.toMatchObject({
			name: "PlacyError",
			kind: "http",
			message: "Forbidden",
			status: 403,
			body: { error: { message: "Forbidden", code: "LIMIT" } },
		});
	});
});
