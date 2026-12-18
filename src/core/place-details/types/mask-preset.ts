import { PlaceDetailsField } from "./place-details";

/*
 * Presets are kept as readonly tuples of fields (never joined into a string)
 * so that their exact members can be used at type level to infer the shape of
 * the response. The `join(",")` happens only when the request is built.
 */

const coordinates = [
	PlaceDetailsField.Id,
	PlaceDetailsField.Location,
	PlaceDetailsField.Viewport,
] as const;

const address = [
	...coordinates,
	PlaceDetailsField.FormattedAddress,
	PlaceDetailsField.ShortFormattedAddress,
	PlaceDetailsField.AddressComponents,
	PlaceDetailsField.PostalAddress,
	PlaceDetailsField.PlusCode,
	PlaceDetailsField.Types,
] as const;

const place = [
	...address,
	PlaceDetailsField.DisplayName,
	PlaceDetailsField.PrimaryType,
	PlaceDetailsField.PrimaryTypeDisplayName,
	PlaceDetailsField.GoogleMapsTypeLabel,
	PlaceDetailsField.IconMaskBaseUri,
	PlaceDetailsField.IconBackgroundColor,
	PlaceDetailsField.BusinessStatus,
	PlaceDetailsField.GoogleMapsUri,
	PlaceDetailsField.Photos,
	PlaceDetailsField.UtcOffsetMinutes,
	PlaceDetailsField.TimeZone,
] as const;

const navigation = [
	PlaceDetailsField.Id,
	PlaceDetailsField.DisplayName,
	PlaceDetailsField.Location,
	PlaceDetailsField.PostalAddress,
	PlaceDetailsField.NavigationPoints,
	PlaceDetailsField.Entrances,
	PlaceDetailsField.AddressDescriptor,
	PlaceDetailsField.SubDestinations,
	PlaceDetailsField.GoogleMapsLinks,
] as const;

const contact = [
	...place,
	PlaceDetailsField.NationalPhoneNumber,
	PlaceDetailsField.InternationalPhoneNumber,
	PlaceDetailsField.WebsiteUri,
	PlaceDetailsField.RegularOpeningHours,
	PlaceDetailsField.CurrentOpeningHours,
	PlaceDetailsField.Rating,
	PlaceDetailsField.UserRatingCount,
] as const;

const secondaryOpeningHours = [
	PlaceDetailsField.RegularSecondaryOpeningHours,
	PlaceDetailsField.CurrentSecondaryOpeningHours,
] as const;

/**
 * Ready-made field masks for common use cases.
 * Each preset is a readonly tuple of {@link PlaceDetailsField}.
 */
export const PlaceDetailsPreset = {
	/** Coordinates information */
	coordinates,
	/** Adress information */
	address,
	/** Generic place information */
	place,
	/** Navigation information */
	navigation,
	/** Contact information */
	contact,
	restaurant: [
		...contact,
		PlaceDetailsField.PriceLevel,
		PlaceDetailsField.PriceRange,
		PlaceDetailsField.Reservable,
		PlaceDetailsField.DineIn,
		PlaceDetailsField.Takeout,
		PlaceDetailsField.Delivery,
		PlaceDetailsField.CurbsidePickup,
		PlaceDetailsField.OutdoorSeating,
		PlaceDetailsField.ServesBreakfast,
		PlaceDetailsField.ServesBrunch,
		PlaceDetailsField.ServesLunch,
		PlaceDetailsField.ServesDinner,
		PlaceDetailsField.ServesCoffee,
		PlaceDetailsField.ServesDessert,
		PlaceDetailsField.ServesBeer,
		PlaceDetailsField.ServesWine,
		PlaceDetailsField.ServesCocktails,
		PlaceDetailsField.ServesVegetarianFood,
		PlaceDetailsField.MenuForChildren,
		PlaceDetailsField.GoodForChildren,
		PlaceDetailsField.GoodForGroups,
		PlaceDetailsField.GoodForWatchingSports,
		PlaceDetailsField.LiveMusic,
		PlaceDetailsField.AllowsDogs,
		PlaceDetailsField.PaymentOptions,
		PlaceDetailsField.ParkingOptions,
		PlaceDetailsField.EditorialSummary,
		PlaceDetailsField.Reviews,
	],
	publicVenue: [
		...contact,
		...secondaryOpeningHours,
		PlaceDetailsField.EditorialSummary,
		PlaceDetailsField.AccessibilityOptions,
		PlaceDetailsField.Restroom,
		PlaceDetailsField.GoodForChildren,
		PlaceDetailsField.AllowsDogs,
		PlaceDetailsField.ParkingOptions,
		PlaceDetailsField.PaymentOptions,
		PlaceDetailsField.Entrances,
		PlaceDetailsField.ContainingPlaces,
		PlaceDetailsField.SubDestinations,
		PlaceDetailsField.Reviews,
	],
	gym: [
		...contact,
		...secondaryOpeningHours,
		PlaceDetailsField.AccessibilityOptions,
		PlaceDetailsField.ParkingOptions,
		PlaceDetailsField.PaymentOptions,
		PlaceDetailsField.Restroom,
		PlaceDetailsField.GoodForChildren,
		PlaceDetailsField.OpeningDate,
	],
	retail: [
		...contact,
		...secondaryOpeningHours,
		PlaceDetailsField.PriceLevel,
		PlaceDetailsField.PaymentOptions,
		PlaceDetailsField.ParkingOptions,
		PlaceDetailsField.AccessibilityOptions,
		PlaceDetailsField.CurbsidePickup,
		PlaceDetailsField.Delivery,
		PlaceDetailsField.ContainingPlaces,
		PlaceDetailsField.Restroom,
	],
	lodging: [
		...contact,
		PlaceDetailsField.PriceLevel,
		PlaceDetailsField.PriceRange,
		PlaceDetailsField.AllowsDogs,
		PlaceDetailsField.ParkingOptions,
		PlaceDetailsField.PaymentOptions,
		PlaceDetailsField.AccessibilityOptions,
		PlaceDetailsField.GoodForChildren,
		PlaceDetailsField.EditorialSummary,
		PlaceDetailsField.Reviews,
		PlaceDetailsField.Entrances,
	],
	health: [
		...contact,
		...secondaryOpeningHours,
		PlaceDetailsField.AccessibilityOptions,
		PlaceDetailsField.ParkingOptions,
		PlaceDetailsField.PaymentOptions,
	],
	fuel: [
		...contact,
		PlaceDetailsField.FuelOptions,
		PlaceDetailsField.EvChargeOptions,
		PlaceDetailsField.EvChargeAmenitySummary,
		PlaceDetailsField.PaymentOptions,
		PlaceDetailsField.Restroom,
		PlaceDetailsField.NavigationPoints,
	],
	transit: [
		...place,
		PlaceDetailsField.TransitStation,
		PlaceDetailsField.RegularOpeningHours,
		PlaceDetailsField.Entrances,
		PlaceDetailsField.NavigationPoints,
		PlaceDetailsField.AccessibilityOptions,
		PlaceDetailsField.Restroom,
		PlaceDetailsField.SubDestinations,
	],
	/** Reviews information for a specific place */
	reviews: [
		PlaceDetailsField.Id,
		PlaceDetailsField.DisplayName,
		PlaceDetailsField.Rating,
		PlaceDetailsField.UserRatingCount,
		PlaceDetailsField.Reviews,
		PlaceDetailsField.ReviewSummary,
		PlaceDetailsField.Photos,
		PlaceDetailsField.GoogleMapsLinks,
	],
	/** AI summary information for a specific place */
	aiSummary: [
		PlaceDetailsField.Id,
		PlaceDetailsField.DisplayName,
		PlaceDetailsField.GenerativeSummary,
		PlaceDetailsField.ReviewSummary,
		PlaceDetailsField.NeighborhoodSummary,
		PlaceDetailsField.EditorialSummary,
	],
} as const satisfies Record<string, readonly PlaceDetailsField[]>;

export type PlaceDetailsPresetName = keyof typeof PlaceDetailsPreset;
