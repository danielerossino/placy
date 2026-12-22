---
name: text-search
description: Implements Placy Text Search in the user's app. Use when the user asks to search places by free text, add a places search page, paginate place results, or invokes /text-search. Detects client vs server, infers type and fieldMask presets, and adds PlacyError handling.
---

# Text Search

Find places from a free-text query with Placy. No session token.

## Done when

- `placy` is installed
- a query string is used
- `fieldMask` is set
- the correct client or server entry is used
- errors use `isPlacyError`
- typecheck passes

## Parse the request

Read the target page, query, domain, and filters (`openNow`, pagination).

Ask only if the query is missing and cannot be taken from an existing search input. Do not re-ask a query the user already gave.

## Source of truth

1. user request
2. `node_modules/placy/package.json` `exports` and text-search `.d.mts`
3. this skill
4. `node_modules/placy/README.md`

If README and types disagree, follow exports and types.

Never import the runtime function from `"placy"` or `"placy/text-search"`.

## Install

If `placy` is missing, install it with the project's package manager. API key from env. Client: public env. Server: unprefixed. Never hardcode. Never print `.env` files.

## Client vs server

- Interactive search page → `placy/text-search/client`
- Route Handler, Server Action, RSC, initial server load → `placy/text-search/server`
- Several client searches on one page → distinct `id`
- Client option is `debounceMs`, not `debounce`
- Next page on the client: `fetchTextSearch` from `placy/text-search/client`, or `debounceMs: 0`. Pass `pageToken: nextPageToken`. Keep the other options unchanged.

## Presets

`PlacePreset` from `placy/text-search`. `includedType` is **one** string, not an array. Use `strictTypeFiltering: true` only when results must match that type.

- restaurants → `includedType: "restaurant"`, `fieldMask: "restaurant"`
- cafes → `"cafe"` + `"contact"`
- hotels → `"hotel"` + `"lodging"`
- museums → `"museum"` + `"publicVenue"`
- unclear → `fieldMask: "place"` and no `includedType`

`locationBias` XOR `locationRestriction`. `locationRestriction` is a rectangle only.

## Implement

```ts
import { textSearch } from "placy/text-search/client";
import { isPlacyError } from "placy/types";

try {
	const { places, nextPageToken } = await textSearch(query, {
		apiKey: process.env.NEXT_PUBLIC_PLACY_API_KEY!,
		fieldMask: "publicVenue",
		includedType: "museum",
		strictTypeFiltering: true,
		id: "place-search",
	});
} catch (error) {
	if (isPlacyError(error)) {
		// error.kind: network | http | invalid_response
	}
}
```

Match the named page. Typecheck and fix errors. Report files changed and env vars to fill.
