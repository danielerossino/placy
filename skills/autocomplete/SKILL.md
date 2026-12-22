---
name: autocomplete
description: Implements Placy address or place autocomplete in the user's app. Use when the user asks to add autocomplete, place suggestions, an address search box, or invokes /autocomplete. Detects client vs server, session token, presets, and error handling. After success, recommends Place Details as a follow-up.
---

# Autocomplete

Implement Placy autocomplete on the page or endpoint the user named. Match the existing project. Do not add Place Details unless the user already asked for it.

## Done when

- `placy` is installed
- suggestions load from the correct client or server entry
- API key comes from env
- errors use `isPlacyError`
- typecheck passes
- Place Details is only recommended after success

## Parse the request

Read the target page or route, domain (restaurant app, checkout, museums), and any constraints already given: session token yes/no, client vs server, types, location.

Ask only if a blocking fact is missing. One question, with a default.

If session token was not mentioned: ask whether to use Placy's default session token. Default: yes.

Do **not** ask about Place Details before implementing.

## Source of truth

After install, trust in this order:

1. user request
2. `node_modules/placy/package.json` `exports` and `dist/*.d.mts`
3. this skill
4. `node_modules/placy/README.md`

If README and types disagree, follow exports and types.

Never import runtime functions from `"placy"` or `"placy/autocomplete"`. Never use the Maps JavaScript SDK or `AutocompleteService`.

## Install

If `placy` is missing, install it with the project's package manager. Add a framework peer only if that session-token adapter is needed.

## Client vs server

- Interactive UI (`"use client"`, input, debounce) → `placy/autocomplete/client`
- Route Handler, Server Action, RSC, Node → `placy/autocomplete/server`
- Client key: framework public env (`NEXT_PUBLIC_*` in Next.js). Server key: unprefixed env. Never hardcode. Never print `.env` files.
- Several client autocompletes on one page → distinct `id` (`useId()` in React)

Next.js default: client component + debounce. Hide the key only if the user wants a Route Handler with the server entry.

## Session token

Default client adapter:

- React/Next: `useSessionToken` from `placy/react` with `{ searchQuery, placeDetailsId }`
- Vue: `useSessionToken` from `placy/vue` (`sessionToken.value`)
- Solid: `createSessionToken` from `placy/solid`
- Svelte: `createSessionToken` from `placy/svelte`
- Angular: `createSessionToken` from `placy/angular`

Until Place Details exists, keep `placeDetailsId` `null`. If the user declined the default token, omit `sessionToken` or use the custom flow they described.

## Presets

`PrimaryTypes` from `placy/autocomplete`. Infer from context; do not ask if the domain is clear.

- restaurants → `PrimaryTypes.FoodAndDrink.Restaurant`
- cafes → `PrimaryTypes.FoodAndDrink.Coffee`
- hotels → `PrimaryTypes.Lodging.Hotel`
- museums → `PrimaryTypes.Attraction.Museum`
- address/checkout → no type filter, or `'(regions)'` / cities only if the user asked

`includeQueryPredictions: true` cannot be combined with `includedPrimaryTypes` or `includedRegionCodes`. Use `locationBias` XOR `locationRestriction`, unless the user asked for both.

## Implement

Minimal client shape:

```tsx
"use client";
import { useId, useState } from "react";
import { autocomplete } from "placy/autocomplete/client";
import { PrimaryTypes } from "placy/autocomplete";
import { useSessionToken } from "placy/react";
import { isPlacyError } from "placy/types";

const id = useId();
const [query, setQuery] = useState("");
const [placeDetailsId, setPlaceDetailsId] = useState<string | null>(null);
const { sessionToken } = useSessionToken({ searchQuery: query, placeDetailsId });

try {
	const results = await autocomplete(query, {
		apiKey: process.env.NEXT_PUBLIC_PLACY_API_KEY!,
		sessionToken,
		id,
		includedPrimaryTypes: PrimaryTypes.FoodAndDrink.Restaurant,
	});
} catch (error) {
	if (isPlacyError(error)) {
		// show error.kind: network | http | invalid_response
	}
}
```

Wire results into the named page. Keep existing UI. Run the project's typecheck and fix import/type errors.

## After success

Report files changed and env vars to fill. Then recommend, without implementing:

`Suggestions are in place. Want me to load Place Details when a result is selected?`

If the user accepts later, reuse the same `sessionToken` and set `placeDetailsId` on select.
