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
- the correct entry (client or main) is used
- errors use `instanceof PlacyError` and `error.kind`
- typecheck passes

## Parse the request

Read the target page, query, domain, and filters (`openNow`, pagination).

Ask only if the query is missing and cannot be taken from an existing search input. Do not re-ask a query the user already gave.

## Source of truth

1. user request
2. `node_modules/placy/package.json` `exports` and `dist/index.d.mts`
3. this skill
4. `node_modules/placy/README.md`

If README and types disagree, follow exports and types.

## Install

If `placy` is missing, install it with the project's package manager. API key from env. Client: public env. Server: unprefixed. Never hardcode. Never print `.env` files.

## Client vs server

- Interactive search page → `textSearch` from `placy/client`
- Route Handler, Server Action, RSC, initial server load → `textSearch` from `placy`
- Several client searches on one page → distinct `id`
- Client option is `debounceMs`, not `debounce`
- Next page on the client: `textSearch` from `placy` (no debounce), or `debounceMs: 0`. Pass `pageToken: nextPageToken`. Keep the other options unchanged.
- Key hidden but client UI → proxy mode: client passes `endpoint` instead of `apiKey`; a `POST` Route Handler reads `TextSearchProxyBody` (`{ query, options }`) and returns `textSearch(query, { ...options, fieldMask, apiKey })` as JSON. Fix `fieldMask` on the server (it decides billing), `apiKey` last, unprefixed env. Errors: `{ error: { message } }` with a non-2xx status.

## Presets

`FieldPresets` from `placy`. `includedType` is **one** string, not an array. Use `strictTypeFiltering: true` only when results must match that type.

- restaurants → `includedType: "restaurant"`, `fieldMask: "restaurant"`
- cafes → `"cafe"` + `"contact"`
- hotels → `"hotel"` + `"lodging"`
- museums → `"museum"` + `"publicVenue"`
- unclear → `fieldMask: "place"` and no `includedType`

`locationBias` XOR `locationRestriction`. `locationRestriction` is a rectangle only.

## Implement

```ts
import { PlacyError } from "placy";
import { textSearch } from "placy/client";

try {
	const { places, nextPageToken } = await textSearch(query, {
		apiKey: process.env.NEXT_PUBLIC_PLACY_API_KEY!,
		fieldMask: "publicVenue",
		includedType: "museum",
		strictTypeFiltering: true,
		id: "place-search",
	});
} catch (error) {
	if (error instanceof PlacyError && error.kind !== "abort") {
		// error.kind: network | http, error.status for http
	}
}
```

Match the named page. Typecheck and fix errors. Report files changed and env vars to fill.
