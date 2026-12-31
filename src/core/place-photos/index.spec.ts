import { describe, expect, it, vi } from "vitest";
import {
	invalidArgumentError,
	photoName,
	placePhotoOptions,
	placePhotoResponse,
	quotaExceededError,
	secondPhotoName,
	secondPlacePhotoResponse,
	tooManyRequestsError,
} from "../../test/fixtures/place-photos";
import { PlacyError } from "../../types";
import { placePhoto } from "./get-place-photo";
import { placePhotos } from "./get-place-photos";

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
	};
};

const rejectOnAbort = (_input: string, init?: RequestInit) =>
	new Promise<Response>((_resolve, reject) => {
		const signal = init?.signal;
		signal?.addEventListener("abort", () => reject(signal.reason));
	});

describe("placePhoto", () => {
	it("sends a GET request to the photo media endpoint", async () => {
		const fetchMock = mockFetch(Response.json(placePhotoResponse));

		await placePhoto(photoName, placePhotoOptions);

		const { url, init, headers } = getRequest(fetchMock);
		expect(fetchMock).toHaveBeenCalledOnce();
		expect(url).toBe(
			`https://places.googleapis.com/v1/${photoName}/media?skipHttpRedirect=true&maxHeightPx=400&maxWidthPx=400`
		);
		expect(init?.method).toBeUndefined();
		expect(headers["X-Goog-Api-Key"]).toBe("test-key");
	});

	it("sends only maxWidthPx when maxHeightPx is omitted", async () => {
		const fetchMock = mockFetch(Response.json(placePhotoResponse));

		await placePhoto(photoName, { apiKey: "test-key", maxWidthPx: 800 });

		expect(getRequest(fetchMock).url).toBe(
			`https://places.googleapis.com/v1/${photoName}/media?skipHttpRedirect=true&maxWidthPx=800`
		);
	});

	it("sends only maxHeightPx when maxWidthPx is omitted", async () => {
		const fetchMock = mockFetch(Response.json(placePhotoResponse));

		await placePhoto(photoName, { apiKey: "test-key", maxHeightPx: 200 });

		expect(getRequest(fetchMock).url).toBe(
			`https://places.googleapis.com/v1/${photoName}/media?skipHttpRedirect=true&maxHeightPx=200`
		);
	});

	it("encodes each segment of the photo name", async () => {
		const fetchMock = mockFetch(Response.json(placePhotoResponse));
		const name = "places/place id/photos/photo/resource";

		await placePhoto(name, placePhotoOptions);

		expect(getRequest(fetchMock).url).toBe(
			"https://places.googleapis.com/v1/places/place%20id/photos/photo/resource/media?skipHttpRedirect=true&maxHeightPx=400&maxWidthPx=400"
		);
	});

	it("returns the JSON photo media", async () => {
		mockFetch(Response.json(placePhotoResponse));

		await expect(placePhoto(photoName, placePhotoOptions)).resolves.toEqual(placePhotoResponse);
	});

	it("merges custom headers with the headers already set on the request", async () => {
		const fetchMock = mockFetch(Response.json(placePhotoResponse));

		await placePhoto(photoName, {
			...placePhotoOptions,
			headers: { "X-Custom-Header": "custom-value" },
		});

		const { headers } = getRequest(fetchMock);
		expect(headers["X-Goog-Api-Key"]).toBe("test-key");
		expect(headers["X-Custom-Header"]).toBe("custom-value");
	});

	it("never overrides X-Goog-Api-Key with a custom header", async () => {
		const fetchMock = mockFetch(Response.json(placePhotoResponse));

		await placePhoto(photoName, {
			...placePhotoOptions,
			headers: { "X-Goog-Api-Key": "other-key" },
		});

		expect(getRequest(fetchMock).headers["X-Goog-Api-Key"]).toBe("test-key");
	});

	it("forwards the abort signal", async () => {
		const fetchMock = mockFetch(Response.json(placePhotoResponse));
		const { signal } = new AbortController();

		await placePhoto(photoName, { ...placePhotoOptions, signal });

		expect(getRequest(fetchMock).init?.signal).toBe(signal);
	});

	it("handles unexpected Google API errors", async () => {
		const fetchMock = vi.fn(() => Promise.reject(new Error("Test API Error")));
		vi.stubGlobal("fetch", fetchMock);

		const pending = placePhoto(photoName, placePhotoOptions);

		await expect(pending).rejects.toThrow(PlacyError);
		await expect(pending).rejects.toMatchObject({
			name: "PlacyError",
			kind: "network",
			cause: new Error("Test API Error"),
		});
		expect(fetchMock).toHaveBeenCalledOnce();
	});

	it("handles an invalid photo request", async () => {
		mockFetch(Response.json({ error: invalidArgumentError }, { status: 400 }));

		await expect(placePhoto(photoName, placePhotoOptions)).rejects.toMatchObject({
			name: "PlacyError",
			kind: "http",
			message: invalidArgumentError.message,
			status: 400,
			body: { error: invalidArgumentError },
		});
	});

	it("handles a quota exceeded response", async () => {
		mockFetch(Response.json({ error: quotaExceededError }, { status: 403 }));

		await expect(placePhoto(photoName, placePhotoOptions)).rejects.toMatchObject({
			name: "PlacyError",
			kind: "http",
			message: quotaExceededError.message,
			status: 403,
			body: { error: quotaExceededError },
		});
	});

	it("keeps a non-JSON quota body as text", async () => {
		mockFetch(new Response("quota exceeded image", { status: 403, statusText: "Forbidden" }));

		await expect(placePhoto(photoName, placePhotoOptions)).rejects.toMatchObject({
			kind: "http",
			message: "Forbidden",
			status: 403,
			body: "quota exceeded image",
		});
	});

	it("handles too many requests", async () => {
		mockFetch(Response.json({ error: tooManyRequestsError }, { status: 429 }));

		await expect(placePhoto(photoName, placePhotoOptions)).rejects.toMatchObject({
			name: "PlacyError",
			kind: "http",
			message: tooManyRequestsError.message,
			status: 429,
			body: { error: tooManyRequestsError },
		});
	});

	it("handles invalid JSON in a successful response", async () => {
		mockFetch(new Response("not json", { status: 200 }));

		await expect(placePhoto(photoName, placePhotoOptions)).rejects.toMatchObject({
			name: "PlacyError",
			kind: "network",
			status: 200,
			cause: expect.any(SyntaxError),
		});
	});

	it("wraps an aborted request", async () => {
		vi.stubGlobal("fetch", vi.fn(rejectOnAbort));
		const controller = new AbortController();

		const pending = placePhoto(photoName, { ...placePhotoOptions, signal: controller.signal });
		controller.abort();

		await expect(pending).rejects.toMatchObject({
			name: "PlacyError",
			kind: "abort",
			message: "Request was aborted",
		});
	});
});

describe("placePhotos", () => {
	it("returns an empty array when no names are given", async () => {
		const fetchMock = mockFetch();

		await expect(placePhotos([], placePhotoOptions)).resolves.toEqual([]);
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it("requests every photo and keeps the input order", async () => {
		const fetchMock = mockFetch(
			Response.json(placePhotoResponse),
			Response.json(secondPlacePhotoResponse)
		);

		await expect(placePhotos([photoName, secondPhotoName], placePhotoOptions)).resolves.toEqual([
			{ status: "fulfilled", name: photoName, value: placePhotoResponse },
			{ status: "fulfilled", name: secondPhotoName, value: secondPlacePhotoResponse },
		]);
		expect(fetchMock).toHaveBeenCalledTimes(2);
		expect(getRequest(fetchMock, 0).url).toContain(`/${photoName}/media`);
		expect(getRequest(fetchMock, 1).url).toContain(`/${secondPhotoName}/media`);
	});

	it("keeps a rejected photo without failing the others", async () => {
		mockFetch(
			Response.json(placePhotoResponse),
			Response.json({ error: invalidArgumentError }, { status: 400 })
		);

		const results = await placePhotos([photoName, secondPhotoName], placePhotoOptions);

		expect(results[0]).toEqual({
			status: "fulfilled",
			name: photoName,
			value: placePhotoResponse,
		});
		expect(results[1]).toMatchObject({
			status: "rejected",
			name: secondPhotoName,
			reason: {
				name: "PlacyError",
				kind: "http",
				status: 400,
				message: invalidArgumentError.message,
			},
		});
	});

	it("rethrows when the shared signal is aborted", async () => {
		vi.stubGlobal("fetch", vi.fn(rejectOnAbort));
		const controller = new AbortController();

		const pending = placePhotos([photoName, secondPhotoName], {
			...placePhotoOptions,
			signal: controller.signal,
		});
		controller.abort();

		await expect(pending).rejects.toMatchObject({
			name: "PlacyError",
			kind: "abort",
			message: "Request was aborted",
		});
	});
});
