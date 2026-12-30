import { describe, expectTypeOf, it } from "vitest";
import { PrimaryTypes } from "../../shared/place-types";
import type { PlaceResource } from "../../shared/types";
import { nearbySearch as nearbySearchServer } from ".";
import { nearbySearch as nearbySearchClient } from "./client";
import type { NearbySearchProxyBody } from "./types";

const baseOptions = {
	apiKey: "test-key",
	locationRestriction: { circle: { center: { latitude: 45.4642, longitude: 9.19 }, radius: 500 } },
};

describe("nearbySearch return type", () => {
	it("is an array of places with only the fields passed in the fieldMask array", () => {
		const request = () =>
			nearbySearchServer({ ...baseOptions, fieldMask: ["id", "displayName", "rating"] });

		expectTypeOf<Awaited<ReturnType<typeof request>>>().toEqualTypeOf<
			{
				id: PlaceResource["id"];
				displayName: PlaceResource["displayName"];
				rating: PlaceResource["rating"];
			}[]
		>();
	});

	it("is an array of places with the fields of the preset passed as fieldMask", () => {
		const request = () => nearbySearchServer({ ...baseOptions, fieldMask: "coordinates" });

		expectTypeOf<Awaited<ReturnType<typeof request>>>().toEqualTypeOf<
			{
				id: PlaceResource["id"];
				location: PlaceResource["location"];
				viewport: PlaceResource["viewport"];
			}[]
		>();
	});

	it("does not contain fields missing from the fieldMask", () => {
		const request = () => nearbySearchServer({ ...baseOptions, fieldMask: ["id"] });

		expectTypeOf<Awaited<ReturnType<typeof request>>[number]>().not.toHaveProperty("displayName");
		expectTypeOf<Awaited<ReturnType<typeof request>>[number]>().not.toHaveProperty("rating");
	});

	it("is the same for the client function", () => {
		const request = () =>
			nearbySearchClient({ ...baseOptions, fieldMask: ["id", "rating"], id: "type-test" });

		expectTypeOf<Awaited<ReturnType<typeof request>>>().toEqualTypeOf<
			{ id: PlaceResource["id"]; rating: PlaceResource["rating"] }[]
		>();
	});
});

describe("nearbySearch options", () => {
	it("rejects fields that cannot be requested", () => {
		const request = () =>
			// @ts-expect-error routingSummaries is not a valid field mask entry
			nearbySearchServer({ ...baseOptions, fieldMask: ["routingSummaries"] });

		expectTypeOf(request).toBeFunction();
	});

	it("rejects invalid place types", () => {
		const request = () =>
			nearbySearchServer({
				...baseOptions,
				fieldMask: ["id"],
				// @ts-expect-error not-a-type is not a valid place type
				includedTypes: ["not-a-type"],
			});

		expectTypeOf(request).toBeFunction();
	});

	it("rejects searchUri that can be requested only in textSearch", () => {
		const request = () =>
			// @ts-expect-error searchUri is not a valid field mask entry
			nearbySearchServer({ ...baseOptions, fieldMask: ["searchUri"] });

		expectTypeOf(request).toBeFunction();
	});

	it("rejects darkIconBackgroundColor that can be requested only in textSearch", () => {
		const request = () =>
			// @ts-expect-error darkIconBackgroundColor is not a valid field mask entry
			nearbySearchServer({ ...baseOptions, fieldMask: ["darkIconBackgroundColor"] });

		expectTypeOf(request).toBeFunction();
	});

	it("rejects a rectangle as locationRestriction", () => {
		const rectangle = {
			rectangle: {
				low: { latitude: 45.4, longitude: 9.1 },
				high: { latitude: 45.5, longitude: 9.3 },
			},
		};
		const options = {
			apiKey: "test-key",
			fieldMask: ["id"],
			locationRestriction: rectangle,
		} as const;
		// @ts-expect-error locationRestriction accepts only a circle
		const request = () => nearbySearchServer(options);

		expectTypeOf(request).toBeFunction();
	});

	it("accepts a primary types preset as type filter", () => {
		const request = () =>
			nearbySearchServer({
				...baseOptions,
				fieldMask: ["id"],
				includedTypes: PrimaryTypes.Attraction.Museum,
			});

		expectTypeOf(request).toBeFunction();
	});

	it("accepts only POPULARITY and DISTANCE as rankPreference", () => {
		const distance = () =>
			nearbySearchServer({ ...baseOptions, fieldMask: ["id"], rankPreference: "DISTANCE" });
		const relevance = () =>
			nearbySearchServer({
				...baseOptions,
				fieldMask: ["id"],
				// @ts-expect-error RELEVANCE is available only in textSearch
				rankPreference: "RELEVANCE",
			});

		expectTypeOf(distance).toBeFunction();
		expectTypeOf(relevance).toBeFunction();
	});
});

describe("nearbySearch proxy mode", () => {
	const { apiKey: _, ...requestOptions } = baseOptions;

	it("accepts endpoint instead of apiKey, keeping the return type", () => {
		const request = () =>
			nearbySearchClient({ ...requestOptions, endpoint: "/api/nearby-search", fieldMask: ["id"] });

		expectTypeOf<Awaited<ReturnType<typeof request>>>().toEqualTypeOf<
			{ id: PlaceResource["id"] }[]
		>();
	});

	it("rejects apiKey and endpoint together", () => {
		const request = () =>
			// @ts-expect-error apiKey and endpoint are mutually exclusive
			nearbySearchServer({ ...baseOptions, endpoint: "/api/nearby-search", fieldMask: ["id"] });

		expectTypeOf(request).toBeFunction();
	});

	it("types the proxy body without the transport keys", () => {
		expectTypeOf<NearbySearchProxyBody["options"]>().not.toHaveProperty("apiKey");
		expectTypeOf<NearbySearchProxyBody["options"]>().not.toHaveProperty("headers");
		expectTypeOf<NearbySearchProxyBody["options"]>().toHaveProperty("locationRestriction");
	});
});
