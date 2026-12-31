import { requestJson } from "../../shared/errors";
import { mergeHeaders } from "../../shared/headers";
import type { PlacePhoto, PlacePhotoFunction } from "./types";

const placesApiOrigin = "https://places.googleapis.com/v1";

const encodePhotoName = (name: string) => name.split("/").map(encodeURIComponent).join("/");

const placePhoto: PlacePhotoFunction = (name, options) => {
	const params = new URLSearchParams({ skipHttpRedirect: "true" });
	if (options.maxHeightPx !== undefined) {
		params.set("maxHeightPx", String(options.maxHeightPx));
	}
	if (options.maxWidthPx !== undefined) {
		params.set("maxWidthPx", String(options.maxWidthPx));
	}

	return requestJson<PlacePhoto>(`${placesApiOrigin}/${encodePhotoName(name)}/media?${params}`, {
		signal: options.signal,
		headers: mergeHeaders({ "X-Goog-Api-Key": options.apiKey }, options.headers),
	});
};

export { placePhoto };
