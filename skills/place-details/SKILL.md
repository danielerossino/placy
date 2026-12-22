---
name: place-details
description: Implements Placy Place Details (getDetails) in the user's app. Use when the user asks to fetch place details, load a place by id, or invokes /place-details. Chooses fieldMask presets from context, reuses session tokens, and adds PlacyError handling.
---

# Place Details

Load one place with `placeDetails` from `placy/place-details`. There is no client/server split.

## Done when

- `placy` is installed
- a `placeId` is available
- `apiKey`, `languageCode`, `sessionToken`, and `fieldMask` are passed
- the UI reads only fields present in the mask
- errors use `isPlacyError`
- typecheck passes

## Parse the request

Read the target page, `placeId` source (route param, selected suggestion, user input), domain, and any explicit fields. If no page is named, use the current page, or `/` when none is open.

Ask only for a blocking missing fact:

- no `placeId` and none can be inferred → ask where the id comes from. If the page can take user input, use a placeId field instead of asking
- session token not mentioned **and** the page has no token yet → ask whether to use Placy's default session token. Default: yes

If the page already has Placy autocomplete with `useSessionToken` / `createSessionToken`, reuse that token. Do not ask again. Do not create a second one. On select, set `placeDetailsId` and call `placeDetails` with the same `sessionToken`.

## Source of truth

1. user request
2. `node_modules/placy/package.json` `exports` and `dist/place-details.d.mts`
3. this skill
4. `node_modules/placy/README.md`

If README and types disagree, follow exports and types. Import runtime from `placy/place-details`, not `placy/placeDetails` or `"placy"`.

## Install

If `placy` is missing, install it with the project's package manager.

API key from env. Browser / Next.js client: `NEXT_PUBLIC_PLACY_API_KEY`. Server: `PLACY_API_KEY`. Never hardcode. Never print `.env` files.

## Field mask

`fieldMask` is required. It sets both payload and TypeScript shape. Prefer a preset name or `PlacePreset` from `placy/place-details`.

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

`sessionToken` is required. Default React/Next: reuse the existing autocomplete token, or `useSessionToken({ searchQuery, placeDetailsId })` from `placy/react`. Details-only page: `searchQuery: null` and the known `placeId`. Other adapters: `placy/vue`, `placy/solid`, `placy/svelte`, `placy/angular`. If the user declined the default, use the custom token they described.

`useSessionToken` is a client hook. On the server, take `sessionToken` from the client or create one string for the request.

## Implement

```tsx
"use client";
import { placeDetails } from "placy/place-details";
import { useSessionToken } from "placy/react";
import { isPlacyError } from "placy/types";

const { sessionToken } = useSessionToken({ searchQuery, placeDetailsId });

try {
	const place = await placeDetails(placeId, {
		apiKey: process.env.NEXT_PUBLIC_PLACY_API_KEY!,
		languageCode: "en",
		sessionToken,
		fieldMask, // from Field mask above; not always "restaurant"
	});
	place.displayName?.text;
} catch (error) {
	if (isPlacyError(error)) {
		// error.kind: network | http | invalid_response
	}
}
```

On the server, call `placeDetails` from a Route Handler, Server Action, or RSC with `process.env.PLACY_API_KEY`. Match existing files. Typecheck and fix errors.

Report files changed and env vars to fill: `NEXT_PUBLIC_PLACY_API_KEY` on the client, `PLACY_API_KEY` on the server.
