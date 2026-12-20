import { describe, expect, it, vi } from "vitest";
import { createSessionTokenStore } from "./session-token";

const uuidV4 = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/u;

const startedStore = () => {
	const store = createSessionTokenStore();
	store.update({ searchQuery: "", placeDetailsId: null });
	return store;
};

const selectPlace = (store: ReturnType<typeof createSessionTokenStore>) => {
	store.update({ searchQuery: "Ber", placeDetailsId: null });
	store.update({ searchQuery: "Ber", placeDetailsId: "berlin-id" });
	return store.getToken();
};

describe("createSessionTokenStore", () => {
	describe("start", () => {
		it("has no token before start", () => {
			const store = createSessionTokenStore();

			expect(store.getToken()).toBe("");
		});

		it("generates a token on start and notifies the listeners", () => {
			const store = createSessionTokenStore();
			const listener = vi.fn();
			store.subscribe(listener);

			store.start();

			expect(store.getToken()).toMatch(uuidV4);
			expect(listener).toHaveBeenCalledExactlyOnceWith(store.getToken());
		});

		it("keeps the same token when start is called again", () => {
			const store = createSessionTokenStore();
			store.start();
			const token = store.getToken();
			const listener = vi.fn();
			store.subscribe(listener);

			store.start();

			expect(store.getToken()).toBe(token);
			expect(listener).not.toHaveBeenCalled();
		});

		it("starts on the first update", () => {
			const store = createSessionTokenStore();

			store.update({ searchQuery: null, placeDetailsId: null });

			expect(store.getToken()).toMatch(uuidV4);
		});
	});

	describe("rotation", () => {
		it("keeps the same token while the user types", () => {
			const store = startedStore();
			const token = store.getToken();

			store.update({ searchQuery: "B", placeDetailsId: null });
			store.update({ searchQuery: "Be", placeDetailsId: null });
			store.update({ searchQuery: "Ber", placeDetailsId: null });
			store.update({ searchQuery: "Be", placeDetailsId: null });

			expect(store.getToken()).toBe(token);
		});

		it("keeps the same token when a place is selected", () => {
			const store = startedStore();
			const token = store.getToken();

			expect(selectPlace(store)).toBe(token);
		});

		it("keeps the same token when the same query and selection are updated again", () => {
			const store = startedStore();
			const token = selectPlace(store);

			store.update({ searchQuery: "Ber", placeDetailsId: "berlin-id" });

			expect(store.getToken()).toBe(token);
		});

		it("generates a new token when the selection is cleared", () => {
			const store = startedStore();
			const token = selectPlace(store);

			store.update({ searchQuery: "Ber", placeDetailsId: null });

			expect(store.getToken()).toMatch(uuidV4);
			expect(store.getToken()).not.toBe(token);
		});

		it("generates a new token when the query is edited after a selection", () => {
			const store = startedStore();
			const token = selectPlace(store);

			store.update({ searchQuery: "Berl", placeDetailsId: "berlin-id" });

			expect(store.getToken()).not.toBe(token);
		});

		it.each([
			["an empty string", ""],
			["null", null],
		])(
			"generates a new token when the query is cleared to %s after a selection",
			(_, searchQuery) => {
				const store = startedStore();
				const token = selectPlace(store);

				store.update({ searchQuery, placeDetailsId: null });

				expect(store.getToken()).not.toBe(token);
			}
		);

		it("starts a new session after a rotation", () => {
			const store = startedStore();
			const firstToken = selectPlace(store);

			store.update({ searchQuery: "", placeDetailsId: null });
			const secondToken = store.getToken();
			store.update({ searchQuery: "M", placeDetailsId: null });
			store.update({ searchQuery: "Mu", placeDetailsId: null });

			expect(secondToken).not.toBe(firstToken);
			expect(store.getToken()).toBe(secondToken);

			store.update({ searchQuery: "Mu", placeDetailsId: "munich-id" });
			expect(store.getToken()).toBe(secondToken);

			store.update({ searchQuery: "Mu", placeDetailsId: null });
			expect(store.getToken()).not.toBe(secondToken);
		});

		it("rotates once per session end", () => {
			const store = startedStore();
			selectPlace(store);
			const listener = vi.fn();
			store.subscribe(listener);

			store.update({ searchQuery: "", placeDetailsId: null });
			store.update({ searchQuery: "", placeDetailsId: null });
			store.update({ searchQuery: "B", placeDetailsId: null });

			expect(listener).toHaveBeenCalledOnce();
		});
	});

	describe("subscribe", () => {
		it("notifies every listener with the new token", () => {
			const store = startedStore();
			const first = vi.fn();
			const second = vi.fn();
			store.subscribe(first);
			store.subscribe(second);
			selectPlace(store);

			store.update({ searchQuery: "", placeDetailsId: null });

			expect(first).toHaveBeenCalledExactlyOnceWith(store.getToken());
			expect(second).toHaveBeenCalledExactlyOnceWith(store.getToken());
		});

		it("stops notifying a listener after unsubscribe", () => {
			const store = startedStore();
			const listener = vi.fn();
			const unsubscribe = store.subscribe(listener);
			selectPlace(store);

			unsubscribe();
			store.update({ searchQuery: "", placeDetailsId: null });

			expect(listener).not.toHaveBeenCalled();
		});

		it("does not notify listeners when the token does not change", () => {
			const store = startedStore();
			const listener = vi.fn();
			store.subscribe(listener);

			store.update({ searchQuery: "Ber", placeDetailsId: null });
			selectPlace(store);

			expect(listener).not.toHaveBeenCalled();
		});
	});

	describe("token generation", () => {
		it("generates different tokens", () => {
			const store = startedStore();
			const tokens = new Set([store.getToken()]);

			for (let i = 0; i < 10; i += 1) {
				selectPlace(store);
				store.update({ searchQuery: "", placeDetailsId: null });
				tokens.add(store.getToken());
			}

			expect(tokens.size).toBe(11);
		});

		it.each([
			["crypto is not available", undefined],
			["crypto.randomUUID is not available", {}],
		])("generates a UUID v4 when %s", (_, crypto) => {
			vi.stubGlobal("crypto", crypto);
			const random = vi.spyOn(Math, "random");
			const store = createSessionTokenStore();

			store.start();

			expect(random).toHaveBeenCalled();
			expect(store.getToken()).toMatch(uuidV4);
		});

		it("keeps stores independent", () => {
			const first = startedStore();
			const second = startedStore();
			const secondToken = second.getToken();

			selectPlace(first);
			first.update({ searchQuery: "", placeDetailsId: null });

			expect(first.getToken()).not.toBe(secondToken);
			expect(second.getToken()).toBe(secondToken);
		});
	});
});
