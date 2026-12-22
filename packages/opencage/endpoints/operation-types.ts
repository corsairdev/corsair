// Generated from OpenCage's OpenAPI spec (https://opencagedata.com/openapi.yaml,
// fetched 2026-12-08); opencage-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

export type OpenCageJsonValue =
	| null
	| boolean
	| number
	| string
	| OpenCageJsonValue[]
	| { [key: string]: OpenCageJsonValue | undefined };

export const OPENCAGE_OPERATION_IDS = [
	'geocoding.lookupGeoJson',
	'geocoding.lookupGoogleCompatible',
	'geocoding.lookup',
	'geocoding.lookupXml',
	'health.ping',
] as const;

export type OpenCageOperationId = (typeof OPENCAGE_OPERATION_IDS)[number];

/** GeoJSON response from the OpenCage Geocoder API */
export type OpenCageGetGeojson200ResponseBody = {
	/** URL to the API documentation */
	documentation?: string | null;
	/** Array of GeoJSON feature objects containing geocoding results */
	features?: Array<{
		/** GeoJSON geometry object representing the location point */
		geometry?: {
			/** Location coordinates in [longitude, latitude] order (GeoJSON standard) */
			coordinates?: Array<number> | null;
			/** GeoJSON geometry type */
			type?: string | null;
		} | null;
		/** Properties of the geocoded location */
		properties?: {
			/** Additional data about the location. The annotations provided depend on the specific location being geocoded. */
			annotations?: {
				/** Degrees, minutes, seconds representation of coordinates */
				DMS?: {
					/** Latitude in degrees, minutes, seconds format */
					lat?: string | null;
					/** Longitude in degrees, minutes, seconds format */
					lng?: string | null;
				} | null;
				/** FIPS (Federal Information Processing Standards) codes */
				FIPS?: {
					/** FIPS county code */
					county?: string | null;
					/** FIPS state code */
					state?: string | null;
				} | null;
				/** Military Grid Reference System coordinates */
				MGRS?: string | null;
				/** Maidenhead Locator System coordinates */
				Maidenhead?: string | null;
				/** Web Mercator projection coordinates */
				Mercator?: {
					/** X coordinate (longitude) in Web Mercator projection */
					x?: number | null;
					/** Y coordinate (latitude) in Web Mercator projection */
					y?: number | null;
				} | null;
				/** OpenStreetMap related information */
				OSM?: {
					/** URL to edit this location on OpenStreetMap */
					edit_url?: string | null;
					/** URL to add a note about this location on OpenStreetMap */
					note_url?: string | null;
					/** URL to view this location on OpenStreetMap */
					url?: string | null;
				} | null;
				/** UN M49 standard country or area codes. Response varies based on region. */
				UN_M49?: {
					/** Hierarchical region codes */
					regions?: {
						/** Americas regional code */
						AMERICAS?: string | null;
						/** Northern America regional code */
						NORTHERN_AMERICA?: string | null;
						/** Country code */
						US?: string | null;
						/** World code */
						WORLD?: string | null;
						/** Country code */
						DE?: string | null;
						/** Europe regional code */
						EUROPE?: string | null;
						/** Western Europe regional code */
						WESTERN_EUROPE?: string | null;
					} | null;
					/** Statistical groupings the location belongs to */
					statistical_groupings?: Array<string> | null;
				} | null;
				/** International calling code for the country */
				callingcode?: number | null;
				/** Currency information for the location's country */
				currency?: {
					/** Alternative symbols used for the currency */
					alternate_symbols?: Array<string> | null;
					/** Character used as decimal separator */
					decimal_mark?: string | null;
					/** Symbol used to disambiguate the currency */
					disambiguate_symbol?: string | null;
					/** HTML entity for the currency symbol */
					html_entity?: string | null;
					/** ISO 4217 currency code */
					iso_code?: string | null;
					/** ISO 4217 numeric currency code */
					iso_numeric?: string | null;
					/** Full name of the currency */
					name?: string | null;
					/** Smallest denomination in circulation */
					smallest_denomination?: number | null;
					/** Name of the subunit of the currency */
					subunit?: string | null;
					/** Number of subunits in one unit */
					subunit_to_unit?: number | null;
					/** Primary symbol used for the currency */
					symbol?: string | null;
					/** Whether the symbol appears before (1) or after (0) the amount */
					symbol_first?: number | null;
					/** Character used as thousands separator */
					thousands_separator?: string | null;
				} | null;
				/** Unicode representation of the country's flag */
				flag?: string | null;
				/** Geohash representation of the coordinates */
				geohash?: string | null;
				/** Direction of the Qibla (in degrees from north) */
				qibla?: number | null;
				/** Information about roads at or near the location */
				roadinfo?: {
					/** Which side of the road traffic drives on */
					drive_on?: string | null;
					/** Road name or identifier */
					road?: string | null;
					/** Units used for speed limits */
					speed_in?: string | null;
				} | null;
				/** Sun rise and set times for the location */
				sun?: {
					/** Various sunrise times */
					rise?: {
						/** Sunrise time considering atmospheric refraction */
						apparent?: number | null;
						/** When the sun is 18 degrees below the horizon */
						astronomical?: number | null;
						/** When the sun is 6 degrees below the horizon */
						civil?: number | null;
						/** When the sun is 12 degrees below the horizon */
						nautical?: number | null;
					} | null;
					/** Various sunset times */
					set?: {
						/** Sunset time considering atmospheric refraction */
						apparent?: number | null;
						/** When the sun is 18 degrees below the horizon */
						astronomical?: number | null;
						/** When the sun is 6 degrees below the horizon */
						civil?: number | null;
						/** When the sun is 12 degrees below the horizon */
						nautical?: number | null;
					} | null;
				} | null;
				/** Timezone information for the location */
				timezone?: {
					/** IANA timezone database name */
					name?: string | null;
					/** Whether daylight saving time is currently in effect */
					now_in_dst?: number | null;
					/** Offset from UTC in seconds */
					offset_sec?: number | null;
					/** Offset from UTC as string (e.g., +01:00) */
					offset_string?: string | null;
					/** Short timezone name (e.g., EST, CEST) */
					short_name?: string | null;
				} | null;
				/** What3Words representation of the location */
				what3words?: {
					/** Three-word address */
					words?: string | null;
				} | null;
				/** Nomenclature of Territorial Units for Statistics codes */
				NUTS?: {
					/** Country-level NUTS code */
					NUTS0?: {
						/** NUTS0 code */
						code?: string | null;
					} | null;
					/** Major socio-economic region NUTS code */
					NUTS1?: {
						/** NUTS1 code */
						code?: string | null;
					} | null;
					/** Basic region NUTS code */
					NUTS2?: {
						/** NUTS2 code */
						code?: string | null;
					} | null;
					/** Small region NUTS code */
					NUTS3?: {
						/** NUTS3 code */
						code?: string | null;
					} | null;
				} | null;
			} | null;
			/** Bounding box containing the location */
			bounds?: {
				/** Northeast corner of bounding box */
				northeast?: {
					/** Latitude of northeast corner */
					lat?: number | null;
					/** Longitude of northeast corner */
					lng?: number | null;
				} | null;
				/** Southwest corner of bounding box */
				southwest?: {
					/** Latitude of southwest corner */
					lat?: number | null;
					/** Longitude of southwest corner */
					lng?: number | null;
				} | null;
			} | null;
			/** Normalized components of the address. Fields will depend on the location. */
			components?: {
				/** Two-letter country code */
				'ISO_3166-1_alpha-2'?: string | null;
				/** Three-letter country code */
				'ISO_3166-1_alpha-3'?: string | null;
				/** Codes for country subdivisions */
				'ISO_3166-2'?: Array<string> | null;
				/** Category of the location */
				_category?: string | null;
				/** The city / town / village placename */
				_normalized_city?: string | null;
				/** Type of the location */
				_type?: string | null;
				/** Borough or district within a city */
				borough?: string | null;
				/** City name */
				city?: string | null;
				/** Continent name */
				continent?: string | null;
				/** Country name */
				country?: string | null;
				/** Two-letter country code (lowercase) */
				country_code?: string | null;
				/** County or district name */
				county?: string | null;
				/** Building or house number */
				house_number?: string | null;
				/** Neighborhood name */
				neighbourhood?: string | null;
				/** Postal code */
				postcode?: string | null;
				/** Street or road name */
				road?: string | null;
				/** State, province, or region name */
				state?: string | null;
				/** State or province code */
				state_code?: string | null;
				/** Town name */
				town?: string | null;
				/** Village name */
				village?: string | null;
				/** District within a city */
				city_district?: string | null;
				/** Office or building name */
				office?: string | null;
				/** Political union (e.g., European Union) */
				political_union?: string | null;
				/** Suburb name */
				suburb?: string | null;
			} | null;
			/** Confidence score from 0-10 (10 being the most confident) */
			confidence?: number | null;
			/** Human-readable formatted address */
			formatted?: string | null;
		} | null;
		/** GeoJSON object type */
		type?: string | null;
	}> | null;
	/** License information for data sources used in the response */
	licenses?: Array<{
		/** Name of the license */
		name?: string | null;
		/** URL where the full license text can be found */
		url?: string | null;
	}> | null;
	/** Rate limit information (not present for subscription customers) */
	rate?: {
		/** Total number of requests allowed within the time window */
		limit?: number | null;
		/** Number of requests remaining within the current time window */
		remaining?: number | null;
		/** Unix timestamp when the rate limit will reset */
		reset?: number | null;
	} | null;
	/** Status information about the request */
	status?: {
		/** HTTP status code */
		code?: number | null;
		/** Status message */
		message?: string | null;
	} | null;
	/** Links to follow OpenCage for updates */
	stay_informed?: {
		/** URL to the OpenCage blog */
		blog?: string | null;
		/** URL to OpenCage Mastodon account */
		mastodon?: string | null;
	} | null;
	/** Thank you message */
	thanks?: string | null;
	/** Timestamp information */
	timestamp?: {
		/** HTTP-formatted timestamp */
		created_http?: string | null;
		/** Unix timestamp */
		created_unix?: number | null;
	} | null;
	/** Total number of results found */
	total_results?: number | null;
	/** GeoJSON object type */
	type?: string | null;
};

/** Geographic coordinates (latitude and longitude) */
export type OpenCageLatLng = {
	/** Latitude coordinate in decimal degrees */
	lat?: number | null;
	/** Longitude coordinate in decimal degrees */
	lng?: number | null;
};

export type OpenCageResponse = {
	/** URL to the API documentation */
	documentation?: string | null;
	/** Rate limit information. Not present for subscription customers. */
	rate?: {
		/** Total number of requests allowed within the time window */
		limit?: number | null;
		/** Number of requests remaining within the current time window */
		remaining?: number | null;
		/** Unix timestamp when the rate limit will reset */
		reset?: number | null;
	} | null;
	/** License information for data sources used in the response */
	licenses?: Array<{
		/** Name of the license */
		name?: string | null;
		/** URL where the full license text can be found */
		url?: string | null;
	}> | null;
	/** Array of geocoding results */
	results?: Array<{
		/** Additional data about the location. Which annotations are returned depends on the location of the result. */
		annotations?: {
			/** Degrees, minutes, seconds representation of coordinates */
			DMS?: {
				lat?: string | null;
				lng?: string | null;
			} | null;
			/** FIPS (Federal Information Processing Standards) codes */
			FIPS?: {
				county?: string | null;
				state?: string | null;
			} | null;
			/** H3 geospatial indexing system, only available to paying customers and by request */
			H3?: string | null;
			/** Military Grid Reference System coordinates */
			MGRS?: string | null;
			/** Maidenhead Locator System coordinates */
			Maidenhead?: string | null;
			/** Web Mercator projection coordinates */
			Mercator?: {
				x?: number | null;
				y?: number | null;
			} | null;
			/** Nomenclature of Territorial Units for Statistics codes */
			NUTS?: {
				NUTS0?: {
					code?: string | null;
				} | null;
				NUTS1?: {
					code?: string | null;
				} | null;
				NUTS2?: {
					code?: string | null;
				} | null;
				NUTS3?: {
					code?: string | null;
				} | null;
			} | null;
			/** OpenStreetMap related information */
			OSM?: {
				edit_url?: string | null;
				note_url?: string | null;
				url?: string | null;
			} | null;
			/** United Nations Code for Trade and Transport Locations */
			'UN/LOCODE'?: {
				code?: string | null;
				date?: string | null;
				function?: Record<string, OpenCageJsonValue> | null;
				meaning?: Array<string> | null;
				raw?: string | null;
			} | null;
			/** UN M49 standard country or area codes. Response varies based on region. */
			UN_M49?: {
				regions?: {
					AMERICAS?: string | null;
					NORTHERN_AMERICA?: string | null;
					US?: string | null;
					WORLD?: string | null;
					DE?: string | null;
					EUROPE?: string | null;
					WESTERN_EUROPE?: string | null;
				} | null;
				statistical_groupings?: Array<string> | null;
			} | null;
			/** International calling code for the country */
			callingcode?: number | null;
			/** Currency information for the location's country */
			currency?: {
				alternate_symbols?: Array<string> | null;
				decimal_mark?: string | null;
				disambiguate_symbol?: string | null;
				html_entity?: string | null;
				iso_code?: string | null;
				iso_numeric?: string | null;
				name?: string | null;
				smallest_denomination?: number | null;
				subunit?: string | null;
				subunit_to_unit?: number | null;
				symbol?: string | null;
				symbol_first?: number | null;
				thousands_separator?: string | null;
			} | null;
			/** Unicode representation of the country's flag */
			flag?: string | null;
			/** Geohash representation of the coordinates */
			geohash?: string | null;
			/** Direction of the Qibla (in degrees from north) */
			qibla?: number | null;
			/** Information about roads at or near the location */
			roadinfo?: {
				/** Which side of the road traffic drives on */
				drive_on?: string | null;
				lanes?: number | null;
				maxheight?: string | null;
				maxspeed?: (string | number) | null;
				maxweight?: number | null;
				maxwidth?: number | null;
				/** Whether the road is one-way (1) or two-way (0) */
				oneway?: (string | number) | null;
				road?: string | null;
				road_reference?: string | null;
				road_reference_intl?: string | null;
				road_type?: string | null;
				/** Units used for speed limits */
				speed_in?: string | null;
				surface?: (string | number) | null;
				toll?: string | null;
				width?: (string | number) | null;
			} | null;
			/** Sun rise and set times for the location */
			sun?: {
				/** Various sunrise times */
				rise?: {
					/** Sunrise time considering atmospheric refraction */
					apparent?: number | null;
					/** When the sun is 18 degrees below the horizon */
					astronomical?: number | null;
					/** When the sun is 6 degrees below the horizon */
					civil?: number | null;
					/** When the sun is 12 degrees below the horizon */
					nautical?: number | null;
				} | null;
				/** Various sunset times */
				set?: {
					/** Sunset time considering atmospheric refraction */
					apparent?: number | null;
					/** When the sun is 18 degrees below the horizon */
					astronomical?: number | null;
					/** When the sun is 6 degrees below the horizon */
					civil?: number | null;
					/** When the sun is 12 degrees below the horizon */
					nautical?: number | null;
				} | null;
			} | null;
			/** Timezone information for the location */
			timezone?: {
				/** IANA timezone database name */
				name?: string | null;
				/** Whether daylight saving time is currently in effect */
				now_in_dst?: number | null;
				/** Offset from UTC in seconds */
				offset_sec?: number | null;
				/** Offset from UTC as string (e.g., +01:00) */
				offset_string?: string | null;
				/** Short timezone name (e.g., EST, CEST) */
				short_name?: string | null;
			} | null;
			/** What3Words representation of the location */
			what3words?: {
				/** Three-word address */
				words?: string | null;
			} | null;
		} | null;
		/** Bounding box containing the location */
		bounds?: {
			northeast?: OpenCageLatLng | null;
			southwest?: OpenCageLatLng | null;
		} | null;
		/** Normalized components of the address. Fields will depend on the location. */
		components?: {
			/** Two-letter country code */
			'ISO_3166-1_alpha-2'?: string | null;
			/** Three-letter country code */
			'ISO_3166-1_alpha-3'?: string | null;
			/** Codes for country subdivisions */
			'ISO_3166-2'?: Array<string> | null;
			/** Category of the location */
			_category?: string | null;
			/** Normalized city name */
			_normalized_city?: string | null;
			/** Type of the location */
			_type?: string | null;
			body_of_water?: string | null;
			borough?: string | null;
			city?: string | null;
			continent?: string | null;
			country?: string | null;
			country_code?: string | null;
			county?: string | null;
			house_number?: string | null;
			neighbourhood?: string | null;
			postcode?: string | null;
			road?: string | null;
			state?: string | null;
			state_code?: string | null;
			town?: string | null;
			village?: string | null;
			city_district?: string | null;
			office?: string | null;
			political_union?: string | null;
			suburb?: string | null;
		} | null;
		/** Confidence score from 0-10 (10 being the most confident) */
		confidence?: number | null;
		/** Only for reverse geocoding requests. Distance from the query point to the result. */
		distance_from_q?: {
			/** Distance in meters */
			meters?: number | null;
		} | null;
		/** Human-readable formatted address */
		formatted?: string | null;
		geometry?: OpenCageLatLng | null;
	}> | null;
	/** Status information about the request */
	status?: {
		/** Status message */
		message?: string | null;
		/** HTTP status code */
		code?: number | null;
	} | null;
	/** Links to follow OpenCage for updates */
	stay_informed?: {
		/** URL to the OpenCage blog */
		blog?: string | null;
		/** URL to OpenCage Twitter account */
		twitter?: string | null;
		/** URL to OpenCage Mastodon account */
		mastodon?: string | null;
	} | null;
	/** Thank you message */
	thanks?: string | null;
	/** Timestamp information */
	timestamp?: {
		/** HTTP-formatted timestamp */
		created_http?: string | null;
		/** Unix timestamp */
		created_unix?: number | null;
	} | null;
	/** Total number of results found */
	total_results?: number | null;
};

export type OpenCageOperationInputs = {
	'geocoding.lookupGeoJson': {
		/** string or lat,lng to be geocoded */
		q: string;
		/** when true we include only address details in the formatted field of results. */
		address_only?: number;
		/** four coordinate points forming the south-west and north-east corners of a bounding box */
		bounds?: string;
		/** CSV list of lowercase two letter ISO 3166-1 Alpha 2 codes to limit results to that country/countries. */
		countrycode?: string;
		/** an IETF format language code or "native" */
		language?: string;
		/** maximum number of results to return. Default is 10. Maximum is 100. */
		limit?: number;
		/** when true annotations are not added to results. */
		no_annotations?: number;
		/** when true results are not deduplicated */
		no_dedupe?: number;
		/** when true query content is not logged */
		no_record?: number;
		/** when true results are pretty printed */
		pretty?: number;
		/** lat,lng to bias results */
		proximity?: string;
		/** when true we geocode to nearest road, include roadinfo annotation */
		roadinfo?: number;
		/** when true we attempt to abbreviate the formatted field of results. */
		abbrv?: number;
		acceptLanguage?: string;
	};
	'geocoding.lookupGoogleCompatible': {
		address: string;
		bounds?: string;
		region?: string;
		sensor?: boolean;
	};
	'geocoding.lookup': {
		/** string or lat,lng to be geocoded */
		q: string;
		/** when true we attempt to abbreviate the formatted field of results. */
		abbrv?: number;
		/** when true we include only address details in the formatted field of results. */
		address_only?: number;
		/** four coordinate points forming the south-west and north-east corners of a bounding box */
		bounds?: string;
		/** CSV list of lowercase two letter ISO 3166-1 Alpha 2 codes to limit results to that country/countries. */
		countrycode?: string;
		/** an IETF format language code or "native" */
		language?: string;
		/** maximum number of results to return. Default is 10. Maximum is 100. */
		limit?: number;
		/** when true annotations are not added to results. */
		no_annotations?: number;
		/** when true results are not deduplicated */
		no_dedupe?: number;
		/** when true query content is not logged */
		no_record?: number;
		/** when true results are pretty printed */
		pretty?: number;
		/** lat,lng to bias results */
		proximity?: string;
		/** when true we geocode to nearest road, include roadinfo annotation */
		roadinfo?: number;
		acceptLanguage?: string;
	};
	'geocoding.lookupXml': {
		/** string or lat,lng to be geocoded */
		q: string;
		/** when true we attempt to abbreviate the formatted field of results. */
		abbrv?: number;
		/** when true we include only address details in the formatted field of results. */
		address_only?: number;
		/** four coordinate points forming the south-west and north-east corners of a bounding box */
		bounds?: string;
		/** CSV list of lowercase two letter ISO 3166-1 Alpha 2 codes to limit results to that country/countries. */
		countrycode?: string;
		/** an IETF format language code or "native" */
		language?: string;
		/** maximum number of results to return. Default is 10. Maximum is 100. */
		limit?: number;
		/** when true annotations are not added to results. */
		no_annotations?: number;
		/** when true results are not deduplicated */
		no_dedupe?: number;
		/** when true query content is not logged */
		no_record?: number;
		/** when true results are pretty printed */
		pretty?: number;
		/** lat,lng to bias results */
		proximity?: string;
		/** when true we geocode to nearest road, include roadinfo annotation */
		roadinfo?: number;
		acceptLanguage?: string;
	};
	'health.ping': Record<string, never>;
};

export type OpenCageOperationOutputs = {
	'geocoding.lookupGeoJson': OpenCageGetGeojson200ResponseBody;
	'geocoding.lookupGoogleCompatible': {
		status?: string | null;
		total_results?: number | null;
		results?: Array<{
			formatted_address?: string | null;
			geometry?: {
				location?: {
					lat?: string | number | null;
					lng?: string | number | null;
				} | null;
				bounds?: {
					northeast?: {
						lat?: string | number | null;
						lng?: string | number | null;
					} | null;
					southwest?: {
						lat?: string | number | null;
						lng?: string | number | null;
					} | null;
				} | null;
				location_type?: string | null;
			} | null;
			address_components?: Array<{
				long_name?: string | string[] | null;
				short_name?: string | string[] | null;
				types?: Array<string> | null;
			}> | null;
			types?: Array<string> | null;
		}> | null;
	};
	'geocoding.lookup': OpenCageResponse;
	'geocoding.lookupXml': {
		/** The response body as text. */
		text: string;
		/** The content type OpenCage answered with. */
		contentType: string | null;
	};
	'health.ping': {
		/** The response body as text. */
		text: string;
		/** The content type OpenCage answered with. */
		contentType: string | null;
	};
};
