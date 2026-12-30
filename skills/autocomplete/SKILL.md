---
name: autocomplete
description: Implements Placy address or place autocomplete in the user's app. Use when the user asks to add autocomplete, place suggestions, an address search box, or invokes /autocomplete. Detects client vs server, session token, presets, and error handling. After success, recommends Place Details as a follow-up.
---

# Autocomplete

Implement Placy autocomplete on the page or endpoint the user named. Match the existing project. Do not add Place Details unless the user already asked for it.

## Done when

- `placy` is installed
- suggestions load from the correct entry (client or main)
- API key comes from env
- errors use `instanceof PlacyError` and `error.kind`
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

Never use the Maps JavaScript SDK or `AutocompleteService`.

## Install

If `placy` is missing, install it with the project's package manager. Add a framework peer only if that session-token adapter is needed.

## Client vs server

- Interactive UI (`"use client"`, input, debounce) → `autocomplete` from `placy/client`
- Route Handler, Server Action, RSC, Node → `autocomplete` from `placy`
- Client key: framework public env (`NEXT_PUBLIC_*` in Next.js). Server key: unprefixed env. Never hardcode. Never print `.env` files.
- Several client autocompletes on one page → distinct `id` (`useId()` in React)

Next.js default: client component + debounce. Hide the key only if the user wants it on the server.

## Proxy mode (key on the server)

Use it when the user wants to hide the key but keep the client UI:

- client: `autocomplete` from `placy/client` with `endpoint` (e.g. `/api/places/autocomplete`) instead of `apiKey`. Never both
- server: `POST` Route Handler reads `AutocompleteProxyBody` (`{ input, options }`) and returns `Response.json(await autocomplete(input, { ...options, apiKey: process.env.PLACY_API_KEY! }))`. `apiKey` last. Validate `input`
- errors: respond `{ error: { message } }` with a non-2xx status; the client gets a `PlacyError` with `kind: "http"`
- key env: unprefixed only, no `NEXT_PUBLIC_*`

## Session token

Default client adapter:

- React/Next: `useSessionToken` from `placy/react` with `{ query, placeId }`
- Vue: `useSessionToken` from `placy/vue` (`sessionToken.value`)
- Solid: `createSessionToken` from `placy/solid`
- Svelte: `createSessionToken` from `placy/svelte`
- Angular: `createSessionToken` from `placy/angular`

Until Place Details exists, keep `placeId` `null`. If the user declined the default token, omit `sessionToken` or use the custom flow they described.

## Presets

`PrimaryTypes` from `placy`. Infer from context; do not ask if the domain is clear.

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
import { PlacyError, PrimaryTypes } from "placy";
import { autocomplete } from "placy/client";
import { useSessionToken } from "placy/react";

const id = useId();
const [query, setQuery] = useState("");
const [placeId, setPlaceId] = useState<string | null>(null);
const { sessionToken } = useSessionToken({ query, placeId });

try {
	const results = await autocomplete(query, {
		apiKey: process.env.NEXT_PUBLIC_PLACY_API_KEY!,
		sessionToken,
		id,
		includedPrimaryTypes: PrimaryTypes.FoodAndDrink.Restaurant,
	});
} catch (error) {
	if (error instanceof PlacyError && error.kind !== "abort") {
		// show error.message; error.kind: network | http, error.status for http
	}
}
```

Wire results into the named page. Keep existing UI. Run the project's typecheck and fix import/type errors.

## After success

Report files changed and env vars to fill. Then recommend, without implementing:

`Suggestions are in place. Want me to load Place Details when a result is selected?`

If the user accepts later, reuse the same `sessionToken` and set `placeId` on select.
