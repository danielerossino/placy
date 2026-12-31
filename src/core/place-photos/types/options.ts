/**
 * At least one of `maxHeightPx` or `maxWidthPx` is required.
 * Both accept an integer between 1 and 4800.
 *
 * @see {@link https://developers.google.com/maps/documentation/places/web-service/place-photos|Place Photos (New)}
 */
type PlacePhotoSize =
	| {
			/**
			 * Maximum intended height of the image, in pixels.
			 * Google scales the photo to fit, keeping the original aspect ratio.
			 */
			maxHeightPx: number;
			/**
			 * Maximum intended width of the image, in pixels.
			 * Google scales the photo to fit, keeping the original aspect ratio.
			 */
			maxWidthPx?: number;
	  }
	| {
			/**
			 * Maximum intended width of the image, in pixels.
			 * Google scales the photo to fit, keeping the original aspect ratio.
			 */
			maxWidthPx: number;
			/**
			 * Maximum intended height of the image, in pixels.
			 * Google scales the photo to fit, keeping the original aspect ratio.
			 */
			maxHeightPx?: number;
	  };

type PlacePhotoOptions = PlacePhotoSize & {
	/** Google Maps Platform API key. */
	apiKey: string;
	/**
	 * Custom headers merged with the headers already set by the library.
	 * Custom values override matching keys, except `X-Goog-Api-Key`,
	 * which is always set by the library.
	 */
	headers?: HeadersInit;
};

/**
 * JSON body returned by Place Photos (New) when `skipHttpRedirect` is true.
 * `photoUri` is short-lived and can be used as an image `src`.
 *
 * @see {@link https://developers.google.com/maps/documentation/places/web-service/reference/rest/v1/places.photos/getMedia|places.photos.getMedia}
 */
type PlacePhoto = {
	/** Resource name of the photo media, in the form `places/{placeId}/photos/{photoResource}/media`. */
	name: string;
	/** Short-lived URI that can be used to render the photo. */
	photoUri: string;
};

type PlacePhotoFulfilled = {
	status: "fulfilled";
	/** Photo resource name passed to `placePhotos`. */
	name: string;
	value: PlacePhoto;
};

type PlacePhotoRejected = {
	status: "rejected";
	/** Photo resource name passed to `placePhotos`. */
	name: string;
	reason: unknown;
};

/** Outcome of one photo in a `placePhotos` call. */
type PlacePhotoResult = PlacePhotoFulfilled | PlacePhotoRejected;

type PlacePhotoFunction = (
	name: string,
	options: PlacePhotoOptions & { signal?: AbortSignal }
) => Promise<PlacePhoto>;

type PlacePhotosFunction = (
	names: readonly string[],
	options: PlacePhotoOptions & { signal?: AbortSignal }
) => Promise<PlacePhotoResult[]>;

export type {
	PlacePhoto,
	PlacePhotoFunction,
	PlacePhotoOptions,
	PlacePhotoResult,
	PlacePhotoSize,
	PlacePhotosFunction,
};
