import { describe, expectTypeOf, it } from "vitest";
import { placePhoto, placePhotos } from ".";
import type { PlacePhoto, PlacePhotoResult } from "./types";

const photoName = "places/berlin-id/photos/photo-resource";

describe("placePhoto types", () => {
	it("returns the photo media JSON", () => {
		const request = () => placePhoto(photoName, { apiKey: "test-key", maxWidthPx: 400 });

		expectTypeOf<Awaited<ReturnType<typeof request>>>().toEqualTypeOf<PlacePhoto>();
	});

	it("accepts maxHeightPx alone", () => {
		const request = () => placePhoto(photoName, { apiKey: "test-key", maxHeightPx: 400 });

		expectTypeOf(request).toBeFunction();
	});

	it("accepts both maxHeightPx and maxWidthPx", () => {
		const request = () =>
			placePhoto(photoName, { apiKey: "test-key", maxHeightPx: 400, maxWidthPx: 400 });

		expectTypeOf(request).toBeFunction();
	});

	it("requires at least one of maxHeightPx or maxWidthPx", () => {
		// @ts-expect-error maxHeightPx or maxWidthPx is required
		const request = () => placePhoto(photoName, { apiKey: "test-key" });

		expectTypeOf(request).toBeFunction();
	});

	it("requires apiKey", () => {
		// @ts-expect-error apiKey is required
		const request = () => placePhoto(photoName, { maxWidthPx: 400 });

		expectTypeOf(request).toBeFunction();
	});

	it("rejects endpoint", () => {
		const request = () =>
			placePhoto(photoName, {
				apiKey: "test-key",
				maxWidthPx: 400,
				// @ts-expect-error endpoint is not supported
				endpoint: "/api/places/photos",
			});

		expectTypeOf(request).toBeFunction();
	});

	it("accepts signal", () => {
		const { signal } = new AbortController();
		const request = () => placePhoto(photoName, { apiKey: "test-key", maxWidthPx: 400, signal });

		expectTypeOf<Awaited<ReturnType<typeof request>>>().toEqualTypeOf<PlacePhoto>();
	});
});

describe("placePhotos types", () => {
	it("returns one settled result per photo name", () => {
		const request = () => placePhotos([photoName], { apiKey: "test-key", maxHeightPx: 200 });

		expectTypeOf<Awaited<ReturnType<typeof request>>>().toEqualTypeOf<PlacePhotoResult[]>();
	});

	it("requires apiKey", () => {
		// @ts-expect-error apiKey is required
		const request = () => placePhotos([photoName], { maxWidthPx: 400 });

		expectTypeOf(request).toBeFunction();
	});

	it("requires at least one of maxHeightPx or maxWidthPx", () => {
		// @ts-expect-error maxHeightPx or maxWidthPx is required
		const request = () => placePhotos([photoName], { apiKey: "test-key" });

		expectTypeOf(request).toBeFunction();
	});

	it("rejects endpoint", () => {
		const request = () =>
			placePhotos([photoName], {
				apiKey: "test-key",
				maxWidthPx: 400,
				// @ts-expect-error endpoint is not supported
				endpoint: "/api/places/photos",
			});

		expectTypeOf(request).toBeFunction();
	});
});
