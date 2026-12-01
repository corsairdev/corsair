import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

export const PLACEKEY_API_BASE = 'https://api.placekey.io';

const NO_TRANSPORT_RETRIES: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 0,
	backoffMultiplier: 1,
	headerNames: { retryAfter: 'retry-after' },
};

function config(apiKey: string | undefined): OpenAPIConfig {
	return {
		BASE: PLACEKEY_API_BASE,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: {
			Accept: 'application/json',
			'Content-Type': 'application/json',
			apikey: apiKey ?? '',
		},
	};
}

function strip(error: unknown): never {
	if (error instanceof ApiError) {
		throw Object.assign(error, {
			body: undefined,
			request: undefined,
			url: '',
			statusText: '',
			stack: '',
		});
	}
	throw error;
}

export async function placekeyRequest(
	apiKey: string | undefined,
	url: string,
	body: unknown,
): Promise<unknown> {
	const requestOptions: ApiRequestOptions = { method: 'POST', url, body };
	try {
		return await request(config(apiKey), requestOptions, {
			rateLimitConfig: NO_TRANSPORT_RETRIES,
		});
	} catch (error) {
		strip(error);
	}
}

function text(value: unknown): string | undefined {
	return typeof value === 'string' && value.length > 0 ? value : undefined;
}

function coordinate(value: unknown): number | undefined {
	return typeof value === 'number' && Number.isFinite(value)
		? value
		: undefined;
}

export type PlaceRecord = { id: string; latitude?: number; longitude?: number };

function recordOf(value: Record<string, unknown>): PlaceRecord | undefined {
	const id = text(value.placekey);
	if (!id) return undefined;
	const geo = value.geocode;
	const source =
		geo && typeof geo === 'object' && !Array.isArray(geo)
			? (geo as Record<string, unknown>)
			: undefined;
	const latitude = coordinate(source?.latitude);
	const longitude = coordinate(source?.longitude);
	return {
		id,
		...(latitude !== undefined ? { latitude } : {}),
		...(longitude !== undefined ? { longitude } : {}),
	};
}

export function toPublicResult(body: unknown): { places: PlaceRecord[] } {
	const list = Array.isArray(body)
		? body
		: body && typeof body === 'object'
			? [body]
			: [];
	const places = list
		.filter((item) => item && typeof item === 'object' && !Array.isArray(item))
		.map((item) => recordOf(item as Record<string, unknown>))
		.filter((item): item is PlaceRecord => item !== undefined);
	return { places };
}

type QueryInput = {
	streetAddress?: string;
	city?: string;
	region?: string;
	postalCode?: string;
	isoCountryCode?: string;
	locationName?: string;
	latitude?: number;
	longitude?: number;
};

export function queryFields(
	input: QueryInput,
): Record<string, string | number> {
	const query: Record<string, string | number> = {};
	if (input.streetAddress !== undefined)
		query.street_address = input.streetAddress;
	if (input.city !== undefined) query.city = input.city;
	if (input.region !== undefined) query.region = input.region;
	if (input.postalCode !== undefined) query.postal_code = input.postalCode;
	if (input.isoCountryCode !== undefined)
		query.iso_country_code = input.isoCountryCode;
	if (input.locationName !== undefined)
		query.location_name = input.locationName;
	if (input.latitude !== undefined) query.latitude = input.latitude;
	if (input.longitude !== undefined) query.longitude = input.longitude;
	return query;
}
