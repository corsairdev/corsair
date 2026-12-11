// Generated from Aviationstack's OpenAPI spec (https://docs.apilayer.com/aviationstack/docs/api-documentation,
// fetched 2026-12-08); aviationstack-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

export type AviationstackJsonValue =
	| null
	| boolean
	| number
	| string
	| AviationstackJsonValue[]
	| { [key: string]: AviationstackJsonValue | undefined };

export const AVIATIONSTACK_OPERATION_IDS = [
	'aircraftTypes.list',
	'airlines.list',
	'airplanes.list',
	'airports.list',
	'cities.list',
	'countries.list',
	'flights.list',
	'routes.list',
	'schedules.listFuture',
	'schedules.listTimetable',
	'taxes.list',
] as const;

export type AviationstackOperationId =
	(typeof AVIATIONSTACK_OPERATION_IDS)[number];

export type AviationstackFlight = {
	flight_date?: string | null;
	flight_status?: string | null;
	departure?: AviationstackFlightEndpoint | null;
	arrival?: AviationstackFlightEndpoint | null;
	airline?: {
		name?: string | null;
		iata?: string | null;
		icao?: string | null;
	} | null;
	flight?: {
		number?: string | null;
		iata?: string | null;
		icao?: string | null;
		codeshared?: {
			airline_name?: string | null;
			airline_iata?: string | null;
			airline_icao?: string | null;
			flight_number?: string | null;
			flight_iata?: string | null;
			flight_icao?: string | null;
		} | null;
	} | null;
	aircraft?: {
		registration?: string | null;
		iata?: string | null;
		icao?: string | null;
		icao24?: string | null;
	} | null;
	live?: {
		updated?: string | null;
		latitude?: number | null;
		longitude?: number | null;
		altitude?: number | null;
		direction?: number | null;
		speed_horizontal?: number | null;
		speed_vertical?: number | null;
		is_ground?: boolean | null;
	} | null;
};

export type AviationstackFlightEndpoint = {
	airport?: string | null;
	timezone?: string | null;
	iata?: string | null;
	icao?: string | null;
	terminal?: string | null;
	gate?: string | null;
	baggage?: string | null;
	scheduled?: string | null;
	estimated?: string | null;
	actual?: string | null;
	estimated_runway?: string | null;
	actual_runway?: string | null;
	delay?: number | null;
};

export type AviationstackPagination = {
	limit?: number | null;
	offset?: number | null;
	count?: number | null;
	total?: number | null;
};

export type AviationstackSchedule = {
	departure?: AviationstackScheduleEndpoint | null;
	arrival?: AviationstackScheduleEndpoint | null;
	airline?: {
		name?: string | null;
		iataCode?: string | null;
		icaoCode?: string | null;
	} | null;
	flight?: {
		number?: string | null;
		iataNumber?: string | null;
		icaoNumber?: string | null;
	} | null;
	status?: string | null;
	type?: string | null;
	weekday?: (string | number) | null;
	aircraft?: { modelCode?: string | null; modelText?: string | null } | null;
};

export type AviationstackScheduleEndpoint = {
	iataCode?: string | null;
	icaoCode?: string | null;
	terminal?: string | null;
	gate?: string | null;
	baggage?: string | null;
	scheduledTime?: string | null;
	estimatedTime?: string | null;
	actualTime?: string | null;
	delay?: string | null;
};

export type AviationstackOperationInputs = {
	'aircraftTypes.list': {
		limit?: number;
		offset?: number;
		search?: string;
		lang?: string;
	};
	'airlines.list': {
		limit?: number;
		offset?: number;
		search?: string;
		lang?: string;
	};
	'airplanes.list': {
		limit?: number;
		offset?: number;
		search?: string;
		lang?: string;
	};
	'airports.list': {
		limit?: number;
		offset?: number;
		search?: string;
		lang?: string;
	};
	'cities.list': {
		limit?: number;
		offset?: number;
		search?: string;
		lang?: string;
	};
	'countries.list': {
		limit?: number;
		offset?: number;
		search?: string;
		lang?: string;
	};
	'flights.list': {
		limit?: number;
		offset?: number;
		flight_date?: string;
		flight_status?:
			| 'scheduled'
			| 'active'
			| 'landed'
			| 'cancelled'
			| 'incident'
			| 'diverted';
		dep_iata?: string;
		dep_icao?: string;
		arr_iata?: string;
		arr_icao?: string;
		airline_name?: string;
		airline_iata?: string;
		airline_icao?: string;
		flight_number?: string;
		flight_iata?: string;
		flight_icao?: string;
	};
	'routes.list': {
		limit?: number;
		offset?: number;
		dep_iata?: string;
		dep_icao?: string;
		arr_iata?: string;
		arr_icao?: string;
		airline_iata?: string;
		airline_icao?: string;
		flight_number?: string;
	};
	'schedules.listFuture': {
		iataCode: string;
		type: 'departure' | 'arrival';
		date: string;
		airline_iata?: string;
	};
	'schedules.listTimetable': {
		iataCode: string;
		type: 'departure' | 'arrival';
		airline_iata?: string;
		status?: string;
	};
	'taxes.list': {
		limit?: number;
		offset?: number;
		search?: string;
		lang?: string;
	};
};

export type AviationstackOperationOutputs = {
	'aircraftTypes.list': {
		data?: Array<{
			aircraft_name?: string | null;
			iata_code?: string | null;
			icao_code?: string | null;
			plane_type_id?: string | null;
		}> | null;
		pagination?: AviationstackPagination | null;
	};
	'airlines.list': {
		data?: Array<{
			airline_name?: string | null;
			iata_code?: string | null;
			iata_prefix_accounting?: string | null;
			icao_code?: string | null;
			callsign?: string | null;
			type?: string | null;
			status?: string | null;
			fleet_size?: string | null;
			fleet_average_age?: string | null;
			date_founded?: string | null;
			hub_code?: string | null;
			country_name?: string | null;
			country_iso2?: string | null;
		}> | null;
		pagination?: AviationstackPagination | null;
	};
	'airplanes.list': {
		data?: Array<{
			registration_number?: string | null;
			production_line?: string | null;
			airplane_iata?: string | null;
			airplane_icao?: string | null;
			model_name?: string | null;
			model_code?: string | null;
			airline_iata_code?: string | null;
			airline_icao_code?: string | null;
			airline_name?: string | null;
			constructor_number?: string | null;
			test_registration_number?: string | null;
			plane_age?: string | null;
			plane_status?: string | null;
			plane_class?: string | null;
			delivery_date?: string | null;
			registration_date?: string | null;
			first_flight_date?: string | null;
			rollout_date?: string | null;
			engines_count?: string | null;
			engines_type?: string | null;
		}> | null;
		pagination?: AviationstackPagination | null;
	};
	'airports.list': {
		data?: Array<{
			airport_name?: string | null;
			iata_code?: string | null;
			icao_code?: string | null;
			city_iata_code?: string | null;
			country_name?: string | null;
			country_iso2?: string | null;
			timezone?: string | null;
			latitude?: string | null;
			longitude?: string | null;
			geoname_id?: string | null;
			phone_number?: string | null;
		}> | null;
		pagination?: AviationstackPagination | null;
	};
	'cities.list': {
		data?: Array<{
			city_name?: string | null;
			iata_code?: string | null;
			country_iso2?: string | null;
			timezone?: string | null;
			latitude?: string | null;
			longitude?: string | null;
			geoname_id?: string | null;
			gmt?: string | null;
		}> | null;
		pagination?: AviationstackPagination | null;
	};
	'countries.list': {
		data?: Array<{
			country_name?: string | null;
			country_iso2?: string | null;
			country_iso3?: string | null;
			capital?: string | null;
			currency_code?: string | null;
			currency_name?: string | null;
			country_id?: string | null;
			country_iso_numeric?: string | null;
			fips_code?: string | null;
			continent?: string | null;
			population?: string | null;
			geoname_id?: string | null;
			phone_prefix?: string | null;
		}> | null;
		pagination?: AviationstackPagination | null;
	};
	'flights.list': {
		data?: Array<AviationstackFlight> | null;
		pagination?: AviationstackPagination | null;
	};
	'routes.list': {
		data?: Array<{
			departure?: AviationstackFlightEndpoint | null;
			arrival?: AviationstackFlightEndpoint | null;
			airline?: {
				name?: string | null;
				iata?: string | null;
				icao?: string | null;
			} | null;
			flight?: {
				number?: string | null;
				iata?: string | null;
				icao?: string | null;
			} | null;
		}> | null;
		pagination?: AviationstackPagination | null;
	};
	'schedules.listFuture': {
		data?: Array<AviationstackSchedule> | null;
	};
	'schedules.listTimetable': {
		data?: Array<AviationstackSchedule> | null;
	};
	'taxes.list': {
		data?: Array<{
			tax_name?: string | null;
			iata_code?: string | null;
		}> | null;
		pagination?: AviationstackPagination | null;
	};
};
