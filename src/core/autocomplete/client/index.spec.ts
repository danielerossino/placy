import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { placePrediction, rawPlacesResponse } from "../../../test/fixtures/autocomplete";
import { autocomplete } from "./index";

const mockFetch = (body: unknown) => {
	const fetchMock = vi.fn((_url: string, _init: RequestInit) =>
		Promise.resolve(Response.json(body))
	);
	vi.stubGlobal("fetch", fetchMock);
	return fetchMock;
};

describe("autocomplete (client)", () => {
	beforeEach(() => {
		vi.useFakeTimers();
	});

	afterEach(() => {
		vi.useRealTimers();
	});

	it("sends the request through the debouncer", async () => {
		const fetchMock = mockFetch(rawPlacesResponse);
		const options = { apiKey: "test-key", debounceMs: 200, id: "debounce-test" };

		const pending = autocomplete("Berlin", options);
		await vi.advanceTimersByTimeAsync(199);
		expect(fetchMock).not.toHaveBeenCalled();

		await vi.advanceTimersByTimeAsync(1);
		expect(fetchMock).toHaveBeenCalledOnce();
		expect(fetchMock.mock.calls[0]?.[1].signal).toBeInstanceOf(AbortSignal);
		await expect(pending).resolves.toEqual([placePrediction]);
	});

	it("does not send debounceMs and id in the request body", async () => {
		const fetchMock = mockFetch(rawPlacesResponse);
		const options = { apiKey: "test-key", debounceMs: 200, id: "body-test" };

		const pending = autocomplete("Berlin", options);
		await vi.advanceTimersByTimeAsync(200);
		await pending;

		const body = JSON.parse(fetchMock.mock.calls[0]?.[1].body as string) as Record<string, unknown>;
		expect(body).not.toHaveProperty("debounceMs");
		expect(body).not.toHaveProperty("id");
	});

	it("debounces proxy requests and sends only the latest one", async () => {
		const fetchMock = mockFetch([placePrediction]);
		const options = { endpoint: "/api/places/autocomplete", debounceMs: 200, id: "proxy-test" };

		const first = autocomplete("Ber", options);
		await vi.advanceTimersByTimeAsync(100);
		const second = autocomplete("Berlin", options);
		await vi.advanceTimersByTimeAsync(200);

		expect(fetchMock).toHaveBeenCalledOnce();
		expect(fetchMock.mock.calls[0]?.[0]).toBe("/api/places/autocomplete");
		expect(fetchMock.mock.calls[0]?.[1].signal).toBeInstanceOf(AbortSignal);
		await expect(first).resolves.toEqual([placePrediction]);
		await expect(second).resolves.toEqual([placePrediction]);

		const body = JSON.parse(fetchMock.mock.calls[0]?.[1].body as string) as Record<string, unknown>;
		expect(body).toEqual({ input: "Berlin", options: {} });
	});
});
