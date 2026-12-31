import { PlacyError } from "../../shared/errors";
import { placePhoto } from "./get-place-photo";
import type { PlacePhoto, PlacePhotoResult, PlacePhotosFunction } from "./types";

const isAbortError = (reason: unknown): reason is PlacyError =>
	reason instanceof PlacyError && reason.kind === "abort";

const toPlacePhotoResult = (
	name: string,
	result: PromiseSettledResult<PlacePhoto>
): PlacePhotoResult =>
	result.status === "fulfilled"
		? { status: "fulfilled", name, value: result.value }
		: { status: "rejected", name, reason: result.reason };

const throwIfAborted = (
	signal: AbortSignal | undefined,
	settled: PromiseSettledResult<PlacePhoto>[]
) => {
	const aborted = settled.find(
		(result): result is PromiseRejectedResult =>
			result.status === "rejected" && isAbortError(result.reason)
	);
	if (!aborted) {
		return;
	}
	const allAborted = settled.every(
		(result) => result.status === "rejected" && isAbortError(result.reason)
	);
	if (signal?.aborted || allAborted) {
		throw aborted.reason;
	}
};

const placePhotos: PlacePhotosFunction = async (names, options) => {
	const settled = await Promise.allSettled(names.map((name) => placePhoto(name, options)));
	throwIfAborted(options.signal, settled);
	return names.flatMap((name, index) => {
		const result = settled[index];
		return result ? [toPlacePhotoResult(name, result)] : [];
	});
};

export { placePhotos };
