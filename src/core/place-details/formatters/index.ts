import type {
	DayOpeningHours,
	OpeningInterval,
	PlaceDetailAddress,
	PlaceDetailContact,
	PlaceDetailCoordinates,
	PlaceDetailOpeningHours,
	PlaceDetailPostalAddress,
	PlaceDetailRestaurant,
	PlaceDetailReviews,
	PlaceWithFields,
} from "../types";
import { flagsToList, formatTime, getComponent, moneyToNumber } from "./helpers";

/**
 * Fields a formatter reads. `Req` are the ones it can't work without, `Opt`
 * only add detail. All of them are optional in the type, since Google omits
 * fields it has no data for even when requested.
 */
type Input<Req extends string, Opt extends string = never> = PlaceWithFields<Req | Opt>;

/*
 * Each formatter declares the minimum set of fields it needs, so it accepts
 * any response that contains them (e.g. both the `address` and `restaurant`
 * presets work with `formatToAddress`).
 */

// ---------------------------------------------------------------------------
// Coordinates
// ---------------------------------------------------------------------------

type CoordinatesInput = Input<"location", "viewport">;

/**
 * The place needs the maskFields:
 * - `location`
 * - `viewport`
 *
 * (or `PlaceDetailsPreset.coordinates` that includes both)
 *
 * Returns `undefined` when the place has no coordinates information.
 */
const formatToCoordinates = (place: CoordinatesInput): PlaceDetailCoordinates | undefined => {
	const { location, viewport } = place;
	if (!location) {
		return undefined;
	}

	return {
		lat: location.latitude,
		lng: location.longitude,
		bounds: viewport && {
			southwest: { lat: viewport.low.latitude, lng: viewport.low.longitude },
			northeast: { lat: viewport.high.latitude, lng: viewport.high.longitude },
		},
	};
};

// ---------------------------------------------------------------------------
// Address
// ---------------------------------------------------------------------------

type AddressInput = Input<"addressComponents", "formattedAddress" | "location">;

/**
 * The place needs the maskFields:
 * - `addressComponents`
 * - `formattedAddress`
 * - `location`
 *
 * (or `PlaceDetailsPreset.address` that includes all of them)
 *
 * Returns `undefined` when the place has no address information.
 */
const formatToAddress = (place: AddressInput): PlaceDetailAddress => {
	const components = place.addressComponents;

	return {
		formattedAddress: place.formattedAddress,
		streetNumber: getComponent(components, "street_number"),
		route: getComponent(components, "route"),
		// `postal_town` is used in the UK, level 3 for small Italian municipalities
		city: getComponent(components, ["locality", "postal_town", "administrative_area_level_3"]),
		province: getComponent(components, "administrative_area_level_2", "short"),
		region: getComponent(components, "administrative_area_level_1"),
		state: getComponent(components, "administrative_area_level_1", "short"),
		postalCode: getComponent(components, "postal_code"),
		country: getComponent(components, "country"),
		countryCode: getComponent(components, "country", "short"),
		location: formatToCoordinates({ location: place.location }),
		extraComponents: (components ?? []).flatMap((c) =>
			!c.types?.length && c.longText
				? [{ longText: c.longText, shortText: c.shortText || undefined }]
				: []
		),
	};
};

type PostalAddressInput = Input<"postalAddress">;

/**
 * The place needs the maskFields:
 * - `postalAddress`
 *
 * (or `PlaceDetailsPreset.address` that includes it)
 *
 * Returns `undefined` when the place has no postal address information.
 */
const formatToPostalAddress = (place: PostalAddressInput): PlaceDetailPostalAddress | undefined => {
	const address = place.postalAddress;
	if (!address) {
		return undefined;
	}

	return {
		recipients: address.recipients,
		organization: address.organization,
		addressLines: address.addressLines ?? [],
		sublocality: address.sublocality,
		city: address.locality,
		region: address.administrativeArea,
		postalCode: address.postalCode,
		countryCode: address.regionCode,
	};
};

// ---------------------------------------------------------------------------
// Contact
// ---------------------------------------------------------------------------

type ContactInput = Input<"nationalPhoneNumber" | "internationalPhoneNumber" | "websiteUri">;

/**
 * The place needs the maskFields:
 * - `nationalPhoneNumber`
 * - `internationalPhoneNumber`
 * - `websiteUri`
 *
 * (or `PlaceDetailsPreset.contact` that includes both)
 *
 * Returns `undefined` when the place has no contact information.
 */
const formatToContact = (place: ContactInput): PlaceDetailContact => ({
	phone: place.nationalPhoneNumber,
	internationalPhone: place.internationalPhoneNumber,
	website: place.websiteUri,
});

// ---------------------------------------------------------------------------
// Opening hours
// ---------------------------------------------------------------------------

type OpeningHoursInput = Input<"regularOpeningHours", "currentOpeningHours">;

const DAYS_IN_WEEK = 7;

/** `descriptions` starts from Monday, `days` from Sunday. */
const applyWeekdayDescriptions = (days: DayOpeningHours[], descriptions: string[]): void => {
	for (const [i, description] of descriptions.entries()) {
		const day = days[(i + 1) % DAYS_IN_WEEK];
		if (day) {
			day.description = description;
		}
	}
};

/**
 * The place needs the maskFields:
 * - `regularOpeningHours`
 * - `currentOpeningHours`
 *
 * (or `PlaceDetailsPreset.contact` that includes both)
 *
 * Returns `undefined` when the place has no opening hours information.
 */
const formatToOpeningHours = (place: OpeningHoursInput): PlaceDetailOpeningHours | undefined => {
	const current = place.currentOpeningHours;
	const hours = place.regularOpeningHours ?? current;
	if (!hours) {
		return undefined;
	}

	const periods = hours.periods ?? [];
	const days: DayOpeningHours[] = Array.from({ length: DAYS_IN_WEEK }, (_, day) => ({
		day,
		intervals: [],
	}));

	// Google represents 24/7 places as a single period with no `close`
	const alwaysOpen = periods.length === 1 && periods[0]?.close === undefined;

	if (alwaysOpen) {
		for (const day of days) {
			day.intervals.push({ open: "00:00", close: "24:00", closesNextDay: false });
		}
	} else {
		for (const { open, close } of periods) {
			if (!close) {
				continue;
			}
			const interval: OpeningInterval = {
				open: formatTime(open.hour, open.minute),
				close: formatTime(close.hour, close.minute),
				closesNextDay: close.day !== open.day,
			};
			days[open.day]?.intervals.push(interval);
		}
	}

	// `weekdayDescriptions` starts from Monday, `day` from Sunday
	const descriptions = hours.weekdayDescriptions;
	if (descriptions?.length === DAYS_IN_WEEK) {
		applyWeekdayDescriptions(days, descriptions);
	}

	return {
		isOpenNow: current?.openNow ?? hours.openNow,
		alwaysOpen,
		weekly: periods.length > 0 ? days : [],
	};
};

// ---------------------------------------------------------------------------
// Reviews
// ---------------------------------------------------------------------------

type ReviewsInput = Input<"reviews", "rating" | "userRatingCount" | "reviewSummary">;

/**
 * The place needs the maskFields:
 * - `reviews`
 * - `rating`
 * - `userRatingCount`
 * - `reviewSummary`
 *
 * (or `PlaceDetailsPreset.reviews` that includes all of them)
 *
 * Returns `undefined` when the place has no reviews information.
 */
const formatToReviews = (place: ReviewsInput): PlaceDetailReviews => ({
	rating: place.rating,
	count: place.userRatingCount,
	summary: place.reviewSummary?.text?.text,
	reviews: (place.reviews ?? []).map((review) => ({
		author: review.authorAttribution?.displayName,
		authorUrl: review.authorAttribution?.uri,
		authorPhotoUrl: review.authorAttribution?.photoUri,
		rating: review.rating,
		text: review.text?.text ?? review.originalText?.text,
		publishedAt: review.publishTime,
		relativeTime: review.relativePublishTimeDescription,
	})),
});

// ---------------------------------------------------------------------------
// Restaurant
// ---------------------------------------------------------------------------

type RestaurantInput = AddressInput &
	ContactInput &
	OpeningHoursInput &
	Input<
		| "id"
		| "displayName"
		| "primaryTypeDisplayName"
		| "rating"
		| "userRatingCount"
		| "priceLevel"
		| "priceRange"
		| "editorialSummary"
		| "reservable"
		| "dineIn"
		| "takeout"
		| "delivery"
		| "curbsidePickup"
		| "outdoorSeating"
		| "liveMusic"
		| "allowsDogs"
		| "menuForChildren"
		| "goodForChildren"
		| "goodForGroups"
		| "goodForWatchingSports"
		| "servesBreakfast"
		| "servesBrunch"
		| "servesLunch"
		| "servesDinner"
		| "servesCoffee"
		| "servesDessert"
		| "servesBeer"
		| "servesWine"
		| "servesCocktails"
		| "servesVegetarianFood"
		| "paymentOptions"
		| "parkingOptions"
	>;

const PRICE_LEVELS: Record<string, number> = {
	PRICE_LEVEL_FREE: 0,
	PRICE_LEVEL_INEXPENSIVE: 1,
	PRICE_LEVEL_MODERATE: 2,
	PRICE_LEVEL_EXPENSIVE: 3,
	PRICE_LEVEL_VERY_EXPENSIVE: 4,
};

/**
 * The place needs the maskFields:
 * - `id`
 * - `displayName`
 * - `primaryTypeDisplayName`
 * - `rating`
 * - `userRatingCount`
 * - `priceLevel`
 * - `priceRange`
 * - `editorialSummary`
 * - `reservable`
 * - `dineIn`
 * - `takeout`
 * - `delivery`
 * - `curbsidePickup`
 * - `outdoorSeating`
 * - `liveMusic`
 * - `allowsDogs`
 * - `menuForChildren`
 * - `goodForChildren`
 * - `goodForGroups`
 * - `goodForWatchingSports`
 * - `servesBreakfast`
 * - `servesBrunch`
 * - `servesLunch`
 * - `servesDinner`
 * - `servesCoffee`
 * - `servesDessert`
 * - `servesBeer`
 * - `servesWine`
 * - `servesCocktails`
 * - `servesVegetarianFood`
 * - `paymentOptions`
 * - `parkingOptions`
 *
 * (or `PlaceDetailsPreset.restaurant` that includes all of them)
 *
 * Returns `undefined` when the place has no restaurant information.
 */
const formatToRestaurant = (place: RestaurantInput): PlaceDetailRestaurant => {
	const { priceRange } = place;
	const currency = priceRange?.startPrice?.currencyCode ?? priceRange?.endPrice?.currencyCode;

	return {
		id: place.id,
		name: place.displayName?.text,
		category: place.primaryTypeDisplayName?.text,
		address: formatToAddress(place),
		contact: formatToContact(place),
		openingHours: formatToOpeningHours(place),
		rating: place.rating,
		ratingCount: place.userRatingCount,
		priceLevel: place.priceLevel ? PRICE_LEVELS[place.priceLevel] : undefined,
		priceRange: currency
			? {
					min: moneyToNumber(priceRange?.startPrice),
					max: moneyToNumber(priceRange?.endPrice),
					currency,
				}
			: undefined,
		serves: flagsToList(
			{
				breakfast: place.servesBreakfast,
				brunch: place.servesBrunch,
				lunch: place.servesLunch,
				dinner: place.servesDinner,
				coffee: place.servesCoffee,
				dessert: place.servesDessert,
				beer: place.servesBeer,
				wine: place.servesWine,
				cocktails: place.servesCocktails,
				vegetarian: place.servesVegetarianFood,
			},
			{
				breakfast: "breakfast",
				brunch: "brunch",
				lunch: "lunch",
				dinner: "dinner",
				coffee: "coffee",
				dessert: "dessert",
				beer: "beer",
				wine: "wine",
				cocktails: "cocktails",
				vegetarian: "vegetarian",
			}
		),
		services: flagsToList(
			{
				dineIn: place.dineIn,
				takeout: place.takeout,
				delivery: place.delivery,
				curbsidePickup: place.curbsidePickup,
				reservable: place.reservable,
			},
			{
				dineIn: "dineIn",
				takeout: "takeout",
				delivery: "delivery",
				curbsidePickup: "curbsidePickup",
				reservable: "reservable",
			}
		),
		goodFor: flagsToList(
			{
				children: place.goodForChildren,
				groups: place.goodForGroups,
				watchingSports: place.goodForWatchingSports,
			},
			{ children: "children", groups: "groups", watchingSports: "watchingSports" }
		),
		amenities: flagsToList(
			{
				outdoorSeating: place.outdoorSeating,
				liveMusic: place.liveMusic,
				dogsAllowed: place.allowsDogs,
				childrenMenu: place.menuForChildren,
			},
			{
				outdoorSeating: "outdoorSeating",
				liveMusic: "liveMusic",
				dogsAllowed: "dogsAllowed",
				childrenMenu: "childrenMenu",
			}
		),
		paymentOptions: flagsToList(place.paymentOptions, {
			acceptsCreditCards: "creditCards",
			acceptsDebitCards: "debitCards",
			acceptsCashOnly: "cashOnly",
			acceptsNfc: "nfc",
		}),
		parkingOptions: flagsToList(place.parkingOptions, {
			freeParkingLot: "freeLot",
			paidParkingLot: "paidLot",
			freeStreetParking: "freeStreet",
			paidStreetParking: "paidStreet",
			valetParking: "valet",
			freeGarageParking: "freeGarage",
			paidGarageParking: "paidGarage",
		}),
		summary: place.editorialSummary?.text,
	};
};

export {
	formatToAddress,
	formatToContact,
	formatToCoordinates,
	formatToOpeningHours,
	formatToPostalAddress,
	formatToRestaurant,
	formatToReviews,
};
