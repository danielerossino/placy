/**
 * Type collections for Autocomplete `includedPrimaryTypes`.
 * A collection must be the only value in the array.
 *
 * @see https://developers.google.com/maps/documentation/places/web-service/place-types#table-c
 */
export type PlaceTypeCollection = "(regions)" | "(cities)";

/**
 * Primary place types accepted by Autocomplete `includedPrimaryTypes`
 * Up to five may be combined.
 *
 * @see https://developers.google.com/maps/documentation/places/web-service/place-types
 */
export type PrimaryType =
	| "car_dealer"
	| "car_rental"
	| "car_repair"
	| "car_wash"
	| "ebike_charging_station"
	| "electric_vehicle_charging_station"
	| "gas_station"
	| "parking"
	| "parking_garage"
	| "parking_lot"
	| "rest_stop"
	| "tire_shop"
	| "truck_dealer"
	| "business_center"
	| "corporate_office"
	| "coworking_space"
	| "farm"
	| "manufacturer"
	| "ranch"
	| "supplier"
	| "television_studio"
	| "art_gallery"
	| "art_museum"
	| "art_studio"
	| "auditorium"
	| "castle"
	| "cultural_landmark"
	| "fountain"
	| "historical_place"
	| "history_museum"
	| "monument"
	| "museum"
	| "performing_arts_theater"
	| "sculpture"
	| "academic_department"
	| "educational_institution"
	| "library"
	| "preschool"
	| "primary_school"
	| "research_institute"
	| "school"
	| "secondary_school"
	| "university"
	| "adventure_sports_center"
	| "amphitheatre"
	| "amusement_center"
	| "amusement_park"
	| "aquarium"
	| "banquet_hall"
	| "barbecue_area"
	| "botanical_garden"
	| "bowling_alley"
	| "casino"
	| "childrens_camp"
	| "city_park"
	| "comedy_club"
	| "community_center"
	| "concert_hall"
	| "convention_center"
	| "cultural_center"
	| "cycling_park"
	| "dance_hall"
	| "dog_park"
	| "event_venue"
	| "ferris_wheel"
	| "garden"
	| "go_karting_venue"
	| "hiking_area"
	| "historical_landmark"
	| "indoor_playground"
	| "internet_cafe"
	| "karaoke"
	| "live_music_venue"
	| "marina"
	| "miniature_golf_course"
	| "movie_rental"
	| "movie_theater"
	| "national_park"
	| "night_club"
	| "observation_deck"
	| "off_roading_area"
	| "opera_house"
	| "paintball_center"
	| "park"
	| "philharmonic_hall"
	| "picnic_ground"
	| "planetarium"
	| "plaza"
	| "roller_coaster"
	| "skateboard_park"
	| "state_park"
	| "tourist_attraction"
	| "video_arcade"
	| "vineyard"
	| "visitor_center"
	| "water_park"
	| "wedding_venue"
	| "wildlife_park"
	| "wildlife_refuge"
	| "zoo"
	| "public_bath"
	| "public_bathroom"
	| "stable"
	| "accounting"
	| "atm"
	| "bank"
	| "acai_shop"
	| "afghani_restaurant"
	| "african_restaurant"
	| "american_restaurant"
	| "argentinian_restaurant"
	| "asian_fusion_restaurant"
	| "asian_restaurant"
	| "australian_restaurant"
	| "austrian_restaurant"
	| "bagel_shop"
	| "bakery"
	| "bangladeshi_restaurant"
	| "bar"
	| "bar_and_grill"
	| "barbecue_restaurant"
	| "basque_restaurant"
	| "bavarian_restaurant"
	| "beer_garden"
	| "belgian_restaurant"
	| "bistro"
	| "brazilian_restaurant"
	| "breakfast_restaurant"
	| "brewery"
	| "brewpub"
	| "british_restaurant"
	| "brunch_restaurant"
	| "buffet_restaurant"
	| "burmese_restaurant"
	| "burrito_restaurant"
	| "cafe"
	| "cafeteria"
	| "cajun_restaurant"
	| "cake_shop"
	| "californian_restaurant"
	| "cambodian_restaurant"
	| "candy_store"
	| "cantonese_restaurant"
	| "caribbean_restaurant"
	| "cat_cafe"
	| "chicken_restaurant"
	| "chicken_wings_restaurant"
	| "chilean_restaurant"
	| "chinese_noodle_restaurant"
	| "chinese_restaurant"
	| "chocolate_factory"
	| "chocolate_shop"
	| "cocktail_bar"
	| "coffee_roastery"
	| "coffee_shop"
	| "coffee_stand"
	| "colombian_restaurant"
	| "confectionery"
	| "croatian_restaurant"
	| "cuban_restaurant"
	| "czech_restaurant"
	| "danish_restaurant"
	| "deli"
	| "dessert_restaurant"
	| "dessert_shop"
	| "dim_sum_restaurant"
	| "diner"
	| "dog_cafe"
	| "donut_shop"
	| "dumpling_restaurant"
	| "dutch_restaurant"
	| "eastern_european_restaurant"
	| "ethiopian_restaurant"
	| "european_restaurant"
	| "falafel_restaurant"
	| "family_restaurant"
	| "fast_food_restaurant"
	| "filipino_restaurant"
	| "fine_dining_restaurant"
	| "fish_and_chips_restaurant"
	| "fondue_restaurant"
	| "food_court"
	| "french_restaurant"
	| "fusion_restaurant"
	| "gastropub"
	| "german_restaurant"
	| "greek_restaurant"
	| "gyro_restaurant"
	| "halal_restaurant"
	| "hamburger_restaurant"
	| "hawaiian_restaurant"
	| "hookah_bar"
	| "hot_dog_restaurant"
	| "hot_dog_stand"
	| "hot_pot_restaurant"
	| "hungarian_restaurant"
	| "ice_cream_shop"
	| "indian_restaurant"
	| "indonesian_restaurant"
	| "irish_pub"
	| "irish_restaurant"
	| "israeli_restaurant"
	| "italian_restaurant"
	| "japanese_curry_restaurant"
	| "japanese_izakaya_restaurant"
	| "japanese_restaurant"
	| "juice_shop"
	| "kebab_shop"
	| "korean_barbecue_restaurant"
	| "korean_restaurant"
	| "latin_american_restaurant"
	| "lebanese_restaurant"
	| "lounge_bar"
	| "malaysian_restaurant"
	| "meal_delivery"
	| "meal_takeaway"
	| "mediterranean_restaurant"
	| "mexican_restaurant"
	| "middle_eastern_restaurant"
	| "mongolian_barbecue_restaurant"
	| "moroccan_restaurant"
	| "noodle_shop"
	| "north_indian_restaurant"
	| "oyster_bar_restaurant"
	| "pakistani_restaurant"
	| "pastry_shop"
	| "persian_restaurant"
	| "peruvian_restaurant"
	| "pizza_delivery"
	| "pizza_restaurant"
	| "polish_restaurant"
	| "portuguese_restaurant"
	| "pub"
	| "ramen_restaurant"
	| "restaurant"
	| "romanian_restaurant"
	| "russian_restaurant"
	| "salad_shop"
	| "sandwich_shop"
	| "scandinavian_restaurant"
	| "seafood_restaurant"
	| "shawarma_restaurant"
	| "snack_bar"
	| "soul_food_restaurant"
	| "soup_restaurant"
	| "south_american_restaurant"
	| "south_indian_restaurant"
	| "southwestern_us_restaurant"
	| "spanish_restaurant"
	| "sports_bar"
	| "sri_lankan_restaurant"
	| "steak_house"
	| "sushi_restaurant"
	| "swiss_restaurant"
	| "taco_restaurant"
	| "taiwanese_restaurant"
	| "tapas_restaurant"
	| "tea_house"
	| "tex_mex_restaurant"
	| "thai_restaurant"
	| "tibetan_restaurant"
	| "tonkatsu_restaurant"
	| "turkish_restaurant"
	| "ukrainian_restaurant"
	| "vegan_restaurant"
	| "vegetarian_restaurant"
	| "vietnamese_restaurant"
	| "western_restaurant"
	| "wine_bar"
	| "winery"
	| "yakiniku_restaurant"
	| "yakitori_restaurant"
	| "administrative_area_level_1"
	| "administrative_area_level_2"
	| "country"
	| "locality"
	| "postal_code"
	| "school_district"
	| "city_hall"
	| "courthouse"
	| "embassy"
	| "fire_station"
	| "government_office"
	| "local_government_office"
	| "neighborhood_police_station"
	| "police"
	| "post_office"
	| "chiropractor"
	| "dental_clinic"
	| "dentist"
	| "doctor"
	| "drugstore"
	| "general_hospital"
	| "hospital"
	| "massage"
	| "massage_spa"
	| "medical_center"
	| "medical_clinic"
	| "medical_lab"
	| "pharmacy"
	| "physiotherapist"
	| "sauna"
	| "skin_care_clinic"
	| "spa"
	| "tanning_studio"
	| "wellness_center"
	| "yoga_studio"
	| "apartment_building"
	| "apartment_complex"
	| "condominium_complex"
	| "housing_complex"
	| "bed_and_breakfast"
	| "budget_japanese_inn"
	| "campground"
	| "camping_cabin"
	| "cottage"
	| "extended_stay_hotel"
	| "farmstay"
	| "guest_house"
	| "hostel"
	| "hotel"
	| "inn"
	| "japanese_inn"
	| "lodging"
	| "mobile_home_park"
	| "motel"
	| "private_guest_room"
	| "resort_hotel"
	| "rv_park"
	| "beach"
	| "island"
	| "lake"
	| "mountain_peak"
	| "nature_preserve"
	| "river"
	| "scenic_spot"
	| "woods"
	| "buddhist_temple"
	| "church"
	| "hindu_temple"
	| "mosque"
	| "shinto_shrine"
	| "synagogue"
	| "aircraft_rental_service"
	| "association_or_organization"
	| "astrologer"
	| "barber_shop"
	| "beautician"
	| "beauty_salon"
	| "body_art_service"
	| "catering_service"
	| "cemetery"
	| "chauffeur_service"
	| "child_care_agency"
	| "consultant"
	| "courier_service"
	| "electrician"
	| "employment_agency"
	| "florist"
	| "food_delivery"
	| "foot_care"
	| "funeral_home"
	| "hair_care"
	| "hair_salon"
	| "insurance_agency"
	| "laundry"
	| "lawyer"
	| "locksmith"
	| "makeup_artist"
	| "marketing_consultant"
	| "moving_company"
	| "nail_salon"
	| "non_profit_organization"
	| "painter"
	| "pet_boarding_service"
	| "pet_care"
	| "plumber"
	| "psychic"
	| "real_estate_agency"
	| "roofing_contractor"
	| "service"
	| "shipping_service"
	| "storage"
	| "summer_camp_organizer"
	| "tailor"
	| "telecommunications_service_provider"
	| "tour_agency"
	| "tourist_information_center"
	| "travel_agency"
	| "veterinary_care"
	| "asian_grocery_store"
	| "auto_parts_store"
	| "bicycle_store"
	| "book_store"
	| "building_materials_store"
	| "butcher_shop"
	| "cell_phone_store"
	| "clothing_store"
	| "convenience_store"
	| "cosmetics_store"
	| "department_store"
	| "discount_store"
	| "discount_supermarket"
	| "electronics_store"
	| "farmers_market"
	| "flea_market"
	| "food_store"
	| "furniture_store"
	| "garden_center"
	| "general_store"
	| "gift_shop"
	| "grocery_store"
	| "hardware_store"
	| "health_food_store"
	| "home_goods_store"
	| "home_improvement_store"
	| "hypermarket"
	| "jewelry_store"
	| "liquor_store"
	| "market"
	| "pet_store"
	| "shoe_store"
	| "shopping_mall"
	| "sporting_goods_store"
	| "sportswear_store"
	| "store"
	| "supermarket"
	| "tea_store"
	| "thrift_store"
	| "toy_store"
	| "warehouse_store"
	| "wholesaler"
	| "womens_clothing_store"
	| "arena"
	| "athletic_field"
	| "fishing_charter"
	| "fishing_pier"
	| "fishing_pond"
	| "fitness_center"
	| "golf_course"
	| "gym"
	| "ice_skating_rink"
	| "indoor_golf_course"
	| "playground"
	| "race_course"
	| "ski_resort"
	| "sports_activity_location"
	| "sports_club"
	| "sports_coaching"
	| "sports_complex"
	| "sports_school"
	| "stadium"
	| "swimming_pool"
	| "tennis_court"
	| "airport"
	| "airstrip"
	| "bike_sharing_station"
	| "bridge"
	| "bus_station"
	| "bus_stop"
	| "ferry_service"
	| "ferry_terminal"
	| "heliport"
	| "international_airport"
	| "light_rail_station"
	| "park_and_ride"
	| "subway_station"
	| "taxi_service"
	| "taxi_stand"
	| "toll_station"
	| "train_station"
	| "train_ticket_office"
	| "tram_stop"
	| "transit_depot"
	| "transit_station"
	| "transit_stop"
	| "transportation_service"
	| "truck_stop"
	| "administrative_area_level_3"
	| "administrative_area_level_4"
	| "administrative_area_level_5"
	| "administrative_area_level_6"
	| "administrative_area_level_7"
	| "archipelago"
	| "colloquial_area"
	| "continent"
	| "establishment"
	| "finance"
	| "food"
	| "general_contractor"
	| "geocode"
	| "health"
	| "intersection"
	| "landmark"
	| "natural_feature"
	| "neighborhood"
	| "place_of_worship"
	| "plus_code"
	| "point_of_interest"
	| "political"
	| "postal_code_prefix"
	| "postal_code_suffix"
	| "postal_town"
	| "premise"
	| "route"
	| "street_address"
	| "sublocality"
	| "sublocality_level_1"
	| "sublocality_level_2"
	| "sublocality_level_3"
	| "sublocality_level_4"
	| "sublocality_level_5"
	| "subpremise"
	| "town_square";

type TableBPlaceType =
	| "administrative_area_level_3"
	| "administrative_area_level_4"
	| "administrative_area_level_5"
	| "administrative_area_level_6"
	| "administrative_area_level_7"
	| "archipelago"
	| "colloquial_area"
	| "continent"
	| "establishment"
	| "finance"
	| "food"
	| "general_contractor"
	| "geocode"
	| "health"
	| "intersection"
	| "landmark"
	| "natural_feature"
	| "neighborhood"
	| "place_of_worship"
	| "plus_code"
	| "point_of_interest"
	| "political"
	| "postal_code_prefix"
	| "postal_code_suffix"
	| "postal_town"
	| "premise"
	| "route"
	| "street_address"
	| "sublocality"
	| "sublocality_level_1"
	| "sublocality_level_2"
	| "sublocality_level_3"
	| "sublocality_level_4"
	| "sublocality_level_5"
	| "subpremise"
	| "town_square";

/** Place types accepted as filters by Nearby Search. */
export type TableAPlaceType = Exclude<PrimaryType, TableBPlaceType>;

/**
 * Filter for Autocomplete `includedPrimaryTypes`.
 * Either one to five primary types, or exactly one type collection.
 */
export type IncludedPrimaryTypes =
	| readonly [PlaceTypeCollection]
	| readonly [PrimaryType, PrimaryType?, PrimaryType?, PrimaryType?, PrimaryType?];

type PrimaryTypePreset =
	| readonly [PrimaryType]
	| readonly [PrimaryType, PrimaryType]
	| readonly [PrimaryType, PrimaryType, PrimaryType]
	| readonly [PrimaryType, PrimaryType, PrimaryType, PrimaryType]
	| readonly [PrimaryType, PrimaryType, PrimaryType, PrimaryType, PrimaryType];

/**
 * Presets for Autocomplete `includedPrimaryTypes`.
 * Each list contains one to five primary types for one search.
 */
export const PrimaryTypes = {
	/** Restaurants, bars, cafes, and other food and drink places. */
	FoodAndDrink: {
		Coffee: ["cafe", "coffee_shop", "coffee_roastery", "coffee_stand"],
		Tea: ["tea_house"],
		Bakery: ["bakery", "pastry_shop", "cake_shop", "bagel_shop", "donut_shop"],
		Desserts: [
			"ice_cream_shop",
			"dessert_shop",
			"dessert_restaurant",
			"candy_store",
			"chocolate_shop",
		],
		Bars: ["bar", "pub", "cocktail_bar", "wine_bar", "sports_bar"],
		Beer: ["brewery", "brewpub", "beer_garden", "irish_pub", "gastropub"],
		Pizza: ["pizza_restaurant", "pizza_delivery"],
		Italian: ["italian_restaurant", "pizza_restaurant"],
		Japanese: [
			"japanese_restaurant",
			"sushi_restaurant",
			"ramen_restaurant",
			"japanese_izakaya_restaurant",
			"japanese_curry_restaurant",
		],
		JapaneseGrill: ["yakiniku_restaurant", "yakitori_restaurant", "tonkatsu_restaurant"],
		Chinese: [
			"chinese_restaurant",
			"cantonese_restaurant",
			"dim_sum_restaurant",
			"chinese_noodle_restaurant",
			"hot_pot_restaurant",
		],
		Indian: ["indian_restaurant", "north_indian_restaurant", "south_indian_restaurant"],
		Korean: ["korean_restaurant", "korean_barbecue_restaurant"],
		Thai: ["thai_restaurant"],
		Vietnamese: ["vietnamese_restaurant"],
		Mexican: ["mexican_restaurant", "tex_mex_restaurant", "taco_restaurant", "burrito_restaurant"],
		MiddleEastern: [
			"middle_eastern_restaurant",
			"kebab_shop",
			"falafel_restaurant",
			"shawarma_restaurant",
			"turkish_restaurant",
		],
		Mediterranean: [
			"mediterranean_restaurant",
			"greek_restaurant",
			"spanish_restaurant",
			"tapas_restaurant",
		],
		American: [
			"american_restaurant",
			"hamburger_restaurant",
			"diner",
			"barbecue_restaurant",
			"steak_house",
		],
		FastFood: [
			"fast_food_restaurant",
			"hamburger_restaurant",
			"sandwich_shop",
			"hot_dog_restaurant",
			"meal_takeaway",
		],
		QuickBites: ["sandwich_shop", "deli", "snack_bar", "food_court", "cafeteria"],
		Breakfast: ["breakfast_restaurant", "brunch_restaurant", "bagel_shop", "diner"],
		Seafood: ["seafood_restaurant", "oyster_bar_restaurant", "fish_and_chips_restaurant"],
		Vegetarian: ["vegan_restaurant", "vegetarian_restaurant"],
		Restaurant: ["restaurant"],
		Winery: ["winery", "vineyard"],
	},

	/** Stores, markets, and shopping centers. */
	Shopping: {
		Grocery: [
			"grocery_store",
			"supermarket",
			"convenience_store",
			"hypermarket",
			"discount_supermarket",
		],
		Market: ["market", "farmers_market", "flea_market", "food_store"],
		Clothing: ["clothing_store", "womens_clothing_store", "shoe_store", "sportswear_store"],
		Mall: ["shopping_mall", "department_store"],
		Discount: ["discount_store", "warehouse_store", "thrift_store"],
		Electronics: ["electronics_store", "cell_phone_store"],
		Home: [
			"furniture_store",
			"home_goods_store",
			"home_improvement_store",
			"hardware_store",
			"building_materials_store",
		],
		BooksAndGifts: ["book_store", "gift_shop", "toy_store"],
		Garden: ["garden_center"],
		Liquor: ["liquor_store"],
		Pets: ["pet_store"],
		Jewelry: ["jewelry_store"],
		Cosmetics: ["cosmetics_store"],
		AutoParts: ["auto_parts_store"],
		Butcher: ["butcher_shop"],
		AsianGrocery: ["asian_grocery_store"],
	},

	/** Clinics, pharmacies, hospitals, and wellness places. */
	Health: {
		Pharmacy: ["pharmacy", "drugstore"],
		Doctor: ["doctor", "medical_clinic", "medical_center", "medical_lab"],
		Dentist: ["dentist", "dental_clinic"],
		Hospital: ["hospital", "general_hospital"],
		Physio: ["physiotherapist", "chiropractor"],
		Spa: ["spa", "massage", "massage_spa", "sauna", "wellness_center"],
		Skin: ["skin_care_clinic"],
		Yoga: ["yoga_studio"],
	},

	/** Hotels, hostels, campgrounds, and other lodging. */
	Lodging: {
		Hotel: ["hotel", "motel", "resort_hotel", "extended_stay_hotel", "lodging"],
		Guesthouse: ["inn", "guest_house", "bed_and_breakfast", "private_guest_room", "cottage"],
		Hostel: ["hostel"],
		Camping: ["campground", "camping_cabin", "rv_park"],
		JapaneseInn: ["japanese_inn", "budget_japanese_inn"],
		Farmstay: ["farmstay"],
	},

	/** Vehicles, parking, and transit. */
	Mobility: {
		Parking: ["parking", "parking_garage", "parking_lot", "park_and_ride"],
		Gas: ["gas_station"],
		EvCharging: ["electric_vehicle_charging_station", "ebike_charging_station"],
		CarService: ["car_repair", "car_wash", "tire_shop"],
		CarDealer: ["car_dealer", "car_rental", "truck_dealer"],
		Bus: ["bus_stop", "bus_station"],
		Rail: ["train_station", "subway_station", "light_rail_station", "tram_stop"],
		Ferry: ["ferry_terminal", "ferry_service"],
		TransitHub: ["transit_station", "transit_stop", "transit_depot"],
		Airport: ["airport", "international_airport"],
		Heliport: ["heliport", "airstrip"],
		Taxi: ["taxi_stand", "taxi_service"],
		BikeShare: ["bike_sharing_station"],
		RestStop: ["rest_stop", "truck_stop"],
	},

	/** Gyms, stadiums, and sports facilities. */
	Sports: {
		Gym: ["gym", "fitness_center"],
		Golf: ["golf_course", "indoor_golf_course"],
		Stadium: ["stadium", "arena", "sports_complex"],
		SportsClub: ["sports_club", "sports_school", "sports_coaching"],
		Courts: ["tennis_court", "athletic_field"],
		Swimming: ["swimming_pool"],
		IceRink: ["ice_skating_rink"],
		Playground: ["playground", "indoor_playground"],
		Ski: ["ski_resort"],
		Fishing: ["fishing_pier", "fishing_pond", "fishing_charter"],
	},

	/** Parks, museums, nightlife, and other places to visit. */
	Attraction: {
		CityPark: ["park", "city_park", "dog_park", "garden", "botanical_garden"],
		Nature: ["national_park", "state_park", "nature_preserve", "wildlife_park", "wildlife_refuge"],
		Water: ["beach", "lake", "river", "island"],
		Viewpoint: ["scenic_spot", "observation_deck", "mountain_peak"],
		Museum: ["museum", "art_museum", "history_museum", "art_gallery", "planetarium"],
		Sights: [
			"tourist_attraction",
			"historical_landmark",
			"historical_place",
			"monument",
			"cultural_landmark",
		],
		PerformingArts: [
			"performing_arts_theater",
			"concert_hall",
			"opera_house",
			"philharmonic_hall",
			"amphitheatre",
		],
		Cinema: ["movie_theater"],
		Nightlife: ["night_club", "karaoke", "live_music_venue", "comedy_club", "casino"],
		Amusement: ["amusement_park", "amusement_center", "water_park", "zoo", "aquarium"],
		Activities: [
			"bowling_alley",
			"video_arcade",
			"miniature_golf_course",
			"go_karting_venue",
			"paintball_center",
		],
		Events: ["wedding_venue", "event_venue", "banquet_hall", "convention_center"],
		Worship: ["place_of_worship", "church", "mosque", "synagogue"],
		Temple: ["buddhist_temple", "hindu_temple", "shinto_shrine"],
		Plaza: ["plaza", "town_square"],
	},

	/** Personal and professional services. */
	Service: {
		Hair: ["hair_salon", "hair_care", "barber_shop"],
		Beauty: ["beauty_salon", "nail_salon", "makeup_artist", "beautician"],
		Trades: ["electrician", "plumber", "painter", "roofing_contractor", "general_contractor"],
		Locksmith: ["locksmith"],
		Pets: ["veterinary_care", "pet_care", "pet_boarding_service"],
		Professional: ["lawyer", "accounting", "insurance_agency", "real_estate_agency"],
		Bank: ["bank", "atm"],
		Laundry: ["laundry", "tailor"],
		Travel: ["travel_agency", "tour_agency", "tourist_information_center"],
		Shipping: ["courier_service", "shipping_service"],
		Florist: ["florist"],
		Childcare: ["child_care_agency"],
		Funeral: ["funeral_home", "cemetery"],
		Moving: ["moving_company", "storage"],
	},

	/** Schools, offices, government, and housing. */
	Civic: {
		Office: ["corporate_office", "business_center", "coworking_space"],
		School: [
			"school",
			"primary_school",
			"secondary_school",
			"preschool",
			"educational_institution",
		],
		University: ["university", "research_institute", "academic_department"],
		Library: ["library"],
		Government: [
			"city_hall",
			"government_office",
			"local_government_office",
			"courthouse",
			"embassy",
		],
		Safety: ["police", "neighborhood_police_station", "fire_station"],
		Post: ["post_office"],
		Housing: ["apartment_building", "apartment_complex", "condominium_complex", "housing_complex"],
		Farm: ["farm", "ranch"],
		Restroom: ["public_bathroom"],
	},
} as const satisfies Record<string, Record<string, PrimaryTypePreset>>;
