---
name: nearby-search
description: Implements Placy Nearby Search in the user's app. Use when the user asks for nearby places, places near a point, map search within a radius, or invokes /nearby-search. Detects client vs server, infers type and fieldMask presets, and adds PlacyError handling.
---

# Nearby Search

Search places inside a circle with Placy. No session token.

## Done when

- `placy` is installed
- `locationRestriction.circle` has center + radius in meters
- `fieldMask` is set
- the correct entry (client or main) is used
- errors use `instanceof PlacyError` and `error.kind`
- typecheck passes

## Parse the request

Read the target page, domain, radius, and coordinates.

Ask only if blocking data is missing: center and/or radius. Do not invent a city. One question, with a default radius of 800 only if the user already gave a place or coordinates.

## Source of truth

1. user request
2. `node_modules/placy/package.json` `exports` and `dist/index.d.mts`
3. this skill
4. `node_modules/placy/README.md`

If README and types disagree, follow exports and types. Nearby does **not** require `includedPrimaryTypes`.

## Install

If `placy` is missing, install it with the project's package manager. API key from env. Client: public env. Server: unprefixed. Never hardcode. Never print `.env` files.

## Client vs server

- Map, filters, live UI → `nearbySearch` from `placy/client`
- Route Handler, Server Action, RSC, initial server load → `nearbySearch` from `placy`
- Several client searches on one page → distinct `id`
- Client option is `debounceMs`, not `debounce`
- Key hidden but client UI → proxy mode: client passes `endpoint` instead of `apiKey`; a `POST` Route Handler reads `NearbySearchProxyBody` (`{ options }`) and returns `nearbySearch({ ...options, fieldMask, apiKey })` as JSON. Fix `fieldMask` on the server (it decides billing), `apiKey` last, unprefixed env. Errors: `{ error: { message } }` with a non-2xx status.

## Presets

`FieldPresets` and `PrimaryTypes` from `placy`. `fieldMask` is required.

- restaurants → `includedPrimaryTypes: PrimaryTypes.FoodAndDrink.Restaurant`, `fieldMask: "restaurant"`
- cafes → `PrimaryTypes.FoodAndDrink.Coffee` + `"contact"` or `"restaurant"`
- hotels → `PrimaryTypes.Lodging.Hotel` + `"lodging"`
- museums → `PrimaryTypes.Attraction.Museum` + `"publicVenue"`
- map pins only → `fieldMask: "coordinates"` or `"place"`
- unclear → `fieldMask: "place"` and no type filter

## Implement

```ts
import { FieldPresets, PlacyError, PrimaryTypes } from "placy";
import { nearbySearch } from "placy/client";

try {
	const places = await nearbySearch({
		apiKey: process.env.NEXT_PUBLIC_PLACY_API_KEY!,
		fieldMask: FieldPresets.restaurant,
		includedPrimaryTypes: PrimaryTypes.FoodAndDrink.Restaurant,
		locationRestriction: {
			circle: { center: { latitude, longitude }, radius: 800 },
		},
		id: "map-nearby",
	});
} catch (error) {
	if (error instanceof PlacyError && error.kind !== "abort") {
		// error.kind: network | http, error.status for http
	}
}
```

Radius must be `> 0` and `<= 50000`. Match the named page. Typecheck and fix errors. Report files changed and env vars to fill.
