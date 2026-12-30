<p align="center">
	<img src="./assets/placy-logo.png" width="150px" align="center" alt="Placy logo">
	<h1 align="center">Placy</h1>
	<p align="center">Zero deps & Type-Safe Google Places API Library, made for Devs and Agents.</p>
</p>

# Placy

Zero deps & Type-Safe Google Places API Library, made for Devs and Agents.

## What is Placy?

Placy is a TypeScript-first Google Places API Library for the Node Ecosystem. It exposes `Autocomplete`, `Place Details`, `Nearby Search` and `Text Search`, with narrowed types in input and strongly typed results.

```ts
import { autocomplete, FieldPresets, placeDetails, PrimaryTypes } from "placy";
import { useSessionToken } from "placy/react";

const { sessionToken } = useSessionToken({ query, placeId });

const result = await autocomplete("Centr", {
	apiKey,
	sessionToken,
	includedPrimaryTypes: PrimaryTypes.Attraction.CityPark,
});

console.log(results[0]?.text); // Central Park

const place = await placeDetails(results[0].placeId, {
	apiKey,
	sessionToken,
	fieldMask: FieldPresets.coordinates, // Response is narrowed based on the preset
});
/* 
place = {
  id: 'xxxxxxx'
  location: { latitude: 12.434; longitude: 232.24 }
  viewport: {
    low: { latitude: 234.23; longitude: 563 }
    high: { latitude: 376; longitude: 894.4 }
  }
}
*/

place.location.latitude; // ✅ Valid
place.route.primaryAddress; // ❌ TypeError: Cannot read property of undefined
```

## Features

- Zero external dependencies
- Automatic SessionToken management
- SessionToken adapters for `React`, `Vue`, `Solid`, `Svelte` and `Angular`
- Works in Node.js and all modern browsers
- Tiny: `~10kb` core bundle gzipped (without presets)
- Strongly type-enforced interface

## Table Of Contents

- [Installation](#installation)
- [Usage](#usage)
  - [Autocomplete](#autocomplete)
  - [Place Details](#place-details)
  - [Nearby Search](#nearby-search)
  - [Text Search](#text-search)
- [Proxy mode](#proxy-mode)
- [Errors](#errors)
- [SessionToken](#sessiontoken)
- [Skills](#skills)

## Installation

Via terminal

```sh
npm install placy
```

## Usage

### Autocomplete

Autocomplete returns place suggestions for a query. Start from the **main** entry: it sends the request immediately and works in Node.js, on the server, and in the browser when you want to skip debounce.

```ts
import { autocomplete } from "placy";

const results = await autocomplete("Centr", { apiKey, sessionToken });

console.log(results[0]?.text); // Central Park
console.log(results[0]?.placeId);
```

The **client** entry adds debounce. Rapid calls replace the pending request; every pending promise resolves with the latest result. Use `id` when several autocompletes run on the same page.

```ts
import { autocomplete } from "placy/client";

const results = await autocomplete("Centr", {
	apiKey,
	sessionToken,
	debounceMs: 200, // default
	id: "search-box",
});
```

Use the main entry on the client when each keystroke (or each programmatic call) should hit the API right away.

#### `includedPrimaryTypes`

Pass types by hand. The array is type-narrowed: only valid primary types are accepted, at most five, or a single collection such as `'(cities)'`.

```ts
await autocomplete("Louvre", {
	apiKey,
	includedPrimaryTypes: ["museum", "art_gallery"],
});
```

Or use a `PrimaryTypes` preset. Each preset is a ready-made list of one to five types.

```ts
import { autocomplete, PrimaryTypes } from "placy";

await autocomplete("Louvre", {
	apiKey,
	includedPrimaryTypes: PrimaryTypes.Attraction.Museum,
});
```

With `includeQueryPredictions: true`, localize results with `locationBias` and narrow each item with `type`:

```ts
const results = await autocomplete("pizza near me", {
	apiKey,
	includeQueryPredictions: true,
});

for (const item of results) {
	if (item.type === "place") console.log(item.placeId);
	else console.log(item.text);
}
```

### Place Details

`placeDetails` loads one place by id. `fieldMask` decides both the payload and the TypeScript shape of the response: only the requested fields exist on the result.

Pass the fields yourself. The array is type-narrowed to valid Place Details fields.

```ts
import { placeDetails } from "placy";

const place = await placeDetails(placeId, {
	apiKey,
	languageCode: "en",
	sessionToken,
	fieldMask: ["id", "displayName", "rating"],
});

console.log(place.displayName?.text);
// place.location.latitude // Type error: Cannot read property of undefined
```

Or use one of the `FieldPresets`. The preset types the response with that custom set of fields.

```ts
import { FieldPresets, placeDetails } from "placy";

const place = await placeDetails(placeId, {
	apiKey,
	languageCode: "en",
	sessionToken,
	fieldMask: FieldPresets.coordinates,
});

console.log(place.location?.latitude);
```

You can also pass the preset name as a string: `fieldMask: 'coordinates'`.

### Nearby Search

Nearby Search returns places given a location area.

```ts
import { nearbySearch } from "placy";
import { nearbySearch } from "placy/client";

const places = await nearbySearch({
	apiKey,
	fieldMask: ["id", "displayName", "location"],
	locationRestriction: {
		circle: { center: { latitude: 45.4642, longitude: 9.19 }, radius: 500 },
	},
});

// Client function with debounce
const places = await nearbySearch({
	apiKey,
	fieldMask: "place",
	locationRestriction: {
		circle: { center: { latitude: 45.4642, longitude: 9.19 }, radius: 500 },
	},
	debounceMs: 200, // default
	id: "map-nearby",
});
```

NearbySearch requires both `fieldMask` and `locationRestriction`.

```ts
import { nearbySearch, FieldPresets, PrimaryTypes } from "placy";

const places = await nearbySearch({
	apiKey,
	locationRestriction: {
		circle: { center: { latitude: 45.4642, longitude: 9.19 }, radius: 800 },
	},
	fieldMask: FieldPresets.restaurant, // Fields to be returned in the response
	includedPrimaryTypes: PrimaryTypes.FoodAndDrink.Pizza, // What to search for in the request
});

console.log(places[0]?.displayName?.text);
```

`includedTypes`, `excludedTypes`, `includedPrimaryTypes` and `excludedPrimaryTypes` accept Table A place types, including `PrimaryTypes` presets.

### Text Search

Text Search finds places from a free-text query. It has pagination by default from the Google API

```ts
import { textSearch } from "placy";
import { textSearch } from "placy/client";

const { places, nextPageToken } = await textSearch("museums in Berlin", {
	apiKey,
	fieldMask: ["id", "displayName", "formattedAddress"],
});

// Client function with debounce
const { places, nextPageToken } = await textSearch("museums in Berlin", {
	apiKey,
	fieldMask: ["id", "displayName", "formattedAddress"],
	debounceMs: 200, // default
});
```

`fieldMask` works like Place Details and Nearby Search: a typed field list, or one of the `FieldPresets`.

```ts
import { FieldPresets, textSearch } from "placy";

const { places } = await textSearch("coffee", {
	apiKey,
	fieldMask: FieldPresets.contact,
	includedType: "cafe",
	strictTypeFiltering: true,
	openNow: true,
});
```

## Proxy mode

You can pass `endpoint` instead of `apiKey`, to send the request to your own server. The function becomes basically a native fetch, but typed. So that the API key stays on the server.

```ts
import { autocomplete } from "placy/client";

const results = await autocomplete(query, {
	endpoint: "/api/places/autocomplete",
	sessionToken,
	languageCode: "en", // Eg. user language
	includedRegionCodes: ["de", "it"], // Eg. user selected regions
});
```

```ts
// app/api/places/autocomplete/route.ts (Next.js)
import { type AutocompleteProxyBody, autocomplete, PlacyError } from "placy";

const toErrorResponse = (error: unknown) => {
	if (error instanceof PlacyError && error.kind === "http") {
		return Response.json({ error: { message: error.message } }, { status: error.status });
	}
	return Response.json({ error: { message: "Places request failed" } }, { status: 502 });
};

export async function POST(request: Request) {
	// Your own checks first: authentication, rate limiting, input validation, etc...
	const { input, options } = (await request.json()) as AutocompleteProxyBody;
	if (typeof input !== "string" || input.length > 100) {
		return Response.json({ error: { message: "Invalid input" } }, { status: 400 });
	}

	try {
		const results = await autocomplete(input, { ...options, apiKey: process.env.PLACES_API_KEY! });
		return Response.json(results);
	} catch (error) {
		return toErrorResponse(error);
	}
}
```

Checkout how proxy mode works at the [docs page](https://placykit.vercel.app/docs/examples/client-to-server).

## Errors

Every failed request throws a `PlacyError`. Its `kind` tells what happened:

- `http`: the server answered with an error status. `status` holds the HTTP code and `body` the response body (the parsed JSON, or the raw text). `message` comes from the Google error, or from your server in [proxy mode](#proxy-mode), when there is one.
- `network`: no usable response, because the request failed or the response body was not valid JSON. The original error is in `cause`.
- `abort`: the request was cancelled through `signal`, including `AbortSignal.timeout()`. The original abort reason is in `cause`.

```ts
import { PlacyError, textSearch } from "placy";

try {
	await textSearch("museums in Berlin", { apiKey, fieldMask: ["id", "displayName"], signal });
} catch (error) {
	if (!(error instanceof PlacyError)) throw error;
	if (error.kind === "abort") return;
	if (error.kind === "http" && error.status === 403) {
		// invalid or restricted API key
	}
}
```

Aborts are not native `AbortError`s: check `error.kind === "abort"` instead of `error.name === "AbortError"`. When several copies of Placy are bundled, `error.name === "PlacyError"` works where `instanceof` does not.

## SessionToken

Google bills Autocomplete as a session when the same token is sent on the following Place Details request. A session starts with a new token, stays on that token while the user types and selects a place, and ends when the selection is cleared or the query changes after a selection.

Placy ships a small client-side utility that covers this **basic** flow: it creates a token, keeps it stable during typing and selection, and rotates it when the session ends. Pass `query` and `placeId`; read `sessionToken` and send it to Autocomplete and Place Details.

```tsx
const { sessionToken } = useSessionToken({ query, placeId });

const suggestions = await autocomplete('Louvr', { sessionToken, ... })
```

For a custom session lifecycle, you can skip the utility and manage the token yourself.

### Adapters

Each adapter binds the same store to a framework.

**React** (`placy/react`)

```tsx
import { useSessionToken } from "placy/react";

const { sessionToken } = useSessionToken({ query, placeId });
```

**Vue** (`placy/vue`)

```ts
import { useSessionToken } from "placy/vue";

const { sessionToken } = useSessionToken({ query, placeId });
// sessionToken.value
```

**Solid** (`placy/solid`)

```ts
import { createSessionToken } from "placy/solid";

const sessionToken = createSessionToken(() => ({
	query: query(),
	placeId: placeId(),
}));
// sessionToken()
```

**Svelte** (`placy/svelte`)

```ts
import { createSessionToken } from "placy/svelte";

const session = createSessionToken(() => ({ query, placeId }));
// session.sessionToken
```

**Angular** (`placy/angular`) - Returns a readonly signal.

```ts
import { createSessionToken } from "placy/angular";

sessionToken = createSessionToken(() => ({
	query: this.query(),
	placeId: this.placeId(),
}));
// this.sessionToken()
```

## Skills

Placy provides four Agent skills for integrating its features seamelessly in your codebase. Skills lives on [`skills/`](skills/).

```sh
npx skills add danielerossino/placy

# Or to install a single skill
npx skills add danielerossino/placy --skill autocomplete
```

Then invoke:

- `/autocomplete` — place suggestions on a page or endpoint
- `/place-details` — load one place by id
- `/nearby-search` — places inside a circle
- `/text-search` — places from a free-text query

Each skill installs `placy` if needed, picks the client or main entry, and follows the installed package types.

### Examples

```bash
/autocomplete on that page to suggest cofee shops in Ireland 
```

```bash
/place-details i need only place reviews 
```

```bash
/nearby-search show restaurants within 1km of the user's location on the map
```

```bash
/text-search add a search page for "museums in Rome" with a load more button
```
