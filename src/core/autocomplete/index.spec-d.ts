import { describe, expectTypeOf, it } from "vitest";
import { PrimaryTypes } from "../../shared/place-types";
import { autocomplete as autocompleteServer } from ".";
import { autocomplete as autocompleteClient } from "./client";
import type {
	AutocompleteProxyBody,
	AutocompleteResponse,
	PlacePredictionResponse,
	QueryPredictionResponse,
} from "./types";

const baseOptions = { apiKey: "test-key" };
const circle = { circle: { center: { latitude: 52.52, longitude: 13.405 }, radius: 500 } };
const rectangle = {
	rectangle: {
		low: { latitude: 52.4, longitude: 13.3 },
		high: { latitude: 52.6, longitude: 13.5 },
	},
};

describe("autocomplete return type", () => {
	it("contains only place predictions without includeQueryPredictions", () => {
		const request = () => autocompleteServer("Berlin", baseOptions);

		expectTypeOf<Awaited<ReturnType<typeof request>>>().toEqualTypeOf<PlacePredictionResponse[]>();
	});

	it("contains only place predictions with includeQueryPredictions: false", () => {
		const request = () =>
			autocompleteServer("Berlin", { ...baseOptions, includeQueryPredictions: false });

		expectTypeOf<Awaited<ReturnType<typeof request>>>().toEqualTypeOf<PlacePredictionResponse[]>();
	});

	it("contains place and query predictions with includeQueryPredictions: true", () => {
		const request = () =>
			autocompleteServer("Berlin", { ...baseOptions, includeQueryPredictions: true });

		expectTypeOf<Awaited<ReturnType<typeof request>>>().toEqualTypeOf<AutocompleteResponse[]>();
	});

	it("contains place and query predictions when includeQueryPredictions is known only at runtime", () => {
		const request = (includeQueryPredictions: boolean) =>
			autocompleteServer("Berlin", { ...baseOptions, includeQueryPredictions });

		expectTypeOf<Awaited<ReturnType<typeof request>>>().toEqualTypeOf<AutocompleteResponse[]>();
	});

	it("narrows predictions by type", () => {
		const narrow = (prediction: AutocompleteResponse) => {
			if (prediction.type === "query") {
				expectTypeOf(prediction).toEqualTypeOf<QueryPredictionResponse>();
			} else {
				expectTypeOf(prediction).toEqualTypeOf<PlacePredictionResponse>();
			}
		};

		expectTypeOf(narrow).toBeFunction();
	});

	it("is the same for the client function", () => {
		const places = () => autocompleteClient("Berlin", baseOptions);
		const mixed = () =>
			autocompleteClient("Berlin", { ...baseOptions, includeQueryPredictions: true });

		expectTypeOf<Awaited<ReturnType<typeof places>>>().toEqualTypeOf<PlacePredictionResponse[]>();
		expectTypeOf<Awaited<ReturnType<typeof mixed>>>().toEqualTypeOf<AutocompleteResponse[]>();
	});

	it("exposes optional distanceMeters on place predictions", () => {
		expectTypeOf<PlacePredictionResponse["distanceMeters"]>().toEqualTypeOf<number | undefined>();
		expectTypeOf<QueryPredictionResponse>().not.toHaveProperty("distanceMeters");
	});
});

describe("autocomplete options", () => {
	it("rejects includedRegionCodes with includeQueryPredictions: true", () => {
		const options = {
			...baseOptions,
			includeQueryPredictions: true,
			includedRegionCodes: ["de"],
		} as const;
		// @ts-expect-error includedRegionCodes is not available with query predictions
		const request = () => autocompleteServer("Berlin", options);

		expectTypeOf(request).toBeFunction();
	});

	it("rejects includedPrimaryTypes with includeQueryPredictions: true", () => {
		const options = {
			...baseOptions,
			includeQueryPredictions: true,
			includedPrimaryTypes: ["museum"],
		} as const;
		// @ts-expect-error includedPrimaryTypes is not available with query predictions
		const request = () => autocompleteServer("Berlin", options);

		expectTypeOf(request).toBeFunction();
	});

	it("accepts either locationBias or locationRestriction, as circle or rectangle", () => {
		const requests = [
			() => autocompleteServer("Berlin", { ...baseOptions, locationBias: circle }),
			() => autocompleteServer("Berlin", { ...baseOptions, locationBias: rectangle }),
			() => autocompleteServer("Berlin", { ...baseOptions, locationRestriction: circle }),
			() => autocompleteServer("Berlin", { ...baseOptions, locationRestriction: rectangle }),
		];

		expectTypeOf(requests).toBeArray();
	});

	it("rejects locationBias and locationRestriction together", () => {
		const request = () =>
			// @ts-expect-error locationBias and locationRestriction are mutually exclusive
			autocompleteServer("Berlin", {
				...baseOptions,
				locationBias: circle,
				locationRestriction: rectangle,
			});

		expectTypeOf(request).toBeFunction();
	});

	it("rejects a location area with both circle and rectangle", () => {
		const request = () =>
			// @ts-expect-error a location area is either a circle or a rectangle
			autocompleteServer("Berlin", { ...baseOptions, locationBias: { ...circle, ...rectangle } });

		expectTypeOf(request).toBeFunction();
	});

	it("accepts from 1 to 15 includedRegionCodes", () => {
		const one = () => autocompleteServer("Berlin", { ...baseOptions, includedRegionCodes: ["de"] });
		const fifteen = () =>
			autocompleteServer("Berlin", {
				...baseOptions,
				includedRegionCodes: [
					"de",
					"it",
					"fr",
					"es",
					"pt",
					"nl",
					"be",
					"at",
					"ch",
					"pl",
					"cz",
					"dk",
					"se",
					"no",
					"fi",
				],
			});

		expectTypeOf(one).toBeFunction();
		expectTypeOf(fifteen).toBeFunction();
	});

	it("rejects empty includedRegionCodes", () => {
		const request = () =>
			autocompleteServer("Berlin", {
				...baseOptions,
				// @ts-expect-error at least one region code is required
				includedRegionCodes: [],
			});

		expectTypeOf(request).toBeFunction();
	});

	it("rejects more than 15 includedRegionCodes", () => {
		const request = () =>
			autocompleteServer("Berlin", {
				...baseOptions,
				includedRegionCodes: [
					"de",
					"it",
					"fr",
					"es",
					"pt",
					"nl",
					"be",
					"at",
					"ch",
					"pl",
					"cz",
					"dk",
					"se",
					"no",
					"fi",
					// @ts-expect-error at most 15 region codes are allowed
					"ie",
				],
			});

		expectTypeOf(request).toBeFunction();
	});

	it("accepts up to 5 includedPrimaryTypes, a type collection or a preset", () => {
		const types = () =>
			autocompleteServer("Berlin", {
				...baseOptions,
				includedPrimaryTypes: ["museum", "art_gallery", "park", "zoo", "aquarium"],
			});
		const collection = () =>
			autocompleteServer("Berlin", { ...baseOptions, includedPrimaryTypes: ["(cities)"] });
		const preset = () =>
			autocompleteServer("Berlin", {
				...baseOptions,
				includedPrimaryTypes: PrimaryTypes.Attraction.Museum,
			});

		expectTypeOf(types).toBeFunction();
		expectTypeOf(collection).toBeFunction();
		expectTypeOf(preset).toBeFunction();
	});

	it("rejects more than 5 includedPrimaryTypes", () => {
		const request = () =>
			autocompleteServer("Berlin", {
				...baseOptions,
				// @ts-expect-error at most 5 primary types are allowed
				includedPrimaryTypes: ["museum", "art_gallery", "park", "zoo", "aquarium", "library"],
			});

		expectTypeOf(request).toBeFunction();
	});

	it("rejects a type collection combined with other types", () => {
		const request = () =>
			autocompleteServer("Berlin", {
				...baseOptions,
				// @ts-expect-error a type collection must be the only entry
				includedPrimaryTypes: ["(cities)", "museum"],
			});

		expectTypeOf(request).toBeFunction();
	});

	it("accepts endpoint instead of apiKey, keeping the return type", () => {
		const places = () => autocompleteServer("Berlin", { endpoint: "/api/autocomplete" });
		const mixed = () =>
			autocompleteClient("Berlin", {
				endpoint: "/api/autocomplete",
				includeQueryPredictions: true,
			});

		expectTypeOf<Awaited<ReturnType<typeof places>>>().toEqualTypeOf<PlacePredictionResponse[]>();
		expectTypeOf<Awaited<ReturnType<typeof mixed>>>().toEqualTypeOf<AutocompleteResponse[]>();
	});

	it("rejects apiKey and endpoint together", () => {
		const request = () =>
			// @ts-expect-error apiKey and endpoint are mutually exclusive
			autocompleteServer("Berlin", { apiKey: "test-key", endpoint: "/api/autocomplete" });

		expectTypeOf(request).toBeFunction();
	});

	it("requires either apiKey or endpoint", () => {
		// @ts-expect-error apiKey or endpoint is required
		const request = () => autocompleteServer("Berlin", {});

		expectTypeOf(request).toBeFunction();
	});

	it("types the proxy body without the transport keys", () => {
		expectTypeOf<AutocompleteProxyBody["input"]>().toEqualTypeOf<string>();
		expectTypeOf<AutocompleteProxyBody["options"]>().not.toHaveProperty("apiKey");
		expectTypeOf<AutocompleteProxyBody["options"]>().not.toHaveProperty("endpoint");
		expectTypeOf<AutocompleteProxyBody["options"]>().not.toHaveProperty("headers");
		expectTypeOf<AutocompleteProxyBody["options"]>().not.toHaveProperty("debounceMs");
		expectTypeOf<AutocompleteProxyBody["options"]>().toHaveProperty("sessionToken");
	});

	it("accepts signal in the main function", () => {
		const { signal } = new AbortController();
		const places = () => autocompleteServer("Berlin", { ...baseOptions, signal });
		const mixed = () =>
			autocompleteServer("Berlin", { ...baseOptions, includeQueryPredictions: true, signal });

		expectTypeOf<Awaited<ReturnType<typeof places>>>().toEqualTypeOf<PlacePredictionResponse[]>();
		expectTypeOf<Awaited<ReturnType<typeof mixed>>>().toEqualTypeOf<AutocompleteResponse[]>();
	});

	it("rejects signal in the client function, which aborts through the debounce", () => {
		const { signal } = new AbortController();
		// @ts-expect-error the client function does not accept signal
		const request = () => autocompleteClient("Berlin", { ...baseOptions, signal });

		expectTypeOf(request).toBeFunction();
	});

	it("rejects invalid includedPrimaryTypes", () => {
		const request = () =>
			autocompleteServer("Berlin", {
				...baseOptions,
				// @ts-expect-error not-a-type is not a valid primary type
				includedPrimaryTypes: ["not-a-type"],
			});

		expectTypeOf(request).toBeFunction();
	});
});
