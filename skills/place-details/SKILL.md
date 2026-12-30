---
name: place-details
description: Implements Placy Place Details (getDetails) in the user's app. Use when the user asks to fetch place details, load a place by id, or invokes /place-details. Chooses fieldMask presets from context, reuses session tokens, and adds PlacyError handling.
---

# Place Details

Load one place with `placeDetails` from `placy`. There is no debounced client version.

## Done when

- `placy` is installed
- a `placeId` is available
- `apiKey`, `languageCode`, `sessionToken`, and `fieldMask` are passed
- the UI reads only fields present in the mask
- errors use `instanceof PlacyError` and `error.kind`
- typecheck passes

## Parse the request

Read the target page, `placeId` source (route param, selected suggestion, user input), domain, and any explicit fields. If no page is named, use the current page, or `/` when none is open.

Ask only for a blocking missing fact:

- no `placeId` and none can be inferred → ask where the id comes from. If the page can take user input, use a placeId field instead of asking
- session token not mentioned **and** the page has no token yet → ask whether to use Placy's default session token. Default: yes

If the page already has Placy autocomplete with `useSessionToken` / `createSessionToken`, reuse that token. Do not ask again. Do not create a second one. On select, set `placeId` and call `placeDetails` with the same `sessionToken`.

## Source of truth

1. user request
2. `node_modules/placy/package.json` `exports` and `dist/index.d.mts`
3. this skill
4. `node_modules/placy/README.md`

If README and types disagree, follow exports and types.

## Install

If `placy` is missing, install it with the project's package manager.

API key from env. Browser / Next.js client: `NEXT_PUBLIC_PLACY_API_KEY`. Server: `PLACY_API_KEY`. Never hardcode. Never print `.env` files.

## Field mask

`fieldMask` is required. It sets both payload and TypeScript shape. Prefer a preset name or `FieldPresets` from `placy`.

- user named fields → that list, e.g. `['id','displayName','rating']`
- address / checkout → `"address"`
- restaurant card → `"restaurant"`
- hotel → `"lodging"`
- gym → `"gym"`
- shop → `"retail"`
- clinic → `"health"`
- map pin → `"coordinates"` or `"place"`
- contact card → `"contact"`
- unclear → `"place"`

Do not read fields outside the mask. `languageCode` is required (`'en'` unless the app locale is known).

## Session token

`sessionToken` is required. Default React/Next: reuse the existing autocomplete token, or `useSessionToken({ query, placeId })` from `placy/react`. Details-only page: `query: null` and the known `placeId`. Other adapters: `placy/vue`, `placy/solid`, `placy/svelte`, `placy/angular`. If the user declined the default, use the custom token they described.

`useSessionToken` is a client hook. On the server, take `sessionToken` from the client or create one string for the request.

## Implement

```tsx
"use client";
import { PlacyError, placeDetails } from "placy";
import { useSessionToken } from "placy/react";

const { sessionToken } = useSessionToken({ query, placeId });

try {
	const place = await placeDetails(placeId, {
		apiKey: process.env.NEXT_PUBLIC_PLACY_API_KEY!,
		languageCode: "en",
		sessionToken,
		fieldMask, // from Field mask above; not always "restaurant"
	});
	place.displayName?.text;
} catch (error) {
	if (error instanceof PlacyError) {
		// error.kind: network | http | abort, error.status for http
	}
}
```

On the server, call `placeDetails` from a Route Handler, Server Action, or RSC with `process.env.PLACY_API_KEY`. Match existing files. Typecheck and fix errors.

Key hidden but client UI → proxy mode: on the client pass `endpoint` (e.g. `/api/places/details`) instead of `apiKey`; Placy sends `GET {endpoint}/{placeId}?languageCode=…&sessionToken=…&fieldMask=…`. Add a `GET` Route Handler at `/api/places/details/[placeId]` that reads `languageCode` and `sessionToken` from the query, calls `placeDetails` with a `fieldMask` fixed on the server (it decides billing) and `apiKey: process.env.PLACY_API_KEY!`, and returns the place as JSON. Errors: `{ error: { message } }` with a non-2xx status. In proxy mode only `PLACY_API_KEY` is needed.

Report files changed and env vars to fill: `NEXT_PUBLIC_PLACY_API_KEY` on the client, `PLACY_API_KEY` on the server.
