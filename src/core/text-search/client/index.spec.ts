import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
	rawFirstPageResponse,
	rawLastPageResponse,
	textSearchOptions,
} from "../../../test/fixtures/text-search";
import { textSearch as textSearchImmediate } from "../index";
import { textSearch } from "./index";

const mockFetch = (body: unknown) => {
	const fetchMock = vi.fn((_url: string, _init: RequestInit) =>
		Promise.resolve(Response.json(body))
	);
	vi.stubGlobal("fetch", fetchMock);
	return fetchMock;
};

const getBody = (fetchMock: ReturnType<typeof mockFetch>, call = 0) =>
	JSON.parse(fetchMock.mock.calls[call]?.[1].body as string) as Record<string, unknown>;

describe("textSearch (client)", () => {
	beforeEach(() => {
		vi.useFakeTimers();
	});

	afterEach(() => {
		vi.useRealTimers();
	});

	it("sends the request through the debouncer", async () => {
		const fetchMock = mockFetch(rawFirstPageResponse);

		const pending = textSearch("museums in Milan", {
			...textSearchOptions,
			debounceMs: 200,
			id: "debounce-test",
		});
		await vi.advanceTimersByTimeAsync(199);
		expect(fetchMock).not.toHaveBeenCalled();

		await vi.advanceTimersByTimeAsync(1);
		expect(fetchMock).toHaveBeenCalledOnce();
		expect(fetchMock.mock.calls[0]?.[1].signal).toBeInstanceOf(AbortSignal);
		await expect(pending).resolves.toEqual({
			places: rawFirstPageResponse.places,
			nextPageToken: "second-page-token",
		});
	});

	it("does not send debounceMs and id in the request body", async () => {
		const fetchMock = mockFetch(rawFirstPageResponse);

		const pending = textSearch("museums in Milan", {
			...textSearchOptions,
			debounceMs: 200,
			id: "body-test",
		});
		await vi.advanceTimersByTimeAsync(200);
		await pending;

		expect(getBody(fetchMock)).not.toHaveProperty("debounceMs");
		expect(getBody(fetchMock)).not.toHaveProperty("id");
	});

	it("sends the request on the next tick with debounceMs: 0", async () => {
		const fetchMock = mockFetch(rawLastPageResponse);

		const pending = textSearch("museums in Milan", {
			...textSearchOptions,
			debounceMs: 0,
			id: "no-debounce-test",
			pageToken: "second-page-token",
		});
		await vi.advanceTimersByTimeAsync(0);

		expect(fetchMock).toHaveBeenCalledOnce();
		expect(getBody(fetchMock)).toMatchObject({ pageToken: "second-page-token" });
		await expect(pending).resolves.toEqual({
			places: rawLastPageResponse.places,
			nextPageToken: undefined,
		});
	});

	it("the main textSearch skips the debounce, to load the next page immediately", async () => {
		const fetchMock = mockFetch(rawLastPageResponse);

		const pending = textSearchImmediate("museums in Milan", {
			...textSearchOptions,
			pageToken: "second-page-token",
		});

		expect(fetchMock).toHaveBeenCalledOnce();
		expect(getBody(fetchMock)).toMatchObject({ pageToken: "second-page-token" });
		await expect(pending).resolves.toEqual({
			places: rawLastPageResponse.places,
			nextPageToken: undefined,
		});
	});
});
