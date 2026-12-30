import { afterEach, describe, expect, it, vi } from "vitest";
import { PlacyError, requestJson } from "./errors";

const googleError = { code: 404, message: "Requested entity was not found.", status: "NOT_FOUND" };

const url = "https://places.googleapis.com/v1/places/test";

const mockFetch = (implementation: (input: string, init?: RequestInit) => Promise<Response>) => {
	const fetchMock = vi.fn(implementation);
	vi.stubGlobal("fetch", fetchMock);
	return fetchMock;
};

const respondWith = (response: Response) => mockFetch(() => Promise.resolve(response));

const rejectOnAbort = (_input: string, init?: RequestInit) =>
	new Promise<Response>((_resolve, reject) => {
		const signal = init?.signal;
		signal?.addEventListener("abort", () => reject(signal.reason));
	});

afterEach(() => {
	vi.unstubAllGlobals();
});

describe("requestJson", () => {
	it("returns the parsed JSON of a successful response", async () => {
		respondWith(Response.json({ id: "test" }));

		await expect(requestJson(url, {})).resolves.toEqual({ id: "test" });
	});

	describe("http errors", () => {
		it("uses the Google error message and exposes the body", async () => {
			respondWith(Response.json({ error: googleError }, { status: 404 }));

			const pending = requestJson(url, {});

			await expect(pending).rejects.toThrow(PlacyError);
			await expect(pending).rejects.toMatchObject({
				name: "PlacyError",
				kind: "http",
				message: googleError.message,
				status: 404,
				body: { error: googleError },
			});
		});

		it.each([
			["message", { message: "Login required" }, "Login required"],
			["error string", { error: "Unauthorized" }, "Unauthorized"],
		])("uses a custom JSON %s returned by a server", async (_label, body, message) => {
			respondWith(Response.json(body, { status: 401, statusText: "Unauthorized" }));

			await expect(requestJson(url, {})).rejects.toMatchObject({
				kind: "http",
				message,
				status: 401,
				body,
			});
		});

		it("exposes an HTML body as text and falls back to the status text", async () => {
			const html = "<!DOCTYPE html><html><body>404: This page could not be found.</body></html>";
			respondWith(new Response(html, { status: 404, statusText: "Not Found" }));

			await expect(requestJson(url, {})).rejects.toMatchObject({
				kind: "http",
				message: "Not Found",
				status: 404,
				body: html,
			});
		});

		it("falls back to the status code when there is no body nor status text", async () => {
			respondWith(new Response(null, { status: 401 }));

			const error = await requestJson(url, {}).catch((e: unknown) => e);

			expect(error).toMatchObject({
				kind: "http",
				message: "Request failed with status 401",
				status: 401,
			});
			expect((error as PlacyError).body).toBeUndefined();
		});
	});

	describe("network errors", () => {
		it("wraps a rejected fetch", async () => {
			const cause = new TypeError("fetch failed");
			mockFetch(() => Promise.reject(cause));

			const pending = requestJson(url, {});

			await expect(pending).rejects.toThrow(PlacyError);
			await expect(pending).rejects.toMatchObject({
				kind: "network",
				message: "Network request failed",
				status: undefined,
				cause,
			});
		});

		it("wraps invalid JSON in a successful response", async () => {
			respondWith(new Response("not json", { status: 200 }));

			await expect(requestJson(url, {})).rejects.toMatchObject({
				kind: "network",
				message: "Invalid response from Places API",
				status: 200,
				cause: expect.any(SyntaxError),
			});
		});
	});

	describe("abort errors", () => {
		it("wraps an aborted request", async () => {
			mockFetch(rejectOnAbort);
			const controller = new AbortController();

			const pending = requestJson(url, { signal: controller.signal });
			controller.abort();

			await expect(pending).rejects.toThrow(PlacyError);
			await expect(pending).rejects.toMatchObject({
				kind: "abort",
				message: "Request was aborted",
				cause: expect.objectContaining({ name: "AbortError" }),
			});
		});

		it("wraps an abort with a custom reason", async () => {
			mockFetch(rejectOnAbort);
			const controller = new AbortController();
			const reason = new Error("Component unmounted");

			const pending = requestJson(url, { signal: controller.signal });
			controller.abort(reason);

			await expect(pending).rejects.toMatchObject({ kind: "abort", cause: reason });
		});

		it("wraps a timeout from AbortSignal.timeout", async () => {
			mockFetch(rejectOnAbort);

			await expect(requestJson(url, { signal: AbortSignal.timeout(1) })).rejects.toMatchObject({
				kind: "abort",
				cause: expect.objectContaining({ name: "TimeoutError" }),
			});
		});

		it("wraps an abort while reading the error body", async () => {
			const controller = new AbortController();
			const response = new Response("Unauthorized", { status: 401 });
			vi.spyOn(response, "text").mockImplementation(() => {
				controller.abort();
				return Promise.reject(controller.signal.reason);
			});
			respondWith(response);

			await expect(requestJson(url, { signal: controller.signal })).rejects.toMatchObject({
				kind: "abort",
			});
		});

		it("wraps an abort while reading a successful body", async () => {
			const controller = new AbortController();
			const response = Response.json({ id: "test" });
			vi.spyOn(response, "json").mockImplementation(() => {
				controller.abort();
				return Promise.reject(controller.signal.reason);
			});
			respondWith(response);

			await expect(requestJson(url, { signal: controller.signal })).rejects.toMatchObject({
				kind: "abort",
			});
		});
	});
});
