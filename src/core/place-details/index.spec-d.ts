import { describe, expectTypeOf, it } from "vitest";
import type { PlaceResource } from "../../shared/types";
import { placeDetails } from "./get-place-details";

const baseOptions = { apiKey: "test-key", languageCode: "en", sessionToken: "test-session-token" };

describe("placeDetails return type", () => {
	it("contains only the fields passed in the fieldMask array", () => {
		const request = () =>
			placeDetails("berlin-id", { ...baseOptions, fieldMask: ["id", "displayName", "rating"] });

		expectTypeOf<Awaited<ReturnType<typeof request>>>().toEqualTypeOf<{
			id: PlaceResource["id"];
			displayName: PlaceResource["displayName"];
			rating: PlaceResource["rating"];
		}>();

		expectTypeOf<Awaited<ReturnType<typeof request>>>().not.toExtend<{
			addresses: PlaceResource["addressComponents"];
		}>();
	});

	it("contains the fields of the preset passed as fieldMask", () => {
		const request = () => placeDetails("berlin-id", { ...baseOptions, fieldMask: "coordinates" });

		expectTypeOf<Awaited<ReturnType<typeof request>>>().toEqualTypeOf<{
			id: PlaceResource["id"];
			location: PlaceResource["location"];
			viewport: PlaceResource["viewport"];
		}>();

		expectTypeOf<Awaited<ReturnType<typeof request>>>().not.toExtend<{
			displayName: PlaceResource["displayName"];
		}>();
	});

	it("does not contain fields missing from the fieldMask", () => {
		const request = () => placeDetails("berlin-id", { ...baseOptions, fieldMask: ["id"] });

		expectTypeOf<Awaited<ReturnType<typeof request>>>().not.toHaveProperty("displayName");
		expectTypeOf<Awaited<ReturnType<typeof request>>>().not.toHaveProperty("rating");

		expectTypeOf<Awaited<ReturnType<typeof request>>>().toEqualTypeOf<{
			id: PlaceResource["id"];
		}>();
	});

	it("rejects routingSummaries that cannot be requested in placeDetails", () => {
		const request = () =>
			// @ts-expect-error routingSummaries is not a valid field mask entry
			placeDetails("berlin-id", { ...baseOptions, fieldMask: ["routingSummaries"] });

		expectTypeOf(request).toBeFunction();
	});

	it("rejects searchUri that cannot be requested in placeDetails", () => {
		const request = () =>
			// @ts-expect-error searchUri is not a valid field mask entry
			placeDetails("berlin-id", { ...baseOptions, fieldMask: ["searchUri"] });

		expectTypeOf(request).toBeFunction();
	});

	it("rejects darkIconBackgroundColor that cannot be requested in placeDetails", () => {
		const request = () =>
			// @ts-expect-error searchUri is not a valid field mask entry
			placeDetails("berlin-id", { ...baseOptions, fieldMask: ["darkIconBackgroundColor"] });

		expectTypeOf(request).toBeFunction();
	});
});

describe("placeDetails proxy mode", () => {
	const { apiKey: _, ...requestOptions } = baseOptions;

	it("accepts endpoint instead of apiKey, keeping the return type", () => {
		const request = () =>
			placeDetails("berlin-id", { ...requestOptions, endpoint: "/api/details", fieldMask: ["id"] });

		expectTypeOf<Awaited<ReturnType<typeof request>>>().toEqualTypeOf<{
			id: PlaceResource["id"];
		}>();
	});

	it("rejects apiKey and endpoint together", () => {
		const request = () =>
			// @ts-expect-error apiKey and endpoint are mutually exclusive
			placeDetails("berlin-id", { ...baseOptions, endpoint: "/api/details", fieldMask: ["id"] });

		expectTypeOf(request).toBeFunction();
	});

	it("requires either apiKey or endpoint", () => {
		// @ts-expect-error apiKey or endpoint is required
		const request = () => placeDetails("berlin-id", { ...requestOptions, fieldMask: ["id"] });

		expectTypeOf(request).toBeFunction();
	});
});
