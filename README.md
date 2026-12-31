<p align="center">
	<img src="./assets/placy-logo.png" width="150px" align="center" alt="Placy logo">
	<h1 align="center">Placy</h1>
	<p align="center">
		A lightweight, zero-dependency TypeScript client for the Google Places API. Works in Node and
		the browser.
	</p>
</p>
<p align="center">
	<a href="https://github.com/danielerossino/placy/actions/workflows/ci.yaml"
		><img
			src="https://github.com/danielerossino/placy/actions/workflows/ci.yaml/badge.svg"
			alt="CI status"
		></a
	>
	<a href="https://opensource.org/licenses/MIT" rel="nofollow"
		><img src="https://img.shields.io/github/license/danielerossino/placy" alt="License"></a
	>
	<a href="https://www.npmjs.com/package/placy" rel="nofollow"
		><img src="https://img.shields.io/npm/dw/placy.svg" alt="npm"></a
	>
	<a href="https://github.com/danielerossino/placy/tags"
		><img alt="GitHub Tag" src="https://img.shields.io/github/v/tag/danielerossino/placy"></a
	>
</p>

## Features

- Zero external dependencies
- Tiny: `~10kb` core bundle gzipped (without presets)
- Strongly type-enforced interface
- Works in Node.js and all modern browsers
- Automatic SessionToken management
- SessionToken adapters for `React`, `Vue`, `Solid`, `Svelte` and `Angular`

## Table Of Contents

- [Installation](#installation)
- [Usage](#usage)
  - [Autocomplete](#autocomplete)
  - [Place Details](#place-details)
  - [Nearby Search](#nearby-search)
  - [Text Search](#text-search)
  - [Place Photos](#place-photos)
- [Proxy mode](#proxy-mode)
- [Errors](#errors)
- [SessionToken](#sessiontoken)
- [Skills](#skills)

## Installation

```sh
npm install placy
```

## Usage

### Autocomplete

Autocomplete returns place suggestions for a query

```ts
import { autocomplete } from "placy";

const results = await autocomplete("Centr", { apiKey, sessionToken });

console.log(results[0]?.text); // Central Park
```

The **client** entry adds debounce

```ts
import { autocomplete } from "placy/client";

const results = await autocomplete("Centr", {
	apiKey,
	sessionToken,
	debounceMs: 200, // set by default, you can omit
});
```

#### `includedPrimaryTypes`

That's the filter to decide what to search for. It's a type-narrowed array: only valid primary types are accepted, at most five, or a single collection such as `'(cities)'`.

```ts
await autocomplete("Louvre", {
	apiKey,
	includedPrimaryTypes: ["museum", "car_dealer"],
});
```

You can also use a `PrimaryTypes` preset. Each preset is a ready-made list of one to five types.

```ts
import { autocomplete, PrimaryTypes } from "placy";

await autocomplete("Louvre", {
	apiKey,
	includedPrimaryTypes: PrimaryTypes.Attraction.Museum,
	// -> ['museum', 'art_museum', 'history_museum', 'art_gallery', 'planetarium']
});
```

With `includeQueryPredictions: true`, you can have a similar experience to Google Maps

```ts
const results = await autocomplete("pizza near", {
	apiKey,
	includeQueryPredictions: true,
});

/* 
{
  placePredictions: [
   {
    type: "place",
    text: "Pizza & Chees",
    placeId: "xxxxxxxxx"
   },
   {
    type: "place",
    text: "Pizza Hut",
    placeId: "xxxxxxxxx"
   }
  ],
  queryPredictions: [
   { text: "pizza near me" },
   { text: "pizza in Milan" }
  ]
}
*/
```

### Place Details

`placeDetails` loads one place by id. `fieldMask` decides both the payload and the TypeScript shape of the response: only the requested fields exist on the result.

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
	// -> ['location', 'viewport']
});

console.log(place.location?.latitude); // Valid
console.log(place.postalCode); // Type Error: The fiels does not exists in the response
```

### Nearby Search

Nearby Search returns places given a location area.

```ts
import { nearbySearch } from "placy";

const places = await nearbySearch({
	apiKey,
	locationRestriction: {
		circle: { center: { latitude: 45.4642, longitude: 9.19 }, radius: 500 },
	},
	fieldMask: FieldPresets.restaurant
	includedPrimaryTypes: PrimaryTypes.FoodAndDrink.Pizza
});
```

NearbySearch requires both `fieldMask` and `locationRestriction`. It exposes also the client function with default debounce.

### Text Search

Text Search finds places from a free-text query. It comes with pagination

```ts
import { textSearch } from "placy";
const { places, nextPageToken } = await textSearch("museums in Berlin", {
	apiKey,
	fieldMask: FieldPresets.contact,
	openNow: true,
});
```

`textSearch` also exposes a client function with debounce.

### Place Photos

Place Photos loads the image URI for a photo returned by Place Details, Nearby Search or Text Search.

```ts
import { placeDetails, placePhoto } from "placy";

const place = await placeDetails(placeId, {
	apiKey,
	languageCode: "en",
	sessionToken,
	fieldMask: ["id", "photos"], // You need to pass `photos`, otherwise the field will be not returned
});

const photo = await placePhoto(place.photos.[0].name, {
	apiKey,
	maxWidthPx: 400,
	maxHeightPx: 400,
});

// { name: 'places/xxxxx....', photoUri: 'https.....' }
```

`placePhotos` loads several photos in parallel with `Promise.allSettled()`. Errors comes in PlacyError format. Check [error section](#errors) for more.

```ts
import { PlacyError, placePhotos } from "placy";

const results = await placePhotos(place.photos?.map((item) => item.name) ?? [], {
	apiKey,
	maxWidthPx: 800,
});

for (const result of results) {
	if (result.status === "fulfilled") {
		console.log(result.value.photoUri);
		continue;
	}

	if (result.reason instanceof PlacyError && result.reason.status === 429) {
		// error stuff
	}
}
```

## Proxy mode

`Autocomplete`, `Place Details`, `Nearby Search` and `Text Search` give you che chance to change the endpoint, instead of the Google default one. In this way you can send the request to a custom backend, having it type-safe also on that side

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

export async function POST(request: Request) {
	const { input, options } = (await request.json()) as AutocompleteProxyBody;

	// Do your own checks: Auth, rate-limiting, etc...

	if (typeof input !== "string" || input.length > 100) {
		return Response.json({ error: { message: "Invalid input" } }, { status: 400 });
	}

	try {
		const results = await autocomplete(input, { ...options, apiKey: process.env.PLACES_API_KEY! });
		return Response.json(results);
	} catch (error) {
		if (error instanceof PlacyError && error.kind === "http") {
			return Response.json({ error: { message: error.message } }, { status: error.status });
		}
		return Response.json({ error: { message: "Places request failed" } }, { status: 502 });
	}
}
```

Read more about proxy mode on the [docs page](https://placykit.vercel.app/docs/examples/client-to-server).

## Errors

Every failed request throws a `PlacyError`. `kind` tells what happened:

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

Placy ships a small client-side utility that covers this **basic** flow: it creates a token, keeps it stable during typing and selection, and rotates it when the session ends.

```tsx
const { sessionToken } = useSessionToken({ query, placeId });

const suggestions = await autocomplete('Louvr', { sessionToken, ... })
```

For a custom session lifecycle, you can skip the utility and manage the token yourself.

### Adapters

Placy ships adapters for `React/Preact/Next`, `Vue`, `Solid`, `Svelte` and `Angular`, so that you can use them in your favourite framework. Checkout the [docs](https://placykit.vercel.app/docs/usage/session-token) for more.

## Skills

Placy provides five Agent skills for integrating its features seamelessly in your codebase. Skills lives on [`skills/`](skills/).

```sh
npx skills add danielerossino/placy

# Or install a single skill
npx skills add danielerossino/placy --skill autocomplete
```

Then invoke:

- `/autocomplete` — place suggestions on a page or endpoint
- `/place-details` — load one place by id
- `/nearby-search` — places inside a circle
- `/text-search` — places from a free-text query
- `/place-photos` — photo URIs for that place

### Examples

```bash
/autocomplete on that page to suggest cofee shops in Ireland. Results in italian
```

```bash
/place-details i need place reviews for that shop
```

```bash
/nearby-search show restaurants within 1km of the user's location on the map
```

```bash
/text-search add a search page for "museums in Rome" with a load more button
```

```bash
/place-photos show photos for that restaurant. The first one with higher resolution, the other with base resolution
```
