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
- the correct client or server entry is used
- errors use `isPlacyError`
- typecheck passes

## Parse the request

Read the target page, domain, radius, and coordinates.

Ask only if blocking data is missing: center and/or radius. Do not invent a city. One question, with a default radius of 800 only if the user already gave a place or coordinates.

## Source of truth

1. user request
2. `node_modules/placy/package.json` `exports` and nearby-search `.d.mts`
3. this skill
4. `node_modules/placy/README.md`

If README and types disagree, follow exports and types. Nearby does **not** require `includedPrimaryTypes`.

Never import the runtime function from `"placy"` or `"placy/nearby-search"`.

## Install

If `placy` is missing, install it with the project's package manager. API key from env. Client: public env. Server: unprefixed. Never hardcode. Never print `.env` files.

## Client vs server

- Map, filters, live UI → `placy/nearby-search/client`
- Route Handler, Server Action, RSC, initial server load → `placy/nearby-search/server`
- Several client searches on one page → distinct `id`
- Client option is `debounceMs`, not `debounce`

## Presets

`PlacePreset` from `placy/types`, `PrimaryTypes` from `placy/nearby-search`. `fieldMask` is required.

- restaurants → `includedPrimaryTypes: PrimaryTypes.FoodAndDrink.Restaurant`, `fieldMask: "restaurant"`
- cafes → `PrimaryTypes.FoodAndDrink.Coffee` + `"contact"` or `"restaurant"`
- hotels → `PrimaryTypes.Lodging.Hotel` + `"lodging"`
- museums → `PrimaryTypes.Attraction.Museum` + `"publicVenue"`
- map pins only → `fieldMask: "coordinates"` or `"place"`
- unclear → `fieldMask: "place"` and no type filter

## Implement

```ts
import { nearbySearch } from "placy/nearby-search/client";
import { PrimaryTypes } from "placy/nearby-search";
import { isPlacyError, PlacePreset } from "placy/types";

try {
	const places = await nearbySearch({
		apiKey: process.env.NEXT_PUBLIC_PLACY_API_KEY!,
		fieldMask: PlacePreset.restaurant,
		includedPrimaryTypes: PrimaryTypes.FoodAndDrink.Restaurant,
		locationRestriction: {
			circle: { center: { latitude, longitude }, radius: 800 },
		},
		id: "map-nearby",
	});
} catch (error) {
	if (isPlacyError(error)) {
		// error.kind: network | http | invalid_response
	}
}
```

Radius must be `> 0` and `<= 50000`. Match the named page. Typecheck and fix errors. Report files changed and env vars to fill.
