import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createDebouncer } from "./debounce";

const pendingUntilAborted = (signal: AbortSignal) =>
	new Promise<never>((_resolve, reject) => {
		signal.addEventListener("abort", () => reject(new DOMException("Aborted", "AbortError")));
	});

describe("createDebouncer", () => {
	beforeEach(() => {
		vi.useFakeTimers();
	});

	afterEach(() => {
		vi.useRealTimers();
	});

	it("runs only after the debounce time has elapsed", async () => {
		const debounce = createDebouncer();
		const run = vi.fn(() => Promise.resolve("result"));

		const pending = debounce("id", 200, run);

		await vi.advanceTimersByTimeAsync(199);
		expect(run).not.toHaveBeenCalled();

		await vi.advanceTimersByTimeAsync(1);
		expect(run).toHaveBeenCalledOnce();
		await expect(pending).resolves.toBe("result");
	});

	it("runs only the last call made within the debounce time and resolves every pending promise with its result", async () => {
		const debounce = createDebouncer();
		const firstRun = vi.fn(() => Promise.resolve("first"));
		const secondRun = vi.fn(() => Promise.resolve("second"));

		const first = debounce("id", 200, firstRun);
		await vi.advanceTimersByTimeAsync(100);
		const second = debounce("id", 200, secondRun);

		await vi.advanceTimersByTimeAsync(199);
		expect(secondRun).not.toHaveBeenCalled();

		await vi.advanceTimersByTimeAsync(1);
		expect(firstRun).not.toHaveBeenCalled();
		expect(secondRun).toHaveBeenCalledOnce();
		await expect(Promise.all([first, second])).resolves.toEqual(["second", "second"]);
	});

	it("aborts the in-flight run when a new call is made and resolves every pending promise with the latest result", async () => {
		const debounce = createDebouncer();
		const firstRun = vi.fn(pendingUntilAborted);
		const secondRun = vi.fn((_signal: AbortSignal) => Promise.resolve("second"));

		const first = debounce("id", 200, firstRun);
		await vi.advanceTimersByTimeAsync(200);
		const firstSignal = firstRun.mock.calls[0]?.[0];
		expect(firstSignal?.aborted).toBe(false);

		const second = debounce("id", 200, secondRun);
		expect(firstSignal?.aborted).toBe(true);

		await vi.advanceTimersByTimeAsync(200);
		expect(secondRun.mock.calls[0]?.[0].aborted).toBe(false);
		await expect(Promise.all([first, second])).resolves.toEqual(["second", "second"]);
	});

	it("rejects every pending promise when the run fails", async () => {
		const debounce = createDebouncer();
		const error = new Error("Run failed");
		const run = vi.fn(() => Promise.reject(error));

		const first = debounce("id", 200, run);
		const second = debounce("id", 200, run);
		const assertions = Promise.all([
			expect(first).rejects.toBe(error),
			expect(second).rejects.toBe(error),
		]);

		await vi.advanceTimersByTimeAsync(200);
		await assertions;
		expect(run).toHaveBeenCalledOnce();
	});

	it("keeps calls with different ids independent", async () => {
		const debounce = createDebouncer();
		const firstRun = vi.fn((_signal: AbortSignal) => Promise.resolve("first"));
		const secondRun = vi.fn((_signal: AbortSignal) => Promise.resolve("second"));

		const first = debounce("first-id", 200, firstRun);
		const second = debounce("second-id", 200, secondRun);

		await vi.advanceTimersByTimeAsync(200);
		expect(firstRun).toHaveBeenCalledOnce();
		expect(secondRun).toHaveBeenCalledOnce();
		expect(firstRun.mock.calls[0]?.[0].aborted).toBe(false);
		await expect(Promise.all([first, second])).resolves.toEqual(["first", "second"]);
	});

	it("does not affect settled promises when a new call is made with the same id", async () => {
		const debounce = createDebouncer();

		const first = debounce("id", 200, () => Promise.resolve("first"));
		await vi.advanceTimersByTimeAsync(200);
		await expect(first).resolves.toBe("first");

		const second = debounce("id", 200, () => Promise.resolve("second"));
		await vi.advanceTimersByTimeAsync(200);
		await expect(second).resolves.toBe("second");
	});
});
