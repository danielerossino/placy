---
name: place-photos
description: Implements Placy Place Photos in the user's app. Use when the user asks to load place photos, show a photo gallery, fetch a photoUri, or invokes /place-photos. Requests photos on the upstream place call, then loads media with placePhoto or placePhotos.
---

# Place Photos

Load photo URIs with `placePhoto` or `placePhotos` from `placy`. There is no debounced client version. This API accepts `apiKey` only.

## Done when

- `placy` is installed
- a photo `name` is available from Place Details, Nearby Search or Text Search
- that upstream call requested `photos` (`places.photos` for search)
- `apiKey` and at least one of `maxHeightPx` or `maxWidthPx` are passed
- the UI uses `photoUri` and shows author attributions from the `Photo` object
- errors use `instanceof PlacyError` and `error.kind`
- typecheck passes

## Parse the request

Read the target page, where the place comes from, and whether one photo or a gallery is needed.

Ask only for a blocking missing fact:

- no place id and no photo name, and none can be inferred → ask where the place comes from

Do not cache photo names. They expire. Always read them from a fresh place response.

## Source of truth

1. user request
2. `node_modules/placy/package.json` `exports` and `dist/index.d.mts`
3. this skill
4. `node_modules/placy/README.md`

If README and types disagree, follow exports and types.

## Install

If `placy` is missing, install it with the project's package manager.

API key from env. Browser / Next.js client: `NEXT_PUBLIC_PLACY_API_KEY`. Server: `PLACY_API_KEY`. Never hardcode. Never print `.env` files.

## Upstream photos

Place Photos needs `photos[].name` from an earlier Places call.

- Place Details → `fieldMask` must include `photos`
- Nearby Search or Text Search → `fieldMask` must include `photos` (sent as `places.photos`)

Keep the `Photo` objects: `authorAttributions`, `googleMapsUri` and `flagContentUri` are not returned by Place Photos.

## Size

Pass at least one of `maxHeightPx` or `maxWidthPx`. Integers from 1 to 4800. Match the rendered size: thumbnail around 400, gallery around 800–1600.

## Implement

```ts
import { PlacyError, placeDetails, placePhoto, placePhotos } from "placy";

try {
	const place = await placeDetails(placeId, {
		apiKey: process.env.PLACY_API_KEY!,
		languageCode: "en",
		sessionToken,
		fieldMask: ["id", "displayName", "photos"],
	});

	const names = place.photos?.map((photo) => photo.name) ?? [];
	const cover = names[0]
		? await placePhoto(names[0], { apiKey: process.env.PLACY_API_KEY!, maxWidthPx: 800 })
		: undefined;

	const gallery = await placePhotos(names, {
		apiKey: process.env.PLACY_API_KEY!,
		maxWidthPx: 400,
	});

	for (const result of gallery) {
		if (result.status === "fulfilled") {
			result.value.photoUri;
		}
	}

	cover?.photoUri;
} catch (error) {
	if (error instanceof PlacyError) {
		// error.kind: network | http | abort, error.status for http
	}
}
```

`placePhotos` returns settled results. A rejected item does not fail the others. Load photos on demand: Google may answer `429` if too many are requested at once.

On the server, call from a Route Handler, Server Action, or RSC with `process.env.PLACY_API_KEY`. Match existing files. Typecheck and fix errors.

Report files changed and env vars to fill: `NEXT_PUBLIC_PLACY_API_KEY` on the client, `PLACY_API_KEY` on the server.
