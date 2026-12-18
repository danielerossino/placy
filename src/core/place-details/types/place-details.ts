/**
 * Fields accepted by the Place Details (New) `X-Goog-FieldMask` header.
 * The request is billed at the highest SKU among the requested fields.
 *
 * @see https://developers.google.com/maps/documentation/places/web-service/data-fields
 */
enum PlaceDetailsField {
	/** Pro */
	AccessibilityOptions = "accessibilityOptions",
	/** Essentials */
	AddressComponents = "addressComponents",
	/** Essentials */
	AddressDescriptor = "addressDescriptor",
	/** Essentials */
	AdrFormatAddress = "adrFormatAddress",
	/** Enterprise + Atmosphere */
	AllowsDogs = "allowsDogs",
	/** Essentials (IDs Only) */
	Attributions = "attributions",
	/** Pro */
	BusinessStatus = "businessStatus",
	/** Essentials (IDs Only) */
	ConsumerAlert = "consumerAlert",
	/** Pro */
	ContainingPlaces = "containingPlaces",
	/** Enterprise + Atmosphere */
	CurbsidePickup = "curbsidePickup",
	/** Enterprise */
	CurrentOpeningHours = "currentOpeningHours",
	/** Enterprise */
	CurrentSecondaryOpeningHours = "currentSecondaryOpeningHours",
	/** Enterprise + Atmosphere */
	Delivery = "delivery",
	/** Enterprise + Atmosphere */
	DineIn = "dineIn",
	/** Pro */
	DisplayName = "displayName",
	/** Enterprise + Atmosphere */
	EditorialSummary = "editorialSummary",
	/** Pro */
	Entrances = "entrances",
	/** Enterprise + Atmosphere */
	EvChargeAmenitySummary = "evChargeAmenitySummary",
	/** Enterprise + Atmosphere */
	EvChargeOptions = "evChargeOptions",
	/** Essentials */
	FormattedAddress = "formattedAddress",
	/** Enterprise + Atmosphere */
	FuelOptions = "fuelOptions",
	/** Enterprise + Atmosphere */
	GenerativeSummary = "generativeSummary",
	/** Enterprise + Atmosphere */
	GoodForChildren = "goodForChildren",
	/** Enterprise + Atmosphere */
	GoodForGroups = "goodForGroups",
	/** Enterprise + Atmosphere */
	GoodForWatchingSports = "goodForWatchingSports",
	/** Pro */
	GoogleMapsLinks = "googleMapsLinks",
	/** Pro */
	GoogleMapsTypeLabel = "googleMapsTypeLabel",
	/** Pro */
	GoogleMapsUri = "googleMapsUri",
	/** Pro */
	IconBackgroundColor = "iconBackgroundColor",
	/** Pro */
	IconMaskBaseUri = "iconMaskBaseUri",
	/** Enterprise */
	InternationalPhoneNumber = "internationalPhoneNumber",
	/** Enterprise + Atmosphere */
	LiveMusic = "liveMusic",
	/** Essentials */
	Location = "location",
	/** Enterprise + Atmosphere */
	MenuForChildren = "menuForChildren",
	/** Essentials (IDs Only) */
	MovedPlace = "movedPlace",
	/** Essentials (IDs Only) */
	MovedPlaceId = "movedPlaceId",
	/** Essentials (IDs Only) */
	Name = "name",
	/** Enterprise */
	NationalPhoneNumber = "nationalPhoneNumber",
	/** Pro */
	NavigationPoints = "navigationPoints",
	/** Enterprise + Atmosphere */
	NeighborhoodSummary = "neighborhoodSummary",
	/** Pro */
	OpeningDate = "openingDate",
	/** Enterprise + Atmosphere */
	OutdoorSeating = "outdoorSeating",
	/** Enterprise + Atmosphere */
	ParkingOptions = "parkingOptions",
	/** Enterprise + Atmosphere */
	PaymentOptions = "paymentOptions",
	/** Essentials (IDs Only) */
	Photos = "photos",
	/** Essentials (IDs Only) */
	Id = "id",
	/** Essentials */
	PlusCode = "plusCode",
	/** Essentials */
	PostalAddress = "postalAddress",
	/** Enterprise */
	PriceLevel = "priceLevel",
	/** Enterprise */
	PriceRange = "priceRange",
	/** Pro */
	PrimaryType = "primaryType",
	/** Pro */
	PrimaryTypeDisplayName = "primaryTypeDisplayName",
	/** Pro */
	PureServiceAreaBusiness = "pureServiceAreaBusiness",
	/** Enterprise */
	Rating = "rating",
	/** Enterprise */
	RegularOpeningHours = "regularOpeningHours",
	/** Enterprise */
	RegularSecondaryOpeningHours = "regularSecondaryOpeningHours",
	/** Enterprise + Atmosphere */
	Reservable = "reservable",
	/** Enterprise + Atmosphere */
	Restroom = "restroom",
	/** Enterprise + Atmosphere */
	Reviews = "reviews",
	/** Enterprise + Atmosphere */
	ReviewSummary = "reviewSummary",
	/** Enterprise + Atmosphere */
	RoutingSummaries = "routingSummaries",
	/** Enterprise + Atmosphere */
	ServesBeer = "servesBeer",
	/** Enterprise + Atmosphere */
	ServesBreakfast = "servesBreakfast",
	/** Enterprise + Atmosphere */
	ServesBrunch = "servesBrunch",
	/** Enterprise + Atmosphere */
	ServesCocktails = "servesCocktails",
	/** Enterprise + Atmosphere */
	ServesCoffee = "servesCoffee",
	/** Enterprise + Atmosphere */
	ServesDessert = "servesDessert",
	/** Enterprise + Atmosphere */
	ServesDinner = "servesDinner",
	/** Enterprise + Atmosphere */
	ServesLunch = "servesLunch",
	/** Enterprise + Atmosphere */
	ServesVegetarianFood = "servesVegetarianFood",
	/** Enterprise + Atmosphere */
	ServesWine = "servesWine",
	/** Essentials */
	ShortFormattedAddress = "shortFormattedAddress",
	/** Pro */
	SubDestinations = "subDestinations",
	/** Essentials */
	Types = "types",
	/** Enterprise + Atmosphere */
	Takeout = "takeout",
	/** Pro */
	TimeZone = "timeZone",
	/** Enterprise */
	TransitStation = "transitStation",
	/** Enterprise */
	UserRatingCount = "userRatingCount",
	/** Pro */
	UtcOffsetMinutes = "utcOffsetMinutes",
	/** Essentials */
	Viewport = "viewport",
	/** Enterprise */
	WebsiteUri = "websiteUri",
}

export { PlaceDetailsField };
