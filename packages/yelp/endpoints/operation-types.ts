// Generated from Yelp's OpenAPI spec (https://docs.developer.yelp.com/docs/places-intro,
// fetched 2026-12-08); yelp-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type YelpJsonValue =
	| null
	| boolean
	| number
	| string
	| YelpJsonValue[]
	| { [key: string]: YelpJsonValue | undefined };

export const YELP_OPERATION_IDS = [
	'businesses.get',
	'businesses.match',
	'businesses.search',
	'businesses.searchByPhone',
	'businesses.searchByTransaction',
	'categories.get',
	'categories.list',
	'events.get',
	'events.getFeatured',
	'events.search',
	'reviews.list',
	'reviews.listHighlights',
	'suggestions.autocomplete',
] as const;

export type YelpOperationId = (typeof YELP_OPERATION_IDS)[number];

export type YelpOperationInputs = {
	'businesses.get': {
		/** A unique identifier for a Yelp Business. Can be either a 22-character Yelp Business ID, or a Yelp Business Alias. */
		businessIdOrAlias: string;
		/** Locale code in the format of {language code}_{country code}. See the [list of supported locales](https://docs.developer.yelp.com/docs/resources-supported-locales). */
		locale?: string;
		/** Determines the platform for mobile_link */
		device_platform?: 'android' | 'ios' | 'mobile-generic';
	};
	'businesses.match': {
		/** The name of the business. Only digits, letters, spaces, and !#$%&+,./:?@'are allowed. */
		name: string;
		/** The first line of the business's address. Only digits, letters, spaces, and '/#&,.: are allowed. An empty string is allowed; this will specifically match certain service businesses that have no street address. */
		address1: string;
		/** The second line of the business's address. Only digits, letters, spaces, and '/#&,.: are allowed. */
		address2?: string;
		/** The third line of the business's address. Only digits, letters, spaces, and '/#&,.: are allowed. */
		address3?: string;
		/** The city of the business. Only digits, letters, spaces, and '.() are allowed. */
		city: string;
		/** The [ISO 3166-2](https://en.wikipedia.org/wiki/ISO_3166-2) (with a few [exceptions](https://docs.developer.yelp.com/docs/resources-state-codes)) state code of this business. */
		state: string;
		/** The [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code of this business. */
		country: string;
		/** The [Zip code](https://en.wikipedia.org/wiki/Postal_code) of this business. */
		postal_code?: string;
		/** Required, if _location_ is not provided. Latitude of the location to search from. If latitude is provided, longitude is required too. */
		latitude?: number;
		/** Required if _location_ is not provided. Longitude of the location to search from. If longitude is provided, latitude is required too. */
		longitude?: number;
		/** The phone number of the business which can be submitted as (a) locally formatted with digits only (e.g., 016703080) or (b) internationally formatted with a leading + sign and digits only after (+35316703080). */
		phone?: string;
		/** Unique Yelp identifier of the business if available. Used as a hint when finding a matching business. */
		yelp_business_id?: string;
		/** Number of results to return. */
		limit?: number;
		/** Specifies whether a match quality threshold should be applied to the matched businesses. Must be one of the following. **none:** Do not apply any match quality threshold; all potential business matches will be returned. **default:** Apply a match quality threshold such that only very closely… */
		match_threshold?: 'none' | 'default' | 'strict';
	};
	'businesses.search': {
		/** Required if either *latitude* or *longitude* is not provided. This string indicates the geographic area to be used when searching for businesses. Examples: "New York City", "NYC", "350 5th Ave, New York, NY 10118". Businesses returned in the response may not be strictly within the specified… */
		location?: string;
		/** Required, if _location_ is not provided. Latitude of the location to search from. If latitude is provided, longitude is required too. */
		latitude?: number;
		/** Required if _location_ is not provided. Longitude of the location to search from. If longitude is provided, latitude is required too. */
		longitude?: number;
		/** Search term, e.g. "food" or "restaurants". The term may also be the business's name, such as "Starbucks". If term is not included the endpoint will default to searching across businesses from a small number of popular categories. */
		term?: string;
		/** A suggested search radius in meters. This field is used as a suggestion to the search. The actual search radius may be lower than the suggested radius in dense urban areas, and higher in regions of less business density. If the specified value is too large, a AREA_TOO_LARGE error may be… */
		radius?: number;
		/** Categories to filter the search results with. See the list of supported categories. The category filter can be a list of comma delimited categories. e.g., "bars,french" will filter by Bars OR French. The category alias should be used (e.g. "discgolf", not "Disc Golf"). */
		categories?: Array<string>;
		/** Locale code in the format of {language code}_{country code}. See the [list of supported locales](https://docs.developer.yelp.com/docs/resources-supported-locales). */
		locale?: string;
		/** Pricing levels to filter the search result with: 1 = $, 2 = $$, 3 = $$$, 4 = $$$$. The price filter can be a list of comma delimited pricing levels. e.g., "1, 2, 3" will filter the results to show the ones that are $, $$, or $$$. */
		price?: Array<number>;
		/** When set to true, only return the businesses that are open now. Notice that _open_at_ and _open_now_ cannot be used together. */
		open_now?: boolean;
		/** An integer representing the Unix time in the timezone of the search location. If specified, it will return businesses open at the given time. Notice that *open_at* and *open_now* cannot be used together. */
		open_at?: number;
		/** Try these additional filters to return specific search results! - *hot_and_new* - popular businesses which recently joined Yelp - *request_a_quote* - businesses which actively reply to Request a Quote inquiries - *reservation* - businesses with Yelp Reservations bookings enabled on their profile… */
		attributes?: Array<string>;
		/** Suggestion to the search algorithm that the results be sorted by one of the these modes: *best_match*, *rating*, *review_count* or *distance*. The default is *best_match*. Note that specifying the sort_by is a suggestion (not strictly enforced) to Yelp's search, which considers multiple input… */
		sort_by?: 'best_match' | 'rating' | 'review_count' | 'distance';
		/** Determines the platform for mobile_link */
		device_platform?: 'android' | 'ios' | 'mobile-generic';
		/** The date for the reservation, format is YYYY-mm-dd */
		reservation_date?: string;
		/** The time of the requested reservation, format is HH:MM */
		reservation_time?: string;
		/** How many people are attending the reservation */
		reservation_covers?: number;
		/** Whether to filter out results that don't have openings matching the params */
		matches_party_size_param?: boolean;
		/** Return only businesses that service this job type (e.g. plumbing, HVAC repair). Acceptable job aliases can be found via the [Get Jobs](https://docs.developer.yelp.com/reference/v3_get_jobs) endpoint. If you need access to [Get Jobs](https://docs.developer.yelp.com/reference/v3_get_jobs), please… */
		job_alias?: string;
		/** Number of results to return. */
		limit?: number;
		/** Offset the list of returned results by this amount. */
		offset?: number;
	};
	'businesses.searchByPhone': {
		/** Phone number of the business you want to search for. It must start with + and include the country code, like +14159083801. */
		phone: string;
		/** Locale code in the format of {language code}_{country code}. See the [list of supported locales](https://docs.developer.yelp.com/docs/resources-supported-locales). */
		locale?: string;
	};
	'businesses.searchByTransaction': {
		/** Type of transaction supported by the business */
		transactionType: 'delivery';
		/** Required, if _location_ is not provided. Latitude of the location to search from. If latitude is provided, longitude is required too. */
		latitude?: number;
		/** Required if _location_ is not provided. Longitude of the location to search from. If longitude is provided, latitude is required too. */
		longitude?: number;
		/** Required if either *latitude* or *longitude* is not provided. This string indicates the geographic area to be used when searching for businesses. Examples: "New York City", "NYC", "350 5th Ave, New York, NY 10118". Businesses returned in the response may not be strictly within the specified… */
		location?: string;
		/** Search term, e.g. "food" or "restaurants". The term may also be the business's name, such as "Starbucks". If term is not included the endpoint will default to searching across businesses from a small number of popular categories. */
		term?: string;
		/** Categories to filter the search results with. See the list of supported categories. The category filter can be a list of comma delimited categories. e.g., "bars,french" will filter by Bars OR French. The category alias should be used (e.g. "discgolf", not "Disc Golf"). */
		categories?: Array<string>;
		/** Pricing levels to filter the search result with: 1 = $, 2 = $$, 3 = $$$, 4 = $$$$. The price filter can be a list of comma delimited pricing levels. e.g., "1, 2, 3" will filter the results to show the ones that are $, $$, or $$$. */
		price?: Array<number>;
	};
	'categories.get': {
		/** Category Alias */
		alias: string;
		/** Specify the locale to filter the categories returned to only those available in that locale, and to translate the names of the categories appropriately. See the <a href="https://docs.developer.yelp.com/docs/resources-supported-locales" target="_blank">list of supported locales</a>. If not… */
		locale?: string;
	};
	'categories.list': {
		/** Specify the locale to filter the categories returned to only those available in that locale, and to translate the names of the categories appropriately. See the <a href="https://docs.developer.yelp.com/docs/resources-supported-locales" target="_blank">list of supported locales</a>. If not… */
		locale?: string;
	};
	'events.get': {
		/** Id of the event */
		eventId: string;
		/** Locale code in the format of {language code}_{country code}. See the [list of supported locales](https://docs.developer.yelp.com/docs/resources-supported-locales). */
		locale?: string;
	};
	'events.getFeatured': {
		/** Required if either *latitude* or *longitude* is not provided. This string indicates the geographic area to be used when searching for events. Examples: "New York City", "NYC", "350 5th Ave, New York, NY 10118". Events returned in the response may not be strictly within the specified location. */
		location?: string;
		/** Required, if _location_ is not provided. Latitude of the location to search from. If latitude is provided, longitude is required too. */
		latitude?: number;
		/** Required if _location_ is not provided. Longitude of the location to search from. If longitude is provided, latitude is required too. */
		longitude?: number;
		/** Locale code in the format of {language code}_{country code}. See the [list of supported locales](https://docs.developer.yelp.com/docs/resources-supported-locales). */
		locale?: string;
	};
	'events.search': {
		/** Locale code in the format of {language code}_{country code}. See the [list of supported locales](https://docs.developer.yelp.com/docs/resources-supported-locales). */
		locale?: string;
		/** Offset the list of returned results by this amount. */
		offset?: number;
		/** Number of events results to return. By default, it will return 3. Maximum is 50. */
		limit?: number;
		/** Sort by either descending or ascending order. */
		sort_by?: 'asc' | 'desc';
		/** Sort on popularity or time start. */
		sort_on?: 'popularity' | 'time_start';
		/** Unix timestamp. Will return events that only begin at or after the specified time. */
		start_date?: number;
		/** Unix timestamp. Will return events that only end at or before the specified time. */
		end_date?: number;
		/** List of category aliases. */
		categories?: Array<string>;
		/** Filter whether the events are free to attend. By default no filter is applied so both free and paid events will be returned. */
		is_free?: boolean;
		/** List of event ids. Events associated with these event ids in this list will not show up in the response. */
		excluded_events?: Array<string>;
		/** Required if either *latitude* or *longitude* is not provided. This string indicates the geographic area to be used when searching for events. Examples: "New York City", "NYC", "350 5th Ave, New York, NY 10118". Events returned in the response may not be strictly within the specified location. */
		location?: string;
		/** Required, if _location_ is not provided. Latitude of the location to search from. If latitude is provided, longitude is required too. */
		latitude?: number;
		/** Required if _location_ is not provided. Longitude of the location to search from. If longitude is provided, latitude is required too. */
		longitude?: number;
		/** Search radius in meters. If the value is too large, a AREA_TOO_LARGE error may be returned. The max value is 40000 meters (about 25 miles). */
		radius?: number;
	};
	'reviews.list': {
		/** A unique identifier for a Yelp Business. Can be either a 22-character Yelp Business ID, or a Yelp Business Alias. */
		businessIdOrAlias: string;
		/** Locale code in the format of {language code}_{country code}. See the [list of supported locales](https://docs.developer.yelp.com/docs/resources-supported-locales). */
		locale?: string;
		/** Offset the list of returned results by this amount. */
		offset?: number;
		/** Number of reviews to return. */
		limit?: number;
		/** Sort reviews by. */
		sort_by?: 'yelp_sort';
	};
	'reviews.listHighlights': {
		/** A unique identifier for a Yelp Business. Can be either a 22-character Yelp Business ID, or a Yelp Business Alias. */
		businessIdOrAlias: string;
		/** Number of review highlights per business. A maximum of 5 highlights will be returned. */
		count?: number;
		/** Locale code in the format of {language code}_{country code}. See the [list of supported locales](https://docs.developer.yelp.com/docs/resources-supported-locales). */
		locale?: string;
	};
	'suggestions.autocomplete': {
		/** Search text */
		text: string;
		/** Locale code in the format of {language code}_{country code}. See the [list of supported locales](https://docs.developer.yelp.com/docs/resources-supported-locales). */
		locale?: string;
		/** Required, if _location_ is not provided. Latitude of the location to search from. If latitude is provided, longitude is required too. */
		latitude?: number;
		/** Required if _location_ is not provided. Longitude of the location to search from. If longitude is provided, latitude is required too. */
		longitude?: number;
	};
};

export type YelpOperationOutputs = {
	'businesses.get': {
		/** Yelp Encrypted Business ID. */
		id?: string | null;
		/** Unique Yelp alias of this business. Can contain unicode characters. Example: 'yelp-san-francisco'. Also see <a href="https://docs.developer.yelp.com/docs/fusion-faq#whats-the-difference-between-the-yelp-business-id-and-business-alias" target="_blank">What's the difference between the Yelp… */
		alias?: string | null;
		/** Name of this business. */
		name?: string | null;
		/** URL of photo for this business */
		image_url?: string | null;
		/** Whether business has been (permanently) closed */
		is_closed?: boolean | null;
		/** URL for business page on Yelp. */
		url?: string | null;
		/** Number of reviews for this business. */
		review_count?: number | null;
		/** List of category title and alias pairs associated with this business. */
		categories?: Array<
			Array<{
				/** Alias of a category, when searching for business in certain categories, use alias rather than the title. */
				alias?: string | null;
				/** Title of a category for display purpose. */
				title?: string | null;
			}>
		> | null;
		/** Rating for this business (value ranges from 1, 1.5, ... 4.5, 5). */
		rating?: YelpJsonValue | null;
		/** Coordinates of this business. */
		coordinates?: {
			/** Latitude position on map. */
			latitude?: YelpJsonValue | null;
			/** Longitude position on map. */
			longitude?: YelpJsonValue | null;
		} | null;
		/** List of Yelp transactions that the business is registered for. Current supported values are **pickup**, **delivery** and **restaurant_reservation**. */
		transactions?: Array<string> | null;
		/** Price level of the business. Uses the currency symbol of the provided <code>locale</code>. Value for <code>en_US</code> is one of *$*, *$$*, *$$$* or *$$$$*. */
		price?: string | null;
		/** Location of this business, including address, city, state, zip code and country. */
		location?: {
			/** Street address of this business. */
			address1?: string | null;
			/** Street address of this business, continued. */
			address2?: string | null;
			/** Street address of this business, continued. */
			address3?: string | null;
			/** City of this business. */
			city?: string | null;
			/** [Zip code](https://en.wikipedia.org/wiki/Postal_code) of this business. */
			zip_code?: string | null;
			/** [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code of this business. */
			country?: string | null;
			/** [ISO 3166-2](https://en.wikipedia.org/wiki/ISO_3166-2) (with a few [exceptions](https://docs.developer.yelp.com/docs/resources-state-codes)) state code of this business. */
			state?: string | null;
			/** Array of strings that if organized vertically give an address that is in the standard address format for the business's country. */
			display_address?: Array<string> | null;
			/** Cross streets of this address */
			cross_streets?: string | null;
		} | null;
		/** Phone number of the business. */
		phone?: string | null;
		/** Phone number of the business formatted nicely to be displayed to users. The format is the standard phone number format for the business's country. */
		display_phone?: string | null;
		/** Distance in meters from the search location. This value is in meters(m) regardless of the locale. */
		distance?: YelpJsonValue | null;
		/** Various features or facilities provided by the business. **Yelp Places Premium tier** attributes, please apply [here](https://business.yelp.com/data/products/fusion/): * *liked_by_vegetarians* - is the business liked by vegetarians * *liked_by_vegans* - is the business liked by vegans *… */
		attributes?: Record<string, YelpJsonValue> | null;
	} & {
		/** Whether business has been claimed by a business owner */
		is_claimed?: boolean | null;
		/** Business opening date */
		date_opened?: string | null;
		/** Business closing date */
		date_closed?: string | null;
		/** URLs of up to three photos of the business. <p> URLs of up to twelve photos of the business are available for **[Yelp Places Premium tier](https://business.yelp.com/data/products/fusion/)** users </p> */
		photos?: Array<string> | null;
		/** Out of the ordinary hours for the business that apply on certain dates. Whenever these are set, they will override the regular business hours found in the 'hours' field. */
		special_hours?: Array<{
			/** An [ISO8601](https://en.wikipedia.org/wiki/ISO_8601) date string representing the date for which these special hours apply. */
			date?: string | null;
			/** Start of the opening hours in a day, in [24-hour clock](https://en.wikipedia.org/wiki/24-hour_clock) notation, like 1000 means 10 AM. */
			start?: string | null;
			/** End of the opening hours in a day, in [24-hour clock](https://en.wikipedia.org/wiki/24-hour_clock) notation, like 2130 means 9:30 PM. */
			end?: string | null;
			/** Whether the special hours time range spans across midnight or not. When this is true, the end time will be lower than the start time. */
			is_overnight?: boolean | null;
			/** Whether this particular special hour represents a date where the business is closed. */
			is_closed?: boolean | null;
		}> | null;
		/** Information and action links for messaging with this business via Yelp, including requesting quotes. */
		messaging?: {
			/** Visit this action link URL to go directly into the business messaging flow for this business. */
			url?: string | null;
			/** Indicates what kind of messaging can be done with the business. e.g., "Request a Quote" for a home services business, or "Request a Consultation" for a legal services business. This text will be localized (see <a href="https://docs.developer.yelp.com/docs/graphql-localization"… */
			use_case_text?: string | null;
			/** Float number between 0 and 1, where 0 is never replies and 1 is always replies. <p>Yelp Places Premium tier, please apply [here](https://business.yelp.com/data/products/fusion/)</p> */
			response_rate?: YelpJsonValue | null;
			/** Estimated response time in seconds. <p>Yelp Places Premium tier, please apply [here](https://business.yelp.com/data/products/fusion/)</p> */
			response_time?: number | null;
			/** Whether messaging is currently enabled. Access is disabled by default. See [Yelp Partner APIs](https://docs.developer.yelp.com/docs/yelp-partner-apis) on how to get access. */
			is_enabled?: boolean | null;
		} | null;
		/** Total number of photos <p>Yelp Places Premium tier, please apply [here](https://business.yelp.com/data/products/fusion/)</p> */
		photo_count?: number | null;
		/** List of photo details <p>Yelp Places Premium tier, please apply [here](https://business.yelp.com/data/products/fusion/)</p> */
		photo_details?: Array<{
			/** Unique identifier for a photo */
			photo_id?: string | null;
			/** Photo URL */
			url?: string | null;
			/** Photo caption */
			caption?: string | null;
			/** Photo width */
			width?: number | null;
			/** Photo height */
			height?: number | null;
			/** Photo submitted by user */
			is_user_submitted?: boolean | null;
			/** Unique identifier for a user */
			user_id?: string | null;
			/** Photo label */
			label?: string | null;
		}> | null;
		/** Business menu URL <p>Yelp Places Premium tier, please apply [here](https://business.yelp.com/data/products/fusion/)</p> */
		yelp_menu_url?: string | null;
		/** Core based statistical area. <p>Yelp Insights Premium attribute, please apply [here](https://business.yelp.com/data/products/fusion-insights/)</p> */
		cbsa?: string | null;
		/** Indicates popularity of a business with respect to other businesses belonging to the same primary category. <p>Yelp Insights Premium attributes, please apply [here](https://business.yelp.com/data/products/fusion-insights/)</p> */
		popularity_score?: {
			/** Business primary category */
			primary_category?: string | null;
			/** Popularity score */
			score?: YelpJsonValue | null;
		} | null;
		/** Information about Request a Phone Call for this business. Access is disabled by default. See [Yelp Partner APIs](https://docs.developer.yelp.com/docs/yelp-partner-apis) on how to get access. */
		rapc?: {
			/** Whether Request a Phone Call is currently enabled. Request a Phone Call can be toggled via the [Enable/Disable Request a Phone Call endpoint](https://docs.developer.yelp.com/reference/v3_business_rapc_enabledness). */
			is_enabled?: boolean | null;
			/** Whether the given business is eligible for Request a Phone Call. The [Enable/Disable Request a Phone Call endpoint](https://docs.developer.yelp.com/reference/v3_business_rapc_enabledness) can only be used if the business is eligible. */
			is_eligible?: boolean | null;
		} | null;
		/** Information about Request a Quote for this business. Access is disabled by default. See [Yelp Partner APIs](https://docs.developer.yelp.com/docs/yelp-partner-apis) on how to get access. */
		raq?: {
			/** Whether Request a Quote is currently enabled. */
			is_enabled?: boolean | null;
		} | null;
		/** List of verified licenses for the business. Access is disabled by default. To have access, please [contact us](https://business.yelp.com/data/products/places-api/#form). */
		licenses?: Array<{
			/** The type or category of the license. */
			license_type?: string | null;
			/** The date the license was verified by Yelp (YYYY-MM-DD). */
			verification_date?: string | null;
			/** The license expiration date (YYYY-MM-DD). */
			expiration_date?: string | null;
			/** The authority or agency that issued the license. */
			issuing_authority?: string | null;
			/** The license identification number. */
			license_number?: string | null;
		}> | null;
		/** Regular business hours. */
		hours?: Array<{
			/** Type of business hours */
			hour_type?: string | null;
			/** List of open hours */
			open?: Array<{
				/** Day of the week. */
				day?: number | null;
				/** Start of the opening hours in a day, in [24-hour clock](https://en.wikipedia.org/wiki/24-hour_clock) notation, like 1000 means 10 AM. */
				start?: string | null;
				/** End of the opening hours in a day, in [24-hour clock](https://en.wikipedia.org/wiki/24-hour_clock) notation, like 2130 means 9:30 PM. */
				end?: string | null;
				/** Whether the special hours time range spans across midnight or not. When this is true, the end time will be lower than the start time. */
				is_overnight?: boolean | null;
			}> | null;
			/** Whether the business is open now */
			is_open_now?: boolean | null;
		}> | null;
		/** Present when the business supports online reservations through Yelp. */
		online_reservation?: {
			/** Link to the reservation page for this business, where users can select a date, time, and party size to book a table. */
			url?: string | null;
		} | null;
	};
	'businesses.match': {
		businesses?: Array<{
			/** Yelp Encrypted Business ID. */
			id?: string | null;
			/** Unique Yelp alias of this business. Can contain unicode characters. Example: 'yelp-san-francisco'. Also see [What's the difference between the Yelp business ID and business alias](https://docs.developer.yelp.com/docs/fusion-faq#whats-the-difference-between-the-yelp-business-id-and-business-alias)? */
			alias?: string | null;
			/** Name of the business */
			name?: string | null;
			/** Coordinates of this business. */
			coordinates?: {
				/** Latitude position on map. */
				latitude?: YelpJsonValue | null;
				/** Longitude position on map. */
				longitude?: YelpJsonValue | null;
			} | null;
			/** Location of this business, including address, city, state, zip code and country. */
			location?: {
				/** Street address of this business. */
				address1?: string | null;
				/** Street address of this business, continued. */
				address2?: string | null;
				/** Street address of this business, continued. */
				address3?: string | null;
				/** City of this business. */
				city?: string | null;
				/** [Zip code](https://en.wikipedia.org/wiki/Postal_code) of this business. */
				zip_code?: string | null;
				/** [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code of this business. */
				country?: string | null;
				/** [ISO 3166-2](https://en.wikipedia.org/wiki/ISO_3166-2) (with a few [exceptions](https://docs.developer.yelp.com/docs/resources-state-codes)) state code of this business. */
				state?: string | null;
				/** Array of strings that if organized vertically give an address that is in the standard address format for the business's country. */
				display_address?: Array<string> | null;
				/** Cross streets of this address */
				cross_streets?: string | null;
			} | null;
			/** Phone number of the business. */
			phone?: string | null;
			/** Phone number of the business formatted nicely to be displayed to users. The format is the standard phone number format for the business's country. */
			display_phone?: string | null;
		}> | null;
	};
	'businesses.search': {
		businesses?: Array<{
			/** Yelp Encrypted Business ID. */
			id?: string | null;
			/** Unique Yelp alias of this business. Can contain unicode characters. Example: 'yelp-san-francisco'. Also see <a href="https://docs.developer.yelp.com/docs/fusion-faq#whats-the-difference-between-the-yelp-business-id-and-business-alias" target="_blank">What's the difference between the Yelp… */
			alias?: string | null;
			/** Name of this business. */
			name?: string | null;
			/** URL of photo for this business */
			image_url?: string | null;
			/** Whether business has been (permanently) closed */
			is_closed?: boolean | null;
			/** URL for business page on Yelp. */
			url?: string | null;
			/** Number of reviews for this business. */
			review_count?: number | null;
			/** List of category title and alias pairs associated with this business. */
			categories?: Array<
				Array<{
					/** Alias of a category, when searching for business in certain categories, use alias rather than the title. */
					alias?: string | null;
					/** Title of a category for display purpose. */
					title?: string | null;
				}>
			> | null;
			/** Rating for this business (value ranges from 1, 1.5, ... 4.5, 5). */
			rating?: YelpJsonValue | null;
			/** Coordinates of this business. */
			coordinates?: {
				/** Latitude position on map. */
				latitude?: YelpJsonValue | null;
				/** Longitude position on map. */
				longitude?: YelpJsonValue | null;
			} | null;
			/** List of Yelp transactions that the business is registered for. Current supported values are **pickup**, **delivery** and **restaurant_reservation**. */
			transactions?: Array<string> | null;
			/** Price level of the business. Uses the currency symbol of the provided <code>locale</code>. Value for <code>en_US</code> is one of *$*, *$$*, *$$$* or *$$$$*. */
			price?: string | null;
			/** Location of this business, including address, city, state, zip code and country. */
			location?: {
				/** Street address of this business. */
				address1?: string | null;
				/** Street address of this business, continued. */
				address2?: string | null;
				/** Street address of this business, continued. */
				address3?: string | null;
				/** City of this business. */
				city?: string | null;
				/** [Zip code](https://en.wikipedia.org/wiki/Postal_code) of this business. */
				zip_code?: string | null;
				/** [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code of this business. */
				country?: string | null;
				/** [ISO 3166-2](https://en.wikipedia.org/wiki/ISO_3166-2) (with a few [exceptions](https://docs.developer.yelp.com/docs/resources-state-codes)) state code of this business. */
				state?: string | null;
				/** Array of strings that if organized vertically give an address that is in the standard address format for the business's country. */
				display_address?: Array<string> | null;
				/** Cross streets of this address */
				cross_streets?: string | null;
			} | null;
			/** Phone number of the business. */
			phone?: string | null;
			/** Phone number of the business formatted nicely to be displayed to users. The format is the standard phone number format for the business's country. */
			display_phone?: string | null;
			/** Distance in meters from the search location. This value is in meters(m) regardless of the locale. */
			distance?: YelpJsonValue | null;
			/** Various features or facilities provided by the business. **Yelp Places Premium tier** attributes, please apply [here](https://business.yelp.com/data/products/fusion/): * *liked_by_vegetarians* - is the business liked by vegetarians * *liked_by_vegans* - is the business liked by vegans *… */
			attributes?: Record<string, YelpJsonValue> | null;
			/** Regular business hours. */
			business_hours?: Array<{
				/** Type of business hours */
				hour_type?: string | null;
				/** List of open hours */
				open?: Array<{
					/** Day of the week. */
					day?: number | null;
					/** Start of the opening hours in a day, in [24-hour clock](https://en.wikipedia.org/wiki/24-hour_clock) notation, like 1000 means 10 AM. */
					start?: string | null;
					/** End of the opening hours in a day, in [24-hour clock](https://en.wikipedia.org/wiki/24-hour_clock) notation, like 2130 means 9:30 PM. */
					end?: string | null;
					/** Whether the special hours time range spans across midnight or not. When this is true, the end time will be lower than the start time. */
					is_overnight?: boolean | null;
				}> | null;
				/** Whether the business is open now */
				is_open_now?: boolean | null;
			}> | null;
		}> | null;
		/** Total number of businesses Yelp finds based on the search criteria. Sometimes, the value may exceed 240. In such case, you still can only get up to 240 businesses using multiple queries and combinations of the "limit" and "offset" parameters. */
		total?: number | null;
		/** Suggested area in a map to display results in. */
		region?: {
			/** Coordinates of this business. */
			center?: {
				/** Latitude position on map. */
				latitude?: YelpJsonValue | null;
				/** Longitude position on map. */
				longitude?: YelpJsonValue | null;
			} | null;
		} | null;
	};
	'businesses.searchByPhone': {
		businesses?: Array<{
			/** Yelp Encrypted Business ID. */
			id?: string | null;
			/** Unique Yelp alias of this business. Can contain unicode characters. Example: 'yelp-san-francisco'. Also see <a href="https://docs.developer.yelp.com/docs/fusion-faq#whats-the-difference-between-the-yelp-business-id-and-business-alias" target="_blank">What's the difference between the Yelp… */
			alias?: string | null;
			/** Name of this business. */
			name?: string | null;
			/** URL of photo for this business */
			image_url?: string | null;
			/** Whether business has been (permanently) closed */
			is_closed?: boolean | null;
			/** URL for business page on Yelp. */
			url?: string | null;
			/** Number of reviews for this business. */
			review_count?: number | null;
			/** List of category title and alias pairs associated with this business. */
			categories?: Array<
				Array<{
					/** Alias of a category, when searching for business in certain categories, use alias rather than the title. */
					alias?: string | null;
					/** Title of a category for display purpose. */
					title?: string | null;
				}>
			> | null;
			/** Rating for this business (value ranges from 1, 1.5, ... 4.5, 5). */
			rating?: YelpJsonValue | null;
			/** Coordinates of this business. */
			coordinates?: {
				/** Latitude position on map. */
				latitude?: YelpJsonValue | null;
				/** Longitude position on map. */
				longitude?: YelpJsonValue | null;
			} | null;
			/** List of Yelp transactions that the business is registered for. Current supported values are **pickup**, **delivery** and **restaurant_reservation**. */
			transactions?: Array<string> | null;
			/** Price level of the business. Uses the currency symbol of the provided <code>locale</code>. Value for <code>en_US</code> is one of *$*, *$$*, *$$$* or *$$$$*. */
			price?: string | null;
			/** Location of this business, including address, city, state, zip code and country. */
			location?: {
				/** Street address of this business. */
				address1?: string | null;
				/** Street address of this business, continued. */
				address2?: string | null;
				/** Street address of this business, continued. */
				address3?: string | null;
				/** City of this business. */
				city?: string | null;
				/** [Zip code](https://en.wikipedia.org/wiki/Postal_code) of this business. */
				zip_code?: string | null;
				/** [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code of this business. */
				country?: string | null;
				/** [ISO 3166-2](https://en.wikipedia.org/wiki/ISO_3166-2) (with a few [exceptions](https://docs.developer.yelp.com/docs/resources-state-codes)) state code of this business. */
				state?: string | null;
				/** Array of strings that if organized vertically give an address that is in the standard address format for the business's country. */
				display_address?: Array<string> | null;
				/** Cross streets of this address */
				cross_streets?: string | null;
			} | null;
			/** Phone number of the business. */
			phone?: string | null;
			/** Phone number of the business formatted nicely to be displayed to users. The format is the standard phone number format for the business's country. */
			display_phone?: string | null;
			/** Distance in meters from the search location. This value is in meters(m) regardless of the locale. */
			distance?: YelpJsonValue | null;
			/** Various features or facilities provided by the business. **Yelp Places Premium tier** attributes, please apply [here](https://business.yelp.com/data/products/fusion/): * *liked_by_vegetarians* - is the business liked by vegetarians * *liked_by_vegans* - is the business liked by vegans *… */
			attributes?: Record<string, YelpJsonValue> | null;
		}> | null;
		/** Total number of businesses Yelp finds based on the search criteria. Sometimes, the value may exceed 240. In such case, you still can only get up to 240 businesses using multiple queries and combinations of the "limit" and "offset" parameters. */
		total?: number | null;
	};
	'businesses.searchByTransaction': {
		businesses?: Array<{
			/** Yelp Encrypted Business ID. */
			id?: string | null;
			/** Unique Yelp alias of this business. Can contain unicode characters. Example: 'yelp-san-francisco'. Also see <a href="https://docs.developer.yelp.com/docs/fusion-faq#whats-the-difference-between-the-yelp-business-id-and-business-alias" target="_blank">What's the difference between the Yelp… */
			alias?: string | null;
			/** Name of this business. */
			name?: string | null;
			/** URL of photo for this business */
			image_url?: string | null;
			/** Whether business has been (permanently) closed */
			is_closed?: boolean | null;
			/** URL for business page on Yelp. */
			url?: string | null;
			/** Number of reviews for this business. */
			review_count?: number | null;
			/** List of category title and alias pairs associated with this business. */
			categories?: Array<
				Array<{
					/** Alias of a category, when searching for business in certain categories, use alias rather than the title. */
					alias?: string | null;
					/** Title of a category for display purpose. */
					title?: string | null;
				}>
			> | null;
			/** Rating for this business (value ranges from 1, 1.5, ... 4.5, 5). */
			rating?: YelpJsonValue | null;
			/** Coordinates of this business. */
			coordinates?: {
				/** Latitude position on map. */
				latitude?: YelpJsonValue | null;
				/** Longitude position on map. */
				longitude?: YelpJsonValue | null;
			} | null;
			/** List of Yelp transactions that the business is registered for. Current supported values are **pickup**, **delivery** and **restaurant_reservation**. */
			transactions?: Array<string> | null;
			/** Price level of the business. Uses the currency symbol of the provided <code>locale</code>. Value for <code>en_US</code> is one of *$*, *$$*, *$$$* or *$$$$*. */
			price?: string | null;
			/** Location of this business, including address, city, state, zip code and country. */
			location?: {
				/** Street address of this business. */
				address1?: string | null;
				/** Street address of this business, continued. */
				address2?: string | null;
				/** Street address of this business, continued. */
				address3?: string | null;
				/** City of this business. */
				city?: string | null;
				/** [Zip code](https://en.wikipedia.org/wiki/Postal_code) of this business. */
				zip_code?: string | null;
				/** [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code of this business. */
				country?: string | null;
				/** [ISO 3166-2](https://en.wikipedia.org/wiki/ISO_3166-2) (with a few [exceptions](https://docs.developer.yelp.com/docs/resources-state-codes)) state code of this business. */
				state?: string | null;
				/** Array of strings that if organized vertically give an address that is in the standard address format for the business's country. */
				display_address?: Array<string> | null;
				/** Cross streets of this address */
				cross_streets?: string | null;
			} | null;
			/** Phone number of the business. */
			phone?: string | null;
			/** Phone number of the business formatted nicely to be displayed to users. The format is the standard phone number format for the business's country. */
			display_phone?: string | null;
			/** Distance in meters from the search location. This value is in meters(m) regardless of the locale. */
			distance?: YelpJsonValue | null;
			/** Various features or facilities provided by the business. **Yelp Places Premium tier** attributes, please apply [here](https://business.yelp.com/data/products/fusion/): * *liked_by_vegetarians* - is the business liked by vegetarians * *liked_by_vegans* - is the business liked by vegans *… */
			attributes?: Record<string, YelpJsonValue> | null;
		}> | null;
		/** Total number of businesses Yelp finds based on the search criteria. Sometimes, the value may exceed 240. In such case, you still can only get up to 240 businesses using multiple queries and combinations of the "limit" and "offset" parameters. */
		total?: number | null;
	};
	'categories.get': {
		category?: {
			/** Category alias */
			alias?: string | null;
			/** Title of this category */
			title?: string | null;
			/** List of aliases of parent categories */
			parent_aliases?: Array<string> | null;
			/** Countries for which this category is whitelisted */
			country_whitelist?: Array<string> | null;
			/** Countries for which this category is blacklisted */
			country_blacklist?: Array<string> | null;
		} | null;
	};
	'categories.list': {
		/** List of categories */
		categories?: Array<{
			/** Category alias */
			alias?: string | null;
			/** Title of this category */
			title?: string | null;
			/** List of aliases of parent categories */
			parent_aliases?: Array<string> | null;
			/** Countries for which this category is whitelisted */
			country_whitelist?: Array<string> | null;
			/** Countries for which this category is blacklisted */
			country_blacklist?: Array<string> | null;
		}> | null;
	};
	'events.get': {
		/** Unique ID of the event. */
		id?: string | null;
		/** Name of the event. */
		name?: string | null;
		/** Description excerpt of this event. */
		description?: string | null;
		/** Yelp Business ID of this event. No ID is returned if a business is not associated with an event. */
		business_id?: string | null;
		/** The category of the event. */
		category?: string | null;
		/** Cost of attending the event. */
		cost?: number | null;
		/** Maximum cost of attending the event. */
		cost_max?: number | null;
		/** Yelp page of the event. */
		event_site_url?: string | null;
		/** Yelp image URL of the event. */
		image_url?: string | null;
		/** URL to buy tickets for the event. */
		tickets_url?: string | null;
		/** Number of Yelp users attending the event. */
		attending_count?: number | null;
		/** Number of Yelp users interested in attending the event. */
		interested_count?: number | null;
		/** Whether the event is canceled. */
		is_canceled?: boolean | null;
		/** Whether the event is free. */
		is_free?: boolean | null;
		/** Whether the event is created by a Yelp community manager. */
		is_official?: boolean | null;
		/** Location object of the event. Includes address, city, state, zip code and country. */
		location?: {
			/** Street address of the event. */
			address1?: string | null;
			/** Street address of the event, continued. */
			address2?: string | null;
			/** Street address of the event, continued. */
			address3?: string | null;
			/** City of the event. */
			city?: string | null;
			/** State of the event. */
			state?: string | null;
			/** Zip code of the event. */
			zip_code?: string | null;
			/** The [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code of the location of the event. Country the event is taking place in. */
			country?: string | null;
			/** Array of strings that if organized vertically give an address that is in the standard address format for the event's country. */
			display_address?: Array<string> | null;
			/** Cross streets of this address */
			cross_streets?: string | null;
		} | null;
		/** Latitude of the event location. */
		latitude?: number | null;
		/** Longitude of the event location. */
		longitude?: number | null;
		/** Time the event starts. Returns date and time in ISO 8601 format. */
		time_start?: string | null;
		/** Time the event ends. Returns date and time in ISO 8601 format. */
		time_end?: string | null;
	};
	'events.getFeatured': {
		/** Unique ID of the event. */
		id?: string | null;
		/** Name of the event. */
		name?: string | null;
		/** Description excerpt of this event. */
		description?: string | null;
		/** Yelp Business ID of this event. No ID is returned if a business is not associated with an event. */
		business_id?: string | null;
		/** The category of the event. */
		category?: string | null;
		/** Cost of attending the event. */
		cost?: number | null;
		/** Maximum cost of attending the event. */
		cost_max?: number | null;
		/** Yelp page of the event. */
		event_site_url?: string | null;
		/** Yelp image URL of the event. */
		image_url?: string | null;
		/** URL to buy tickets for the event. */
		tickets_url?: string | null;
		/** Number of Yelp users attending the event. */
		attending_count?: number | null;
		/** Number of Yelp users interested in attending the event. */
		interested_count?: number | null;
		/** Whether the event is canceled. */
		is_canceled?: boolean | null;
		/** Whether the event is free. */
		is_free?: boolean | null;
		/** Whether the event is created by a Yelp community manager. */
		is_official?: boolean | null;
		/** Location object of the event. Includes address, city, state, zip code and country. */
		location?: {
			/** Street address of the event. */
			address1?: string | null;
			/** Street address of the event, continued. */
			address2?: string | null;
			/** Street address of the event, continued. */
			address3?: string | null;
			/** City of the event. */
			city?: string | null;
			/** State of the event. */
			state?: string | null;
			/** Zip code of the event. */
			zip_code?: string | null;
			/** The [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code of the location of the event. Country the event is taking place in. */
			country?: string | null;
			/** Array of strings that if organized vertically give an address that is in the standard address format for the event's country. */
			display_address?: Array<string> | null;
			/** Cross streets of this address */
			cross_streets?: string | null;
		} | null;
		/** Latitude of the event location. */
		latitude?: number | null;
		/** Longitude of the event location. */
		longitude?: number | null;
		/** Time the event starts. Returns date and time in ISO 8601 format. */
		time_start?: string | null;
		/** Time the event ends. Returns date and time in ISO 8601 format. */
		time_end?: string | null;
	};
	'events.search': {
		/** List of events found matching search criteria. */
		events?: Array<{
			/** Unique ID of the event. */
			id?: string | null;
			/** Name of the event. */
			name?: string | null;
			/** Description excerpt of this event. */
			description?: string | null;
			/** Yelp Business ID of this event. No ID is returned if a business is not associated with an event. */
			business_id?: string | null;
			/** The category of the event. */
			category?: string | null;
			/** Cost of attending the event. */
			cost?: number | null;
			/** Maximum cost of attending the event. */
			cost_max?: number | null;
			/** Yelp page of the event. */
			event_site_url?: string | null;
			/** Yelp image URL of the event. */
			image_url?: string | null;
			/** URL to buy tickets for the event. */
			tickets_url?: string | null;
			/** Number of Yelp users attending the event. */
			attending_count?: number | null;
			/** Number of Yelp users interested in attending the event. */
			interested_count?: number | null;
			/** Whether the event is canceled. */
			is_canceled?: boolean | null;
			/** Whether the event is free. */
			is_free?: boolean | null;
			/** Whether the event is created by a Yelp community manager. */
			is_official?: boolean | null;
			/** Location object of the event. Includes address, city, state, zip code and country. */
			location?: {
				/** Street address of the event. */
				address1?: string | null;
				/** Street address of the event, continued. */
				address2?: string | null;
				/** Street address of the event, continued. */
				address3?: string | null;
				/** City of the event. */
				city?: string | null;
				/** State of the event. */
				state?: string | null;
				/** Zip code of the event. */
				zip_code?: string | null;
				/** The [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code of the location of the event. Country the event is taking place in. */
				country?: string | null;
				/** Array of strings that if organized vertically give an address that is in the standard address format for the event's country. */
				display_address?: Array<string> | null;
				/** Cross streets of this address */
				cross_streets?: string | null;
			} | null;
			/** Latitude of the event location. */
			latitude?: number | null;
			/** Longitude of the event location. */
			longitude?: number | null;
			/** Time the event starts. Returns date and time in ISO 8601 format. */
			time_start?: string | null;
			/** Time the event ends. Returns date and time in ISO 8601 format. */
			time_end?: string | null;
		}> | null;
		/** Total number of events returned based on search criteria. */
		total?: number | null;
	};
	'reviews.list': {
		/** Total number of reviews returned */
		total?: number | null;
		/** List of reviews */
		reviews?: Array<{
			/** Unique Id of the review */
			id?: string | null;
			/** Yelp URL of the review */
			url?: string | null;
			/** Content of the review. */
			text?: string | null;
			/** Rating provided as part of the review */
			rating?: number | null;
			/** Time at which the comment was created */
			time_created?: string | null;
			/** User who created the review */
			user?: {
				/** The ID of the user */
				id?: string | null;
				/** The URL of the user's profile */
				profile_url?: string | null;
				/** URL of the user's profile photo. */
				image_url?: string | null;
				/** User screen name (first name, and first initial of last name when present). */
				name?: string | null;
			} | null;
		}> | null;
		/** A list of languages for which the business has at least one review. */
		possible_languages?: Array<string> | null;
	};
	'reviews.listHighlights': {
		/** List of Highlights */
		review_highlights?: Array<{
			/** A link to the corresponding photo for the review highlight */
			photo?: string | null;
			/** Selected highlight. The highlighted worked is denoted by [[HIGHLIGHT]] and [[ENDHIGHLIGHT]] */
			sentence?: string | null;
			/** How many reviews mention this highlight */
			review_count?: number | null;
		}> | null;
	};
	'suggestions.autocomplete': {
		/** List of categories matching the search term */
		categories?: Array<{
			/** Alias of a category, when searching for business in certain categories, use alias rather than the title. */
			alias?: string | null;
			/** Title of a category for display purpose. */
			title?: string | null;
		}> | null;
		/** List of businesses Id and Name matching the search term */
		businesses?: Array<{
			/** Yelp Encrypted Business ID. */
			id?: string | null;
			/** Business name */
			name?: string | null;
		}> | null;
		terms?: Array<{
			text?: string | null;
		}> | null;
	};
};
