import { describe, expect, it } from "vitest";
import * as client from "./client";
import * as root from "./index";

describe("public entries", () => {
	it("placy exports the core API", () => {
		expect(new Set(Object.keys(root))).toEqual(
			new Set([
				"FieldPresets",
				"PlacyError",
				"PrimaryTypes",
				"autocomplete",
				"formatToAddress",
				"formatToContact",
				"formatToCoordinates",
				"formatToOpeningHours",
				"formatToPostalAddress",
				"formatToRestaurant",
				"formatToReviews",
				"nearbySearch",
				"placeDetails",
				"placePhoto",
				"placePhotos",
				"textSearch",
			])
		);
	});

	it("placy/client exports the debounced functions", () => {
		expect(new Set(Object.keys(client))).toEqual(
			new Set(["autocomplete", "nearbySearch", "textSearch"])
		);
	});
});
