import { describe, expectTypeOf, it } from "vitest";
import type { PlaceResource } from "../../shared/types";
import { textSearch as textSearchServer } from ".";
import { textSearch as textSearchClient } from "./client";
import type { TextSearchProxyBody } from "./types";

const baseOptions = { apiKey: "test-key" };
const circle = { circle: { center: { latitude: 45.4642, longitude: 9.19 }, radius: 500 } };
const rectangle = {
	rectangle: {
		low: { latitude: 45.4, longitude: 9.1 },
		high: { latitude: 45.5, longitude: 9.3 },
	},
};

describe("textSearch return type", () => {
	it("contains places with only the fields passed in the fieldMask array", () => {
		const request = () =>
			textSearchServer("museums", { ...baseOptions, fieldMask: ["id", "displayName", "rating"] });

		expectTypeOf<Awaited<ReturnType<typeof request>>["places"]>().toEqualTypeOf<
			{
				id: PlaceResource["id"];
				displayName: PlaceResource["displayName"];
				rating: PlaceResource["rating"];
			}[]
		>();
	});

	it("contains places with the fields of the preset passed as fieldMask", () => {
		const request = () => textSearchServer("museums", { ...baseOptions, fieldMask: "coordinates" });

		expectTypeOf<Awaited<ReturnType<typeof request>>["places"]>().toEqualTypeOf<
			{
				id: PlaceResource["id"];
				location: PlaceResource["location"];
				viewport: PlaceResource["viewport"];
			}[]
		>();
	});

	it("does not contain fields missing from the fieldMask", () => {
		const request = () => textSearchServer("museums", { ...baseOptions, fieldMask: ["id"] });

		type Place = Awaited<ReturnType<typeof request>>["places"][number];
		expectTypeOf<Place>().not.toHaveProperty("displayName");
		expectTypeOf<Place>().not.toHaveProperty("rating");
	});

	it("contains the fields available only in text search", () => {
		const request = () =>
			textSearchServer("museums", {
				...baseOptions,
				fieldMask: ["id", "searchUri", "darkIconBackgroundColor"],
			});

		expectTypeOf<Awaited<ReturnType<typeof request>>["places"]>().toEqualTypeOf<
			{
				id: PlaceResource["id"];
				searchUri: string | undefined;
				darkIconBackgroundColor: string | undefined;
			}[]
		>();
	});

	it("has an optional nextPageToken", () => {
		const request = () => textSearchServer("museums", { ...baseOptions, fieldMask: ["id"] });

		expectTypeOf<Awaited<ReturnType<typeof request>>>()
			.toHaveProperty("nextPageToken")
			.toEqualTypeOf<string | undefined>();
	});

	it("is the same for the client function", () => {
		const request = () =>
			textSearchClient("museums", { ...baseOptions, fieldMask: ["id", "rating"], id: "type-test" });

		expectTypeOf<Awaited<ReturnType<typeof request>>>().toEqualTypeOf<{
			places: { id: PlaceResource["id"]; rating: PlaceResource["rating"] }[];
			nextPageToken?: string;
		}>();
	});
});

describe("textSearch options", () => {
	it("rejects fields that cannot be requested", () => {
		const request = () =>
			// @ts-expect-error routingSummaries is not a valid field mask entry
			textSearchServer("museums", { ...baseOptions, fieldMask: ["routingSummaries"] });

		expectTypeOf(request).toBeFunction();
	});

	it("accepts either locationBias or locationRestriction", () => {
		const withBias = () =>
			textSearchServer("museums", { ...baseOptions, fieldMask: ["id"], locationBias: circle });
		const withRestriction = () =>
			textSearchServer("museums", {
				...baseOptions,
				fieldMask: ["id"],
				locationRestriction: rectangle,
			});

		expectTypeOf(withBias).toBeFunction();
		expectTypeOf(withRestriction).toBeFunction();
	});

	it("rejects locationBias and locationRestriction together", () => {
		const request = () =>
			// @ts-expect-error locationBias and locationRestriction are mutually exclusive
			textSearchServer("museums", {
				...baseOptions,
				fieldMask: ["id"],
				locationBias: circle,
				locationRestriction: rectangle,
			});

		expectTypeOf(request).toBeFunction();
	});

	it("rejects a circle as locationRestriction", () => {
		const request = () =>
			textSearchServer("museums", {
				...baseOptions,
				fieldMask: ["id"],
				// @ts-expect-error locationRestriction accepts only a rectangle
				locationRestriction: circle,
			});

		expectTypeOf(request).toBeFunction();
	});

	it("accepts strictTypeFiltering with includedType", () => {
		const request = () =>
			textSearchServer("museums", {
				...baseOptions,
				fieldMask: ["id"],
				includedType: "museum",
				strictTypeFiltering: true,
			});

		expectTypeOf(request).toBeFunction();
	});

	it("rejects strictTypeFiltering without includedType", () => {
		const request = () =>
			// @ts-expect-error strictTypeFiltering requires includedType
			textSearchServer("museums", { ...baseOptions, fieldMask: ["id"], strictTypeFiltering: true });

		expectTypeOf(request).toBeFunction();
	});

	it("rejects an array as includedType", () => {
		const request = () =>
			textSearchServer("museums", {
				...baseOptions,
				fieldMask: ["id"],
				// @ts-expect-error includedType accepts a single type
				includedType: ["museum"],
			});

		expectTypeOf(request).toBeFunction();
	});

	it("rejects invalid place types as includedType", () => {
		const request = () =>
			textSearchServer("museums", {
				...baseOptions,
				fieldMask: ["id"],
				// @ts-expect-error not-a-type is not a valid place type
				includedType: "not-a-type",
			});

		expectTypeOf(request).toBeFunction();
	});

	it("rejects PRICE_LEVEL_FREE and PRICE_LEVEL_UNSPECIFIED as priceLevels", () => {
		const free = () =>
			textSearchServer("museums", {
				...baseOptions,
				fieldMask: ["id"],
				// @ts-expect-error PRICE_LEVEL_FREE is not a valid filter
				priceLevels: ["PRICE_LEVEL_FREE"],
			});
		const unspecified = () =>
			textSearchServer("museums", {
				...baseOptions,
				fieldMask: ["id"],
				// @ts-expect-error PRICE_LEVEL_UNSPECIFIED is not a valid filter
				priceLevels: ["PRICE_LEVEL_UNSPECIFIED"],
			});

		expectTypeOf(free).toBeFunction();
		expectTypeOf(unspecified).toBeFunction();
	});
});

describe("textSearch proxy mode", () => {
	it("accepts endpoint instead of apiKey, keeping the return type", () => {
		const request = () =>
			textSearchClient("museums", { endpoint: "/api/text-search", fieldMask: ["id", "rating"] });

		expectTypeOf<Awaited<ReturnType<typeof request>>["places"]>().toEqualTypeOf<
			{ id: PlaceResource["id"]; rating: PlaceResource["rating"] }[]
		>();
	});

	it("rejects apiKey and endpoint together", () => {
		const request = () =>
			// @ts-expect-error apiKey and endpoint are mutually exclusive
			textSearchServer("museums", {
				...baseOptions,
				endpoint: "/api/text-search",
				fieldMask: ["id"],
			});

		expectTypeOf(request).toBeFunction();
	});

	it("types the proxy body without the transport keys", () => {
		expectTypeOf<TextSearchProxyBody["query"]>().toEqualTypeOf<string>();
		expectTypeOf<TextSearchProxyBody["options"]>().not.toHaveProperty("apiKey");
		expectTypeOf<TextSearchProxyBody["options"]>().not.toHaveProperty("headers");
		expectTypeOf<TextSearchProxyBody["options"]>().not.toHaveProperty("id");
		expectTypeOf<TextSearchProxyBody<readonly ["id"]>["options"]["fieldMask"]>().toEqualTypeOf<
			readonly ["id"]
		>();
	});
});
