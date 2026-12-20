import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { nearbySearchOptions, rawNearbySearchResponse } from "../../../test/fixtures/nearby-search";
import { nearbySearch } from "./index";

const mockFetch = (body: unknown) => {
	const fetchMock = vi.fn((_url: string, _init: RequestInit) =>
		Promise.resolve(Response.json(body))
	);
	vi.stubGlobal("fetch", fetchMock);
	return fetchMock;
};

describe("nearbySearch (client)", () => {
	beforeEach(() => {
		vi.useFakeTimers();
	});

	afterEach(() => {
		vi.useRealTimers();
	});

	it("sends the request through the debouncer", async () => {
		const fetchMock = mockFetch(rawNearbySearchResponse);

		const pending = nearbySearch({ ...nearbySearchOptions, debounceMs: 200, id: "debounce-test" });
		await vi.advanceTimersByTimeAsync(199);
		expect(fetchMock).not.toHaveBeenCalled();

		await vi.advanceTimersByTimeAsync(1);
		expect(fetchMock).toHaveBeenCalledOnce();
		expect(fetchMock.mock.calls[0]?.[1].signal).toBeInstanceOf(AbortSignal);
		await expect(pending).resolves.toEqual(rawNearbySearchResponse.places);
	});

	it("does not send debounceMs and id in the request body", async () => {
		const fetchMock = mockFetch(rawNearbySearchResponse);

		const pending = nearbySearch({ ...nearbySearchOptions, debounceMs: 200, id: "body-test" });
		await vi.advanceTimersByTimeAsync(200);
		await pending;

		const body = JSON.parse(fetchMock.mock.calls[0]?.[1].body as string) as Record<string, unknown>;
		expect(body).not.toHaveProperty("debounceMs");
		expect(body).not.toHaveProperty("id");
	});
});
