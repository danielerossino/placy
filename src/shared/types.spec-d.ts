import { expectTypeOf, test } from "vitest";
import type { PrimaryType } from "./place-types";
import type { MaskField } from "./types";

test("routingSummaries is not a valid primary type", () => {
	expectTypeOf<"routingSummaries">().not.toExtend<PrimaryType>();
});

test("searchUri and darkIconBackgroundColor are not included in the general PlaceFieldMask", () => {
	expectTypeOf<"searchUri">().not.toExtend<MaskField>();
	expectTypeOf<"darkIconBackgroundColor">().not.toExtend<MaskField>();
});
